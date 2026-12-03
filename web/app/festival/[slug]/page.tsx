import Link from 'next/link';
import { notFound } from 'next/navigation';
import Card from '@/app/components/Card';
import { rankShortFirst } from '@/lib/festival-rank';
import Stamp from '@/app/components/Stamp';
import Gallery from '@/app/components/Gallery';
import BookBox from '@/app/components/BookBox';
import AdSlot from '@/app/components/AdSlot';
import { offersFor, stayOffersForFestival } from '@/lib/affiliate';
import { FESTIVAL_GUIDE, GUIDES } from '@/lib/guides';
import RegionGuides from '@/app/components/RegionGuides';
import {
  festivals, allFestivals, DUP_OF, bySlug, status, dateRange, daysUntil, today,
  icsHref, MONTH_SLUGS, MONTHS_FULL, categoryLabel, uniqueTitle, isFree } from '@/lib/data';
import { festivalJsonLd, breadcrumbJsonLd, ldStr } from '@/lib/jsonld';
import { festivalRobots } from '@/lib/indexing';

const LONG_MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDate = (ymd: string) => `${Number(ymd.slice(8, 10))} ${LONG_MO[Number(ymd.slice(5, 7)) - 1]} ${ymd.slice(0, 4)}`;

export function generateStaticParams() {
  return allFestivals.map(f => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = bySlug(slug);
  if (!f) return {};
  const description = (f.title + ', ' + f.region + ', ' + dateRange(f) + '. ' + (isFree(f) ? 'Free entry. ' : '') + (f.overview ?? '')).slice(0, 155);
  return {
    // 사람들은 "… festival 2026" 으로 찾는다 (GSC 2026-09-30). 연도가 제목에 없으면 붙인다.
    title: (() => {
      const t = uniqueTitle(f);
      const y = (f.start ?? '').slice(0, 4);
      // 무료면 제목에서 바로 보이게 (2026-10-06) — 축제 대부분이 무료라 클릭 이유가 된다
      return (y && !t.includes(y) ? t + ' ' + y : t) + (isFree(f) ? ' — free entry, dates, location' : ' — dates, fees, location');
    })(),
    description,
    // KTO 중복 레코드면 원래 레코드를 정규 URL 로 (lib/data DUP_OF)
    ...(DUP_OF.has(f.id) ? { alternates: { canonical: '/festival/' + DUP_OF.get(f.id)!.slug + '/' } } : {}),
    // 색인 기준은 lib/indexing (C안: 손이 안 간 회차는 구글에서만 제외). 중복 레코드는 canonical 만 — 둘을 겹치지 않는다.
    ...(!DUP_OF.has(f.id) && festivalRobots(f, today()) ? { robots: festivalRobots(f, today()) } : {}),
    openGraph: {
      title: f.title,
      description,
      images: f.image ? [f.image] : [],
    },
  };
}

export default async function FestivalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = bySlug(slug);
  if (!f) notFound();

  const t = today();
  const badge = <Stamp start={f.start} end={f.end} t={t} inline />;
  const nearby = rankShortFirst(festivals
    .filter(x => x.id !== f.id && x.region === f.region && status(x, t) !== 'ended'))
    .slice(0, 4);

  const hasMap = Boolean(f.mapx && f.mapy);
  // 같은 축제의 더 새 회차 (이름이 같고 시작일이 뒤인 것 중 가장 이른 것)
  const newer = festivals
    .filter(x => x.id !== f.id && x.title === f.title && (x.start ?? '') > (f.start ?? '') && status(x, t) !== 'ended')
    .sort((a, b) => (a.start ?? '').localeCompare(b.start ?? ''))[0];

  const eventLd = festivalJsonLd(f);
  const crumbLd = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Festivals', path: '/events/festivals/' },
    { name: f.region, path: '/events/festivals/' + f.region.toLowerCase() + '/' },
    { name: f.title, path: '/festival/' + f.slug + '/' },
  ]);

  return (
    <>
      {eventLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldStr(eventLd) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldStr(crumbLd) }} />
      <div className="crumb">
        <Link href="/">Home</Link> › <Link href="/events/festivals/">Festivals</Link> › <Link href={'/events/festivals/' + f.region.toLowerCase() + '/'}>{f.region}</Link> › {f.title}
      </div>

      {f.image && <div className="hero"><img src={f.image} alt={f.title} /></div>}

      <h1>{f.title} {badge}</h1>
      <p className="sub">{dateRange(f)} · {f.region}</p>

      {(f.tags ?? []).length > 0 && (
        <p className="strip" style={{ marginTop: -10 }}>
          {f.tags!.map(tg => (
            <Link key={tg} className="chip" href={'/events/festivals/' + tg + '/'}>{categoryLabel(tg)}</Link>
          ))}
        </p>
      )}

      {/* 같은 이름의 더 새 회차가 있으면 그쪽으로 크게 안내 — 작년 페이지로 들어온 검색을 살린다 */}
      {status(f, t) === 'ended' && newer && (
        <div className="ended-banner" style={{ borderLeftColor: 'var(--seal)' }}>
          <strong>This is the {(f.start ?? '').slice(0, 4)} edition.</strong>{' '}
          The next one is <Link href={'/festival/' + newer.slug + '/'}><strong>{dateRange(newer)}</strong>: see the {(newer.start ?? '').slice(0, 4)} festival</Link>.
        </div>
      )}
      {status(f, t) === 'ended' && !newer && (
        <div className="ended-banner">
          This festival has ended — many return annually, so it may come back next year.
          {' '}<Link href={'/events/festivals/' + f.region.toLowerCase() + '/'}>See current festivals in {f.region}</Link>
          {' '}or <Link href="/plan/">plan around your dates</Link>.
        </div>
      )}

      <table className="facts">
        <tbody>
          <tr><th>Dates</th><td>{dateRange(f)}</td></tr>
          {f.place && <tr><th>Venue</th><td>{f.place}</td></tr>}
          {f.addr && <tr><th>Address</th><td>{f.addr}</td></tr>}
          {f.fee && <tr><th>Admission</th><td>{f.fee}</td></tr>}
          {f.hours && <tr><th>Hours</th><td>{f.hours}</td></tr>}
          {f.duration && <tr><th>Duration</th><td>{f.duration}</td></tr>}
          {f.tel && <tr><th>Contact</th><td>{f.tel}</td></tr>}
          {f.homepage && <tr><th>Official site</th><td><a href={f.homepage} target="_blank" style={{ textDecoration: 'underline' }}>{f.homepage.replace('https://', '').replace('http://', '').slice(0, 50)} ↗</a></td></tr>}
        </tbody>
      </table>

      <p className="strip">
        {icsHref(f) && <a href={icsHref(f)!} download={f.slug + '.ics'}>Add to calendar (.ics)</a>}
        {f.start && (
          <Link href={'/events/festivals/' + MONTH_SLUGS[Number(f.start.slice(4, 6)) - 1] + '/'}>
            All Korea festivals in {MONTHS_FULL[Number(f.start.slice(4, 6)) - 1]}
          </Link>
        )}
        <Link href={'/events/festivals/' + f.region.toLowerCase() + '/'}>All {f.region} festivals</Link>
      </p>

      {FESTIVAL_GUIDE[f.id] && (
        <div className="ended-banner" style={{ borderLeftColor: 'var(--jjok)' }}>
          Planning to go? Our guide covers where to watch, tickets, hotels and getting away:{' '}
          <Link href={FESTIVAL_GUIDE[f.id]}>{GUIDES.find(g => g.href === FESTIVAL_GUIDE[f.id])?.title ?? 'the full guide'}</Link>.
        </div>
      )}

      {/* 제휴 상자 — 사람이 고른 전국구 축제에만, 끝난 회차에는 안 붙인다 (투어 상품도 내려가 있다) */}
      {status(f, t) !== 'ended' && <BookBox offers={offersFor('festival', f.id)} title="Getting there the easy way" />}
      {status(f, t) !== 'ended' && <BookBox provider="agoda" offers={stayOffersForFestival(f.id)} title="Where to stay for it" />}

      {hasMap && (
        <>
        <h2 className="sect">Getting there</h2>
        <div className="mapbox">
          <iframe
            src={'https://maps.google.com/maps?q=' + f.mapy + ',' + f.mapx + '&z=14&output=embed&hl=en'}
            loading="lazy"
            title={'Map of ' + f.title}
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <p className="strip maplinks">
            <a href={'https://www.google.com/maps/search/?api=1&query=' + f.mapy + ',' + f.mapx} target="_blank" rel="noopener">Open in Google Maps ↗</a>
            <a href={'https://map.kakao.com/link/map/' + encodeURIComponent(f.title) + ',' + f.mapy + ',' + f.mapx} target="_blank" rel="noopener">Kakao Map for local directions ↗</a>
          </p>
        </div>
        </>
      )}

      {f.overview && (
        <div className="overview">
          <h2 className="sect">About</h2>
          {/* 다시 쓴 소개(lib/festival-overviews)는 문단을 \n\n 으로 나눠 둔다 — 그대로 쓴다 */}
          {f.overview.includes('\n\n')
            ? f.overview.split('\n\n').map((p, i) => <p key={i}>{p}</p>)
            : f.overview.split('. ').reduce<string[][]>((acc, s, i) => {
                const gi = Math.floor(i / 4);
                (acc[gi] ??= []).push(s);
                return acc;
              }, []).map((g, i) => <p key={i}>{g.join('. ')}</p>)}
          {f.mt && (
            <p className="meta">
              Description translated from official Korean tourism data. Details can change — verify with the organizer before you go.
            </p>
          )}
        </div>
      )}

      {f.tip && (
        <div className="overview">
          <h2 className="sect">Before you go</h2>
          <p>{f.tip}</p>
          <p className="meta">
            Checked by Korea Almanac against the organiser’s and city announcements on {longDate(f.checked!)}.
            Times and prices can change — confirm with the organiser before a long trip.
          </p>
        </div>
      )}

      <AdSlot placement="detail" />

      {(f.images ?? []).filter(u => u !== f.image).length > 0 && (
        <>
          <h2 className="sect">Photos</h2>
          <Gallery images={f.images!.filter(u => u !== f.image)} alt={f.title} />
          <p className="meta">Photos: Korea Tourism Organization</p>
        </>
      )}

      <RegionGuides region={f.region} />

      {nearby.length > 0 && (
        <>
          <h2 className="sect">More festivals in {f.region}</h2>
          <div className="grid">
            {nearby.map(x => <Card key={x.id} f={x} t={t} />)}
          </div>
        </>
      )}
    </>
  );
}
