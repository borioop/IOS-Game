# Stage 3 audit — the Americas (formats, numbers, calendars), 1 Jan 2027

Scope: formats only; fictional names are not judged. Game evidence is from the committed tree at `1eccf46`
(`clubs90-build.mjs`, `clubs90.mjs`, `lands90.mjs`, `world.mjs`) and the plan files. Dates of the game were computed
from `weeks90` / bar and cup `days` with the project's own rule (day ≈ 1.6 × days after 1 Aug).

**How the real side was established.** Web search only. Page fetches were refused for every host tried
(mlssoccer.com, concacaf.com, elsol.com.ar, airedesantafe.com.ar: "host does not resolve / outside the allowed
network"), so every "real" statement below rests on search-engine summaries of the linked pages, not on pages I read
in full. Where only one source carried a claim, it says so.

**Which season counts.** `summer96` stamps a running cup `year96 = 2025 + season` and the winter turn makes the
cups of `2026 + season`. So the first autumn of a career is the second half of 2026, and everything from the first
winter turn on is the 2027 season. A static format should therefore be the **2027** one. PLAN.md ("Decisions
after REAL.md") deliberately chose "the CONFIRMED 2026 format" for several leagues; that choice is now outdated,
because the 2027 rules were published in Oct–Dec 2026.

Severity: **A** plainly wrong for a fan · **B** noticeable simplification · **C** nitpick. Fix size S/M/L.

Counts: **A 5 · B 19 · C 17** (41 findings).

---

## A — plainly wrong

### A1. Argentina 1 is built to the abolished 2026 format (two zones, 32 rounds)
- Game: `clubs90-build.mjs` AR rule 1 = `rounds:32, halves:16, zones:[15,15], pairs:1, mix:{derby:8,shift:7}`; title
  bars seat `[1,0,p,'z',zone]` = 8 per zone, crossed. PLAN.md "Decisions": "AR 1: the CONFIRMED 2026 format".
  `kraje/AR.json real.levels` already describes the 2027 form (one table, 15 + 15, 16 in the play-offs, derby round)
  and was overruled.
- Real 2027 (approved 29 Oct 2026, fixture drawn 22 Dec 2026): no zones; 30 rounds = everybody once (29) + the
  derby a second time; Apertura = rounds 1–15, Clausura = rounds 16–30, each with its own table from zero; the best
  **16 of the single table** go to single-match play-offs; round of 16 and quarter-finals at the better-placed club,
  **semi-finals and final on neutral ground** (one source); a **third title, "Campeón de Liga"**, for the leader of
  the annual table; 2 relegated: last of the annual table + last of the three-year averages (2025–2027), now over 30
  matches instead of 32. Apertura 24 Jan – 6 Jun, Clausura 4 Jul – 12 Dec.
  Sources: https://www.lanacion.com.ar/deportes/futbol/nuevo-formato-de-la-liga-profesional-2027-como-es-y-cuantos-campeones-habra-por-ano-nid29102026/ ·
  https://www.infobae.com/deportes/2026/10/29/los-10-puntos-clave-para-entender-el-nuevo-formato-del-campeonato-de-la-liga-profesional-de-futbol/ ·
  https://www.lagaceta.com.ar/nota/1160306/deportes/liga-profesional-2027-10-puntos-clave-para-entender-nuevo-formato-aprobado-afa.html ·
  https://www.lanacion.com.ar/deportes/futbol/se-sorteo-el-nuevo-torneo-cuando-comienza-los-superclasicos-las-parejas-y-las-modificaciones-en-el-nid22122026/ ·
  https://balonlatino.net/tabla-promedios-2027-argentina/
- Fix (M): rule `{rounds:30, halves:15, derby:<pairs of AR.json derbyRound>}` with no zones; title bars seat places
  1–16 of the half table (1v16 … 8v9), `legs:[1,1,1,1]`, neutral from the semi-final; add the annual-table title
  (one more `crown96` entry / honour, no matches); averages stay. The zone code can stay for the first autumn of a
  new career only if somebody insists on 2026; I would not keep it.

### A2. Colombia 1: play-off knock-out instead of cuadrangulares, 19 rounds instead of 20
- Game: CO rule 1 `halves:19`; both title bars `seats: eight, play:[8,4,2], legs:[2,2,2]` (two-leg quarter-finals,
  semi-finals, final). PLAN.md admits tournament II 2026 used groups but kept the knock-out.
- Real: the knock-out existed in one tournament only (2026-I). 2026-II went back to cuadrangulares and the Dimayor
  assembly voted to keep them for 2027: all-against-all of **20 rounds** (19 + a derby round, played as round 10 in
  both tournaments); top 8 into **two groups of four, home and away (6 rounds)**; the two group winners play a
  **two-leg final**. The seeded heads (1st and 2nd of the regular phase) carry the sporting advantage in their
  group. Relegation by three-year average stays (game has it: `avg:2`).
  Sources: https://www.noticiasrcn.com/deportes/votaron-en-dimayor-y-se-aprobo-cambio-en-el-formato-de-la-liga-betplay-en-2027-1090922 ·
  https://www.lafm.com.co/deportes/asamblea-dimayor-cambios-aprobados-liga-betplay-2027-419972 ·
  https://www.deportesrcn.com/futbol/liga-betplay/cuadrangulares-o-playoffs-definido-el-formato-de-la-liga-betplay-2027-160603 ·
  https://www.espn.cl/futbol/colombia/nota/_/id/17666243/liga-betplay-2027-asi-se-jugara-la-fecha-1-fixture-tras-sorteo
- Fix (M/L): `halves:20` with a derby round (same mechanism as A1, pairs from `CO.json derby`); title event = two
  groups of four from the half table (1,4,5,8 / 2,3,6,7 or a draw with 1 and 2 as heads), 6 rounds from zero, then a
  two-leg final of the winners. The engine already has split groups from zero (BR 3) and pooled cups; this needs a
  bar with a group phase. Calendar: 20 + 6 + 2 = 28 dates per half-year (now 19 + 6).

### A3. USA 1 plays straight through the winter (23 Dec, 4 Jan …); the whole point of the new calendar is the break
- Game: US rule 1 `weeks:{until:430}` only, so `weeks90` defaults give 17 rounds 7 Aug – 23 Dec and 17 rounds
  4 Jan – 27 Apr. Clubs tagged `wx:'zima'` (Minnesota, Montréal, Toronto, Chicago, New England, Colorado …) host
  league matches at Christmas and in the first week of January.
- Real 2027-28: start mid/late July 2027, **mid-winter break from mid-December to early/mid February, no league
  matches in January**, regular season to late April 2028, play-offs and final in May 2028. Five "division
  matchdays", one a month from July to November.
  Sources: https://www.mlssoccer.com/news/mls-new-competition-format-divisions-playoffs-structure-2027-28 ·
  https://en.wikipedia.org/wiki/2027%E2%80%9328_Major_League_Soccer_season ·
  https://www.nbcnewyork.com/news/sports/soccer/mls-new-competition-format-postseason-2027-28/6579340/
- Fix (S): `weeks:{autumn:19, to:≈215 (12 Dec), from:≈310 (≈10 Feb), until:430, extra:[midweeks]}`; real split is
  roughly 20 before the break and 14 after, so more autumn than spring rounds is correct. Play-off days (438–474)
  are fine.

### A4. U.S. open cup: wrong entry round, wrong months, final two months early
- Game: `cup:[{clubs:69, play:[20,32,22,32,16,8,4,2], late:{clubs:27,from:2,weak:1}, year:1, home:1}]`, dates
  `[256,276,306,336,366,36,66,106]` = five rounds 8 Jan – 18 Mar, then 24 Aug, 11 Sep, **final 6 Oct**. First-level
  clubs enter in two waves by strength ("the six weakest a round before the other 21") at the round of 32.
- Real 2027 (format finalised Sep 2026): 96 clubs; first round 13–21 **April**; **all 27 U.S. first-level clubs and
  5 second-level clubs enter together in the round of 64 on 8–11 July**; round of 32 on 14–15 Sep; quarter-finals
  23–24 Nov; semi-finals 1 Dec; **final 15 Dec**. (The 2026 form with 16 MLS clubs at the round of 32 and a final on
  21 Oct is what the game copied.) Nothing in January–March.
  Sources: https://www.ussoccer.com/stories/2026/09/usoc/format-finalized-2027-lamar-hunt-us-open-cup-all-27-us-based-mls-teams ·
  https://thecup.us/2026/09/03/2027-us-open-cup-format-all-mls-teams-return-to-the-competition/ ·
  https://www.uslchampionship.com/news_article/show/1366008
- Fix (S/M): 69 clubs → first round of 10 lower clubs (5 ties) in April, then a full round of 64 with every
  first-level club (no `weak` wave), round of 32 mid-Sep, round of 16 Oct, quarter-finals late Nov, semi-final
  1 Dec, final ≈ day 218 (15 Dec). The round of 64 falls in July, which the game does not have: put it on the last
  free May date or the first August date and say so.

### A5. Argentina's cup: 110 clubs and home ties; the real one is 64 clubs, every tie on neutral ground
- Game: `cup:[{year:1}]` → `play:[92,64,32,16,8,4,2]`, all 110 clubs of the three levels, ties at the drawn host,
  only the final neutral (C1 "Simplifications" admits both). Every round is drawn again (`world.mjs` schedule,
  "One draw a round, also for who is at home").
- Real 2027: 64 clubs = 30 first level + 15 second level + 10 provincial third level + 5 metropolitan third level
  + 4 from the fourth level; one bracket drawn once; **every match on a neutral ground with both sets of fans**;
  level after 90 minutes = penalties; starts 20 Jan.
  Sources: https://el1.com.ar/deportes/nacional/copa-argentina-2027-sorteo-y-posibles-cruces-para-los-equipos-matanceros/ ·
  https://www.elgrafico.com.ar/articulo/copa-argentina/104628/fixture-de-la-copa-argentina-2027-formato-fechas-y-partidos ·
  https://qpaso.ar/noticias/tycsports/copa-argentina/sorteo-copa-argentina-2027-formato-horario-y-donde-ver-en-vivo-id775477.html
- Fix (M): 64 entrants: all 30 of level 1, the best 15 of level 2 by last year's zone tables (8 + 7), 12 provincial
  and 7 metropolitan third-level clubs (the missing 4 fourth-level seats spread over level 3); `play:[64,32,16,8,4,2]`;
  a flag "every round neutral" (no home advantage, crowd split) and one bracket without redraws.

---

## B — noticeable simplifications

### B1. Continental knock-outs are redrawn every round and the return-leg host is random
- Game: `world.mjs` schedule for `play90` cups: `if(t.drawn90!==step){ if(t.cont96!==3) t.alive=shuffle(...) }`;
  only step 0 of a pooled cup is protected (`t.drawn90=0`). So quarter-finals and semi-finals of both southern cups
  (and every round of the northern cup) are new draws and the first name drawn is at home first. The round of 16 of
  the main southern cup is a fixed cross "winner of a group v second of the next one" (C2 admits).
- Real south: one draw before the round of 16 (winners' pot v runners-up pot) fixes the **whole bracket**; in every
  round the better seed (seeds 1–8 group winners by record, 9–16 runners-up) hosts the return. Second cup: same, seeds
  1–8 the group winners; in the play-off the group runners-up host the return against the main cup's thirds (game
  has this one right: "thirds at home first"). North: fixed bracket from the draw, pre-seeded positions.
  Sources: https://en.wikipedia.org/wiki/2024_Copa_Sudamericana_final_stages ·
  https://gol.conmebol.com/sudamericana/en/news/how-conmebol-sudamericana-round-16-will-be-played ·
  https://www.concacaf.com/competitions/champions-cup/news/official-draw-pots-announced-for-2027-concacaf-champions-cup
- Fix (M): for `cont96` cups draw once after the groups (pot of winners v pot of seconds), keep the bracket
  (`alive` order) for later rounds, and sort each pair so that the club with the better group record hosts the return.

### B2. Northern cup: who waits in the round of 16 is invented, and so is the 9/7 split
- Game: `cont96`: byes = "two best of each league country and the best guest" (2 MX + 2 US + 1 guest);
  `places:{MX:9,US:7}` fixed, one US seat always to the best Canadian first-level club.
- Real 2027: byes = the three regional cup winners (Leagues Cup, Central American Cup, Caribbean Cup), the Mexican
  champion with most points, and the U.S. league play-off winner. So **two guests** (Central America, Caribbean)
  always wait, and only one club per big league plus the summer-cup winner. Country count 2027: Mexico 9, USA 5,
  Canada 4, Costa Rica 3, Honduras 3, Jamaica 2, Haiti 1. Mexico has 9 only because its clubs took all three
  summer-cup berths in 2026; the year before all three went to U.S. league clubs. Base shares are Mexico 6,
  U.S. league 5 + open cup 1, Canada 3 (own cup + two from the Canadian league), summer cup 3, Central America 6,
  Caribbean 3.
  Sources: https://www.concacaf.com/competitions/champions-cup/news/2027-concacaf-champions-cup-qualified-clubs ·
  https://www.whitecapsfc.com/news/2027-ccc-draw-pots · https://en.wikipedia.org/wiki/2027_CONCACAF_Champions_Cup
- Fix (S for byes, M for shares): byes = best Central American guest, best Caribbean guest, Mexican champion with
  the better year table, U.S. play-off winner, holder of the summer cup (or, without it, the next champion).
  Shares: MX 6 + US 6 (incl. cup winner) + 3 floating seats decided by a summer cup (see B3) or, as a stopgap, by
  strength across both leagues.

### B3. The summer cup of both northern leagues does not exist
- Game: no event. PLAN.md never lists it; `MX.json real.cup` mentions it in one clause.
- Real 2027: 36 clubs (all 18 Mexican first-level clubs + 18 qualified U.S. league clubs), group-style phase one
  3–12 Aug, quarter-finals 24–26 Aug, semi-finals 31 Aug – 1 Sep, final and third-place match 5 Sep, no draws
  (penalties at once). It stops both leagues for a month and hands out 3 continental berths and one bye. For a
  Mexican or U.S. club it is the fixture block of August.
  Source: https://www.leaguescup.com/news/leagues-cup-unveils-2027-schedule-setting-stage-for-marquee-showdowns-in-milestone-fifth-edition ·
  https://www.mlssoccer.com/news/leagues-cup-2027-schedule-stage-set-for-mls-vs-liga-mx-showdowns
- Fix (L): a zone-N cup, tier 2, 36 clubs, three phase-one matches each (cross-league only), best 4 + 4 into the
  quarter-finals, single matches, days ≈ 5–56; top three feed the northern cup. Both leagues skip those days.

### B4. Canada: three clubs with no cup at all
- Game: `out:[Vancouver, Toronto, Montréal]` of the U.S. cup (correct) and nothing instead.
- Real: the Canadian cup (15 clubs in 2026: preliminary single matches in May, two-leg quarter-finals in July and
  semi-finals in September, one final in October) is their route to the continent and the only trophy most of them
  win.
  Sources: https://canadasoccer.com/?p=43853 · https://en.wikipedia.org/wiki/2026_Canadian_Championship
- Fix (M): a small cup for the 3 first-level clubs + the 2 Canadian guests (`Hamilton`, `Ottawa`) + fillers, winner
  takes the "best club of Canada" seat that `seats96` now gives by table.

### B5. Southern cups: no qualifying rounds, Colombia and Chile 3 + 3 instead of 4 + 4, no national first stage
- Game: `places:{BR:7,AR:6,CO:3,CL:3}` straight into the 32-club groups of the main cup; second cup
  `{BR:6,AR:6,CO:3,CL:3}`; C2 admits "No qualifying rounds".
- Real 2027: main cup 47 clubs, only 28 go straight to the groups (Brazil 5, Argentina 5, the others 2 each, plus
  holders), 19 play three two-leg rounds in February–March for 4 places; Brazil's 6th and 7th and Argentina's 6th
  start there, as do the 3rd and 4th of Colombia and Chile. Second cup: Argentina and Brazil 6 each into the groups;
  the other eight countries send 4 each into a first stage of **ties between clubs of the same country — two legs
  from 2027** (23–25 Feb and 2–4 Mar) — 2 per country go on; 4 losers of the main cup's third round complete
  the groups.
  Sources: https://www.elcomercio.com/deportes/futbol/copa-libertadores-2027-equipos-clasificados/ ·
  https://gol.conmebol.com/sudamericana/es/noticias/conmebol-sudamericana-2027-primera-fase ·
  https://www.lr21.com.uy/deportes/1498130-conmebol-oficializa-el-calendario-2027-de-libertadores-sudamericana-y-recopa-con-un-cambio-historico-en-la-fase-1
- Fix (M): second cup: CO and CL enter 4 clubs each in two domestic two-leg ties in late February (days ≈ 330/340),
  2 go on; guests drop to 12 + the losers below. Main cup: BR 5, AR 5, CO 2, CL 2 direct; one two-leg round in
  early March for BR 6–7, AR 6, CO 3–4, CL 3–4 and guests for the last 4 seats, losers into the second cup.

### B6. Brazil 2 promotion play-off is decided on penalties; really a level aggregate sends the higher club up
- Game: both BR 2 bars `{play:[2],legs:[2],prize:'up'}` without `edge`, so `world.mjs` goes to penalties
  (`pens=level&&!edge`).
- Real (the team's own REAL.md §4 says it): return at the 3rd/4th, aggregate draw = the better-placed club goes up.
  Source: https://www.band.com.br/esportes/serie-b-do-brasileirao-tera-playoff-para-definir-acesso-entenda-202602051659
- Fix (S): `edge:[1]` on both bars.

### B7. Third level of the USA: five of the 18 clubs do not play in 2027
- Game: `US.json` level 3 keeps Spokane, Corpus Christi, Westchester, Paterson and Statesboro; `uwagi` says the
  list "must be refreshed just before this country is built". It was not.
- Real: Spokane, the New York club, Corpus Christi and Westchester are out of the 2027 season (Statesboro had
  already stopped in 2026); the league is reported at 15–19 clubs with new entrants.
  Sources: https://www.abqjournal.com/sports/usls-list-of-clubs-not-playing-in-2027-gets-longer/3186842 ·
  https://seasonticketholderny.substack.com/p/seven-out-not-dead-why-the-usls-2027
- Fix (S, data): swap the five for the confirmed 2027 entrants once the league publishes its list (clubs already
  in the file keep their ids; new ones go to the end of `clubs90`).

### B8. Year leagues have a dead June–July; second and third level of the USA do not play in summer at all
- Game: every `year:1` league plays spring rounds until 22 May (`until`/default 480) and resumes on 7 Aug. For
  US 2/3: 2 Mar – 22 May, then nothing until 7 Aug – 3 Nov.
- Real: Argentina: Apertura play-offs to 6 Jun, Clausura from 4 Jul. Colombia: finals in June, restart in July.
  Chile: 25 Jan – 5 Dec with the league cup in May–July. U.S. lower leagues: March to late October, with June–July
  the core of the season. Only Brazil truly stops in 2027 (17 Jun – 28 Jul).
  Sources: https://www.lanacion.com.ar/deportes/futbol/se-sorteo-el-nuevo-torneo-cuando-comienza-los-superclasicos-las-parejas-y-las-modificaciones-en-el-nid22122026/ ·
  https://www.latercera.com/el-deportivo/noticia/cambios-en-la-copa-de-la-liga-y-un-calendario-de-12-meses-asi-sera-la-temporada-2027-del-futbol-chileno/ ·
  https://www.gazetaesportiva.com/campeonatos/brasileiro-serie-a/cbf-tabela-brasileirao-2027-jogos-datas-confrontos/
- Fix: engine limit (the summer is the transfer break of the game). At least say it in the rule text; S. A real fix
  (rounds in June–July for year leagues) is L.

### B9. Argentina 2: the promotion/relegation ties that returned in 2027 are missing
- Game: AR rule 2 `down:2` per zone, nothing else. `AR.json uwagi` lists it as left out.
- Real 2027: besides the two direct relegations per zone, the **16th of each zone** plays a tie against a
  third-level club (metropolitan league for directly affiliated clubs, provincial league for the others): 4 to 6
  relegations in all.
  Sources: https://elargentino.com.ar/deportes/23/12/2026/primera-nacional-2027-las-zonas-y-como-se-jugaran-las-nuevas-promociones/ ·
  https://www.unosantafe.com.ar/ovacion/la-promocion-vuelve-2027-como-sera-el-formato-y-cuales-fueron-las-series-historicas-n10297625.html
- Fix (S/M): two `prize:'tie'` bars: 16th of zone A/B v the loser of the final of the third-level ladder of
  group 1 / group 2.

### B10. Argentina 3, provincial group: a 22-club double round robin that does not exist
- Game: league 68, 22 clubs, 42 rounds, champion + ladder 2–9.
- Real: 37 clubs (2026) in four regional zones, then a championship stage and a "reválida", 2 promotions; the
  2027 fixture was not published yet.
  Sources: https://www.losandes.com.ar/deportes/se-sorteo-el-fixture-y-el-formato-del-torneo-federal-a-y-los-mendocinos-ya-conocen-su-destino-n5982565 ·
  https://www.mundoascenso.com.ar/noticia/171962-cuando-arranca-el-ascenso-2027-fechas-de-la-primera-nacional-la-b-la-c-y-el-federal-a
- Fix (M): two zones of 11 by the map (`zones` + `north` as in Chile 3), 20 rounds, then best 4 of each zone in
  a knock-out for promotion 1 and a second ladder for promotion 2.

### B11. Colombia 2: same wrong final phase, and a relegation that does not exist
- Game: CO rule 2 `halves:15, down:2`; title bars two-leg knock-out of 8; invented level 3 (two groups of 14).
- Real 2027: each tournament all-against-all, top 8 in two groups of four, two-leg final; grand final of the two
  champions for promotion 1, repechage against the best of the year table for promotion 2 (a finalist in the top
  two of the year table goes up directly). **No relegation**; there is no national third level (a 30-club league is
  only announced).
  Sources: https://www.futbolred.com/futbol-colombiano/torneo-betplay/dimayor-sortea-el-torneo-betplay-2027-i-comienza-el-29-de-enero-276677 ·
  https://en.wikipedia.org/wiki/2026_Torneo_DIMAYOR
- Fix (M, with A2): same group bar as level 1. The invented level 3 and the 2-up/2-down exchange were an approved
  decision; the rule text must call them invented.

### B12. Colombia's cup is a plain ladder
- Game: `play:[8,32,16,8,4,2], legs:[1,1,1,1,2,2]`, no groups (C1 admits).
- Real 2026: 36 clubs, 20 in four groups of five + 16 in eight ties, round of 16 and quarter-finals single, semi-finals
  and final two legs. 2027 rules approved but not published in detail (one source: "similar structure, starts with
  ties between the two levels").
  Sources: https://www.elespectador.com/deportes/futbol-colombiano/asi-se-jugara-la-copa-betplay-2026-formato-grupos-y-calendario/ ·
  https://www.noticiasrcn.com/deportes/votaron-en-dimayor-y-se-aprobo-cambio-en-el-formato-de-la-liga-betplay-en-2027-1090922
- Fix (M): keep until the 2027 text is out; then either pools of five (the pool code takes `size`) or the ladder.

### B13. Chile's league cup: wrong months, and the 2027 edition changes shape
- Game: second cup `pool:{groups:4,size:4,rounds:6,take:1}, play:[4,2], legs:[2,1]`, dates 14 Jan – 12 Apr (groups),
  13/25 Oct, final 19 Nov.
- Real 2027: the league cup "has one more round"; groups **24 May – 21 Jun**, final phase **28 Jun – 25 Jul** —
  it is the mid-year competition. (Single source; the exact extra round is not described.)
  Source: https://www.latercera.com/el-deportivo/noticia/cambios-en-la-copa-de-la-liga-y-un-calendario-de-12-meses-asi-sera-la-temporada-2027-del-futbol-chileno/
- Fix (S for days once June–July exist; otherwise groups in April–May and the knock-out in the first August days;
  add quarter-finals `play:[8,4,2]`, `take:2` when confirmed).

### B14. No state championships in Brazil
- Game: nothing between the cup's first round (2 Jan) and league round 1 (29 Jan). `BR.json uwagi` admits.
- Real 2027: 10 Jan – 7 Mar reserved, 11 dates; for two thirds of the 64 clubs in the game this is the only title
  they can realistically win and the only meetings with the big club of their state.
  Source: https://ahoradojogo.com.br/guias/calendario-do-futebol-brasileiro-2027/ ·
  https://todasasnoticias.com.br/calendario-do-brasileirao-2027-datas-das-series-a-e-b/
- Fix (L): one generic "state cup" per state with ≥ 4 clubs in the game (São Paulo, Rio, Minas, Rio Grande do Sul,
  Paraná, Santa Catarina, Goiás, Pernambuco, Ceará, Bahia+): one group or a ladder of up to 8 on January–March
  midweeks. Cheaper (M): only the four biggest states.

### B15. No one-off trophies anywhere (super cups, champions' matches)
- Game: `puchary.json continentalRules.superpucharyKrajowe`: "none yet … in the last stage (5)".
- Real, all played within weeks of today: Brazil, champion v cup winner, one match, 24 Jan 2027 in Brasília;
  Argentina, a champions' trophy between the Apertura and Clausura winners plus a super cup with the cup winner;
  Mexico, champion of champions in July; Colombia, two-leg super league in January; Chile, a **four-club** super cup
  in Coquimbo, 18–24 Jan 2027 (champions and runners-up of league and cup). Also the match of the U.S. champion
  against the Mexican one.
  Sources: https://esportenewsmundo.com.br/supercopa-do-brasil-2027-flamengo-palmeiras-data-local ·
  https://www.latercera.com/el-deportivo/noticia/coquimbo-recibira-la-supercopa-que-marcara-el-inicio-de-la-temporada-2027-del-futbol-chileno/
- Fix (M): one `play:[2]` event per country at the winter turn (summer for Mexico), already planned; move it from
  stage 5 to this package for the five countries, since the engine piece (tier 3 match of two winners) now exists.

### B16. Northern final at a randomly drawn finalist
- Game: `home:1` + `schedule`: the pair comes from the shuffle, the first club hosts.
- Real: one match at the finalist with the better record in the rounds after round one (2026 final: decided by a
  points table over the last six matches).
  Source: https://www.si.com/soccer/why-cruz-azul-concacaf-champions-cup-final
- Fix (S): sort the final pair by points (then goal difference) in the cup's own games from the round of 16 on.

### B17. Mexico 3: one 34-round table with one spring liguilla (unverified guess)
- Game: MX rule 3 = plain double round robin of 18 + `liguilla(3)` in spring. REAL.md lists zones, matches and
  play-off form as not confirmed; `MX.json real.levels` says two zones of 9 with cross matches, 4 per zone.
- Real: could not be confirmed either way (see "Could not verify"); the data file and the build disagree with each
  other, and the built form is the one neither source describes.
- Fix (S): build what `MX.json` says (`zones:[9,9]` + `mix`, seats `'z'` 1–4 per zone) until a rule book is found.

### B18. Argentina's title play-offs: semi-finals at the better side
- Game: title bars `legs:[1,1,1,1], neutral:1` → only the final is neutral.
- Real 2027: round of 16 and quarter-finals at the better-placed club, semi-finals and final neutral (one source;
  in 2026 the semi-finals were at the better-placed club, which is what the game has).
  Source: https://www.lagaceta.com.ar/nota/1160306/deportes/liga-profesional-2027-10-puntos-clave-para-entender-nuevo-formato-aprobado-afa.html
- Fix (S, with A1): neutral from step 2; confirm against the league's rule book first.

### B19. Argentina: no annual champion
- Part of A1 but worth its own line because it changes honours: from 2027 the leader of the 30-round table is
  "Campeón de Liga" (three champions a year). Game: `crowns96` holds two; world history keeps only the last one
  (`crown96.findLast`, PLAN B1 "Left for phase D").
  Source: https://www.lanacion.com.ar/deportes/futbol/nuevo-formato-de-la-liga-profesional-2027-como-es-y-cuantos-campeones-habra-por-ano-nid29102026/
- Fix (S): third crown at the winter turn; history line shows all three.

---

## C — nitpicks

1. **Argentina 3, metropolitan: 22 clubs / 42 rounds; 2027 has 23 clubs / 46 rounds**, champion up, reducido for
   the second place, 2 down. Game league 67. https://www.mundoascenso.com.ar/noticia/171962-cuando-arranca-el-ascenso-2027-fechas-de-la-primera-nacional-la-b-la-c-y-el-federal-a — Fix S (data) when the 23rd club is known.
2. **Brazil cup dates**: round of 32 on 2/15 Feb and round of 16 on 5/18 Mar; really the first-level clubs enter in
   late April/May and the round of 16 is in August; final 14 Dec in the game, 5 Dec 2027 really.
   https://revistaoeste.com/esporte/quando-comeca-copa-do-brasil-2027-datas-jogos-onde-assistir/ — Fix S (`dates`).
3. **Brazil 3 ends 8–12 Dec** (17 autumn rounds + final); really 4 Apr – 31 Oct. **Brazil 2** starts 11 Feb
   (really 20 Mar – 27 Nov). https://todasasnoticias.com.br/calendario-do-brasileirao-2027-datas-das-series-a-e-b/ — Fix S.
4. **Chile cup final 14 Dec in Santiago**; 2027 cup runs 25 Jan – 8 Nov; the 2026 final was in Rancagua. Fix S.
5. **Chile 1 starts 5 Feb**; really 25 Jan – 5 Dec. Fix S.
6. **Mexico starts 7 Aug**; the Apertura starts in early/mid July. Engine limit.
7. **Three-and-a-half-week hole 14 Sep → 9 Oct in every league** (national window 72–104): real windows are two
   ten-day breaks; several of these leagues play through one of them. Old engine rule, visible in 21 new leagues.
8. **No away goals in the northern cup** (`resolve`: level aggregate → penalties). Really away goals still count
   there, then penalties with no extra time. https://www.si.com/soccer/concacaf-champions-cup-away-goal-rule-explained — Fix S (`cont96` zone N only).
9. **No extra time anywhere**: fine for the southern two-leg ties and the Brazilian and Argentine cups (penalties at
   once), wrong for the single finals of both southern cups, the Mexican final and the Argentine final (extra time
   first). Cosmetic unless minutes are shown.
10. **Continental seats by merit** (`merit96`): Brazil's cup runner-up has a main-cup seat since 2026 (game: no);
    Mexico's beaten finalists come before the table (game: table only); Chile's fourth main-cup seat is a match
    between the cup winner and the league's third (game: cup winner first in the second cup).
    https://www.bahianoticias.com.br/esportes/noticia/80383-libertadores-2027-com-g-5-e-duas-vagas-da-copa-do-brasil-as-contas-do-bahia-na-reta-final — Fix S each.
11. **Caribbean guests are two Jamaican clubs only**; the Caribbean has 3 seats (2027: Jamaica 2, Haiti 1) and
    `visitors96` shares seats "equally per country", which can give Panama, Guatemala and El Salvador a seat each
    when the real route gave Costa Rica 3 and Honduras 3. Fix S: add one Haitian/Dominican guest; weight by
    strength inside Central America (6) and Caribbean (3), Canada (2).
12. **Main southern cup final 2027 in Lima** (`finals[1]`): not among the reported candidates (Brasília, Rio,
    La Plata, Asunción; undecided). Second cup 2027 in Santa Cruz de la Sierra is right.
    https://www.indy.com.ar/noticias/futbol-calendario-libertadores-sudamericana-2027-fechas-finales-sedes-diciembre-2026 — Fix S.
13. **One stadium, two sizes**: Barranquilla is 65 000 for the club and the national cup final (`CO.json`) and
    46 788 as the final ground of the second southern cup (`lands90.mjs finals`). Pick one.
14. **Brazil's lower levels are rated too high against Europe**: level 2 average 63.1 (Germany 2: 63.6, Italy 2:
    61.8, France 2: 60.3) and level 3 average 47.6 (England 3: 45.8, Germany 3: 43.8). Relative order inside the
    countries looks right (see below). Fix S: −3 on Brazil 2, −5 on Brazil 3.
15. **U.S. second/third-level league cup missing** (four group games for each club in 2026), and Brazil's regional
    cups (March–June). `US.json`/`BR.json` admit both.
16. **Chile 3**: the seventh club of the upper group is the better fourth by table, really a two-leg tie of the
    fourths; really 2 go down. 2027 rules not published. Admitted in B2.
17. **U.S. first season**: season 1 of a career (2026/27) already has the 2027-28 divisions; really it was the 2026
    conference season plus a 14-match spring "sprint" (19 Feb – 8 May 2027, 8 per conference in single-match
    play-offs). Acceptable, but say it in the rule text.
    https://en.wikipedia.org/wiki/2027_Major_League_Soccer_season

---

## Assumptions I tried to refute and could not

- **Brazil 1/2/3 numbers**: 20/38/4 down; 20/38, 2 up + 3v6 and 4v5 over two legs, 4 down; level 3 with 24 clubs,
  23 rounds, groups 1-4-5-8 / 2-3-6-7 from zero, 4 up, two-leg final. 2027 confirmed
  (https://www.itatiaia.com.br/esportes/futebol/futebol-nacional/brasileirao-serie-c/serie-c-2027-veja-participantes-e-regulamento-da-competicao/).
  League 1 dates 27 Jan – 1 Dec with a stop 17 Jun – 28 Jul fit the game's spring/autumn split almost exactly.
- **Brazil line-up 2027**: the four relegated (incl. the two giants from Rio and Porto Alegre) and the four promoted
  clubs are on the right levels; strength order of the top follows the 2026 table.
  (https://www.opovo.com.br/esportes/2026/12/03/brasileirao-inter-e-rebaixado-e-botafogo-cai-pela-quarta-vez.html)
- **Brazil cup**: first level enters at the round of 32, two legs to the semi-finals, single neutral final, draw
  each round (the one cup where a redraw is real).
- **Argentina 2**: 2 × 18, 34 rounds, neutral final of zone winners, reducido of places 2–8 with the final's loser
  entering in the quarter-finals, 2 down per zone: unchanged for 2027.
- **Argentina relegation**: annual table + three-year averages, still 2 in 2027.
- **USA 1**: 30 clubs, the five divisions are exactly the real ones, 34 = 10 in the division + 24, 16 in the
  play-offs (5 winners + 11), first two rounds over two legs, semi-final and final at the higher seed. PLAN.md says
  seeding puts "division winners first"; the code (`seat90` kind `'q'`) seeds by the single table, which is the real
  rule — the plan text is wrong, the build is right.
- **USA 2**: 24 clubs in 2027, East/West 12/12 membership matches the reported changes; 8 per conference.
- **Open cup without the Canadian clubs; final at a finalist's ground.**
- **Mexico 1 and 2**: 18/16 clubs, 17/15 rounds, no play-in since Apertura 2026, top 8, two legs, better seed
  through on a level aggregate before the final, reseeding, no promotion or relegation, no national cup.
- **Colombia**: averages for relegation; the 2027 line-up (two clubs down by average, Cartagena and Armenia up).
- **Chile 1/2**: 16/30/2 down; champion up + ladder of 2–8 with the second waiting, final over two legs; the 2027
  line-up (Calama and Quillota up).
- **Southern cups**: 8 groups of 4, six rounds April–May, round of 16 in August, single neutral finals late November
  (27 and 20 Nov 2027), thirds of the main cup v seconds of the second cup with the seconds at home in the return;
  match of the two winners over two legs in February (one source says two legs for 2027).
- **Northern cup**: 27 clubs, 22 + 5 byes, two legs, one final on 5 Jun 2027.
- **Big-club order inside each country and stadium sizes of the first levels**: checked club by club against what
  I know of the real grounds; nothing off by more than a few thousand except the items under "Could not verify".

## Could not verify

- Everything marked "one source" above; no page could be opened, only search summaries.
- U.S. league 2027-28: what breaks a level two-leg series and who hosts which leg (reported as undecided in
  December 2026). The game uses penalties and the higher seed at home in the return.
- 2027 formats of the U.S. second and third level (not announced; the game copies 2026 with 22 + 8 and 34 rounds).
- Mexico's third level (zones, rounds, play-off) and whether its champion really moves up.
- Argentina: written play-off rules for 2027 (extra time, semi-final venue), provincial third level 2027, whether
  the metropolitan reducido is one match or two legs.
- Colombia's cup 2027; Chile's third level 2027; whether Chile's cup groups are single or double round robin
  (sources disagree; the game plays 3 rounds).
- Venue of the 2027 main southern final.
- Capacities: Barracas (12 000 in the game; I know the ground as far smaller), the Barranquilla stadium after its
  rebuild, the New York club of the first level (a new 25 000 ground is due in 2027; game 29 000).
- Promotions into Brazil 3 and Argentina 3 for 2027 (six and several new clubs); I could not match every town.
