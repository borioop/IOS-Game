# Asia (stage 4) — verification of REAL.md and of the plan line-ups

Date of check: 2 Jan 2027. Game start: season 2027 (South Korea, China) / 2026–27 (Japan, Saudi Arabia, Australia, India).
Companion data: `sklady2027.json` (same folder) — `{country:{level:[{club, town, stadium, capacity, kit_primary, kit_primary_fotmob, kit_body_wikipedia, kit_secondary, stadium_fotmob, capacity_fotmob, town_fotmob, last_season, current_pos_fotmob, sources, game_club (= plan club paired by town), game{p,seats,a,b}}]}}`.

## How facts were checked

- **[O] official page read in full**: jleague.jp standings J1/J2/J3 2026/27 (updated 19 Dec 2026); kfa.or.kr K3 and K4 2026 pages (final tables); AFC slot-allocation PDF 2027/28 (assets.the-afc.com); eliteserien.no / obos-ligaen.no (used in the Europe file).
- **[W] Wikipedia full page** (season article, local language where it is the fuller one: ar for Saudi levels 2–3, ko for Korea).
- **[F] FotMob** league tables and team pages (venue, city, capacity, team colour) — independent second source.
- A fact is marked **verified** only with [O] or with two independent sources ([W]+[F]); otherwise **single source**.
- Not reachable in a usable form (JavaScript-only or refused): kleague.com tables, spl.com.sa, thecfa.cn club lists, aleagues.com.au club page, flashscore, onefootball league pages, transfermarkt, fbref, sofascore. Nothing in this file rests on them.
- Kit colours: FotMob "team colour" is the primary; it never reports white, so white-shirt clubs are checked against the Wikipedia kit only when that kit is drawn without a pattern. Colour findings are therefore weaker than town/capacity findings.
- Strength order: plan strength `p` ranked against the real final position of the last finished season (level, place); only large rank gaps are listed.

## Summary of differences against the plan (kraje/*.json)

| Country | wrong towns | capacity | shirt colour wrong | colour = plan's secondary | strength outliers |
|---|---|---|---|---|---|
| Japan | 0 | 6 | 2 | 1 | 12 |
| South Korea | 1 | 3 | 4 | 0 | 1 |
| Saudi Arabia | 0 | 11 | 7 | 2 | 6 |
| China | 14 | 12 | 7 | 3 | 1 |
| Australia | 0 | 3 | 0 | 3 | 0 |
| India | 6 | 7 | 4 | 4 | 4 |

Key line-up findings:
- **Japan**: 60 of 60 towns correct at all three levels **[O]** (jleague.jp) + [W] + [F].
- **South Korea**: level 1 (14) correct. Level 2 (14): **remove Paju** (Paju Frontier's licence revoked 30 Dec 2026 — [W] only, citing Yonhap), **add Ansan** (Ansan Greeners stay in the league). The army club (Sangmu FC) is relegated to level 2, is run by the league and **has no home ground in 2027** (all matches away) — the plan keeps it as "Gimcheon". Arithmetic cross-check with FotMob's 2026 table (17 clubs − 3 promoted − Paju + Sangmu = 14) holds. Level 3: the plan's 14 towns equal the official 2026 K3 table **[O]**; the 2027 list is not published.
- **Saudi Arabia**: levels 1, 2 and both level-3 groups: all towns correct ([W] ar/en; level 1 also [F]).
- **China** (the plan holds the 2026 line-up): level 1 remove Qingdao (second club) and Wuhan, add Guangzhou and Nantong; level 2 remove Guangzhou, Nantong, Dingnan, Meizhou, Foshan, add Wuhan, Qingdao, a second Dalian club, Jinan B (Shandong Taishan B) and Guiyang; level 3: seven towns change (see below). Relegation/promotion between levels 1–2 confirmed by FotMob's final 2026 tables; level-3 changes [W] only.
- **Australia**: level 1 (12) and the 16 Championship clubs of 2026 correct ([W]; level 1 also [F]). The 2027 Championship qualifiers are unknown. Level 3 (trimmed state leagues): spot check on the 2026 NSW, Victoria and Tasmania pages — `Hornsby` and `Mount Druitt` have **no club in the 2026 NSW top division**; `Moorabbin` stands for a Bentleigh/Cheltenham club; other plan names of those three states are present. Queensland, WA, SA, Northern NSW and ACT were not checked.
- **India**: level 1 — **Jamshedpur is not in the league** (its licence went to Churchill Brothers, Margao); the 14th licence is Diamond Harbour, barred and counted last. Level 2 (IFL) started with 11 clubs; **Mohammedan withdrew on 1 Dec 2026** (results annulled) → 10 active; Aizawl FC's place is now Nagaland United (Chümoukedima, the plan says Dimapur); Real Kashmir (Srinagar) is in the league (deliberately left out by the plan); **there is no Delhi club at level 2** (the plan has one; Wikipedia and FotMob agree on the 11 clubs) and Diamond Harbour belongs to level 1's licence list this season; Dempo are listed in Margao, Samaleswari play in Rourkela. Level 3 (I-League 2, 1 Feb–11 Apr 2027) has **9 real clubs**; the plan's Imphal, Tirur and Ahmedabad are invented filler.

## REAL.md format claims — result of the check on full pages

| # | REAL.md claim | Result | Source |
|---|---|---|---|
| 1.2 | J2: top 2 up, 3rd–6th play-off, bottom 3 down | confirmed (colour key of the 2026–27 table); play-off rule sheet for 2026/27 still not found | [W] 2026–27 J2 League |
| 1.3 | J3 relegation [NC] | **resolved**: up to two down; JFL champion with licence goes up directly and J3 20th goes down; JFL runner-up with licence plays a two-leg tie against J3 19th (or 20th) | [W] 2026–27 J3 League (single source) |
| 1.4 | Emperor's Cup 2026–27 | confirmed and completed: 88 teams, 19 Aug 2026 – 1 Jan 2027, final at the National Stadium, **Kashima beat Gamba Osaka on penalties**; Kashima take the ACL Two place | [W] |
| 1.5 | League Cup final "8 May 2027" [1] | confirmed by a second source: dates 2 Sep – 8 May, final single match in Tokyo; QF and SF two legs | [W] 2026–27 J.League Cup |
| 1.5 | Super cup in Jan 2027 [NC] | still not confirmed | – |
| 1.6 | Japan 2027/28: 3 direct + 2 indirect Elite + 1 second cup | **verified [O]** (AFC PDF). Which league places fill them: still open. Note: for 2026/27 Wikipedia's table shows 4 + 1 for Japan, not 3 + 2 (five clubs in the league stage either way) | [O], [W] |
| 2.1 | K League 1 2027: 14 clubs, 39 matches | confirmed (27 Feb – 5 Dec 2027; foreigners: unlimited registration, 5 in the match squad) | [W] en + ko |
| 2.1/2.2 | K1–K2 promotion/relegation 2027 [NC] | **still open**: ko.wikipedia states the width was "not decided as of October 2026". en.wikipedia's 2027 K League 2 page gives champion up, runner-up v K1 13th, 3rd–6th play-offs — unsourced. Sangmu cannot be promoted | [W] |
| 2.2 | K League 2 2027 format [NC] | 14 clubs; with 13–14 clubs 36 or 39 matches per club (triple round robin = 39) | [W] ko (single source) |
| 2.3 | "Jeonbuk B won K4 2026 and is promoted to K3" [1] | **false**. Jeonbuk's B team already played in K3 in 2026 and finished **last (14th)**; K4 2026 was won by **Jinju Citizen**, Jincheon HR second | **[O]** kfa.or.kr K3/K4 2026 tables |
| 2.3 | K3 2027 line-up | not published; 2026 final order in sklady2027.json | [O] for 2026 |
| 2.4 | Korea Cup 2026–27 (summer–spring) | confirmed: first summer–spring edition, second draw in 2027 for QF–final; winner to the Elite if top four of K League 1, else second cup. Exact 2027 dates not on the page | [W] |
| 3.1 | Saudi L1: 18 clubs, 13 Aug 2026 – 29 May 2027; foreigners 10 registered (8 + 2 aged ≤21), 8 per league match | confirmed | [W] |
| 3.2 | Saudi L2: top 2 up + play-off 3rd–6th, bottom 3 down | confirmed (2025–26 play-off: single semi-finals and final, Diriyah won); promoted/relegated clubs as in REAL.md | [W] en + ar |
| 3.3 | Saudi L3 play-off path [NC] | 2025–26: group winners up, the two runners-up play a two-leg tie for the third place (Hajer 4–3 Al-Ain). 2026–27 text (ar): "first and second of each group go to the semi-finals that decide the champion and the three promoted" — **two versions, still open** | [W] |
| 3.4 | King's Cup round of 32 "21–24 Sep; 16–19 Aug is only the publication date" | **contradicted**: the full page lists the 16 round-of-32 matches with attendances on **16–19 Aug 2026**; 32 teams = 18 + 14 | [W] (single source; REAL.md cited two) |
| 3.5 | Super Cup Dec 2026 in Kuwait, four clubs | confirmed (semi-finals 19 and 20 Dec, final 23 Dec) | [W] |
| 4.x | CSL 2027 | 16 clubs, 26 Feb – 23 Oct 2027; 2026 champions Dalian Yingbo (first title) | [W], [F] for 2026 table |
| 4.2 | China L2 2026: Dingnan v Guiyang result [NC] | **resolved**: Guiyang won and are in League One 2027; Dingnan relegated | [W] |
| 4.2 | China L2 2027 relegation | League One goes to 18 clubs in 2028: in 2027 only the last club goes down directly, the 15th plays the 4th of League Two ("1.5 down", matching "3.5 up" from below) | [W] (single source) |
| 4.4 | Chinese FA Cup 2026 | 80 teams, 14 Mar – 6 Dec 2026, **Shanghai Port beat Yunnan Yukun**; winner to the Elite 2027–28 | [W] |
| 4.5 | China 2027/28: "2 direct + 1 indirect Elite, no second-cup slot" | **wrong**: AFC table gives China **2 direct Elite + 1 direct second-cup slot**, no indirect Elite slot. A third club in the second cup (Chengdu) is therefore consistent | **[O]** |
| 5.1 | A-League 2026–27: 12 clubs, 16 Oct 2026 – grand final 5/6 Jun 2027; finals top six | confirmed | [W], [F] |
| 5.1 | Salary cap figure [NC] | not checked further — still open | – |
| 5.2 | Australian Championship 2026 | confirmed: four groups, six matches, knock-out; Preston 3–1 South Melbourne, 20,933 | [W] |
| 5.4 | Australia Cup 2026 | confirmed: 777 clubs, 32 in the main draw, NZ clubs excluded, South Melbourne beat Melbourne Victory, final 10 Oct | [W] |
| 5.5 | Australia 2027/28: 1 + 1 + 1 "[1] unofficial copy" | **verified [O]** | AFC PDF |
| 6.1 | ISL "Margao route" [NC] | **resolved**: Churchill Brothers took over Jamshedpur's licence | [W] |
| 6.1 | ISL relegation 2026–27 [NC] | AIFF told the clubs on 2 Sep 2026 that relegation still applies; Diamond Harbour is already listed as relegated. Whether a playing club also goes down is not spelled out | [W] (single source) |
| 6.1 | ISL dates | 10 Oct 2026 – 8 May 2027 confirmed | [W] |
| 6.2 | IFL: 11 clubs, one withdrawal [1] | confirmed: Mohammedan withdrew 1 Dec 2026, results annulled → 10 | [W] |
| 6.3 | I-League 2 2026–27 "not found" | **found**: 1 Feb – 11 Apr 2027, 9 clubs, top two up, last down | [W] |
| 6.4 | Durand Cup 2026 winner unknown | **East Bengal** beat Mohun Bagan (17th title), 25 Jul – 23 Aug | [W] |
| 6.4 | Federation Cup 20 Apr – 10 May 2027 [NC] | not confirmed | – |
| 6.5 | India 2027/28: one indirect slot in the third cup | **verified [O]** | AFC PDF |
| 7.1 | Elite 2026/27: 32 clubs, 8 matchdays, finals in Saudi Arabia | confirmed; exact dates: MD1 14–16 Sep, MD2 12–14 Oct, MD3 26–28 Oct, MD4 2–4 Nov, MD5 23–25 Nov, MD6 7–8 Dec (West) / 1–2 Dec (East), MD7 8–10 Feb, MD8 15–17 Feb, round of 16 1–16 Mar (West) / 9–17 Mar (East), quarter- and semi-finals 23–30 Apr, **final 1 May 2027** | [W] |
| 7.1 | Slot table 2027/28 | Saudi Arabia 3/2/1, Japan 3/2/1, South Korea 3/1/1, Australia 1/1/1, India third cup indirect 1 — **all verified [O]**; **China corrected to 2/0/1**; Thailand's second-cup slot is direct (3/0/1), UAE 3/1/1, Iran 3/0/1, Qatar 2/0/1, Uzbekistan 1/1/1, Jordan 1/0/1, Iraq 0/1/1, Malaysia 1/0/1, Singapore 0/1/1 | **[O]** |
| 7.1 | Extra play-off round from 2027/28 [NC] | not confirmed | – |
| 7.2 | Second cup 2026/27 dates | confirmed, with detail: round of 16 9–10 & 16–17 Feb (West), 10–11 & 17–18 Feb (East); quarter-finals 2–3 & 16–17 Mar (West), 10–11 & 17–18 Mar (East); semi-finals 6 & 13 Apr (West), 7 & 14 Apr (East); final 15 May 2027; venue not given | [W] |
| 7.3 | Third cup 2026/27 | groups at single venues 17–24 Oct 2026, quarter-finals March, semi-finals April, final 8 May 2027; winner goes to the second cup's group stage | [W] |

## Still not verified (after this pass)

- K League 1/2 promotion-relegation for the end of 2027; K3 line-up 2027 (and whether Jinju Citizen go up / Jeonbuk B go down); Korean and Japanese super cups 2027; Korea Cup 2027 dates and final venue.
- Saudi level-3 promotion path for 2026–27; King's Cup dates after the round of 32.
- China: 2027 League Two zones (not drawn); FA Cup/Super Cup 2027 dates and venues; all level-3 club moves rest on Wikipedia only.
- Australia: 2027 Championship field; salary cap; level-3 lists for five of eight states.
- India: Federation/Super Cup 2026–27; venue of the ISL final; relegation of a playing club.
- Official league sites of Korea, Saudi Arabia, China, Australia and India could not be read by machine; their line-ups rest on Wikipedia plus FotMob (level 1), Wikipedia only below.

## Line-ups, capacities, colours and strength — league by league

Note: the hint "the real club is now in level/group X" is matched by town name only; where a town has several clubs (Guangzhou, Dalian, Shanghai) read it together with the summary above.

## Japan (JP)

### Level 1 — real 20 clubs, plan 20 — **wrong towns: 0**
Sources: en.wikipedia.org: 2026 27 J1 League; FotMob league table, season 2026/2027 (second source: 20 of 20 clubs found there)
- Capacity off by more than 20% and 1,500 seats (1): Mito Bairin = Mito HollyHock: real 17034 (Wikipedia) / 22002 (FotMob), plan 10152 [sources disagree]
- Strength order vs final position in the last finished season (level, place; Wikipedia final tables): rank correlation 0.78; outliers (real rank → plan rank): Tokyo Hanabi = FC Tokyo 11→2; Kyoto Nishijin = Kyoto Sanga 3→10; Fukuoka Yatai = Avispa Fukuoka 12→19; Yokohama Akarenga = Yokohama F. Marinos 15→9

### Level 2 — real 20 clubs, plan 20 — **wrong towns: 0**
Sources: en.wikipedia.org: 2026 27 J2 League; FotMob league table, season 2026/2027 (second source: 20 of 20 clubs found there)
- Main shirt colour matches neither plan colour (1): Fujieda Shincha = Fujieda MYFC: real #89347D (red), plan #6B2C91/#2EA84A
- Strength order vs final position in the last finished season (level, place; Wikipedia final tables): rank correlation 0.75; outliers (real rank → plan rank): Sapporo Tokeidai = Hokkaido Consadole Sapporo 12→4; Toyama Hotaruika = Kataller Toyama 17→10; Shonan Shirasu = Shonan Bellmare 2→9; Iwaki Mehikari = Iwaki FC 9→15; Yokohama Bashamichi = Yokohama FC 1→7

### Level 3 — real 20 clubs, plan 20 — **wrong towns: 0**
Sources: en.wikipedia.org: 2026 27 J3 League; FotMob league table, season 2026/2027 (second source: 20 of 20 clubs found there)
- Capacity off by more than 20% and 1,500 seats (5): Fukushima Momo = Fukushima United: real 15454 (Wikipedia) / 21000 (FotMob), plan 6464 [sources disagree]; Tottori Sakyu = Gainare Tottori: real 16033 (Wikipedia) / 16033 (FotMob), plan 11999 [two sources]; Kagoshima Kiriko = Kagoshima United: real 19934 (Wikipedia) / 19934 (FotMob), plan 12606 [two sources]; Marugame Uchiwa = Kamatamare Sanuki: real 30099 (Wikipedia) / 30099 (FotMob), plan 22338 [two sources]; Sagamihara Odako = SC Sagamihara: real 6291 (Wikipedia) / 15300 (FotMob), plan 11808 [sources disagree]
- Main shirt colour matches neither plan colour (1): Matsumoto Temari = Matsumoto Yamaga: real #004018 (black), plan #007A3D/#FFFFFF
- Real main colour is the plan's secondary colour (1; often striped kits — low priority): Kitakyushu Hagane (Giravanz Kitakyushu #EC1B23)
- Strength order vs final position in the last finished season (level, place; Wikipedia final tables): rank correlation 0.75; outliers (real rank → plan rank): Sagamihara Odako = SC Sagamihara 12→3; Fukushima Momo = Fukushima United 10→18; Matsumoto Temari = Matsumoto Yamaga 15→7
- Not checkable: capacity for 0 clubs, colour for 1 clubs (no data in either source).

## South Korea (KR)

### Level 1 — real 14 clubs, plan 14 — **wrong towns: 0**
Sources: en.wikipedia.org: 2027 K League 1; FotMob league table, season 2026 — previous season, used for club data and the promotion/relegation check only (second source: 11 of 14 clubs found there)
- Strength order vs final position in the last finished season (level, place; Wikipedia final tables): rank correlation 0.94; no large outliers
- Not checkable: capacity for 0 clubs, colour for 2 clubs (no data in either source).

### Level 2 — real 14 clubs, plan 14 — **wrong towns: 1**
Sources: en.wikipedia.org: 2027 K League 2; FotMob league table, season 2026 — previous season, used for club data and the promotion/relegation check only (second source: 13 of 14 clubs found there)
- REMOVE `Paju Chulpan` — no club of this town at this level
- ADD Ansan Greeners (Ansan) — stadium Ansan Wa~ Stadium, capacity 35000, shirt #4CB5A1, last season: 2026 K League 2: 15
- Capacity off by more than 20% and 1,500 seats (1): Gimpo Daemyeonghang = Gimpo FC: real 10037 (Wikipedia) / 10000 (FotMob), plan 5000 [two sources]
- Strength order vs final position in the last finished season (level, place; Wikipedia final tables): rank correlation 0.77; outliers (real rank → plan rank): Gwangyang Maehwa = Jeonnam Dragons 12→5
- Not checkable: capacity for 1 clubs, colour for 2 clubs (no data in either source).

### Level 3 — real 14 clubs, plan 14 — **wrong towns: 0**
Sources: manual list (see notes); no second source for the line-up
- Capacity off by more than 20% and 1,500 seats (2): Daejeon Kalguksu = Daejeon Korail: real 17371 (Wikipedia) / – (FotMob), plan 478 [one source]; Yeoju Dojagi = Yeoju FC: real 16000 (Wikipedia) / – (FotMob), plan 3000 [one source]
- Main shirt colour matches neither plan colour (4): Gyeongju Geumgwan = Gyeongju KHNP: real #006400 (green), plan #0066B3/#F28C28; Dangjin Juldarigi = Dangjin Citizen: real #F93D3D (red), plan #0B5FA5/#8CC63F; Yangpyeong Dumulmeori = Yangpyeong FC: real #03A9F4 (sky), plan #2E9E5B/#FFFFFF; Yeoju Dojagi = Yeoju FC: real #0F235E (navy), plan #6A3D9A/#FFFFFF
- Strength order: no usable real ranking.
- Not checkable: capacity for 4 clubs, colour for 9 clubs (no data in either source).

## Saudi Arabia (SA)

### Level 1 — real 18 clubs, plan 18 — **wrong towns: 0**
Sources: en.wikipedia.org: 2026 27 Saudi Pro League; FotMob league table, season 2026/2027 (second source: 18 of 18 clubs found there)
- Main shirt colour matches neither plan colour (2): Jeddah Rawashin = Al-Ahli: real #005048 (sky), plan #007A3D/#FFFFFF; Diriyah Abwab = Diriyah: real #173F3D/#D2BA9C (sky/orange), plan #FFFFFF/#0B5D33
- Real main colour is the plan's secondary colour (2; often striped kits — low priority): Ar-Rass Kulayja (Al-Hazem #DF9500), Ar-Rass Rummah (Al-Kholood #C53949)
- Strength order vs final position in the last finished season (level, place; Wikipedia final tables): rank correlation 0.91; outliers (real rank → plan rank): Ar-Rass Kulayja = Al-Hazem 9→15

### Level 2 — real 18 clubs, plan 18 — **wrong towns: 0**
Sources: manual list (see notes); no second source for the line-up
- Capacity off by more than 20% and 1,500 seats (5): Jeddah Nafurah = Jeddah: real 62345 (Wikipedia) / – (FotMob), plan 10000 [one source]; Khamis Mushait Fiddah = Damac: real 20000 (Wikipedia) / – (FotMob), plan 5000 [one source]; Az-Zulfi Nafud = Al-Zulfi: real 3080 (Wikipedia) / – (FotMob), plan 5000 [one source]; Al-Ula Sukhur = Al-Ula: real 24000 (Wikipedia) / – (FotMob), plan 3000 [one source]; Al-Hawtah Rumman = Al-Anwar: real 8000 (Wikipedia) / – (FotMob), plan 3000 [one source]
- Main shirt colour matches neither plan colour (1): Buraydah Sadu = Al-Saqer: real #502C74 (purple), plan #F26522/#111111
- Strength order vs final position in the last finished season (level, place; Wikipedia final tables): rank correlation 0.88; no large outliers
- Not checkable: capacity for 9 clubs, colour for 16 clubs (no data in either source).

### Level 3.1 — real 16 clubs, plan 16 — **wrong towns: 0**
Sources: manual list (see notes); no second source for the line-up
- Capacity off by more than 20% and 1,500 seats (4): Qatif Sayyadin = Al-Taraji: real 12000 (Wikipedia) / – (FotMob), plan 5000 [one source]; Al-Qudaih Khus = Mudhar: real 12000 (Wikipedia) / – (FotMob), plan 3000 [one source]; Ha'il Rali = Al-Rayyan: real 40032 (Wikipedia) / – (FotMob), plan 12250 [one source]; Samtah Rayhan = Hetten: real 10000 (Wikipedia) / – (FotMob), plan 2000 [one source]
- Main shirt colour matches neither plan colour (1): Samtah Rayhan = Hetten: real #A5222E (red), plan #00843D/#FFFFFF
- Strength order vs final position in the last finished season (level, place; Wikipedia final tables): rank correlation 0.49; outliers (real rank → plan rank): Anak Shibak = Al-Sahel 3→10; Qatif Sayyadin = Al-Taraji 13→6; Arar Muzn = Arar 14→7
- Not checkable: capacity for 11 clubs, colour for 14 clubs (no data in either source).

### Level 3.2 — real 16 clubs, plan 16 — **wrong towns: 0**
Sources: manual list (see notes); no second source for the line-up
- Capacity off by more than 20% and 1,500 seats (2): Al-Ahsa Sa'af = Al-Nojoom: real 20000 (Wikipedia) / – (FotMob), plan 5000 [one source]; Najran Durub = Najran: real 3000 (Wikipedia) / – (FotMob), plan 12000 [one source]
- Main shirt colour matches neither plan colour (3): Ahad Rafidah Asal = Jerash: real #FF0000 (red), plan #FFD200/#12264F; Al-Khurmah Hijin = Al-Qous: real #0000FF (blue), plan #7B1E3A/#FFFFFF; Qilwah Rukham = Qilwah: real #93BBE4 (sky), plan #FFFFFF/#6A2C91
- Strength order vs final position in the last finished season (level, place; Wikipedia final tables): rank correlation 0.64; outliers (real rank → plan rank): Al-Kharj Halib = Al-Shoulla 12→4; Shaqra Bawabah = Al-Washm 4→10
- Not checkable: capacity for 11 clubs, colour for 12 clubs (no data in either source).

## China (CN)

### Level 1 — real 16 clubs, plan 16 — **wrong towns: 2**
Sources: en.wikipedia.org: 2027 Chinese Super League; FotMob league table, season 2026 — previous season, used for club data and the promotion/relegation check only (second source: 14 of 16 clubs found there)
- REMOVE `Qingdao Zhanqiao` — the real club is now in level/group 2 (Qingdao Hainiu)
- REMOVE `Wuhan Donghu` — the real club is now in level/group 2 (Wuhan Three Towns)
- ADD Guangdong GZ-Power (Guangzhou) — stadium Yuexiushan Stadium, capacity 18000, shirt ?, last season: 2026 China League One: 1
- ADD Nantong Zhiyun (Rugao) — stadium Rugao Olympic Sports Center, capacity 25000, shirt ?, last season: 2026 China League One: 2
- Capacity off by more than 20% and 1,500 seats (3): Yuxi Huadeng = Yunnan Yukun: real 30300 (Wikipedia) / 30000 (FotMob), plan 22000 [two sources]; Qingdao Jinshatan = Qingdao West Coast: real 27000 (Wikipedia) / 27000 (FotMob), plan 20000 [two sources]; Shenyang Hunhe = Liaoning Tieren: real 40000 (Wikipedia) / 40220 (FotMob), plan 30000 [two sources]
- Main shirt colour matches neither plan colour (1): Qingdao Jinshatan = Qingdao West Coast: real #CC9921 (yellow), plan #12305E/#37B5E6
- Strength order vs final position in the last finished season (level, place; Wikipedia final tables): rank correlation 0.94; no large outliers

### Level 2 — real 16 clubs, plan 16 — **wrong towns: 5**
Sources: en.wikipedia.org: 2027 China League One; FotMob league table, season 2026 — previous season, used for club data and the promotion/relegation check only (second source: 11 of 16 clubs found there)
- REMOVE `Guangzhou Zaocha` — the real club is now in level/group 1 (Guangdong GZ-Power)
- REMOVE `Nantong Fengzheng` — the real club is now in level/group 1 (Nantong Zhiyun)
- REMOVE `Dingnan Dongjiang` — the real club is now in level/group 3 (Jiangxi Dingnan United)
- REMOVE `Meizhou Youzi` — the real club is now in level/group 3 (Meizhou Hakka)
- REMOVE `Foshan Taoci` — no club of this town at this level
- ADD Wuhan Three Towns (Wuhan) — stadium Wuhan Sports Center Stadium, capacity 56000, shirt ?, last season: 2026 Chinese Super League: 15
- ADD Qingdao Hainiu (Qingdao) — stadium Qingdao Youth Football Stadium, capacity 50000, shirt ?, last season: 2026 Chinese Super League: 16
- ADD Dalian Kewei (Dalian) — stadium Dalian Football Youth Training Center, capacity 5000, shirt ?, last season: 2026 China League Two: 4
- ADD Shandong Taishan B (Jinan) — stadium Linyi Olympic Sports Park (Linyi), capacity 57000, shirt ?, last season: 2026 China League Two: 1
- ADD Guizhou Guiyang Athletic (Guiyang) — stadium Guiyang Olympic Sports Center, capacity 51636, shirt ?, last season: 2026 China League Two: 1
- Capacity off by more than 20% and 1,500 seats (1): Shijiazhuang Anjiqiao = Shijiazhuang Gongfu: real 38000 (Wikipedia) / 38500 (FotMob), plan 29000 [two sources]
- Main shirt colour matches neither plan colour (5): Xi'an Qinqiang = Shaanxi Union: real #333333 (grey), plan #D7182A/#FFD23F; Wuxi Taihu = Wuxi Wugo: real #333333 (grey), plan #1B4F9C/#F28C28; Shijiazhuang Anjiqiao = Shijiazhuang Gongfu: real #333333 (grey), plan #0B4DA2/#F5C518; Dalian Dianche = Dalian K'un City: real #333333 (grey), plan #2AA7DF/#14274E; Nanjing Qinhuai = Nanjing City: real #333333 (grey), plan #5B2C83/#F2C94C
- Real main colour is the plan's secondary colour (3; often striped kits — low priority): Shenzhen Wutongshan (Shenzhen Juniors #333333), Yanji Lengmian (Yanbian Longding #333333), Ningbo Tangyuan (Ningbo #333333)
- Strength order vs final position in the last finished season (level, place; Wikipedia final tables): rank correlation 1.0; no large outliers

### Level 3 — real 24 clubs, plan 24 — **wrong towns: 7**
Sources: en.wikipedia.org: 2027 China League Two; no second source for the line-up
- REMOVE `Dalian Yingtao` — the real club is now in level/group 2 (Dalian Kewei)
- REMOVE `Jinan Quanshui B` — the real club is now in level/group 2 (Shandong Taishan B)
- REMOVE `Shanghai Xiaolongbao` — no club of this town at this level
- REMOVE `Guiyang Siwawa` — the real club is now in level/group 2 (Guizhou Guiyang Athletic)
- REMOVE `Guangzhou Qilou` — the real club is now in level/group 1 (Guangdong GZ-Power)
- REMOVE `Wenzhou Nanxijiang` — no club of this town at this level
- REMOVE `Chengdu Chaguan B` — no club of this town at this level
- ADD Jiangxi Dingnan United (Dingnan) — stadium Dingnan Youth Football Training Center, capacity 12000, shirt #FF0000, last season: 2026 China League One: 14
- ADD Meizhou Hakka (Wuhua) — stadium Huitang Stadium, capacity 27000, shirt ?, last season: 2026 China League One: 15
- ADD Changzhou Mingtu (Changzhou) — stadium ?, capacity ?, shirt ?, last season: 15th
- ADD Yulin Mobei Miners (Yulin) — stadium ?, capacity ?, shirt ?, last season: CMCL, 1st
- ADD Shenzhen Jixiang (Shenzhen) — stadium ?, capacity ?, shirt ?, last season: CMCL, 2nd
- ADD Wuhan Lianzhen (Wuhan) — stadium ?, capacity ?, shirt ?, last season: CMCL, 3rd
- ADD Zhejiang B (Hangzhou) — stadium Huanglong Sports Center, Hangzhou, capacity 51971, shirt ?, last season: U20 League, 1st (Promotion play-offs winner)
- Capacity off by more than 20% and 1,500 seats (8): Taiyuan Fenhe = Shanxi Chongde Ronghai: real 2257 (Wikipedia) / – (FotMob), plan 30000 [one source]; Shanghai Waitan B = Shanghai Port B: real 2300 (Wikipedia) / – (FotMob), plan 30000 [one source]; Shenzhen Lizhi = Shenzhen 2028: real 10000 (Wikipedia) / – (FotMob), plan 5000 [one source]; Haimen Shanyang = Nantong Haimen Codion: real 15000 (Wikipedia) / – (FotMob), plan 5000 [one source]; Lanzhou Shuiche = Lanzhou Longyuan Athletic: real 60000 (Wikipedia) / – (FotMob), plan 30000 [one source]; Xiamen Gulangyu = Xiamen Feilu: real 15755 (Wikipedia) / – (FotMob), plan 60592 [one source]; Ganzhou Fuqiao = Ganzhou Ruishi: real 40000 (Wikipedia) / – (FotMob), plan 12000 [one source]; Wuhan Donghu B = Wuhan Three Towns B: real 20000 (Wikipedia) / – (FotMob), plan 10000 [one source]
- Main shirt colour matches neither plan colour (1): Linping Yunhe = Hangzhou Linping Wuyue: real #FF0000 (red), plan #1C75BC/#FFFFFF
- Strength order vs final position in the last finished season (level, place; Wikipedia final tables): rank correlation 0.69; outliers (real rank → plan rank): Tai'an Piying = Tai'an Tiankuang 7→15
- Not checkable: capacity for 1 clubs, colour for 12 clubs (no data in either source).

## Australia (AU)

### Level 1 — real 12 clubs, plan 12 — **wrong towns: 0**
Sources: en.wikipedia.org: 2026 27 A-League Men; FotMob league table, season 2026/2027 (second source: 12 of 12 clubs found there)
- Real main colour is the plan's secondary colour (1; often striped kits — low priority): Central Coast Pelicans (Central Coast Mariners #1858A8)
- Strength order vs final position in the last finished season (level, place; Wikipedia final tables): rank correlation 0.86; no large outliers

### Level 2 — real 16 clubs, plan 16 — **wrong towns: 0**
Sources: en.wikipedia.org: 2026 Australian Championship; no second source for the line-up
- Capacity off by more than 20% and 1,500 seats (3): Preston Tramworks = Preston Lions: real 9000 (Wikipedia) / – (FotMob), plan 5000 [one source]; Canterbury Sugarworks = Sydney Olympic: real 5000 (Wikipedia) / – (FotMob), plan 17000 [one source]; Bayswater Banksias = Bayswater City: real 5000 (Wikipedia) / – (FotMob), plan 3000 [one source]
- Real main colour is the plan's secondary colour (2; often striped kits — low priority): Parkville Elms (Avondale FC #0000FF), Hobart Rivulet (South Hobart #FF0000)
- Strength order: no usable real ranking.
- Not checkable: capacity for 0 clubs, colour for 12 clubs (no data in either source).

## India (IN)

### Level 1 — real 14 clubs, plan 14 — **wrong towns: 1**
Sources: en.wikipedia.org: 2026 27 Indian Super League; FotMob league table, season 2026/2027 (second source: 13 of 14 clubs found there)
- REMOVE `Jamshedpur Dalma` — no club of this town at this level
- ADD Diamond Harbour (Diamond Harbour) — stadium Kishore Bharati Krirangan, capacity 12000, shirt ?, last season: 2025–26 Indian Football League: 1
- Capacity off by more than 20% and 1,500 seats (2): Chennai Kolam = Chennaiyin: real 40000 (Wikipedia) / 40000 (FotMob), plan 30000 [two sources]; Mohali Phulkari = Punjab: real 60254 (Wikipedia) / 78000 (FotMob), plan 15000 [sources disagree]
- Real main colour is the plan's secondary colour (1; often striped kits — low priority): Varanasi Resham (Inter Kashi #F0602B)
- Strength order vs current 2026/27 table (FotMob, Dec 2026): rank correlation 0.49; outliers (real rank → plan rank): Kolkata Tram = East Bengal 9→2; Mumbai Marine Drive = Mumbai City 11→5

### Level 2 — real 11 clubs, plan 12 — **wrong towns: 2**
Sources: en.wikipedia.org: 2026 27 Indian Football League; FotMob league table, season 2026/2027 (second source: 11 of 11 clubs found there)
- **League size differs**: real 11, plan 12.
- REMOVE `Diamond Harbour Mohona` — the real club is now in level/group 1 (Diamond Harbour)
- REMOVE `Delhi Amaltas` — no club of this town at this level
- ADD Real Kashmir (Srinagar) — stadium TRC Turf Ground, capacity 10000, shirt #C6A937, last season: 2025–26 Indian Football League: 8
- Capacity off by more than 20% and 1,500 seats (2): Bengaluru Kaapi = Bengaluru United: real 40000 (Wikipedia) / 15000 (FotMob), plan 8400 [sources disagree]; Panaji Fontainhas = Dempo: real 19000 (Wikipedia) / 27300 (FotMob), plan 5000 [sources disagree]
- Main shirt colour matches neither plan colour (3): Panaji Fontainhas = Dempo: real #B08030 (orange), plan #205DB1/#FFFFFF; Jaipur Johari = Rajasthan United: real #7A0646 (maroon), plan #E65E9A/#1E2C57; Hyderabad Pearls = Sreenidi Deccan: real #008850/#FF5800 (green/orange), plan #1E306C/#E7E9EE
- Real main colour is the plan's secondary colour (2; often striped kits — low priority): Dimapur Bamboo (Nagaland United #EB0000), Sambalpur Ikat (Samaleswari #FFFFFF)
- Strength order vs current 2026/27 table (FotMob, Dec 2026): rank correlation 0.05; outliers (real rank → plan rank): Shillong Umiam = Shillong Lajong 9→2; Dimapur Bamboo = Nagaland United 2→8
- Not checkable: capacity for 0 clubs, colour for 1 clubs (no data in either source).

### Level 3 — real 9 clubs, plan 12 — **wrong towns: 3**
Sources: en.wikipedia.org: 2026 27 I-League 2; no second source for the line-up
- **League size differs**: real 9, plan 12.
- REMOVE `Imphal Phumdi` — no club of this town at this level
- REMOVE `Tirur Nila` — no club of this town at this level
- REMOVE `Ahmedabad Patang` — no club of this town at this level
- Capacity off by more than 20% and 1,500 seats (3): Noney Bridge = Raengdai: real 35285 (Wikipedia) / – (FotMob), plan 3000 [one source]; Delhi Yamuna = Sudeva Delhi: real 35000 (Wikipedia) / – (FotMob), plan 5000 [one source]; Bengaluru Gulmohar = Sporting Bengaluru: real 40000 (Wikipedia) / – (FotMob), plan 8400 [one source]
- Main shirt colour matches neither plan colour (1): Diphu Singhason = Morning Star: real #00008B (blue), plan #C5152F/#F9D01E
- Real main colour is the plan's secondary colour (1; often striped kits — low priority): Delhi Yamuna (Sudeva Delhi #FFFF00)
- Strength order: no usable real ranking.
- Not checkable: capacity for 1 clubs, colour for 6 clubs (no data in either source).

