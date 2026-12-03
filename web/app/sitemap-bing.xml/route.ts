import { festivals, today } from '@/lib/data';
import { places } from '@/lib/places';
import { SITE_URL } from '@/lib/site';
import { placeCandidate, placeIndexable, festivalCandidate } from '@/lib/indexing';

// Bing 전용 추가 사이트맵 (2026-12-03 C안).
// 구글에서는 손이 안 간 장소·축제를 googlebot noindex 로 뺐지만, Bing 은 강등이 없고 그 페이지들로
// 노출(우화정·수원화성 등)과 Copilot 인용을 받고 있다. 그 페이지들을 Bing 에만 계속 알린다.
// robots.txt 에는 넣지 않는다 — Bing 웹마스터 도구에 직접 제출한다. 본 사이트맵(sitemap.xml)과 겹치지 않는다.
export const dynamic = 'force-static';

export function GET() {
  const t = today();
  const urls = [
    ...places.filter(p => !placeIndexable(p) && placeCandidate(p)).map(p => '/place/' + p.slug + '/'),
    ...festivals.filter(f => festivalCandidate(f, t)).map(f => '/festival/' + f.slug + '/'),
  ];
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + urls.map(u => `<url><loc>${SITE_URL}${u}</loc></url>`).join('\n')
    + '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
