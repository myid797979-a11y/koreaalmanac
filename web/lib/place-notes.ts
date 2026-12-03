// 장소 보강 노트 — 사람이 공식 출처로 확인해 덧붙인 실용 정보와 방문 팁 (2026-11-13 시작).
//
// 배경: noindex 장소 384곳 중 300곳은 소개가 아니라 시간·휴무·요금이 데이터에 없어서 빠졌다.
// 명동·인사동·해운대·경주역사유적지구처럼 수요가 큰 곳이 여기 걸려 있어, 손으로 확인한 값을 얹는다.
//
// 규칙:
//   - hours/closed/fee 는 KTO 값이 비어 있을 때만 쓴다 (KTO 가 채우면 KTO 우선 — 매일 갱신되므로).
//   - tip 은 우리 문장. 소개(overview)를 반복하지 말고 보태는 내용만.
//   - closed 는 lib/open-days 파서가 읽는다 — 휴무 없음은 "Open every day" 로 쓸 것.
//   - checked 는 확인한 날짜. 오래되면 다시 확인 (시즌 갱신 메모 참고).

export type PlaceNote = {
  hours?: string;
  closed?: string;
  fee?: string;
  /** overview 가 비어 있는 곳만 */
  overview?: string;
  tip: string;
  checked: string;   // YYYY-MM-DD
  /** true 면 hours/closed/fee 가 KTO 값을 덮어쓴다 — 확인해 보니 KTO 값이 틀렸을 때만 (예: 요금 인상, 시간 변경) */
  override?: boolean;
};

export const PLACE_NOTES: Record<string, PlaceNote> = {
  // Myeong-dong — https://www.ktriptips.com/kor/tourspot/264311
  "264312": {
    hours: "Street open 24 hours; shop hours vary",
    closed: "Open every day",
    fee: "Free",
    tip: "Daytime Myeong-dong is mostly cosmetics and fashion shops; the street-food carts start setting up along the main lanes in the late afternoon and are busiest from about 17:00 to 21:00, so come in the early evening if food is the point. After complaints about overcharging, Jung-gu district made the stalls display prices, so check the posted price before you order. Myeong-dong Station (Line 4) is at one end of the district and Euljiro 1-ga Station (Line 2) at the other, by Lotte Department Store. Myeongdong Cathedral is a five-minute walk east and makes a quiet break from the crowds.",
    checked: '2026-11-13',
  },
  // Insa-dong — https://www.ktriptips.com/kor/tourspot/264353
  "264354": {
    hours: "Street open 24 hours; shop hours vary",
    closed: "Open every day",
    fee: "Free",
    tip: "Insa-dong-gil is closed to traffic on Saturdays and Sundays, so weekend afternoons are the most pleasant time to browse, though also the busiest. Start at Anguk Station (Line 3) Exit 6 at the northern end and walk south towards Jonggak Station (Line 1), so that the main street and its side alleys unfold in order. The better teahouses and small galleries are in the alleys rather than on the main road, so allow two hours and take a few turnings. Jogyesa Temple is a short walk to the west.",
    checked: '2026-11-13',
  },
  // Myeongdong Cathedral — https://mediahub.seoul.go.kr/archives/2000733
  "264138": {
    fee: "Free",
    tip: "Entry is free, but this is a working cathedral with several Masses a day, including an English-language Mass on Sunday mornings, so keep quiet inside and expect parts of the church to be in use during services. Many visitors miss the crypt chapel, where the relics of 19th-century martyrs are kept, and the 1898 Gwangjang cultural space built into the slope beneath the cathedral. The nearest stations are Myeong-dong (Line 4) and Euljiro 1-ga (Line 2) Exit 5. Allow 30 to 45 minutes and combine it with an evening walk through Myeong-dong.",
    checked: '2026-11-13',
  },
  // Heunginjimun Gate - Dongdaemun Gate — https://news.seoul.go.kr/culture/?p=505240
  "264315": {
    hours: "Viewable from outside at all times",
    fee: "Free",
    tip: "The gate stands on a traffic island, so you see it from the pavements around it rather than walking through. A better viewpoint is Heunginjimun Park on the slope just south, where a restored stretch of the Seoul City Wall begins. The Seoul City Wall Museum in the park (09:00–18:00, last entry 17:30, closed Mondays, free) explains how the wall and its gates fitted together, and the Naksan section of the wall walk climbs north from here. Use Dongdaemun Station (Lines 1 and 4); Dongdaemun Design Plaza is a few minutes' walk south.",
    checked: '2026-11-13',
  },
  // Nakseonjae Hall — https://royal.khs.go.kr/ROYAL/contents/R702000000.do?schGroupCode=cdg
  "1918896": {
    hours: "Nov–Jan 09:00–17:30 (last entry 16:30); Feb–May and Sep–Oct 09:00–18:00 (last entry 17:00); Jun–Aug 09:00–18:30 (last entry 17:30)",
    closed: "Mondays (if Monday is a public holiday, the next non-holiday day instead)",
    fee: "Changdeokgung ticket: ages 19–64 ₩3,000; under 19 and 65+ free; free in hanbok and on Wednesdays",
    tip: "Nakseonjae is covered by the ordinary Changdeokgung ticket; you do not need the separate Secret Garden tour. It sits at the eastern edge of the palace, so many visitors run out of time before they reach it. Head there first from Donhwamun Gate and then work back west. Its unpainted wood and lattice windows look very different from the colourful main halls, and members of the last royal family lived here until 1989. Anguk Station (Line 3) Exit 3 is the nearest. Hamyangmun Gate behind the complex leads into Changgyeonggung Palace, which needs its own ticket.",
    checked: '2026-11-13',
  },
  // Hwanghak-dong Flea Market (Dokkaebi Market / Manmul Market) — https://www.ktriptips.com/kor/shopping/273746
  "273747": {
    hours: "Hours vary by shop",
    closed: "Varies by shop",
    tip: "This is a loose cluster of second-hand, antique and junk shops in the backstreets of Hwanghak-dong rather than a single market hall, and each shop keeps its own hours, so come in the daytime. Do not confuse it with Seoul Pungmul Market, which grew out of the old Hwanghak-dong street stalls but is now a separate covered market in Sinseol-dong (Line 2, Sinseol-dong Station Exit 9) that closes on Tuesdays. Sindang Station (Lines 2 and 6) is the nearest stop, and Seoul Jungang Market and the Sindang-dong tteokbokki alley are a short walk away, which makes an easy half-day.",
    checked: '2026-11-13',
  },
  // Sindang-dong Tteokbokki Town — https://mediahub.seoul.go.kr/archives/700086
  "1838143": {
    hours: "Street open 24 hours; restaurant hours vary",
    tip: "The tteokbokki here is the jeukseok style: a shallow pan of rice cakes, fish cake, noodles and sauce is set on a burner at your table and cooks in front of you, so order for the table rather than per person, and ask for fried rice to be made in the leftover sauce at the end. Weekend evenings bring queues at the best-known shops; weekday evenings are calmer. Mabogi Halmeoni, credited with starting the alley, lists hours of 09:00–22:50 and closes on the second and fourth Mondays. Use Sindang Station (Lines 2 and 6); Seoul Jungang Market is nearby.",
    checked: '2026-11-13',
  },
  // Sinsa-dong Garosu-gil Road — https://korean.visitseoul.net/shopping/%EC%8B%A0%EC%82%AC%EB%8F%99-%EA%B0%80%EB%A1%9C%EC%88%98%EA%B8%B8/KOP000291
  "1323377": {
    hours: "Street open 24 hours; shop hours vary",
    closed: "Open every day",
    fee: "Free",
    tip: "The main avenue starts at Sinsa Station Exit 8 (Line 3 and the Shinbundang Line); Apgujeong Station (Line 3) Exit 4 brings you in from the other end. Many of the more interesting small shops and cafés are now in the parallel back lanes known as Serosu-gil, so step off the main road rather than walking only the avenue. Weekday mornings are the quietest time for photographs of the ginkgo trees in autumn. An hour or two is enough for most visitors.",
    checked: '2026-11-13',
  },
  // Yonseiro (Yonsei University Street) — https://news.seoul.go.kr/traffic/archives/513420
  "264376": {
    hours: "Street open 24 hours; shop hours vary",
    closed: "Open every day",
    fee: "Free",
    tip: "Yonsei-ro was a bus-only transit mall for years, but that designation was lifted on 1 January 2025 and ordinary traffic now uses it, so do not expect a car-free street except during festivals and events. Start at Sinchon Station (Line 2) and walk north for about ten minutes to Yonsei University's main gate, then carry on into the campus to see Underwood Hall. The street is liveliest in term time and in the evening, when students fill the side alleys. For a quieter detour, Bongwonsa Temple is on the hillside above the Ewha Womans University back gate.",
    checked: '2026-11-13',
  },
  // Seoul Former Russian Legation — https://mediahub.seoul.go.kr/archives/2013481
  "264475": {
    fee: "Free",
    tip: "Only the white three-storey tower of the legation survived the Korean War. It stands in the small Jeongdong Park above Jeongdong-gil and is seen from outside. The best approach is Gojong's Road, a 120-metre path from the Deoksugung stone-wall road to the park, recalling King Gojong's flight to the legation in 1896. The path is closed on Mondays and open 09:00–17:30 from November to February and 09:00–18:00 from March to October. Combine it with Chungdong First Methodist Church and the rest of Jeongdong; City Hall Station (Lines 1 and 2) is a short walk.",
    checked: '2026-11-13',
  },
  // Chungdong First Methodist Church — https://mediahub.seoul.go.kr/archives/2016440
  "264635": {
    fee: "Free",
    tip: "Many visitors photograph the red-brick Bethel Chapel from the courtyard and leave without realising they can often go inside. During opening hours, go to the church's history hall in the grounds and ask a volunteer, who will usually unlock the 1897 chapel and show you round. Avoid Sunday mornings, when services take priority. The church is about 400 metres from City Hall Station (Lines 1 and 2) Exit 10. Jung-gu district also runs resident-guided walks of Jeongdong that include the church (booking required; no walks in July–August or December–February).",
    checked: '2026-11-13',
  },
  // Seoul Seokchon-dong Ancient Tombs — https://mediahub.seoul.go.kr/archives/2003021
  "1747995": {
    hours: "Open 24 hours",
    closed: "Open every day",
    fee: "Free",
    tip: "The tombs sit in an open, lawned park in a residential part of Songpa, with flat paths and benches; a full loop takes 30 to 45 minutes. Seokchon Station (Line 8) Exit 6 is about 400 metres away, and Seokchon Gobun Station (Line 9) is about 500 metres from Exit 3. Lotte World Tower rises behind the stepped stone mounds, and the Songnidan-gil café street starts just outside the park. For background on Baekje before or after, the Hanseong Baekje Museum in Olympic Park has free permanent galleries.",
    checked: '2026-11-13',
  },
  // Bongwonsa Temple — https://thesoulofseoul.net/bongwonsa-temple-and-3000-buddhas/
  "1134541": {
    fee: "Free",
    tip: "Bongwonsa is on the lower slopes of Ansan, uphill from the Sinchon university area, and is much quieter than the big downtown temples. The simplest route is Sinchon Station (Line 2) Exit 3 and then bus 7024, which runs infrequently; you can also walk up about 500 metres from the road beyond Ewha Womans University's back gate. Look for the large Three Thousand Buddhas Hall. If you are in Seoul on 6 June, the temple holds Yeongsanjae, a day-long Buddhist ritual of chanting, music and dance that is on UNESCO's intangible heritage list, and visitors can watch.",
    checked: '2026-11-13',
  },
  // Hwanghakjeong Pavilion — https://mediahub.seoul.go.kr/archives/2014515
  "1909497": {
    closed: "Archery Exhibition Hall: Mondays, 1 January, Seollal and Chuseok",
    fee: "Exhibition hall free; archery experience ₩4,000 for 10 arrows (ages 8 and over)",
    tip: "Hwanghakjeong is still a working archery range used by club members, so stay behind the marked lines while people are shooting. Beside it, the Archery Exhibition Hall run by the Jongno Cultural Foundation explains Korean traditional archery and offers a short have-a-go session; book with the staff in the hall or by phone. It is about ten minutes' walk from Gyeongbokgung Station (Line 3) Exit 1, uphill past Sajik Park. Parking is very limited, so come by subway. The pavilion is at the foot of Inwangsan, so it pairs well with a walk on the mountain.",
    checked: '2026-11-13',
  },
  // Buramsan Mountain — https://mediahub.seoul.go.kr/archives/1185034
  "2357787": {
    hours: "Open 24 hours (some trail sections may close during forest-fire caution periods)",
    closed: "Open every day",
    fee: "Free",
    tip: "A popular approach starts from Sanggye Station (Line 4) Exit 1: walk about ten minutes to the Junggye 4-dong community centre, where the Buramsan Dulle-gil starts, then climb past Hakdoam and Cheonbosa temples. The summit is a bare granite dome, and the final stretch uses wooden stairs and fixed ropes, so wear shoes with good grip and avoid it in rain or ice. You can descend the far side via Bulam Falls and Gyeongsusa temple, then walk about 15 minutes to Danggogae Station (Line 4). Some trail sections may close from 1 November to 15 December, the autumn fire-prevention period.",
    checked: '2026-11-13',
  },
  // Suraksan Mountain — https://mediahub.seoul.go.kr/archives/1290690
  "1253587": {
    hours: "Open 24 hours (some trail sections may close during forest-fire caution periods)",
    closed: "Open every day",
    fee: "Free",
    tip: "Suraksan has three subway trailheads: Suraksan Station (Line 7), Jangam Station (Line 7) and Danggogae Station (Line 4). From Suraksan Station Exit 1 it is about ten minutes on foot to the Byeogun Valley entrance, then roughly 2.5 km to the main peak at about 640 m. The longer traverse from Jangam via Seongnimsa and the Gichabawi ridge to the summit and down to Suraksan Station takes around five hours. Gichabawi is steep slab climbing with ropes, so skip it if you are uneasy on exposed rock. Some sections may close from 1 November to 15 December, the autumn fire-prevention period.",
    checked: '2026-11-13',
  },
  // Namsan Outdoor Botanical Garden — https://mediahub.seoul.go.kr/archives/2018757
  "1751094": {
    closed: "Open every day",
    fee: "Free",
    tip: "The site was redeveloped and reopened on 27 June 2026 as the Namsan Korean Forest Garden, so look for that name on maps and signs. It now has 11 themed gardens over about 30,000 square metres, including a pond garden, a bamboo grove, a moss garden and the Namsan Maru viewpoint. Walking the main gardens takes about an hour. The car park is small, so come by public transport: walk up from Hangangjin Station (Line 6) or take bus 402. Parts of the garden have little shade, so bring water in warm weather.",
    checked: '2026-11-13',
  },
  // Bamseom Island (Ecosystem Conservation Area) — https://mediahub.seoul.go.kr/archives/179819
  "3488858": {
    closed: "Closed to the public",
    tip: "Bamseom is a protected wetland and nobody is allowed onto the island, so plan to watch it from the bridges or the river banks. The closest view is from the pavement of Seogang Bridge, which crosses the island: look upstream at the upper islet and downstream into the willow thickets of the lower one. The Mapo Bridge footway gives a full view of the upper islet, and Yeouido Hangang Park, near Yeouinaru Station (Line 5), looks across from the south bank. Winter is the best season for waterbirds such as cormorants and ducks, so bring binoculars; the bridge decks are windy and cold.",
    checked: '2026-11-13',
  },
  // Changgyeonggung Palace Honghwamun Gate — https://royal.khs.go.kr/ROYAL/contents/R702000000.do?schGroupCode=cgg
  "1991027": {
    hours: "09:00–21:00 (last entry 20:00)",
    closed: "Mondays (if Monday is a public holiday, the next non-holiday day instead)",
    fee: "Ages 19–64 ₩1,000; under 19 and 65+ free; free in hanbok and on Wednesdays",
    tip: "Honghwamun faces east, unlike the south-facing main gates of the other palaces, and is the main entrance to Changgyeonggung. The palace stays open until 21:00, which makes it a cheap, quiet evening visit. After 17:30 from November to January (18:00 in spring and autumn, 18:30 in summer) staff move visitors into the night zone: Honghwamun, Myeongjeongjeon Hall, Tongmyeongjeon, Chundangji pond and the glasshouse. Hyehwa Station (Line 4) Exit 4 is about ten minutes' walk. Changdeokgung can be reached through Hamyangmun Gate inside, but it needs a separate ticket.",
    checked: '2026-11-13',
  },
  // Haeundae Beach — https://www.ktriptips.com/kor/tourspot/126081
  "264155": {
    hours: "Open 24 hours (swimming 09:00–18:00 in season)",
    closed: "Open every day",
    fee: "Free",
    tip: "Swimming is only supervised during the official season, which in 2026 ran from late June to 15 September; outside it you can walk the sand at any hour but lifeguards and the swimming zone are gone. Haeundae Station on Busan Metro Line 2 is roughly a ten-minute walk from the beach along the pedestrianised Gunam-ro plaza. Early morning or a weekday evening is calmest in summer, when daily crowds run into six figures. In the cooler months, walk west to the Dongbaekseom island path or east up to Dalmaji Hill for views back along the bay; allow an hour or two for the beach and one of these.",
    checked: '2026-11-13',
  },
  // 168 Stairs — https://www.ktriptips.com/kor/tourspot/2605916
  "2401023": {
    hours: "Open 24 hours",
    closed: "Open every day",
    fee: "Free",
    tip: "The stairs are part of Choryang Ibagu-gil, a heritage walking route on the hillside above Busan Station, so it is easy to combine the two: start near the station, climb through the lanes and come down by a different path. If the climb is too much, an inclined elevator that replaced the old monorail began running alongside the steps in March 2025, stopping at the Kim Min-bu Observatory halfway up. The observatory is the best place to pause for a view over the port. There is no parking, so come on foot or by metro; allow about an hour for the stairs and the surrounding lanes.",
    checked: '2026-11-13',
  },
  // 40-step Culture & Tourism Theme Street — https://www.ktriptips.com/kor/culture/130663
  "1000428": {
    hours: "Open 24 hours (street)",
    closed: "Open every day",
    fee: "Free",
    tip: "The street is free to walk at any time, but the 40-Step Cultural Center beside the stairway (Donggwang-gil 49), which explains the area's refugee history with photographs and models, keeps its own hours: weekdays 10:00–18:00 and weekends 10:00–17:00, closed Mondays, national holidays, Seollal and Chuseok, with free entry. Plan around those hours if the exhibition is the reason you are coming. Jungang Station on Busan Metro Line 1 is the nearest stop. Allow 45 minutes to an hour for the street and the centre, and pair it with a walk to the 168 Stairs in neighbouring Choryang.",
    checked: '2026-11-13',
  },
  // Seomyeon 1beon-ga (Seomyeon First Street) — https://ktriptips.com/eng/tourspot/1065936
  "1065936": {
    hours: "Open 24 hours (street; shop hours vary)",
    closed: "Open every day",
    fee: "Free",
    tip: "The street is a few minutes' walk from Seomyeon Station, where Busan Metro Lines 1 and 2 meet. The station has a large number of exits and a long underground shopping arcade, so set your map app to the street itself rather than relying on an exit number. It is at its liveliest from early evening into the night, when the bars and restaurants fill up; daytime visits are quiet by comparison. For a calmer contrast, the Jeonpo Cafe Street area, around ten minutes' walk from Exit 6 of Seomyeon Station on Line 1, has small independent cafés in converted workshops.",
    checked: '2026-11-13',
  },
  // Jeonpo Gonggu Street — https://www.busannavi.net/eng/?p=180
  "3035570": {
    hours: "Open 24 hours (street; shop hours vary)",
    closed: "Open every day",
    fee: "Free",
    tip: "The closest stop is Jeonpo Station on Busan Metro Line 2: from Exit 7 the cafe area is about five minutes on foot. From Seomyeon Station on Line 1, use Exit 6 and allow about ten minutes. The cafés and shops are mostly small independent businesses that set their own opening hours and days off, so a mid-afternoon visit is the safest bet, and it is worth checking a particular café's hours before travelling for it. The lanes join up with Jeonpo Cafe Street, so treat them as one area and allow an hour or two to wander.",
    checked: '2026-11-13',
  },
  // Busan Healing Forest — https://www.ktriptips.com/kor/tourspot/2660770
  "3078807": {
    hours: "08:00–17:00",
    closed: "Seollal and Chuseok (the day itself)",
    fee: "Free",
    tip: "The forest is in Cheolma-myeon, Gijang-gun, in the hills north of central Busan, and sits within Pusan National University's research forest. It opened in November 2017. Walking the trails is free and needs no booking, but the guided forest-healing programmes must be reserved in advance through the Busan city integrated reservation website and are run in Korean. The car park takes about 60 cars. Public transport is limited, so check a route in a Korean map app before setting out or call the visitor centre on 051-976-2831. Arrive well before the 17:00 closing time to finish the trail.",
    checked: '2026-11-13',
  },
  // Incheon Chinatown — https://bravo.etoday.co.kr/view/atc_view/9543
  "264513": {
    hours: "Open 24 hours (street; restaurant and museum hours vary)",
    closed: "Open every day",
    fee: "Free",
    tip: "Chinatown begins directly across the road from Incheon Station, the terminus of Seoul Subway Line 1: the ornamental gate is about 50 metres from Exit 1. The Jajangmyeon Museum, in the former Gonghwachun restaurant building, explains the Korean-Chinese black-bean noodle dish and is a five-minute walk from the station. It opens 09:00–18:00 (last entry 17:30) and closes on Mondays, 1 January, Seollal and Chuseok; adults pay ₩1,000. Most labels are in Korean, so a translation app helps. Weekend lunchtimes are very busy. The colourful Songwol-dong Fairy Tale Village is next door, and the Wolmi Sea Train to Wolmido starts nearby.",
    checked: '2026-11-13',
  },
  // Wolmido Island — https://www.ktriptips.com/kor/tourspot/2706344
  "264305": {
    closed: "Open every day",
    fee: "Free",
    tip: "The easiest way to reach the island from Incheon Station is the Wolmi Sea Train, an elevated 6.1 km loop that takes about 40 minutes for a full circuit. You must first board at Wolmi Bada Station, and one re-boarding is allowed the same day at any of its four stations. It runs from 10:00 to 18:00 between November and March, with later closing at weekends from April to October, and does not run on Mondays (or on the next weekday when Monday is a public holiday). Fares were raised in 2024, so ignore older guides quoting ₩8,000. Late afternoon is a good time to walk the seafront promenade for sunset.",
    checked: '2026-11-13',
  },
  // Incheon Bridge — https://incheonbridge.com/eng/company/memorial
  "1002414": {
    fee: "Toll for cars ₩2,000 (no pedestrian access)",
    tip: "The bridge is part of an expressway: you can only cross it by vehicle, and most visitors see it on the airport limousine bus between Incheon Airport and Songdo. The car toll was cut from ₩5,500 to ₩2,000 in December 2025. For a closer look, the Incheon Bridge Memorial Hall on the Yeongjong Island side has exhibitions and a fourth-floor observatory with telescopes. According to the bridge operator it is free, opens 10:00–18:00 from April to October and 10:00–17:00 from November to March, closes on Seollal and Chuseok, and also closes on Mondays from December to March. It is reached by car via Yeongjong IC and the coastal road.",
    checked: '2026-11-13',
  },
  // Yeonan Pier — https://www.ktriptips.com/kor/shopping/132742
  "1733485": {
    tip: "Ferries to the West Sea islands, such as Deokjeokdo and Baengnyeongdo, leave from the Incheon Coastal Passenger Terminal here (Yeonanbudu-ro 70). Sailings are cancelled in poor weather, so check on the day and allow spare time on the return. For visitors without a ferry to catch, the main draw is the Incheon Complex Fish Market, around 700 metres from the terminal. It has about 500 stalls and trades roughly 05:00–21:00, though hours vary by stall; the salted-seafood section closes on the first Tuesday of the month and the dried-fish section on the first and third Wednesdays. Mornings are the liveliest time to visit.",
    checked: '2026-11-13',
  },
  // Wangsan Beach — https://kgnews.co.kr/news/article.html?no=899197
  "1905329": {
    hours: "Open 24 hours",
    closed: "Open every day",
    fee: "Free",
    tip: "Wangsan sits next to Eurwangni Beach on Yeongjongdo, the island that is home to Incheon Airport, and the two are separated by a small hill, so it is easy to visit both. The lifeguarded swimming season is summer only: in 2026 it began on 20 June, together with Eurwangni and Hanagae. Like other West Sea beaches it has a large tidal range, and the water can retreat a long way at low tide, so check the tide if you plan to swim or photograph the sunset over water. The neighbouring Wangsan Marina offers yacht trips. Its closeness to the airport makes it a realistic stop before a late-evening flight if you have a car or taxi.",
    checked: '2026-11-13',
  },
  // Bupyeong Haemultang (Seafood Stew) Street — https://www.ktriptips.com/kor/tourspot/749211
  "1553063": {
    tip: "The street is in Bupyeong-dong, under a kilometre north-east of Bupyeong Station (Seoul Subway Line 1 and Incheon Line 1), so it is easy to reach from Seoul without a car. Haemultang is a stew for sharing, cooked at the table in one large pot with clams, octopus, mussels, prawns and blue crab, and flavoured lightly with water dropwort and bean sprouts. It is best eaten in a group of two or more. Each restaurant's broth is slightly different: some are spicy and others milder. Restaurant hours vary, so go at a normal lunch or dinner time and check opening hours before travelling.",
    checked: '2026-11-13',
  },
  // Jebudo Island — https://www.hscity.go.kr/www/jebudo/BD_selectPassingTime.do
  "823350": {
    hours: "Road access depends on the tide (see tip)",
    closed: "Open every day",
    fee: "Free (public car park ₩1,000 for 5 hours, ₩3,000 all day)",
    tip: "Hwaseong City publishes a day-by-day timetable for the causeway road on its website (search 제부도 통행시간). On many days it is passable around the clock. Around spring tides it closes twice a day for a few hours near high water: on 6–10 November 2026, for example, it was shut for between 1½ and just over 3 hours each afternoon and again overnight. The times come from tidal forecasts, have no legal force and can shift with the weather, so check both your way in and your way out and leave a margin. Never drive onto a flooding road. The Seohaerang marine cable car from Jeongok Port is an alternative: 09:00–19:00 on weekdays and 09:00–20:00 at weekends.",
    checked: '2026-11-13',
  },
  // Jebudo Beach — https://www.hscity.go.kr/www/jebudo/BD_selectPassingTime.do
  "2946814": {
    closed: "Open every day",
    fee: "Free",
    tip: "You can only drive to the beach while the Jebudo causeway road is open, so check Hwaseong City's daily timetable (search 제부도 통행시간) before setting out. On many days the road is open all day, but near spring tides it closes for a few hours around each high tide. The public car park on the island costs ₩1,000 for five hours or ₩3,000 for the whole day. At low tide the sea drops back a long way, exposing mudflats. The beach faces west, so late afternoon is the time for sunset. If the road is closed, the Seohaerang marine cable car from Jeongok Port reaches the island instead.",
    checked: '2026-11-13',
  },
  // Silleuk Temple Resort — https://www.ktriptips.com/kor/tourspot/128926
  "822848": {
    hours: "Silleuksa Temple 08:00–18:00",
    closed: "Open every day",
    fee: "Free",
    tip: "Entry to Silleuksa Temple and parking at the resort car park are both free. The brick pagoda on the riverside rocks faces the Namhangang River, and late afternoon light is kindest for photographs. Since 1 May 2025, the 515-metre Yeoju Namhangang suspension bridge, a pedestrian-only crossing, has linked the resort with Geumeunmorae Riverside Park on the opposite bank, making a pleasant circular walk. Without a car, take the Gyeonggang Line to Yeoju Station, then a local bus; buses are infrequent, so check times in a Korean map app. Allow half a day.",
    checked: '2026-11-13',
  },
  // Yongmunsan Resort — https://www.ktriptips.com/kor/tourspot/126915
  "822791": {
    fee: "Free entry; parking ₩3,000 (small car), ₩1,500 (compact), ₩5,000 (medium/large)",
    tip: "Most visitors come for Yongmunsa Temple and its ginkgo tree, about 1,100 years old and 42 metres tall, which turns gold in late October and early November. Autumn weekends are very busy, so arrive early. Entry is free; only parking is charged, paid on exit. By public transport, take the Gyeongui–Jungang Line to Yongmun Station, then a local bus to the Yongmunsan stop and walk about 30 minutes uphill to the temple. Buses are infrequent, so check the last return bus before you set off. Hours vary between the facilities in the resort. Allow half a day, or a full day if you plan to hike towards the summit.",
    checked: '2026-11-13',
  },
  // Pocheon Idong Galbi Village — https://www.ktriptips.com/eng/tourspot/2041823
  "2041823": {
    tip: "The village is in Idong-myeon in northern Pocheon, close to the Gangwon border, and is realistically a car or tour trip from Seoul. The restaurants line Hwadong-ro around number 2078 and most have their own car parks. The ribs are sold by the portion, usually in marinated (yangnyeom) and plain (saeng) versions, and portions at the long-established houses are large. Prices differ from one restaurant to the next, so check the menu before ordering; rice and noodles are usually extra. Each restaurant sets its own hours and day off. Weekend lunchtimes are the busiest, so go early or on a weekday.",
    checked: '2026-11-13',
  },
  // Saebyeol Oreum Volcanic Cone — https://www.ktriptips.com/kor/tourspot/572973
  "1052215": {
    hours: "Open 24 hours",
    closed: "Open every day",
    fee: "Free",
    tip: "The climb from the car park to the summit takes about 20 minutes on a steep, unshaded path, so avoid the midday heat in summer and bring a layer for the wind on top. October is the best month, when the slopes turn silver with pampas grass; late afternoon light suits photographs. The oreum is also the stage for the Jeju Fire Festival in March. Since 2026 the organisers have dropped the burning of the hillside and replaced it with a digital media-art show projected across the slopes, so do not expect a real fire. Parking at the foot of the hill is free and there are toilets.",
    checked: '2026-11-13',
  },
  // Woljeongri Beach — https://www.ktriptips.com/kor/tourspot/1918639
  "2048244": {
    hours: "Open 24 hours (swimming only in the summer season)",
    closed: "Open every day",
    fee: "Free",
    tip: "Woljeong is one of Jeju's 12 designated beaches, so swimming is supervised only during the official season: in 2026 that ran from 24 June to 6 September, 10:00–19:00, with Woljeong staying open until 20:00 from 15 July to 15 August. Outside that season the beach is fine for walking but not for swimming. Steady waves make it a popular surf spot. The shore is part of Jeju Olle Route 20 (Gimnyeong–Hado), so you can walk the coast west to Gimnyeong Beach. The seafront cafés fill up fast on weekends; come early in the morning for a quieter visit.",
    checked: '2026-11-13',
  },
  // Gimnyeong Seongsegihaebyeon Beach — https://www.ktriptips.com/kor/tourspot/129400
  "778986": {
    hours: "Open 24 hours (swimming only in the summer season)",
    closed: "Open every day",
    fee: "Free",
    tip: "Gimnyeong is one of Jeju's 12 designated beaches, so lifeguards and swimming are limited to the official season (24 June to 6 September in 2026, 10:00–19:00). The sand sits on a broad, flat lava shelf, which keeps the water shallow and clear near shore; the wind turbines along this coast tell you how breezy it can be. Manjanggul lava tube, about ten minutes inland by car, reopened in May 2026 after more than two years of repairs: 09:00–18:00 (last entry 17:00), closed on the first Wednesday of each month, adults ₩4,000. Only a 1 km section is open and it stays around 10°C inside, so bring a jacket even in summer.",
    checked: '2026-11-13',
  },
  // Hwasun Golden Sand Beach — https://www.ktriptips.com/kor/tourspot/126443
  "1872259": {
    hours: "Open 24 hours (swimming only in the summer season)",
    closed: "Open every day",
    fee: "Free (parasol and other rentals charged in season)",
    tip: "Despite the 'golden sand' name, much of the beach is dark volcanic sand. It is one of Jeju's 12 designated swimming beaches; in 2026 the supervised season ran from 24 June to 6 September, 10:00–19:00. In summer an outdoor pool fed by cold spring water is set up right beside the beach, with slides for children, and the water is noticeably colder than the sea. Parking is free. The beach works well as a stop before or after Sanbangsan Mountain and the Yongmeori Coast nearby; note that the Yongmeori walkway is regularly closed at high tide and in rough seas, so check before you plan around it.",
    checked: '2026-11-13',
  },
  // Pyoseon Haevich Beach — https://www.ktriptips.com/kor/tourspot/128794
  "1056500": {
    hours: "Open 24 hours (swimming only in the summer season)",
    closed: "Open every day",
    fee: "Free",
    tip: "The look of this beach depends almost entirely on the tide. At high tide most of the sand is under water and the bay becomes a shallow, round lagoon; at low tide a wide white sandbar appears. Check a tide table and come near low tide if you want to walk across the flats. It is one of Jeju's 12 designated beaches (supervised swimming 24 June to 6 September in 2026, 10:00–19:00). The beach is the end of Jeju Olle Route 3 and the start of Route 4, and there are showers, changing rooms and a small park. Jeju Folk Village sits just behind the beach on the same coast road, so the two pair easily.",
    checked: '2026-11-13',
  },
  // Jeju Yakcheonsa Temple — https://www.ktriptips.com/kor/tourspot/127862
  "1348792": {
    closed: "Open every day",
    fee: "Free",
    tip: "The main hall, Daejeokgwangjeon, completed in 1996, is a concrete building around 30 metres high; inside, a single open space holds a seated Vairocana Buddha about 5 metres tall, so step in rather than only photographing the outside. Visitors are welcome to look around, but keep voices low and avoid photographing people at prayer. The temple runs temple-stay programmes (book in advance through the temple's templestay page; fees are paid by bank transfer, not card). Parking is free. The temple is in Daepo-dong, on the western edge of Seogwipo city, a short drive from the Jungmun resort area.",
    checked: '2026-11-13',
  },
  // Donnaeko Resort (Wonangpokpo Falls) — https://www.ktriptips.com/kor/tourspot/126441
  "264241": {
    hours: "Open 24 hours (closed for safety after heavy rain)",
    closed: "Open every day",
    fee: "Free",
    tip: "The falls are about a 20-minute walk from the entrance, along a roughly 700-metre forest path that ends in steep, narrow steps down into the valley; wear shoes with grip, as the rocks by the pool are slippery. Access may be closed when it rains or the stream rises, so a dry spell is the time to go. The water stays very cold even in August. Locals traditionally bathe here on Baekjung, the 15th day of the seventh lunar month, when it is at its busiest. Free parking, a campsite and cooking area are about 300 metres from the valley entrance, across the road.",
    checked: '2026-11-13',
  },
  // Namwon Keuneong Coast — https://www.ktriptips.com/kor/tourspot/128795
  "1889160": {
    hours: "Open 24 hours",
    closed: "Open every day",
    fee: "Free",
    tip: "The clifftop path runs for about 2 km and is mostly level, so an out-and-back walk takes under an hour at an easy pace. Look for the gap in the tree canopy along the path whose outline resembles the Korean peninsula; it is a popular photo stop, and the shape changes with the season and where you stand. The path is part of Jeju Olle Route 5, which continues west along the coast to Soesokkak, about 13 km in all. The cliffs are exposed, so stay away from the edge in strong wind and skip the walk in typhoon weather, when access can be closed.",
    checked: '2026-11-13',
  },
  // Sarabong Park — https://www.ktriptips.com/kor/tourspot/126454
  "1145250": {
    hours: "Open 24 hours",
    closed: "Open every day",
    fee: "Free",
    tip: "Come in the last hour before sunset: the evening view from here, known as Sabong Nakjo, is counted among the traditional Ten Scenic Views of Jeju. The walk up from the car park is short, and an octagonal pavilion sits on top. Byeoldobong, the next hill to the east, can be added on foot along the connecting ridge path and has a paragliding launch site. The park is close to Jeju Port and the Dongmun Market area, so it fits easily into an afternoon in Jeju City. Parking is limited to around 25 spaces, which fill on clear evenings.",
    checked: '2026-11-13',
  },
  // Hagosudong Beach — https://www.ktriptips.com/kor/tourspot/591798
  "2359127": {
    hours: "Open 24 hours",
    closed: "Open every day",
    tip: "Hagosudong is on Udo, so you need the ferry from Seongsan Port (about 15 minutes each way); boats stop in bad weather, so check before setting out. Rental cars are generally not allowed on Udo (exceptions include visitors staying overnight on the island), so leave the car at Seongsan and get around Udo by bus, rented electric bike or on foot. The beach is about 400 metres long and shallow, which suits children. It is not among the 12 beaches Jeju Province designated for supervised swimming in 2026, so do not count on lifeguards. Showers and toilets are available. On summer nights, the lights of squid boats offshore are worth staying for.",
    checked: '2026-11-13',
  },
  // Gimnyeongsagul Cave [UNESCO World Heritage] — https://www.newsis.com/view/NISX20250622_0003222361
  "778998": {
    closed: "Closed to the public",
    tip: "Gimnyeongsagul is not open for normal visits: it has been closed for years because of frequent rockfalls and to protect the cave formations. The only way in is through special pre-booked programmes run during the World Heritage Festival in Jeju (for example, small guided expeditions in July 2025), which must be reserved in advance through the festival website. For a lava tube you can actually walk through, go to Manjanggul nearby, which reopened in May 2026: 09:00–18:00 (last entry 17:00), closed on the first Wednesday of each month, adults ₩4,000. Only its first 1 km is open, and it is about 10°C inside.",
    checked: '2026-11-13',
  },
  // Sokcho Beach — https://www.ktriptips.com/kor/tourspot/125707
  "264130": {
    hours: "Open 24 hours (swimming only in the summer season)",
    closed: "Open every day",
    fee: "Free",
    tip: "The East Sea swimming season is short: in 2026 Sokcho Beach was officially open from 3 July to 23 August, with night swimming until 21:00 from 21 July to 12 August. Outside those dates you can walk the sand but not swim. Out of season the beach is quiet and makes a good sunrise spot, since it faces due east. Parking is free but the car park only takes about 100 cars, which fill quickly in summer; the express bus terminal is within walking distance. Look out for the photo frames and sculptures along the promenade.",
    checked: '2026-11-13',
  },
  // Seoraksan National Park (Southern Section) — https://www.ktriptips.com/kor/tourspot/125586
  "1758437": {
    hours: "Daecheongbong trail entry 03:00–12:00 (Apr–Oct), 04:00–11:00 (Nov–Mar)",
    closed: "Open every day",
    fee: "Free (parking charged)",
    tip: "Osaek is the shortest and steepest route to Daecheongbong, Seoraksan's summit; start early, as entry to the summit trail is cut off before noon. During the wildfire-prevention periods in spring and autumn (the autumn closure runs from 15 November to 15 December), the high trails to Daecheongbong are closed, while low-level valley walks such as Jujeongol have usually stayed open; check the Korea National Park Service website for current closures. Heullimgol valley works on timed entry, booked in advance through the KNPS reservation site. Parking at Osaek is charged (from ₩4,000 for a car off-peak). The Osaek mineral spring, with its iron-tasting water, is near the start of Jujeongol.",
    checked: '2026-11-13',
  },
  // Anbandegi Village — https://ktriptips.com/eng/tourspot/3060320
  "3060320": {
    tip: "At 1,100 metres, Anbandegi is much colder and windier than Gangneung on the coast, so bring a warm layer even in summer. The village has two lookouts: a sunrise viewpoint and the Meongae Observatory, which is known for night views of the Milky Way on clear, moonless nights. The cabbage fields are working farmland, so stay on the roads and paths. The village asks visitors not to camp, cook, park long-term or leave rubbish, and large vehicles cannot park. Parking is beside the road near the top. Plan to drive, and take care on the narrow mountain road after dark or in snow.",
    checked: '2026-11-13',
  },
  // Bongpyeong 5-day Market — https://www.ktriptips.com/kor/shopping/132549
  "2032431": {
    hours: "Market days: the 2nd, 7th, 12th, 17th, 22nd and 27th of each month (permanent shops open on other days); stall hours vary",
    fee: "Free",
    tip: "Time your visit for a market day (any date ending in 2 or 7); on other days only the permanent shops are open and the street is quiet. Buckwheat is the speciality: try cold buckwheat noodles, buckwheat pancakes, buckwheat crepes filled with kimchi, and buckwheat steamed buns. The market is about a 15-minute walk from the Lee Hyo-seok Literary Hall, so the two make an easy half-day together. In early September the Hyoseok Cultural Festival fills the town (4–13 September in 2026), when the buckwheat fields around Bongpyeong are in white flower and the market is much busier.",
    checked: '2026-11-13',
  },
  // Wonju Jungang Market — https://www.ktriptips.com/kor/shopping/132765
  "2002393": {
    tip: "Opening hours and closing days vary from shop to shop, so go on a weekday daytime or a Saturday rather than late evening. Head upstairs: the second floor, once largely empty, is now the Miro Art Market, a warren of small craft workshops, cafés and eateries run by young makers. On the second weekend of each month it hosts performances, a flea market and hands-on activities. Because Hoengseong, Korea's best-known beef county, is next door, the market also has an alley of butchers and beef restaurants. Parking is available; the nearest is the public car park for the traditional markets.",
    checked: '2026-11-13',
  },
  // Taebaeksan National Park — https://www.ktriptips.com/kor/tourspot/125590
  "791747": {
    closed: "Open every day",
    fee: "Free",
    overview: "Taebaeksan rises in the middle of the Baekdudaegan, the mountain range that forms the spine of the Korean peninsula, and has long been treated as a sacred mountain. On its summit ridge stands Cheonjedan, a stone altar at Yeongbong (1,560 m) used for rites to heaven, built as three platforms. The surrounding area is the source of the Han and Nakdong rivers. Protected as a provincial park for decades, Taebaeksan became a national park in 2016. It is known for old yew trees along the upper slopes, royal azaleas in late spring and snowy landscapes in winter. Danggol Plaza, at the foot of the main trail, has a coal museum, a campsite and a sledging hill, and hosts the Taebaeksan Snow Festival each winter.",
    tip: "The shortest climb starts at the Yuilsa trailhead: a loop up past the yew groves to Cheonjedan and back is about 8 km and takes roughly 4 hours. A popular longer option goes up from Yuilsa and down to Danggol Plaza (about 9 km, 5–5½ hours); arrange a taxi back to your car. Winter is the main season, so bring crampons and warm layers, as the summit is very exposed to wind. The 2026 snow festival ran from 31 January to 8 February at Danggol Plaza. Some trails close during the wildfire-prevention periods in spring and from 15 November to 15 December; check the Korea National Park Service website before you go.",
    checked: '2026-11-13',
  },
  // Yeongwol Donggang River — https://www.ktriptips.com/kor/leisure/131931
  "264626": {
    tip: "The best way to see the Donggang is from a raft. The classic route runs from Munsan through the Eorayeon gorge to Seopse (Geoun Bridge), about 13.5 km and three hours; operators also run a longer full-day trip of around 30 km. Rafting is mainly a summer activity and depends on water levels, so book ahead and confirm by phone. Prices for the standard route have been around ₩35,000 a person but change. Outside rafting season, Eorayeon is the stretch most worth seeing, with sheer cliffs above a deep green pool; plan to drive, and combine it with Yeongwol town.",
    checked: '2026-11-13',
  },
  // Birthplace of Lee Hyo-seok — https://www.ktriptips.com/kor/tourspot/2605276
  "2684275": {
    hours: "May–Sep 09:00–18:30, Oct–Apr 09:00–17:30 (tickets until 30 minutes before closing)",
    closed: "Mondays (Tuesday if Monday is a public holiday); 1 January; Seollal and Chuseok",
    fee: "Adults ₩3,000; combined ticket with Lee Hyo-seok Literary Hall ₩4,500; ages 6 and under and 65 and over free",
    tip: "The thatched house you see is a 2007 reconstruction built from the recollections of village elders; the original birthplace site lies about 600 metres further up in the village and the original house no longer survives. The reconstructed house is inside Hyoseok Dalbit Eondeok, a ticketed literary theme park, so buy the combined ticket if you also want the Literary Hall (combined tickets are sold only until 16:00). Allow two hours for both. The best time is early September, when the buckwheat fields around Bongpyeong bloom during the Hyoseok Cultural Festival. Bongpyeong market is about 15 minutes' walk away.",
    checked: '2026-11-13',
  },
  // Gyeongju Historic Area [UNESCO World Heritage] — https://apis.data.go.kr/B551011/KorService2/detailIntro2 (KTO Korean record 971032)
  "995361": {
    tip: "This is not a single site with one gate but a UNESCO umbrella for five separate districts – Namsan, Wolseong, the Tumuli Park area, Hwangnyongsa and Myeonghwal Mountain Fortress – each with its own opening hours and, in places, its own ticket. Plan by district rather than trying to 'do' the whole listing in a day. The Tumuli Park area (Daereungwon) has been free since May 2023, so it is an easy first stop on arrival. For maps and current hours for the individual sites, the tourist information centre at the bus terminal (054-772-9289) is the most practical starting point.",
    checked: '2026-11-13',
  },
  // Tomb of Queen Seondeok — https://apis.data.go.kr/B551011/KorService2/detailIntro2 (KTO Korean record 126211)
  "804337": {
    hours: "Open 24 hours",
    closed: "Open every day",
    fee: "Free",
    tip: "Unlike the tombs in the town centre, Queen Seondeok's tomb sits on the top of Nangsan, a low hill wrapped in pine forest, so expect a short uphill walk rather than a flat lawn. The clearest route starts at the entrance to the Sacheonwangsa Temple site: pass the stone flagpole supports, follow the fence around the temple site, and the path to the tomb begins there. Continue down the path behind the tomb to reach the Neungjitap pagoda and the rock-carved Buddha triad on Nangsan, which makes a satisfying loop of an hour or so. Wear proper shoes; the forest paths are uneven.",
    checked: '2026-11-13',
  },
  // Geumgwanchong Tomb — https://apis.data.go.kr/B551011/KorService2/detailInfo2 (KTO Korean record 126209)
  "264263": {
    hours: "09:00–18:00 (last entry 17:30)",
    closed: "1 January; Seollal and Chuseok days",
    fee: "Adults ₩3,000; ages 13–18 ₩2,000; children ₩1,500; free for under-7s and over-65s",
    tip: "Geumgwanchong now has an indoor conservation and exhibition space over the excavated tomb, with a reconstruction of the stone-mound, wooden-chamber burial typical of early Silla kings. The Silla Tomb Information Centre, opened in June 2023, stands directly opposite the tomb entrance and is designed as the second half of the visit: it displays a replica of the gold crown that gave the tomb its name, and its lobby windows look out over the mound. Allow about an hour for both. It sits in the Noseo-dong tomb group on the edge of the Daereungwon area, so it combines easily with a walk through the free Tumuli Park.",
    checked: '2026-11-13',
  },
  // Byeongsanseowon Confucian Academy [UNESCO World Heritage] — https://apis.data.go.kr/B551011/KorService2/detailIntro2 (KTO Korean record 126227)
  "264458": {
    hours: "09:00–18:00 (to 17:00 in winter)",
    closed: "Open every day",
    fee: "Free",
    tip: "The point of Byeongsanseowon is the view from Mandaeru, the long open pavilion that frames the Nakdong River and the cliff of Byeongsan opposite, so give yourself time to sit there rather than walking straight through. It is especially worth timing a visit for high summer, when the old crape myrtle trees in the grounds – one is around 390 years old – flower deep pink. Entry and parking are free. The academy lies a few kilometres from Hahoe Village, and the two are commonly visited together; with your own transport, do Hahoe in the morning and Byeongsan in the quieter late afternoon.",
    checked: '2026-11-13',
  },
  // Bongjeongsa Temple [UNESCO World Heritage] — https://www.ktriptips.com/kor/tourspot/126158
  "264144": {
    hours: "09:00–17:00",
    closed: "Open every day",
    fee: "Free",
    tip: "From the old ticket gate it is a walk of about ten minutes up a forest path to the temple, so do not expect to step straight off the bus into the courtyard. Geungnakjeon, the hall repaired in 1363 and among the oldest wooden buildings in Korea, is easy to miss: go round the main hall, Daeungjeon, and look between the Gogeumdang and Hwaeom Gangdang buildings. Then leave the main precinct and climb the few steps to Yeongsanam, the small hermitage beside it, whose enclosed courtyard many visitors prefer to the temple itself. Buses from central Andong take about an hour and are infrequent, so check return times before setting out.",
    checked: '2026-11-13',
  },
  // Jusanji Pond [National Geopark] — https://www.imaeil.com/page/view/2026101607092356634
  "264533": {
    fee: "Free",
    tip: "Jusanji lies inside Juwangsan National Park, so it is not open around the clock: entry times are set by the park, and going in outside them can bring a fine of up to ₩300,000 (in summer you may enter from 04:00). The famous mist forms only on still mornings and usually lifts within one to two hours of sunrise, so arrive at first light. Entry and parking are free, and it is about 1 km from the entrance to the viewing deck. Important: Maeil Shinmun reported in October 2026 that the trail would be fully closed from December 2026 for pipe works – check with the national park office (054-873-0019) before travelling.",
    checked: '2026-11-13',
  },
  // Andong Market Jjimdak Alley — https://apis.data.go.kr/B551011/KorService2/detailCommon2 (KTO Korean record 2611137)
  "2944525": {
    hours: "08:30–22:00 (varies by restaurant)",
    closed: "Open every day",
    tip: "Around 30 jjimdak restaurants are packed into this alley inside Andong's Old Market; prices and recipes are broadly similar, so there is no need to hunt for a particular shop. Jjimdak is served as a shared dish, so it suits two or more people; solo diners may find portions large. Do not overlook the barley-rice (boribap) alley right next door, which has been going for more than 50 years and serves a set of barley rice with seasoned greens and grilled saury – a lighter alternative if you are eating twice in Andong.",
    checked: '2026-11-13',
  },
  // Imcheonggak House — https://mobile.newsis.com/view/NISX20260804_0003736256
  "264449": {
    fee: "Free",
    tip: "Imcheonggak is in the middle of a long restoration project that Andong city plans to finish in 2027, including two reconstructed houses beside the main house, so expect some building work and possible restrictions; the family home can also be closed to visitors for private reasons. A new history and culture hall on the life of independence activist Yi Sang-ryong, who was born here, opened on a temporary basis in August 2026, with formal opening hours announced as 10:00–17:00 in summer and 10:00–16:30 in winter. The railway that once ran in front of the house was removed in 2021, and the seven-storey brick pagoda of the Beopheungsa temple site stands just behind it.",
    checked: '2026-11-13',
  },
  // Guryongpo Fifth-Day Market — https://apis.data.go.kr/B551011/KorService2/detailCommon2 (KTO Korean record 132115)
  "1917325": {
    hours: "Market days are dates ending in 3 or 8: the 3rd, 8th, 13th, 18th, 23rd and 28th of each month",
    tip: "On market days the stalls spill out from the permanent market across the Changjucheon stream area, so a market day is very different from an ordinary visit. Seafood dominates – dried fish, squid and, in winter, gwamegi (half-dried herring or saury), for which Guryongpo is known; the gwamegi season starts around November. Raw-fish restaurants line the inner side of the market if you want to eat what you have just seen. The Japanese House Street, a preserved quarter of colonial-era houses with a small modern history museum (11:00–17:00, closed Mondays), is on the same Guryongpo-gil road and makes a natural pairing.",
    checked: '2026-11-13',
  },
  // Baekdudaegan V-Train — https://apis.data.go.kr/B551011/KorService2/detailCommon2 (KTO Korean record 1923400)
  "2040594": {
    hours: "Usually two round trips a day on operating days: Yeongju–Cheoram and Buncheon–Cheoram; about 1 hour 10 minutes one way through the gorge",
    tip: "The V-Train does not run every day, and sources disagree on which weekdays it rests, so pick your date in the Korail booking calendar, where non-running days are greyed out. Seats go on sale at 07:00 one month before travel and can sell out within minutes for the autumn-foliage and snow seasons. Between Buncheon and Seokpo the train slows to about 30 km/h, and it stops for ten minutes at the roadless stations of Seungbu and Yangwon, where villagers sell snacks and produce. The carriages have no toilets and no air-conditioning; in winter they are heated by a wood stove, so dress for the weather. Buncheon Station doubles as the Santa Village in winter.",
    checked: '2026-11-13',
  },
  // Jindo Mysterious Sea Route — https://apis.data.go.kr/B551011/KorService2/detailCommon2 (KTO Korean record 126433)
  "264282": {
    hours: "Tide-dependent: the 2.8 km path between Hoedong village and Modo island is fully exposed for only about an hour at the largest spring tides, a few days a year; times shift daily (late afternoon during the 2026 festival)",
    tip: "The sea does not part on demand, so build your trip around the published dates rather than turning up on spec. The main event is the Jindo Miracle Sea Road Festival each spring – in 2026 it ran from 17 to 20 April and drew around 90,000 people – when the path between Hoedong and Modo opens and crowds walk out across the seabed. The route stays open for only about an hour before the tide closes it again, so start back in good time. Expect wet, muddy ground underfoot. If you cannot make the dates, the Sea Road experience centre on site explains the phenomenon year-round. Check dates and times with Jindo County tourism (061-540-3407).",
    checked: '2026-11-13',
  },
  // Gurye Seomjingang Cherry Blossom Trail — https://apis.data.go.kr/B551011/KorService2/detailInfo2 (KTO Korean record 2648994)
  "2713053": {
    hours: "Open 24 hours",
    closed: "Open every day",
    fee: "Free",
    tip: "The blossom on this stretch of the Seomjingang usually peaks in late March or early April, and Gurye times its 300-ri Cherry Blossom Festival to match – in 2026 it ran from 28 to 30 March, partly around the Muncheok-myeon community centre on this side of the river. Dates move with the weather each year, so check the forecast flowering date before booking. Because this is a road as much as a walk, weekend traffic at peak bloom is heavy; walking a section on a weekday morning is far more pleasant than queuing in a car. Parking is free. In the same weeks, the red plum at Hwaeomsa and the spring flowers around Gurye make a sensible pairing.",
    checked: '2026-11-13',
  },
  // Gaudo Suspension Bridge — https://apis.data.go.kr/B551011/KorService2/detailCommon2 (KTO Korean record 2514003)
  "3080384": {
    hours: "Open 24 hours",
    closed: "Open every day",
    fee: "Free",
    tip: "There are two bridges: the 438 m Jeodu bridge from the Daegu-myeon side and the 716 m Mangho bridge from the Doam-myeon side, so you can cross on one and leave on the other if transport allows. On the island, the Hamkkehae-gil coastal trail loops 2.5 km and takes about an hour and a half on foot. Both bridges are lit after dark, and sunset followed by the lights is the best time for photographs. The island also has a monorail with its own seasonal hours (in winter, October to February, 09:00–16:30, last tickets 16:00), separate from the free bridges.",
    checked: '2026-11-13',
  },
  // Wando-gun, Cheongsando Island [Slow City] — https://apis.data.go.kr/B551011/KorService2/detailCommon2 (KTO Korean record 126970)
  "264610": {
    hours: "Reached by ferry from Wando Port (about 50 minutes); several sailings a day, roughly 07:00–18:00",
    fee: "Free",
    tip: "Cheongsando is an island to walk, not a single sight: its Slow Road network has 11 courses totalling 42.195 km past terraced 'gudeuljang' rice fields, stone-walled lanes and coastal viewpoints, so pick one or two courses rather than trying to cover it all in a day trip. Spring is the classic season – the Slow Walking Festival runs through April (1–30 April in 2026). The ferry from Wando takes about 50 minutes; departures change with the season and are cancelled in bad weather, so check the timetable the day before and again that morning, and note the last boat back.",
    checked: '2026-11-13',
  },
  // Muwisa Temple — https://apis.data.go.kr/B551011/KorService2/detailIntro2 (KTO Korean record 126357)
  "1729203": {
    hours: "09:00–18:00",
    closed: "Open every day",
    tip: "The reason to come is Geungnakbojeon, the National Treasure hall built in 1430, one of the best surviving examples of early Joseon temple architecture; look closely at its plain, restrained exterior and the bracketing beneath the eaves. The temple also holds the stele of Seongak Daesa and a three-storey stone pagoda from the Goryeo period. In 2025 the hall was being covered with a protective structure and the museum that shows its wall paintings was under construction, so check with the temple (061-432-4974) before you go if seeing the interior paintings matters to you. It sits at the foot of Wolchulsan, so it pairs well with a hike.",
    checked: '2026-11-13',
  },
  // Seosan Gaesimsa Temple — https://www.ktriptips.com/kor/tourspot/125908
  "1919529": {
    hours: "Grounds always open",
    closed: "Open every day",
    tip: "Gaesimsa is at its best in mid to late April, when its rare green-tinged cherry blossom and double-flowered cherries bloom in front of the halls – these flower roughly two weeks after ordinary cherry blossom, so a visit after the main blossom season has passed elsewhere still pays off. Expect crowds on spring weekends. There is a car park near the temple entrance, from which a short forest walk leads up to the halls. Arame-gil, a waymarked walking route, links the temple with the Seosan rock-carved Buddha triad, and Haemi Fortress is in the same part of Seosan if you want a second stop.",
    checked: '2026-11-13',
  },
  // Guinsa Temple (Danyang) — https://www.ktriptips.com/kor/tourspot/127677
  "1634462": {
    hours: "Grounds always open; free shuttle bus from the car park 09:00–17:10",
    closed: "Open every day",
    fee: "Free (parking: cars ₩3,000; compact cars ₩1,500)",
    tip: "Guinsa, headquarters of the Cheontae order, is built up a steep, narrow valley, with dozens of buildings stacked one above another, so the visit is a climb. A free shuttle runs from the lower car park up towards the main gate, but only uphill – you walk back down. The highest building, Daejosajeon, is roughly 900 m above the shuttle drop-off and worth the effort for the view down the valley. The temple serves a free vegetarian lunch to all visitors, usually between 11:30 and 13:30; eat what you take and clear your own tray. Autumn colour in the valley is outstanding.",
    checked: '2026-11-13',
  },
  // Miryang Pyochungsa Temple — https://www.ktriptips.com/kor/tourspot/126174
  "264583": {
    hours: "Grounds always open",
    closed: "Open every day",
    fee: "Free",
    tip: "Pyochungsa is unusual in combining a Buddhist temple with a Confucian-style shrine honouring the warrior monk Samyeong Daesa, who led monk soldiers against the Japanese invasions of the 1590s – look for the shrine buildings within the temple grounds. The temple is also the usual starting point for hikes on Jaeyaksan, including the climb past Cheungcheung and Geumgang waterfalls towards the Sajapyeong highland, so walkers should start early. The public car park is free. By public transport, the Pyochungsa 1 bus runs from Miryang intercity bus terminal to the temple; the ride takes about an hour.",
    checked: '2026-11-13',
  },
  // German Village — https://apis.data.go.kr/B551011/KorService2/detailIntro2 (KTO Korean record 129489)
  "1941105": {
    fee: "Free (Paedok Exhibition Hall: ₩1,000)",
    tip: "The village itself is a hillside of private homes, guesthouses, cafés and German-style restaurants, so there is no entry fee and no fixed opening time, but individual businesses keep their own hours. The small Paedok Exhibition Hall (around ₩1,000, allow about 30 minutes) tells the story of the Korean miners and nurses sent to West Germany in the 1960s and 1970s, which gives the village its meaning. The main annual event is the German Village Beer Festival in October (9–11 October in 2026); entry to the festival grounds is free, with food and beer paid for. Please remember that many of the houses are homes – stay off private gardens.",
    checked: '2026-11-13',
  },
  // Namgyeseowon Confucian Academy [UNESCO World Heritage] — https://www.ktriptips.com/kor/tourspot/129700
  "3079139": {
    hours: "Grounds always open",
    closed: "Open every day",
    fee: "Free",
    tip: "Namgyeseowon is a good place to understand how a Confucian academy was laid out, because it sits on a gentle slope with the lecture hall, students' dormitories and shrine climbing one behind another, and the view opens out from the top towards the stream that gives it its name. Cheonggyeseowon, a smaller academy built for a fellow pupil of the same teacher, stands immediately beside it, so look at both. Entry and parking are free. A Korean-language guide can be booked by phone (055-760-4520); allow 30–45 minutes for the two academies together.",
    checked: '2026-11-13',
  },
  // COEX Artium — https://soompi.com/article/1401012wpp/smtown-coex-artium-announces-closing-date-and-plans-to-open-at-new-location (2026-09 GSC 노출 페이지)
  "1024886": {
    tip: "The overview is out of date: SM Entertainment's SMTOWN complex left the building in 2021, and the theatre now runs as Coexartium Woori Bank Hall, with a programme dominated by K-pop fan meetings, solo concerts and short-run plays rather than long-running musicals. Check what is on before you go and book through NOL Ticket (formerly Interpark Ticket), where many shows are sold exclusively. The venue is inside the COEX complex: from Samseong Station (Line 2), exits 5 and 6 connect directly to COEX. Arrive early, as finding the right entrance through the mall takes time, and pair it with the Starfield Library inside COEX Mall.",
    checked: '2026-11-13',
  },
  // Tteok Museum — https://mediahub.seoul.go.kr/archives/2017164 (2026-09 GSC 노출 페이지)
  "268197": {
    tip: "The museum sits on Donhwamun-ro, about five minutes' walk from Jongno 3-ga Station exit 7 (Lines 1, 3 and 5) towards Changdeokgung Palace, so it slots neatly before or after a palace visit. It is closed on Sundays, which catches out weekend visitors. The galleries take under an hour; the real draw is the tteok (rice cake) making class, which must be booked in advance and runs at 10:30, 14:00 and 16:00 for individuals as well as groups. Afterwards, the Ikseon-dong hanok alleys are a short walk east across the main road.",
    checked: '2026-11-13',
  },
  // Gahoe Museum — https://mediahub.seoul.go.kr/archives/2017733 (2026-09 GSC 노출 페이지)
  "562503": {
    tip: "The museum is a small hanok on Bukchon-ro, roughly 500 metres uphill from Anguk Station exit 2 (Line 3). Last admission is 40 minutes before closing, and hands-on programmes stop taking people an hour before closing, so do not leave it to late afternoon, especially in winter when it closes at 17:00. Docent talks and folk-painting craft sessions are offered. Note that part of Bukchon around Bukchon-ro 11-gil is a residential zone where tourist visits are restricted outside 10:00–17:00, so plan the museum and the hanok lanes for the middle of the day. The Dong-Lim Knot Museum is a few steps away on Bukchon-ro 12-gil.",
    checked: '2026-11-13',
  },
  // Insa-dong Antique Art Street — https://mediahub.seoul.go.kr/archives/1175926 (2026-09 GSC 노출 페이지)
  "273731": {
    tip: "The antique shops are scattered along Insadong-gil and its side lanes rather than gathered in one block; the easiest approach is from Anguk Station exit 6 (Line 3), walking south. Prices are rarely marked, so ask and compare several shops. If you are buying anything genuinely old, be aware that Korean law restricts taking cultural objects made more than 50 years ago out of the country: items are checked by the cultural heritage appraisal offices at airports and ports, and pieces judged to be protected cannot leave without a permit. Ask the dealer about age and paperwork before paying, and allow time at the airport. Weekday mornings are quieter for browsing.",
    checked: '2026-11-13',
  },
  // Triple Street — https://www.airbnb.com/things-to-do/places/16478749 (2026-09 GSC 노출 페이지)
  "2818720": {
    tip: "Triple Street is an open-air mall in Songdo International City, about 750 metres from Technopark Station on Incheon Subway Line 1, so allow roughly an hour and a half each way from central Seoul by subway. It is split into lettered blocks with several basement levels, and store listings give the block and floor (for example B-dong, B3), which saves a lot of wandering. Restaurant and shop hours vary; many open around 11:00 and close about 22:00. Parking is free but gets busy at weekends and on public holidays, so visit on a weekday if you are driving. It works best combined with an afternoon in Songdo rather than as a trip on its own.",
    checked: '2026-11-13',
  },
  // Kukkiwon (World Taekwondo Headquarters) — https://www.gangnam.go.kr/gangnamlife/2026/html/vol374/sub01_05.html (2026-09 GSC 노출 페이지)
  "616931": {
    tip: "From Gangnam Station (Line 2 / Shinbundang Line) take exit 12 and follow the signs uphill along Teheran-ro 7-gil, which is signposted as Kukkiwon-gil; the walk ends at the main gate and the main hall. Kukkiwon is a working headquarters where gradings and competitions take place, so the main hall may be in use; the Taekwondo museum next to the main building is the part most casual visitors can see. Note its lunchtime closure (11:30–13:00) and that it shuts on public holidays. Yeoksam Culture Park beside it is a pleasant short stroll, and the taekwondo-themed sculptures along the street are lit at night.",
    checked: '2026-11-13',
  },
  // Hado Fishing Experience Village — https://www.ktriptips.com/kor/tourspot/2023328 (2026-09 GSC 노출 페이지)
  "3586352": {
    closed: "Experience programmes do not run November–March",
    tip: "The village's activities, such as bamboo-rod fishing, rock-pool foraging, snorkelling and a haenyeo diving taster, run only in the warmer months and are suspended from November to March. Whether a session can go ahead depends on the tide and the weather, so phone to book before you set out rather than turning up. Entry to the village is free; activities are charged separately (around ₩15,000 for fishing or foraging and ₩40,000 for the diving experience at the time of writing). Out of season, the Haenyeo Museum in the same area is the better reason to come (closed Mondays), and the Hado-ri wetland is worth a look for birdwatchers.",
    checked: '2026-11-13',
    override: true,
  },
  // Baengnokdam Lake — https://www.wikitree.co.kr/articles/1162513 (2026-09 GSC 노출 페이지)
  "264591": {
    fee: "Free (advance trail reservation required)",
    tip: "You can only reach the crater rim via the Seongpanak and Gwaneumsa trails, and both need a free advance booking on the Hallasan reservation website (visithalla.jeju.go.kr); bookings open on the first working day of each month and weekends fill quickly. Trails open at 05:00, and from October to March the cut-off times are earlier: entry to the Seongpanak and Gwaneumsa trails closes at 11:30, and everyone must start down from the summit by 13:30. In practice that means starting at dawn. Allow a full day (roughly 8–9 hours return), carry crampons and warm layers in winter, and check the daily closure notices, as snow or wind can shut the trails.",
    checked: '2026-11-13',
    override: true,
  },
  // WATERWORLD JEJU — https://mom-mom.net/travel/places/66a088708925d2355fc6b6b0 (2026-09 GSC 노출 페이지)
  "2025898": {
    tip: "Waterworld Jeju is inside the Jeju World Cup Stadium in Seogwipo, where parking is available. Most of the floor is under about 20 cm of water and some areas will soak you completely, so bring a full change of clothes; there are toilets but no proper changing rooms. Aqua shoes are included with admission (bring your own for children under 36 months), and the floor is slippery barefoot. Raincoats are sold at the ticket office, and there are lockers for bags. Plan on one to two hours. Tickets can be booked in advance through Naver or bought on the day.",
    checked: '2026-11-13',
  },
  // Itaewon Shopping Street — https://mediahub.seoul.go.kr/archives/816567 (2026-09 GSC 노출 페이지)
  "273721": {
    tip: "The main shopping strip runs along Itaewon-ro either side of Itaewon Station (Line 6), with the Hamilton Hotel as the central landmark. The street is known for large clothing and shoe sizes that are hard to find elsewhere in Seoul, and for long-established tailors. Opposite the Hamilton Hotel, Bogwang-ro leads downhill to the antique furniture street. The narrow alley beside the Hamilton Hotel is the site of the October 2022 crowd crush and now carries a memorial; please be respectful there. For cafés, Gyeongridan-gil is up the hill from Noksapyeong Station exit 2.",
    checked: '2026-11-13',
  },
  // e-Sports Hall of Fame — https://www.ktriptips.com/kor/culture/2825248 (2026-09 GSC 노출 페이지)
  "3114591": {
    tip: "The Hall of Fame is on the 11th floor of the S-PLEX Center (Synergium building) in the Digital Media City business district in Sangam-dong, not in a standalone museum. Viewing is restricted on certain days each month when matches are being played or broadcast, so check the calendar on esportshistory.kr before making the trip. Inside are a mock broadcast desk, a play area for esports titles, a VR zone and displays of trophies and players' handprints; an hour is plenty. Audio and foreign-language guidance are available. Digital Media City Station (Line 6, Gyeongui–Jungang Line and AREX) is the nearest interchange.",
    checked: '2026-11-13',
  },
  // Huin-yeoul Coastal Tunnel — https://www.ktriptips.com/kor/tourspot/2606221 (2026-09 GSC 노출 페이지)
  "3002479": {
    hours: "Open 24 hours (lighting 09:00–23:00)",
    fee: "Free",
    tip: "The tunnel is short, so treat it as one stop on a walk through Huinnyeoul Culture Village and along the Jeoryeong Coastal Trail rather than a destination on its own. Many people walk down through the village lanes to the tunnel; allow around an hour for the whole loop. From Nampo Station exit 6 (Busan Line 1), buses towards Yeongdo such as the 7, 71 and 508 stop near the village. The lanes are steep with many steps, so wear sensible shoes, and keep noise down: people live here. Late afternoon gives the best light over the anchored ships. A public car park beside the coastal trail charges by the 10 minutes.",
    checked: '2026-11-13',
    override: true,
  },
  // Dong-Lim Knot Museum — https://www.trazy.com/spot/1580/dong-lim-knot-museum-동림매듭공방 (2026-09 GSC 노출 페이지)
  "562863": {
    tip: "The museum is in a small hanok on Bukchon-ro 12-gil, a few steps from the Gahoe Museum, and the exhibition itself takes only 20–30 minutes. The main reason to come is a maedeup (knot-making) session, such as a bracelet or phone charm, which takes about 20–40 minutes. Book by phone (02-3673-2778) at least two days ahead; classes are taught in Korean, so a Korean speaker helps, and bring cash. Winter sessions finish earlier in the day. It is closed on Mondays, as are several of the neighbouring small Bukchon museums, so pick another day if you want to combine them.",
    checked: '2026-11-13',
  },
  // Jeonju Nanjang — https://www.ktriptips.com/kor/culture/2778059 (2026-09 GSC 노출 페이지)
  "3002012": {
    hours: "Mon–Fri 10:00–19:00; Sat 09:30–19:30; Sun 09:30–19:00 (last entry 1 hour before closing)",
    closed: "Open every day",
    fee: "Adults ₩7,500; teenagers and seniors ₩6,500; children ₩5,500",
    tip: "Jeonju Nanjang is an indoor attraction, which makes it a useful fallback when rain or summer heat makes the Hanok Village streets hard work. It is on Dongmun-gil within the Hanok Village, and the public Hanok Village car park serves it. The 70-plus themed rooms recreate old Korean homes, classrooms, shops and streets, built around a well more than 110 years old, and are designed for photos, so allow 60–90 minutes. Remember entry closes an hour before closing time. Mid-morning on weekdays avoids the school groups and weekend crowds. Groups of ten or more must book ahead on the official website.",
    checked: '2026-11-13',
    override: true,
  },
  // Samseonggung — https://www.wikitree.co.kr/articles/1137971 (2026-09 GSC 노출 페이지)
  "3097960": {
    fee: "Adults ₩8,000; teenagers ₩5,000; children ₩4,000",
    tip: "Samseonggung is high on the slopes of Jirisan above Cheonghak-dong in Hadong, on mountain roads with little public transport, so a car or taxi is the realistic way to get there. The site is a long walk through stone paths and some 1,500 hand-built stone towers and cairns; allow at least two hours. Stay on the marked paths, do not climb or touch the towers, and do not bring in outside food. The stone steps are uneven and slippery after rain, and the ponds are deep, so keep an eye on children. Arrive by early afternoon, as the last admission is well before dusk, especially in winter.",
    checked: '2026-11-13',
    override: true,
  },
  // Dongdaemun Stationery Store Street — https://mediahub.seoul.go.kr/archives/2018452 (2026-09 GSC 노출 페이지)
  "1241248": {
    tip: "The street runs between Dongdaemun Station exit 4 (Line 1), about three minutes' walk, and Dongmyo Station exits 6 and 7 (Lines 1 and 6). It is primarily a wholesale market, so many prices assume quantity, but individual shoppers are served and it is a cheap source of Korean stationery, character goods, party supplies and seasonal decorations. The alleys are narrow and there is no parking, so come by subway. Go Monday to Saturday in daytime; most shops close around 19:00 and many do not open on Sundays. Combine it with the Dongmyo flea market a few minutes' walk away.",
    checked: '2026-11-13',
  },
  // Seochon Village — https://mediahub.seoul.go.kr/archives/2008037 (2026-09 GSC 노출 페이지)
  "2037040": {
    tip: "Start at Gyeongbokgung Station exit 2 (Line 3), which opens straight onto the Sejong Village food street, then walk north up the main road towards Suseong-dong Valley at the foot of Inwangsan. Along the way are Tongin Market and the Park No-soo Art Museum. At Tongin Market you buy brass coins (10 for ₩5,000) on the second floor of the merchants' building in the middle of the market, exchange them for dishes at stalls, then eat in the lunchbox café; coin sales stop at around 16:00, so go for lunch. Allow half a day, and combine it with Gyeongbokgung, which is just east of the station.",
    checked: '2026-11-13',
  },
  // Supsok Hanbang Land — https://www.lguplus.com/korea-sim/kor/pc/support/blog/korea_jjimjilbang_guide (2026-09 GSC 노출 페이지)
  "3110038": {
    hours: "06:30–22:00",
    closed: "Open every day",
    fee: "Charcoal kiln sauna adults ₩16,000; bathhouse only adults ₩10,000",
    tip: "Supsok Hanbang Land is up a hill next to Bongwonsa Temple and is too far from a subway station to walk comfortably. The simple route is green bus 7024 from Seoul Station to its last stop, Bongwonsa; alternatively take a taxi from Sinchon Station. Start in the cooler kilns and work up to the hottest, and buy sweet potatoes or rice-cake sticks at the shop to grill over the charcoal braziers between sessions. There is an extra hourly charge if you stay beyond the standard time, so ask at the desk how long your ticket covers. Allow two to three hours, and pair it with a look around Bongwonsa.",
    checked: '2026-11-13',
    override: true,
  },
  // Haeundae Rodeo Street — https://itwiki.kr/w/%EC%A4%91%EB%8F%99%EC%97%AD(%EB%B6%80%EC%82%B0) (2026-09 GSC 노출 페이지)
  "3098939": {
    tip: "Despite the name, the Rodeo Street is not on the beachfront: it is in the Haeundae new town, about six minutes' walk from Jung-dong Station exit 7 on Busan Line 2. Its draw is permanent discount outlets selling clothing and accessories at lower prices, so expect previous-season stock rather than new collections. It works well as a rainy-day stop combined with Haeundae Beach, Mipo or Dalmaji-gil. For independent cafés and shops instead, Haeridan-gil is four to five minutes from Haeundae Station exit 4, one stop west.",
    checked: '2026-11-13',
  },
  // King Sejong Statue — https://mediahub.seoul.go.kr/archives/2019648 (2026-09 GSC 노출 페이지)
  "1382671": {
    tip: "Walk round to the back of the statue. Stairs there lead down to 'The Story of King Sejong', a free underground exhibition on Hangeul, the king's scientific instruments and his reign, which many visitors walk straight past. It continues through to the basement of the Sejong Center for the Performing Arts and is closed on Mondays. The square itself is open at all hours. Gwanghwamun Station (Line 5) is the nearest stop. Allow about an hour for the statue, the exhibition and the Admiral Yi Sun-sin statue further south. Gyeongbokgung Palace closes off the northern end of the square, so the two fit easily into one morning.",
    checked: '2026-11-13',
  },
  // Doota Mall — https://www.doota-mall.com/en/info/coupon.do (2026-09 GSC 노출 페이지)
  "273757": {
    tip: "Doota is most useful in the evening. It stays open until midnight, long after the street shops close, and Dongdaemun Design Plaza across the road is lit up at night. Visitors on a tourist visa can collect a free coupon book (valid to 31 December 2026) from the 5th-floor information desk by showing their passport. It includes ₩10,000 off purchases over ₩50,000 at most stores, though food outlets, Nike and a few others are excluded. Cafés and restaurants inside keep their own hours. Dongdaemun History & Culture Park Station (Lines 2, 4 and 5) is the closest station. Allow one to two hours.",
    checked: '2026-11-13',
  },
  // Choi Sunu House — http://www.ntculture.or.kr/culturalHeritage/guide/view?id=414&page=1 (2026-09 GSC 노출 페이지)
  "1810712": {
    hours: "April–November: Tuesday–Saturday 10:00–17:00 (last entry 16:30)",
    closed: "Sundays and Mondays; Chuseok day; 1 May; December–March",
    fee: "Free",
    tip: "The house is open only from April to November, Tuesday to Saturday, so check the date before crossing town. It is a small 1930s hanok, and 30–45 minutes is enough. Sit on the wooden veranda facing the back garden, and look for the calligraphy board above the study door, which Choi wrote himself. The National Trust has free docent videos on YouTube in English and several other languages, and they are worth playing on your phone as you go round. Take Line 4 to Hansung University Station, exit 5, then walk 10–15 minutes uphill. There is no car park. Seongbuk-dong has other hanok and small museums close by, so this fits well into a half-day walk.",
    checked: '2026-11-13',
    override: true,
  },
  // Gwangju Chungjang-ro KPOP STAR Street — https://www.ktriptips.com/kor/tourspot/2946224 (2026-09 GSC 노출 페이지)
  "3394295": {
    tip: "This is a stretch of Chungjang-ro, Gwangju's old downtown shopping street, rather than a separate attraction. Allow 20–30 minutes. Fans come for the BTS-themed bench that j-hope (a Gwangju native) visited, and they leave notes beside it. There are also album-jacket murals, handprints and sculptures. It is worth coming after dark, when the entrance lighting and the media walls playing K-pop videos are switched on. It is free and open at all hours. There is no parking on the street, so use a public car park or the metro. The surrounding blocks are full of cosmetics shops, fashion shops and cafés, and the Asia Culture Center is a short walk away.",
    checked: '2026-11-13',
  },
  // Jangsaengpo Whale Watching Cruise — https://www.whalecity.kr/EgovPageLink.do?link=tourship/introduction/traffic (2026-09 GSC 노출 페이지)
  "1835370": {
    hours: "April–October: whale-watching trips (3 hr) mainly 14:00–17:00 (also 10:00–13:00 on some peak-season days); coastal tours (1 hr 30 min) 11:00–12:30 and 14:00–15:30 on set days; evening coastal tours Fridays and Saturdays 18:00–21:00. March and November: Saturday evening coastal tour only (17:00–20:00)",
    fee: "Whale-watching: adults ₩20,000, children ₩10,000; coastal tour: adults ₩15,000, children ₩7,000; under 36 months free",
    tip: "The main season runs from April to October, and off-season sailings are very limited, so check the booking calendar before travelling. Sightings are more often pods of dolphins than great whales. If a whale-watching trip sees nothing, you can choose free entry to the Whale Museum, the old whaling village or the Ulsan warship, or a discount at the Whale Ecology Experience Hall. Bring your passport, as ID is checked before boarding. Be at the pier an hour before departure. Fares are card only, with no cash. From Ulsan Express Bus Terminal, city bus 226 takes about 30 minutes to the Jangsaengpo Whale Museum stop.",
    checked: '2026-11-13',
    override: true,
  },
  // Central City — https://www.ktriptips.com/kor/shopping/132230 (2026-09 GSC 노출 페이지)
  "1238277": {
    hours: "Varies by store",
    tip: "Central City is a complex rather than one mall. It houses the Shinsegae department store, the Famille Station dining floor, a cinema, a hotel and Central City Terminal, and each part keeps its own hours. Its bus terminal is a separate building from the Seoul Express Bus Terminal next door, so check which one your ticket names before setting off with luggage. Express Bus Terminal Station (Lines 3, 7 and 9) connects underground to the GOTO Mall underground arcade. The wholesale flower market on the 3rd floor of the neighbouring terminal opens around midnight and winds down by about 13:00. It is closed on Sundays.",
    checked: '2026-11-13',
    override: true,
  },
  // Korea Job World — https://www.koreajobworld.or.kr/portal.do (2026-09 GSC 노출 페이지)
  "3096883": {
    tip: "Korea Job World is closed on Sundays, the day many families plan to go, and the Skills Experience Center is also closed on Saturdays. The role-play job zones are aimed at Korean school-age children and run in timed sessions. Book them online in advance, or take whatever places are left on the day. The children's and youth halls take different age ranges, and prices differ by hall, so check before you go. Take the Suin-Bundang Line to Sunae (Korea Job World) Station, exit 3, and walk about 800 m. Roads around the site are congested at weekends, so the subway is easier than driving. Allow half a day for a booked session.",
    checked: '2026-11-13',
  },
  // Hanbyeok Tunnel — https://jjan.kr/article/20250818580023 (2026-09 GSC 노출 페이지)
  "2946560": {
    tip: "The tunnel is a former railway tunnel built for the old Jeolla Line during the Japanese colonial period, and it is now a footpath. It sits at the eastern edge of Jeonju Hanok Village, below Hanbyeokdang Pavilion. Five minutes is enough to see the tunnel itself. It works best as the start of the riverside walk beyond it, which follows Jeonjucheon Stream past the Jeonju Natural Ecology Museum and Seungamsa Temple, a quiet alternative to the crowded hanok lanes. The ivy at the entrance is greenest in summer. Jaman Mural Village is about 10 minutes' walk away, so the two pair well.",
    checked: '2026-11-13',
  },
  // Seoul City Wall Museum — https://mediahub.seoul.go.kr/archives/2015733 (2026-09 GSC 노출 페이지)
  "1939723": {
    tip: "Visit the museum before you walk the wall rather than after. The permanent exhibition shows how the 18.6 km wall was built and repaired over six centuries, and the stones you pass afterwards mean a good deal more. Allow about an hour. Entry is free, and the museum is closed on Mondays. Take Line 1 or 4 to Dongdaemun Station, exit 1, then walk about 5 minutes. Heunginjimun Gate is just across the road. The Naksan section of the wall trail climbs from the museum's park to Naksan Park and the Ihwa mural village, and it is best walked in the late afternoon for the city views at dusk.",
    checked: '2026-11-13',
  },
  // Uhwajeong Pavilion — https://travelmapjourney.com/naejangsan-autumn-reservation-route-2026/ (2026-09 GSC 노출 페이지)
  "658438": {
    tip: "Uhwajeong is the pavilion on the pond near the Naejangsan visitor centre and the classic Naejangsan autumn-colour photograph. Peak colour usually falls in late October and early November, and by mid-November most leaves have dropped. In peak season, cars are restricted inside the park and weekend crowds are heavy, so arrive early or come on a weekday. The pond is an easy, flat walk on the way to Naejangsa Temple. The cable car from the visitor-centre area runs to a viewpoint below Yeonjabong, and weekend waits can top an hour. The nearest rail station is Jeongeup (KTX), with local buses or a taxi to the park.",
    checked: '2026-11-13',
  },
  // Little Prince House — https://www.littleprincehouse.kr (2026-09 GSC 노출 페이지)
  "4039469": {
    hours: "09:30–18:30",
    closed: "Open every day",
    tip: "Don't confuse this with the well-known Little Prince and fox statue sitting on a wall above Gamcheon Culture Village. That statue is outdoors and free, while this is a separate paid exhibition. Expect a queue for photos at the statue. The exhibition covers four floors and a rooftop, including a darkened 'In the Dark' room. Allow 40–60 minutes. Tickets are often cheaper online than at the door. Take Busan Metro Line 1 to Toseong Station, exit 6, then a green village bus (Saha 1-1, Seogu 2 or Seogu 2-2) from outside the Pusan National University Hospital cancer centre. Village buses are crowded at weekends.",
    checked: '2026-11-13',
    override: true,
  },
  // Seungjin Toy — https://mediahub.seoul.go.kr/archives/2001468 (2026-09 GSC 노출 페이지)
  "1327391": {
    tip: "Seungjin Toy is the landmark of the Changsin-dong stationery and toy street. Look for the big gorilla and bear figures outside. Around 100 discount toy and stationery shops fill the lanes around it, with prices pitched at local parents and small retailers. It is good for character goods, party supplies and Korean stationery below department-store prices. Weekdays are best, because Sunday hours along the street are shorter. Take Line 1 to Dongdaemun Station, exit 4, or go to Dongmyo Station. Heunginjimun Gate and the Seoul City Wall Museum are a few minutes' walk away, so the two make an easy pairing.",
    checked: '2026-11-13',
  },
  // Dodu-dong Rainbow Coastal Road — https://www.visitjeju.net/u/4Ap (2026-09 GSC 노출 페이지)
  "2949197": {
    tip: "This short stretch of painted sea wall is about ten minutes by car from Jeju Airport, so it makes a good first or last stop on arrival or departure day. Allow 20–30 minutes for photos. There is a car park by the road. From it you can climb Dodubong, a small oreum, where you watch aircraft landing at the airport below. It is also a popular sunset spot. Iho Taewoo Beach, with its red and white horse-shaped lighthouses, is a short drive west, and the three make an easy half-day loop near the airport. The wall is fully exposed to the sea, so expect strong wind in winter.",
    checked: '2026-11-13',
  },
  // E-Land Cruise (Hangang River Ferry Cruise) — https://www.elandcruise.com (2026-09 GSC 노출 페이지)
  "1796840": {
    fee: "Hangang Tour Cruise ₩19,900; Sunset and Starlight cruises ₩25,900; Moonlight Music Cruise ₩32,900 (adult fares listed by the operator)",
    tip: "Most cruises leave from Yeouido Pier and loop back there, so they are round trips rather than a way to travel across Seoul. The daytime Hangang Tour Cruise turns at Seogang Bridge. The Moonlight Music Cruise (19:00) runs as far as Banpo Bridge with live music, and the Starlight Cruise (22:00) is the last sailing of the day. Book online or through Naver, especially for evening sailings at weekends. Take Line 5 to Yeouinaru Station, exit 3, then walk about 10 minutes. If you drive, write your car number on the boarding form for free parking at Yeouido Car Park 1. A separate set of routes runs from Jamsil Pier.",
    checked: '2026-11-13',
    override: true,
  },
  // Hagwi Aewol Coastal Road — https://www.telltrip.com/domestic-travel/aewol-coastal-road-attractions/ (2026-09 GSC 노출 페이지)
  "2823489": {
    tip: "The road runs for about 9 km along Jeju's north-west coast between Hagwi and Aewol. It is best driven or cycled in the late afternoon so that you reach the coast for sunset. Stop at the Gueom-ri stone salt pans, flat rock terraces once used for drying salt and a classic sunset photo spot. Other stops include the Sineom breakwater and the seaside rest areas along the way. Allow an hour by car with stops. The road is also part of Jeju Olle Route 16 (Gonae Port to Gwangnyeong, about 15.7 km and 5–6 hours on foot), so walkers can do a shorter coastal section. It is free, and there are toilets along the way.",
    checked: '2026-11-13',
  },
  // Apgujeong Rodeo Street — https://www.ivisitkorea.com/?p=63429 (2026-09 GSC 노출 페이지)
  "264107": {
    tip: "Rodeo Street is a grid of side streets rather than one road. Boutiques, designer showrooms, cafés and restaurants fill the blocks south of Apgujeong-ro, around Apgujeongrodeo Station on the Suin-Bundang Line, and the Galleria department store stands by the station. Many shops open late in the morning, so come from late morning onwards, or in the evening for restaurants and bars. Weekends are busiest. Allow two to three hours. Cheongdam's luxury flagship stores are a short walk east, Dosan Park lies to the south, and Garosu-gil in Sinsa-dong is to the west, so the whole area can be covered on foot in an afternoon.",
    checked: '2026-11-13',
  },
  // Jungmun Tourist Complex — https://www.ktriptips.com/kor/tourspot/127053 (2026-09 GSC 노출 페이지)
  "264178": {
    tip: "Jungmun is a resort district rather than a single sight, so pick your stops in advance. Jungmun Saekdal Beach, known for surfing, and the coastal walks are free. Daepo Jusangjeolli Cliff, with its hexagonal basalt columns, and Cheonjeyeon Falls each charge a small entry fee. The sights and hotels are spread out, so a car or taxi helps. Without a car, airport limousine bus 600 runs from Jeju Airport past the Jungmun hotels to Seogwipo. Allow a full day to combine the cliffs, the falls and the beach. The beach car park is free outside the July–August swimming season.",
    checked: '2026-11-13',
  },
  // Tongyeong Jungang Market — https://www.pressian.com/pages/articles/5466 (2026-09 GSC 노출 페이지)
  "1886472": {
    tip: "Come in the morning or around lunchtime, when the fish stalls are busiest, as opening hours vary from stall to stall. A local custom is to buy live fish in the market's live-fish alley, have it sliced, then take it to one of the nearby chojang restaurants. These charge for the table setting, sauces and side dishes. Dongpirang mural village climbs the hill directly behind the market, so you can walk down from it into the market. Gangguan harbour, with its turtle-ship replicas, is just in front. Allow about an hour for the market, or half a day with Dongpirang and the harbour.",
    checked: '2026-11-13',
  },
  // Chuam Beach — https://www.telltrip.com/domestic-travel/chuam-beach-candlestick-rock-suspension-bridge/ (2026-09 GSC 노출 페이지)
  "264618": {
    tip: "Chotdaebawi, the candlestick rock, is one of Korea's best-known sunrise views. It appears behind the national anthem on Korean television, so come at dawn and check the sunrise time the night before. A deck path runs from the rock viewpoint past Haeamjeong Pavilion to the 72 m suspension bridge over the sea, opened in 2019, about 200 m away. The bridge has set opening hours, while the beach and the rock viewpoint do not. Allow about an hour for the full loop. Entry is free, and there is a public car park. Donghae Station (KTX) is about 15 minutes away by bus or taxi.",
    checked: '2026-11-13',
  },
  // Sejong National Arboretum — https://sjna.koagi.or.kr (2026-09 GSC 노출 페이지)
  "2944982": {
    fee: "Adults ₩5,000; ages 13–18 ₩4,000; children ₩3,000",
    tip: "In the colder months, start with the Four Seasons Exhibition Greenhouse, with its Mediterranean, tropical and special exhibition houses. It stays green when the outdoor gardens are bare. Allow two to three hours. From November to February the arboretum closes at 17:00, with last entry at 16:00, and it is closed on Mondays. From Osong Station (KTX), take BRT bus B1 or B2 to the Government Complex North stop, then change to bus 221 for the Sejong National Arboretum stop. Visitors claiming a discount or free entry must show ID at the staffed ticket desk.",
    checked: '2026-11-13',
    override: true,
  },
  // ── 2026-12-03 대표 명소 36곳 (C안: 노트 있는 장소만 구글 색인). 작성 에이전트 2 + 독립 검증 2 + 원문 재확인 ──
  // Cheonmachong Tomb — https://xn--ok0b236bp0a.com/place/5641
  "264117": {
    fee: "Daereungwon grounds free; Cheonmachong adults ₩3,000; youth ₩2,000; children ₩1,000",
    tip: "The Daereungwon grounds are free and stay open into the evening, so the tomb park makes a good after-dinner walk; only Cheonmachong, the one tomb you can go inside, charges admission. The main gate is open 09:00–22:00 with last entry at 21:30, while the rear gate and Cheonmachong close at 21:30. From Singyeongju KTX Station, bus 700 stops at the Daereungwon rear gate, about 40 minutes plus a five-minute walk; from the intercity and express bus terminals, buses 11 and 70 take about five minutes, or you can walk in about 15. Allow an hour or so for the grounds and the tomb. Paid parking is at the Daereungwon public car park, and the site is open every day of the year.",
    checked: '2026-12-03',
  },
  // Korean Folk Village — https://www.koreanfolk.co.kr/
  "264121": {
    fee: "Day ticket: adults ₩37,000 weekdays / ₩39,000 weekends; children ₩30,000 / ₩32,000; foreign visitors ₩22,000 with passport (until end of 2026)",
    tip: "Plan on at least half a day, as the village is large and the performances are spread through the day. This month the farmers' music (pungmul) show at house no. 37 is at 11:30 and 16:00 Monday to Thursday, and at 16:00 on Fridays, weekends and holidays. The winter festival runs from 28 November 2026 to 24 January 2027, with lit photo zones after dark and a daily 15:00 event at the old government office. Foreign visitors can buy a ₩22,000 ticket on showing a passport; the offer is listed until the end of 2026. There is no station nearby: from Sanggal Station (Suin–Bundang Line) Exit 3, or Suwon Station Exit 4, take bus 37 or 10-5. Rides open 30 minutes after the park, and re-entry is not allowed.",
    checked: '2026-12-03',
  },
  // Andong Hahoe Village [UNESCO World Heritage] — http://www.hahoe.or.kr/coding/sub5/sub3.asp
  "264148": {
    fee: "Adults ₩5,000; ages 13–18 ₩2,500; ages 7–12 ₩1,500",
    tip: "Buy your ticket at the office by the car park, then take the free shuttle bus to the village entrance; parking and the Hahoe World Mask Museum are also free. From Andong, city bus 210 runs to Hahoe in about 50 minutes (₩1,500 in cash), roughly every hour; check the return times when you arrive, as the last buses leave in the early evening. In winter, last admission is 16:30, so arrive by late morning to give yourself a few unhurried hours. Many houses are still family homes, so keep to the buildings that are open to visitors. Admission is free on 1 January and on the days of Seollal and Chuseok, and the information centre can arrange a heritage interpreter.",
    checked: '2026-12-03',
  },
  // Lotte World — https://biz.sbs.co.kr/amp/article/20000297877
  "264152": {
    fee: "1-day pass: adults ₩67,000; ages 13–18 ₩58,000; children ₩50,000 (After 4: adults ₩55,000)",
    tip: "Lotte World Adventure is mostly indoors, which makes it a reasonable choice on a cold or wet day; the outdoor Magic Island section is the part affected by weather. Some Lotte World Adventure facilities are being renovated from November 2026 to November 2027, so a few rides may be closed. Arrive before opening on weekends and during the Christmas season, when entry and ride queues are longest. Jamsil Station (Lines 2 and 8) Exit 4 is the easiest approach. Prices rose on 1 April 2026; an After 4 ticket, valid from 16:00, costs ₩55,000 for adults, and authorised resellers usually sell cheaper dated tickets to foreign visitors, who must show a passport at the gate. The Christmas projection show on Magic Castle runs until 31 December 2026, and the Magic Pass for priority boarding is sold separately.",
    checked: '2026-12-03',
  },
  // Hallasan Mountain — https://www.fnnews.com/news/202609281104039884
  "264172": {
    fee: "Free (parking charged)",
    tip: "Winter rules apply from 1 October 2026 to 31 March 2027. All trails open at 05:00, but you must pass the trailhead by 11:30 at Seongpanak and Gwaneumsa, 12:00 at Eorimok and Yeongsil and 10:00 at Donnaeko; on the summit routes the 11:30 cut-off also applies at the Jindallaebat and Samgakbong checkpoints, and you must leave the summit by 13:30. Summit hikes via Seongpanak (about 4.5 hours up) or Gwaneumsa need a booking on the Hallasan trail reservation system, which opens each month's slots at 09:00 on the first working day of the previous month; bring the QR code and ID. Crampons are essential after snow, and Seongpanak has no shop. Without a booking, Yeongsil or Eorimok to Witse-oreum gives snow views in about two hours.",
    checked: '2026-12-03',
  },
  // Jeongbangpokpo Falls — https://mom-mom.net/travel/places/6968be64bf68e3999fcaf8ab
  "264181": {
    fee: "Adults ₩2,000; ages 7–24 ₩1,000; under 7 and 65+ free",
    tip: "The falls are reached by a short but steep descent of stairs and rock paths from the ticket office, often wet with spray, so wear shoes with good grip; pushchairs are impractical. The whole visit takes less than an hour. Because Jeongbang closes in the late afternoon, it pairs well with Cheonjiyeon Falls, about five minutes away by car, which had new lighting installed in 2026; its evening opening was suspended after an accident in September 2026, so check whether it is open after dark before you go. The Lee Jung-seop Art Museum and Soesokkak are also close by, making an easy half-day in Seogwipo. From Jeju Airport, limousine bus 600 stops near the falls.",
    checked: '2026-12-03',
  },
  // Woljeongsa Temple & Needle Fir Forest — https://news-wa.com/article/travel/tour-korea/2026/08/12/20260812500018
  "264189": {
    fee: "Free (parking charged)",
    tip: "Admission has been free since May 2023, when cultural heritage fees at national park temples were abolished; you pay only for parking. The fir path runs about 1 km along a flat dirt track from the Iljumun Gate to Geumganggyo Bridge, so start at the gate and walk to the temple. Along the way you pass the preserved trunk of the 'grandfather fir'. Allow about two hours for the path and the temple. For a longer walk, the Seonjae-gil trail follows the valley about 9 km to Sangwonsa; in winter it may be under snow, so check conditions with the Korea National Park Service first. By rail, Jinbu (Odaesan) Station is about 1.5 hours from Seoul by KTX, with local buses and taxis to the temple from Jinbu.",
    checked: '2026-12-03',
  },
  // Suwon Hwaseong Fortress [UNESCO World Heritage] — https://www.swcf.or.kr/?p=65
  "264204": {
    fee: "Fortress walls free; Hwaseong Haenggung adults ₩2,000; ages 13–18 and soldiers ₩1,500; children ₩1,000",
    tip: "The walls are free and open at all hours, including after dark, but Hwaseong Haenggung, the palace inside, is ticketed: ₩2,000 for adults, open 09:00–18:00 with last entry at 17:00. Palace entry is free on the last Wednesday of each month and for visitors wearing hanbok. The palace night openings run only from May to early November, so in winter plan a daytime visit. Climbing to Seojangdae on Paldalsan gives the best overview of the walls. The Hwaseong Eocha tourist tram (₩6,000 for adults) saves some walking. There is a tourist information centre on the plaza outside Suwon Station. Allow half a day for the palace and a long stretch of the wall.",
    checked: '2026-12-03',
  },
  // Bijarim Forest — https://xn--ok0b236bp0a.com/place/12549
  "264224": {
    fee: "Adults ₩3,000; youth and children ₩1,500",
    tip: "Admission is ₩3,000 for adults and ₩1,500 for youths and children, and parking is free; last entry is at 17:00. The forest has two main routes: the Songi-gil, which can be managed with pushchairs and wheelchairs, and the narrower Osol-gil footpath on stony ground. Both pass the joined 'love tree' and the New Millennium tree. Allow an hour to an hour and a half for the full loop. The shade keeps the forest cool, and it is a good choice on a wet day. Bijarim is in Gujwa-eup in the north-east of the island, close to Manjanggul Lava Tube, so the two fit easily into one day.",
    checked: '2026-12-03',
  },
  // Everland — https://mom-mom.net/travel/places/6affbba2531a471bad382c21
  "264235": {
    tip: "Ticket prices vary by date on a seasonal calendar, so check the price for your day on the official site or app; booking a dated ticket in advance through a reseller is usually cheaper than the gate. Download the Everland app before you go, since popular attractions such as Lost Valley and Panda World use its smart-queue system. In winter some outdoor rides may not run, but the Christmas festival continues until 31 December 2026, with a parade and evening fireworks, and the Snow Buster sledging area opens during December. From Gangnam Station, bus 5002 takes about an hour; by rail, take the Everline to Jeondae–Everland Station and change to the free shuttle bus. Allow a full day.",
    checked: '2026-12-03',
  },
  // Manjanggul Lava Tube [National Geopark] — https://www.thetraveler.org/jejus-manjanggul-lava-tube-reopens-after-safety-upgrade/
  "264236": {
    fee: "Adults ₩4,000; youth and children ₩2,000",
    tip: "Manjanggul reopened on 30 May 2026, after a closure that followed a rockfall in December 2023; the open section runs about 1 km from the second entrance to the lava column. It stays cool inside all year (roughly 11-15°C) and is wet and dim, so bring a light jacket and shoes with grip; the floor is uneven despite the new viewing decks and safety works. The walk to the column and back takes around an hour. Last entry is 17:00, and the cave is closed on the first Wednesday of each month. Bus 201 stops at Manjanggul Entrance (Manjanggul-ipgu) on the coast road, which is still a long walk inland from the cave, so a taxi from Gimnyeong is easier. Bijarim Forest is nearby in the same Gujwa area.",
    checked: '2026-12-03',
  },
  // Nami Island — https://namisum.com/276
  "264244": {
    fee: "Adults ₩19,000 (includes return ferry); ages 13–18 and 70+ ₩16,000; 36 months–primary school ₩13,000",
    tip: "Although the island is in Chuncheon, you reach it by ferry from Nami Island Wharf in Gapyeong, Gyeonggi-do; the crossing takes about five minutes and the ticket includes the return trip. The first boat leaves for the island at 08:00 and the last at 21:00 (last boat back 21:05), with sailings every 10–20 minutes from 09:00 to 18:00 and every 30 minutes outside those hours. From Gapyeong Station (ITX-Cheongchun or Gyeongchun Line) the wharf is about 1.5 km away: a 20-minute walk, or five minutes by bus 10-4 or taxi. From December to March, tickets bought after 18:01 or before 08:00 are charged at the reduced ₩13,000 rate, which suits an early or evening visit. A daily direct shuttle bus also runs from central Seoul.",
    checked: '2026-12-03',
  },
  // Seoraksan Gwongeumseong Fortress — https://www.sorakcablecar.co.kr/
  "264248": {
    fee: "Cable car return: adults ₩16,000; 37 months–primary school ₩12,000",
    tip: "The usual way up is the Seorak Cable Car from Sogongwon, about five minutes each way. The operator says there is no walking route back down, so you must ride both ways, and tickets are sold only as returns (adults ₩16,000). There is no advance booking: tickets are sold on the day at the ticket office, and at busy times you may wait for an allotted boarding time. Operating hours change daily with the season and weather and are posted on the operator's website, and strong wind can stop the service. The toilets at the top are waterless, so use the ones at Sogongwon first. If you take the last car up, you will have only about 20 minutes at the top. Sokcho city buses 7 and 7-1 terminate at the Seoraksan car park.",
    checked: '2026-12-03',
  },
  // Gwangalli Beach — https://www.busan.go.kr/eng/beaches/1326145
  "264250": {
    tip: "Gwangan Station on Busan Metro Line 2 is the nearest stop; exits 3 and 5 both lead to the beach. The main reason to come in winter is the free Gwangalli M Drone Light Show, held every Saturday at 19:00 and 21:00 from October to February (20:00 and 22:00 from March to September). Each show lasts about 12 minutes, uses around 1,000 drones and can be watched from anywhere on the sand. Shows may be cancelled or delayed in bad weather, and Suyeong-gu streams them on its YouTube channel. The beachfront has a tourist information centre, toilets and paid parking. Busan city has published the drone schedule only to the end of 2026, so check the 2027 programme before planning around a January Saturday.",
    checked: '2026-12-03',
  },
  // Cheomseongdae Observatory — https://www.gyeongju.go.kr/tour/page.do?mnu_uid=4838
  "264256": {
    fee: "Free",
    tip: "Admission is free, and Gyeongju city directs drivers to the Daereungwon car park next door. The adjoining Daereungwon tomb park is also free to enter, although Cheonmachong tomb inside it charges adults ₩3,000. Floodlights come on after sunset and stay on until 22:00, while the winter closing time is 21:00, so a late-afternoon visit lets you see the tower both in daylight and lit up. Donggung Palace and Wolji Pond is lit on the same schedule and makes a natural second stop for the evening; its ticket office closes at 21:30.",
    checked: '2026-12-03',
  },
  // Gyeongju Bulguksa Temple [UNESCO World Heritage] — https://www.bulguksa.or.kr/bbs/content.php?co_id=application
  "264261": {
    hours: "Open from 09:00; last entry 17:00 (November–January), 17:30 (February and October), 18:00 (March–September)",
    fee: "Free (car parking ₩2,000)",
    tip: "Admission has been free since 4 May 2023, when the revised heritage law ended temple entry fees; car parking costs ₩2,000. Last entry depends on the month: 17:00 from November to January, 17:30 in February and October, and 18:00 from March to September. From central Gyeongju, buses 10 and 11 run from the bus terminal and bus 700 from Gyeongju KTX Station. Seokguram Grotto, listed with Bulguksa as one World Heritage site, is reached on bus 12 from Bulguksa, followed by about a ten-minute walk from its car park; confirm the return bus before you go up, as weather alerts can restrict access to Seokguram. Pets are not allowed.",
    checked: '2026-12-03',
    override: true,
  },
  // Jeonju Hanok Village [Slow City] — https://hanok.jeonju.go.kr/contents/en_place
  "264285": {
    hours: "Village streets open at all times; Gyeonggijeon Shrine closes at 18:00",
    tip: "Start at Gyeonggijeon Shrine, the walled royal portrait shrine at the centre of the village: adults from outside Jeonju pay ₩3,000, and the ticket also covers the Royal Portrait Museum inside. The village site lists free entry on Culture Day, the last Wednesday of the month. Free history tours of the shrine with an English-speaking guide run at 11:00 and 14:00, according to the village's 2026 visitor map. Jeondong Catholic Cathedral opposite is free and open 09:00–17:00 outside mass times. The Hanok Village Tourist Information Centre at 99 Girin-daero is staffed around the clock (063-282-1330, or KakaoTalk channel 전주한옥마을). A repainting project on Gyeonggijeon's main hall was under way in late 2026.",
    checked: '2026-12-03',
  },
  // Deoksugung Palace — https://royal.khs.go.kr/ROYAL/contents/R702000000.do?grpCode=gbg
  "264316": {
    fee: "Adults ₩1,000 (foreign visitors aged 19–64); free for foreign visitors aged 18 and under or 65 and over, visitors in hanbok, and every Wednesday",
    tip: "Deoksugung is the palace to leave until evening: it stays open until 21:00 all year (last entry 20:00). Since August 2026 entry has been free every Wednesday under the expanded Culture Day scheme. City Hall Station is next to the palace: Daehanmun, the main gate, is a short walk from Exit 1 (Line 1) or Exit 12 (Line 2). The royal guard-changing ceremony takes place in front of Daehanmun at 11:00 and 14:00 from Tuesday to Sunday and is free to watch. A rise in palace admission fees once planned for January 2027 had no fixed start date at the October 2026 parliamentary audit, so check the price at the gate.",
    checked: '2026-12-03',
  },
  // Seoul Namsan Park — https://parks.seoul.go.kr/content.do?key=2604300012
  "264320": {
    tip: "Private cars and taxis have been barred from Namsan Park since 2005, and large tour buses since 2021, so the summit is reached on foot, by cable car or by the Namsan circular buses. Hoehyeon Station (Line 4) Exit 4 is about eight minutes' walk from Baekbeom Square; Myeongdong Station Exit 3 or 4 is about ten minutes from the cable car; and bus 01B leaves from Exit 6 of Dongguk University Station (Line 3). For a gentler walk, the park has a 7.5 km ring trail and, since October 2025, the 1.63 km Sky Forest Trail, most of it step-free. N Seoul Tower is open 10:30–22:00 on weekdays and 10:00–23:00 at weekends and on public holidays.",
    checked: '2026-12-03',
  },
  // Gyeongbokgung Palace — https://royal.khs.go.kr/ROYAL/contents/R702000000.do?grpCode=gbg
  "264337": {
    fee: "Adults ₩3,000 (foreign visitors aged 19–64); free for foreign visitors aged 18 and under or 65 and over, and for visitors in hanbok",
    tip: "Gyeongbokgung Station (Line 3) Exit 5 is about two minutes' walk from the palace. Winter hours are short: from November to February the palace closes at 17:00 with last entry at 16:00, so arrive by early afternoon. Free English tours run at 11:00, 13:30 and 15:30 every day except Tuesday, starting in front of the information office inside Heungnyemun Gate and lasting 60–90 minutes; groups of fewer than ten need no booking. Unlike the other palaces, Gyeongbokgung is excluded from the free-Wednesday Culture Day scheme because of crowding concerns. A palace fee rise once planned for January 2027 had no confirmed start date at the October 2026 parliamentary audit; check the price on arrival.",
    checked: '2026-12-03',
  },
  // Changdeokgung Palace Complex [UNESCO World Heritage Site] — https://royal.khs.go.kr/ROYAL/contents/R702000000.do?grpCode=gbg
  "264348": {
    fee: "Palace: adults ₩3,000 (foreign visitors aged 19–64); free for foreign visitors aged 18 and under or 65 and over, visitors in hanbok, and every Wednesday. Secret Garden: extra ₩5,000 (ages 7–18 ₩2,500)",
    tip: "Anguk Station (Line 3) Exit 3 is the usual approach to Donhwamun, the main gate. The Secret Garden can only be visited at fixed entry times, on a separate ticket bought on top of palace admission: half of each session's places go on sale online from 10:00 six days ahead, and the rest on site from 09:00 on the day. Late arrivals are neither admitted nor refunded, and the garden entrance is more than 15 minutes' walk from Geumhomun Gate. English tours of the palace halls run at 10:15 and 13:15, Tuesday to Sunday, without booking. Since October 2026 the palace halls, but not the garden, are free every Wednesday. The Okryucheon area is closed for repairs.",
    checked: '2026-12-03',
  },
  // Donggung Palace and Wolji Pond — https://www.gyeongju.go.kr/tour/page.do?mnu_uid=4838
  "264367": {
    fee: "Adults ₩3,000; youth ₩2,000; children ₩1,000; free for ages 6 and under and 65 and over",
    tip: "This is an evening site: the floodlights come on after sunset and stay on until 22:00, and most people come for the reflections of the rebuilt pavilions in the pond. Ticket sales stop at 21:30, and Gyeongju city warns that if you arrive close to that time the evening crowds may stop you getting in, so aim to arrive around dusk. The site's own car park is free. To see what was found in the pond, including a wooden boat, visit the Wolji Gallery at Gyeongju National Museum, which is free. Cheomseongdae is lit on the same schedule and is easy to combine on the same evening.",
    checked: '2026-12-03',
  },
  // Cheonjiyeonpokpo Falls [UNESCO Global Geopark] — https://eticket.seogwipo.go.kr/contents?bmcode=cheonjiyeon
  "264588": {
    fee: "Adults ₩2,000; ages 7–24 ₩1,000; free for ages 6 and under and 65 and over",
    tip: "From the ticket office near Seogwipo Port, a paved path leads through subtropical woodland in the gorge to the plunge pool; allow about 30 minutes for the walk there and back. The city's e-ticket site lists opening hours of 09:00–22:00, with last entry at 21:20. After a visitor died in a fall into the water while taking photographs in September 2026, Seogwipo city temporarily suspended evening opening and said it would review safety measures, so check before planning a night visit. Jeju residents enter free.",
    checked: '2026-12-03',
  },
  // Gwangjang Market — https://mediahub.seoul.go.kr/archives/2013463
  "273761": {
    tip: "Jongno 5-ga Station (Line 1) Exit 8 is the closest; Euljiro 4-ga Station (Lines 2 and 5) Exit 4 is about 100 m away. The general market (09:00–18:00) and the vintage-clothing arcade (10:00–19:00) close on Sundays, but the food alley opens every day from 09:00 to 23:00, so Sunday works if you only want to eat. South Gate 1 is the entrance facing Cheonggyecheon Stream. Queues for the best-known yukhoe (raw beef) stalls can spill across the narrow lanes, so check that you are joining a queue and not the flow of people walking through.",
    checked: '2026-12-03',
  },
  // Bukchon Hanok Village — https://news.seoul.go.kr/culture/archives/526017
  "561382": {
    tip: "The Bukchon-ro 11-gil area, the most photographed stretch, is a designated red zone: tourists may enter only between 10:00 and 17:00, and since March 2025 sightseeing there outside those hours can bring a ₩100,000 fine. Residents, shop customers, overnight guests and people simply passing through are exempt, but taking photos or lingering counts as tourism. Since early 2026, tour buses with more than 16 seats have been barred from about 2.3 km of Bukchon's main streets. Anguk Station (Line 3) is the nearest stop. A good first stop is the Bukchon Culture Center at 37 Gyedong-gil, a public hanok with free entry and a 40-minute guided hanok programme; it is closed on Mondays.",
    checked: '2026-12-03',
  },
  // Seoul Forest — https://seoulforest.or.kr/info/park-info
  "789696": {
    hours: "[Seoul Forest] Open 24 hr; [Eco Forest] 05:30–21:30; [Insectarium] 11:00–16:00, closed Mondays and Tuesdays; [Butterfly Garden] 11:00–16:00, May–October only; [Visitor centre] 10:00–18:00 (10:00–17:00 November–February)",
    tip: "Seoul Forest Station on the Suin-Bundang Line is the nearest stop; the insectarium is about ten minutes' walk from Exit 4. In winter the most useful indoor stop is the insectarium, a two-storey greenhouse with around 100 tropical plant species, beetles and tortoises. It is free, but the park's own site now lists it as open only 11:00–16:00 and closed on Mondays and Tuesdays. The outdoor butterfly garden opens only from May to October; in the colder months it moves to the insectarium's second floor. The Eco Forest, with its deer enclosure and raised walkway, is open 05:30–21:30; deer feed has not been sold since 2020. The car park has only 211 spaces and stops admitting cars when full, so the park asks visitors to come by public transport.",
    checked: '2026-12-03',
    override: true,
  },
  // BIFF Square — https://www.bsjunggu.go.kr/eng/index.junggu?menuCd=DOM_000001202002005000
  "789805": {
    tip: "Jagalchi Station (Line 1) Exit 7 is a short walk away, and Nampo Station is also close. Look down as you walk: the stretch between the former Buyoung Theatre and Lotte Cinema Daeyoung is paved with copper plates bearing festival winners' handprints. The square is busiest for street food in the evening, and the seed-filled ssiat hotteok stalls often have a queue. Gukje Market adjoins the square and Jagalchi Market is a short walk away, so the three are easily combined. Last winter the nearby Gwangbok-ro streets were lit for the Gwangbok-ro Winter Light Tree Festival (5 December to 22 February, 17:30–22:00); check the 2026–27 dates with Jung-gu.",
    checked: '2026-12-03',
  },
  // Petite France — https://www.korea.kr/news/reporterView.do?newsId=148975534
  "815994": {
    tip: "Petite France shares a hillside with the Italian Village (Pinocchio and Da Vinci) next door, and a government travel report recommends seeing the Italian Village at the top first, then walking down through Petite France. Inside are Little Prince sculptures and exhibition rooms, furnished French house interiors and a small Eiffel Tower. From 7 November to 31 December 2026, children under 13 visiting with their family get in free. Without a car, take the train to Gapyeong Station and then bus 12, which was rerouted in June 2026 to pass Petite France; for the return, bus 30-5 runs to Cheongpyeong Station for trains back towards Seoul.",
    checked: '2026-12-03',
  },
  // Busan Songdo Beach — https://www.busan.go.kr/eng/beaches/1326146
  "1054924": {
    fee: "Beach free; Busan Air Cruise cable car return: adults ₩19,000 (Crystal cabin ₩24,000); children ₩14,000 (Crystal ₩18,000)",
    tip: "Outside the summer swimming season Songdo is a place for a seafront walk rather than a swim, and the beach itself is free. From Jagalchi Station (Line 1) Exit 1, buses 7, 26, 71 and 96 stop at Songdo Beach. The main draw in winter is the Busan Air Cruise cable car, which crosses the bay from the beach to Songdo Sky Park; a return ride costs ₩19,000 for adults, or ₩24,000 in a glass-floored Crystal cabin. In early December it runs 09:00–20:00, with ticket sales closing 30 minutes before the end, and sunset is around 17:10, so a late-afternoon ride gives you daylight one way and the lit-up bay on the return. The Sky Park end has the Sky Harbor observation deck.",
    checked: '2026-12-03',
  },
  // Camellia Hill — https://www.jeju.com/blog/jeju-camellia-spots
  "1624990": {
    fee: "Adults ₩12,000; ages 13–18 and 65+ ₩10,000; ages 37 months–12 ₩9,000",
    tip: "Winter is the main season here: the garden's many camellia varieties flower in turn from late autumn into spring, so early December is a sound choice even when gardens elsewhere on Jeju have little in bloom. From November to February it opens 08:30–18:00 and ticket sales stop at 17:00. The grounds are not lit and December sunsets come before closing time, so aim to arrive by mid-afternoon. Allow between 40 minutes and an hour and a half. The garden is in Andeok-myeon in the south-west of the island; parking is free, and a car or taxi is the simplest way to get there. The greenhouse is a useful fallback on a wet day, and small leashed dogs under 8 kg are allowed.",
    checked: '2026-12-03',
  },
  // Busan Gamcheon Culture Village — https://www.visitbusan.net/v/8CX
  "1998211": {
    fee: "Free (stamp map sold at the information centre)",
    tip: "The alleys are open at all hours, but this is a residential neighbourhood: the village information centre and most shops keep daytime hours (09:00–17:00 from November to February, 09:00–18:00 from March to October), visitors are asked to keep noise down, and drones are not allowed. From Toseong Station (Line 1) Exit 6, take village bus Saha 1-1, Seo-gu 2 or Seo-gu 2-2 to Gamjeong Elementary School, then walk about five minutes. Start at the small museum by the entrance, which explains the village's history, then buy the stamp map at the information centre and follow its route through the alleys. The Little Prince and desert fox figures overlooking the houses are the best-known photo spot. Arriving early in the day is the easiest way to avoid the crowds.",
    checked: '2026-12-03',
  },
  // Camp Greaves DMZ Experience Center — https://www.dmzgondola.com/
  "2376049": {
    hours: "09:00–17:00 (ticket sales end 16:00); gondola 09:00–18:00",
    closed: "Mondays and public holidays",
    fee: "Gondola + Camp Greaves combined ticket: adults ₩13,000 (Crystal cabin ₩16,000); children ₩11,000 (Crystal ₩14,000)",
    tip: "Individual visitors reach Camp Greaves by the Imjingak Peace Gondola, which crosses the Imjin River into the Civilian Control Zone; the road route over Tongil Bridge is only for pre-approved groups of 20 or more. Bring your passport, as you must fill in a security pledge and show ID at the boarding station before you are given a ticket. The gondola runs daily 09:00–18:00, but the camp is open 09:00–17:00, with ticket sales ending at 16:00, and is closed on Mondays and public holidays. A combined gondola and Camp Greaves ticket costs ₩13,000 for adults. Start at Gallery Greaves, the former bowling alley, which holds Korean War material. From Munsan Station a taxi takes about 13 minutes; trains to Imjingang Station run only a few times a day.",
    checked: '2026-12-03',
    override: true,
  },
  // Jagalchi Market — https://way4i.com/jagalchi-fish-market-busan-guide/
  "2382544": {
    tip: "There is no entry ticket; you pay for what you buy or eat. If you want seafood prepared on the spot, agree the weight-based price before buying and ask how it will be cooked and whether there is a separate preparation or service charge. Early morning is the time to watch the stalls set up with fewer people about; late morning to lunch is best for eating but busiest. Jagalchi Station (Line 1) Exit 10 and Nampo Station Exit 2 are both about a five-minute walk. The market is closed on the first and third Tuesdays of the month; Visit Busan also lists the fifth Tuesday, so check before any Tuesday visit. Cards are widely accepted but some stalls prefer cash. The Nampo-dong shopping streets next door make it easy to fill a half-day.",
    checked: '2026-12-03',
  },
  // Huinnyeoul Culture Village — https://www.visitbusan.net/en/index.do?menuCd=DOM_000000301001001000&uc_seq=255&lang_cd=en
  "2835497": {
    tip: "Take Busan Metro Line 1 to Nampo Station, leave by Exit 6 and change to bus 7, 71 or 508 for the Baengnyeonsa Temple stop in Yeongseon-dong. The village is free and open every day, but these are lived-in homes and Busan asks visitors to respect residents, so keep voices down in the alleys. Fourteen lanes run between the main path and the sea, and the far end of the village links to the Jeoryeong Coastal Trail below, where the 70 m Huinnyeoul Coastal Tunnel, lit in colour, is a popular photo stop. A wall at the village entrance carries lines from the film The Attorney. There is paid parking at the entrance to the coastal trail.",
    checked: '2026-12-03',
  },
  // Ikseon-dong Hanok Street — https://mediahub.seoul.go.kr/archives/2019534
  "2943972": {
    tip: "Jongno 3-ga Station Exit 4 (Lines 1, 3 and 5) is about 120 m from the alleys. The lanes are narrow and busy; daylight is better for the tiled roofs and timber, while after sunset the shop lights take over and the crowds grow. Most of the hanok now house cafés, restaurants and small shops, each with its own hours. Time Out ranked the Jongno 3-ga area first in its 2026 list of the world's coolest neighbourhoods, and Seoul city suggests a route that links Ikseon-dong with Seosulla-gil along the west wall of Jongmyo Shrine, the Nagwon musical instrument arcade (Exit 5) and, after dark, the street-tent bars near the station.",
    checked: '2026-12-03',
  },
  // Insadong Cultural Street — https://mediahub.seoul.go.kr/archives/2019402
  "3075115": {
    tip: "Anguk Station (Line 3) Exit 6 brings you out at the northern end, near the Buk-Insadong Tourist Information Centre (10:00–18:00) and Ssamziegil, the spiral shopping arcade (10:30–20:30). The side alleys, with craft shops, galleries, second-hand bookshops and teahouses, reward more time than the main street. At the southern end, near Jonggak Station (Line 1), the Insa City Ruins Exhibition Hall opened in July 2026 in a basement at 18 Jongno 11-gil. It shows a Joseon-era back alley excavated in 2020–21 and preserved in place, with more than 400 early metal printing types found on the site. Entry and guided talks (11:00, 14:00 and 16:00) are free; it is closed on Mondays.",
    checked: '2026-12-03',
  },
};
