# Stage 3: both Americas — working spec (owner, 1 Jan 2027: "Chciałbym etap 3 rozbudowy. Przygotuj go w pełni";
# package 96 goes to testers only after it). Owner's rule: formats 100 % real, only names fictional. Never redo what works.

## Sources
- Clubs, levels, derbies, cup finals: ligi/kraje/<CODE>.json (the AUDITED plan, line-ups and formats of 2027; kraje-2/ is an older copy, do not use).
  Its `levels[].rules` and `uwagi` list simplifications ("Uproszczone", "Zmyślone"): build the REAL format from `real` instead.
- Exact real numbers researched on the web: ligi/etap3/REAL.md (state of 2026; where 2027 differs, kraje/*.json `real.levels` wins).
- Continental cups and places: ligi/puchary.json (`continental`, `continentalRules`). Guest clubs: ligi/etap3/goscie.json (30 south, 16 north).
- Footballers' names: names90.mjs (an agent adds Brazylia, Argentyna, USA, Meksyk, Kolumbia, Chile).
- Engine of stage 2: ligi/etap2/SILNIK.md.

## Fixed numbers
Order of countries (club numbers follow it, never changes): BR, AR, US, MX, CO, CL, appended after IE in clubs90-build.mjs.
New clubs from id 1299+... (first free id after stage 2; the builder counts). After the 404 clubs come the 46 guest clubs (south, then north).
Leagues from index 64. Switch globalThis.LANDS90: 0,1,2 as before, 3 = with the Americas (new default). world90 -> 6.
wide90(w) keeps meaning "all of Europe" (must now be true for 64 leagues AND for all); new helper for "has the Americas".
Europe (ranking95, year95, places95, europe95, coeff) counts only the 18 lands of Europe.
Time: day ≈ 1.6 × days after 1 Aug. Winter turn (turn95) at day 230 = New Year. 1 Dec ≈ 195, 1 Feb ≈ 294, 1 Mar ≈ 340, 1 May ≈ 437, 31 May ≈ 485.
National windows (no club matches): 72–104, 158–174, 374–388.

## Calendars
- Year leagues (rule.year, existing spring95/turn95): BR, AR, CO, CL all levels; US levels 2 and 3 (Mar–Nov).
- Aug–May: Mexico (two tournaments), US level 1 (lasting format from 2027/28: one table, five divisions of six, 34 matches).
- Cups of year lands and the two South American cups run by calendar year too: created at the winter turn, first rounds in spring,
  carried over the summer (season() keeps unfinished ones), finals in Nov/Dec before the next turn. A new career finds the spring played.
- North: Grand Northern Cup Feb–late May inside one game season; entries from the season before (first season: strongest clubs).

## Real formats to build (2027)
BR 1: 20 clubs, 38 rounds, 4 down. BR 2: 20, 38; 2 up directly, ties 3v6 and 4v5 over two legs, both winners up; 4 down.
BR 3: 24 clubs, 23 rounds once; best 8 in two groups of four (1,4,5,8 / 2,3,6,7), 6 rounds from zero; two of each go up (4);
      group winners play a two-leg final for the title. Really 2 go down; lowest level in the game: nobody.
AR 1: 30 clubs, one table, 30 rounds a year = 29 once + one round of derbies; two championships of 15 rounds each with its own table;
      after each the best 16 play single matches (1/8 and 1/4 at the better side, semi-final and final neutral). Down: last of the table of the
      whole year + last in the average of three years. AR 2: two zones of 18, 34 rounds; winners' final (one match, neutral) = first
      promotion; second by play-offs (see REAL.md for the ladder); 2 down per zone. AR 3: metropolitan 22 + provinces 22: champion up +
      play-off winner up (4 in all).
US 1: 30 clubs (3 Canadian), closed. 34 rounds = 29 once + 5 more against the own division. Title: 16 clubs (five division winners + 11 best),
      1/8 and 1/4 over two legs, semi-final and final one match at the better side.
US 2: 24 clubs in conferences East/West of 12 (ONE league with two zones), 30 matches = 22 in the conference + 8 across; 8 of each conference in
      the play-offs, single matches; no promotion or relegation (real until 2028). US 3: 18 clubs, 34 rounds, best 8 in single-match play-offs; closed.
MX 1: 18 clubs, Apertura and Clausura of 17 rounds, each with a Liguilla (REAL.md: play-in and two legs); no relegation.
MX 2: 16, two tournaments of 15, Liguilla; no promotion. MX 3: 18 in two zones of 9 (REAL.md); closed both ways while level 2 is closed.
CO 1: 20 clubs, two championships a year (REAL.md for the final phase); 2 down by the average of three years.
CO 2: 16, two tournaments; 2 up (best of the year + play-off), really no relegation. CO 3 is invented (no real professional league): two groups
      of 14, winners up, 2 down from level 2 (kept from the approved plan, say so in the report).
CL 1: 16/30, 2 down. CL 2: 16/30, champion up + play-offs of places 2–8 (second waits in the semi-final), 1 down. CL 3: 14 clubs (REAL.md), 1 up.
Cups: BR 64 clubs (all in the game), level 1 enters at the round of 32, from there two legs to the semi-finals, final one match in Brasília
(early Dec). AR single neutral matches, final Dec in Santiago del Estero. CO and CL per REAL.md (groups where real). MX: no cup until the real one
returns (plan: from season 2). US: open cup, single matches, final at a finalist's ground in autumn... (REAL.md). CL also the league cup.

## Engine additions (generic, in lands90.mjs/world.mjs; rule fields written by clubs90-build.mjs)
1. rule.halves: rounds of one tournament; at that round the table is stored (t.first96) and zeroed. Table of the year = both. Labels per country.
2. bars with prize 'title' (+ half: 0/1): seats from the table of that half, winner = champion (t.crown96 on the league), medal and history.
   Seats may name a zone [league, place, zone] or the winner/loser of another bar.
3. rule.zones [n, n]: one league, tables side by side (reuse parts90/own95 display), fixtures in the zone + across.
4. rule.divs (US 1), rule.derby (AR 1): extra rounds.
5. split with seed groups + zero; order(t) reads such parts row by row.
6. rule.avg: clubs that go down by the average of three years (w.avg96).
7. Running cups over the summer; cups with a group phase (kind 'cup', group/phase/size as the national tournaments do).
8. Continental cups: kind 'world' plus zone96 'S'/'N'; every place that takes kind==='world' for Europe must ask for no zone96.

## Phases (each: unit tests green, build with `bash $S/v67/b.sh`, commit with `bash $S/commit.sh "... [skip ci]"`)
A. Builder + six countries in the world with year calendars, promotion/relegation, closed leagues, Europe limited to Europe, old careers join,
   names, money, boards, languages. Tests: lands90/lands95 tests extended, drawn seasons for every new league.
B. League formats 1–6. C. Cups + continental cups + guests. D. Screens, rule texts, 10 languages, lighter save, browser checks.

## Decisions after REAL.md (these replace the lines above where they differ)
- AR 1: the CONFIRMED 2026 format: two zones of 15 (each derby pair of kraje/AR.json `derbyRound.pairs` is split: first club zone A, second zone B),
  a tournament = 16 rounds (14 in the zone + the derby across + one more across); 8 of each zone to the 1/8 (1A v 8B ... crossed), 1/8, 1/4 and
  semi-final one match at the better side, final one match neutral with extra time. Down: last of the year table (32 matches) + last of the
  three-year average (zone phases only; same club in both: the second last of the year table). 
- AR 2: 34 rounds in the zone; winners' final neutral = promotion 1; reducido: places 2–8 of both zones, 7 single matches at the better side
  (draw: better side through), then the loser of the final + 7 winners: 1/4, 1/2, final over two legs. 2 down per zone.
- AR 3 metropolitan: champion up, reducido of places 2–9 (two legs where unsure: single match at the better side). Provinces group: same shape.
- BR: as written (24 clubs at level 3 as in the data). Cup: phases with the 64 clubs of the game: 44 lower clubs play down to 12 (single matches),
  20 first-level clubs enter at the round of 32; round of 32, 1/8, 1/4, 1/2 two legs; final single, neutral, early December.
- US 1: lasting format from 2027/28 (divisions). US 2: 24 clubs, 22 + 8 = 30 matches, 8 per conference, single matches at the better seed,
  conference brackets then the final. US 3: 34 rounds, top 8 single matches. Open cup: single matches, first-level clubs (US only) enter at the
  round of 32, final in autumn at a finalist's ground; Canadian clubs do not play in it.
- MX: no play-in. Top 8, 1/4, 1/2, final over two legs, return at the better seed; aggregate draw in 1/4 and 1/2 = better seed through.
  MX 2: 15 rounds a tournament, same play-off. MX 3: 34 rounds, top 8, same play-off, closed. No cup (real); the plan's cup "from season 2" is dropped
  unless easy to keep switched off.
- CO 1 and 2: 19 (15) rounds a tournament, top 8, two-leg knockout (the confirmed form of tournament I 2026; tournament II used groups of four:
  say so in the report). CO 2 promotions: champions of both tournaments meet (same club: up directly), the second place goes to the loser or the best
  of the year table after a two-leg tie. Cup: keep simple single matches unless groups come for free from the group-cup type.
- CL 2: as written (final of the play-off two legs). CL 3: zones 7 + 7 (12 matches), then promotion group and relegation group of 7 (12 matches,
  from zero); the better fourth joins the promotion group (the real two-leg tie of the fourths is left out). Champion of the promotion group up.
- CL cups: cup of 32 in 8 groups of 4, two go on, 1/8–1/2 two legs, final single neutral in December; league cup 16 clubs in 4 groups, winners
  to two-leg semi-finals, final single.
- South cups by calendar year: groups April–May (6 rounds), 1/8 August, 1/4 September, 1/2 October, final late November (main) and a week earlier
  (second). Second cup: group winners to the 1/8, runners-up meet the thirds of the main cup over two legs (late July -> first days of August in the game).
- North cup: 27 clubs, 22 in round one (Feb), 5 byes, two legs, final one match early June.

## Phase A done
What exists now (all in the repository, LANDS90=3 is the default; 2 gives the world of package 95 letter for letter except `world.version`, which is 6).

Numbers: 24 lands (18 Europe + 6), 85 leagues, 1466 clubs with a league, teamData 1707, world90 = 6.
| land | code | leagues (level 3 first, then 2, then 1) | club ids | zone | rank | pay |
| 18 Brazylia | BR | 64 L3 (24), 65 L2 (20), 66 L1 (20) | 1299–1362 | S | 2 | .85 |
| 19 Argentyna | AR | 67, 68 L3 (22+22), 69, 70 L2 (18+18), 71 L1 (30) | 1363–1472 | S | 2 | .45 |
| 20 USA | US | 72 L3 (18), 73 L2 (24, one league, rule.zones [12,12]), 74 L1 (30) | 1473–1544 | N | 3 | 1 |
| 21 Meksyk | MX | 75 L3 (18), 76 L2 (16), 77 L1 (18) | 1545–1596 | N | 3 | 1 |
| 22 Kolumbia | CO | 78, 79 L3 (14+14), 80 L2 (16), 81 L1 (20) | 1597–1660 | S | 3 | .4 |
| 23 Chile | CL | 82 L3 (14), 83 L2 (16), 84 L1 (16) | 1661–1706 | S | 4 | .5 |
Player ids: person90 has room for 2000 clubs after 692; the last new club is index 1014.

Builder (clubs90-build.mjs, `node clubs90-build.mjs $S/ligi`): six entries after IE. New fields of an entry: `zone` ('S'/'N'), `free:1`
(our rounds, not checked against the plan's `rounds`), `one:[level]` (the groups of that level become one league: US 2), rule `zones`
(written into rules90[d].zones, nothing reads it yet), cup `from` (season from which the cup is played: Mexico 2; world.mjs season() obeys it).
The second cup of a country without its own `final` takes the final place of the main cup (CL league cup).
lands90.mjs: `zone96(n)`, `europe90` (land numbers without a zone), `all96(w)`, `steps96` = [21,27,64,85], wide90(w) = at least 64 leagues.
world.mjs: ranking95 and year95 count Europe only (overseas lands keep their coeff as built); europe95/places95 therefore give nothing
to the Americas; cups obey `from`; climb90 handles a level above with two groups (each group sends its own clubs down, bar seats of any
upper group); a missing name pool falls back to the generic names. bot90.mjs checker: leagues that do not play everybody twice, two upper
groups, 64-league careers met mid-season.

Rule fields written per league: see `rules90[d]` (rounds, up, down, weeks{year…}); calendars: year leagues everywhere except MX 1–3 and US 1.
Phase-A simplifications, every one of them to be replaced in B/C:
- BR 3: one table, 23 rounds, 4 up (no second phase of groups, no final). BR 2: 2 up + two two-leg ties 3v6, 4v5 (this one is the real form).
- AR 1: one table, 30 rounds (29 + the first round again reversed), 2 last go down. No zones, no tournaments, no play-offs, no averages, no derby round.
- AR 2: winners' final (one neutral match, bar 'Finał o awans') + one ladder of places 2–4 of both zones; the loser of the final is not in it.
- AR 3: per group champion up + ladder of places 2–5 (real: 2–9). The two groups have no `axis` (no map), so groups90 leaves them alone.
- US 1: one table, 34 rounds (29 + 5 repeats), no divisions/conferences, no play-offs. US 2: one table of 24, 30 rounds. US 3: 34 rounds. No play-offs anywhere. Closed.
- MX 1–3: plain double round robin Aug–May, no Apertura/Clausura, no liguilla. Closed. The cup exists from season 2 (PLAN says: drop or switch off).
- CO 1, 2: one table of the year, no tournaments/finals/averages. CO 2: 1 up + ladder 2–5. CO 3: two groups, champion of each up, no axis.
- CL 1 plain 30 rounds. CL 2: champion + ladder (3v8, 4v7, 5v6, second waits), final two legs. CL 3 one table of 14, 26 rounds, champion up.
- All domestic cups: the plan's simple single-match cups on the Aug–May days (cup7/cup6 in the builder), not by calendar year, no groups, no two legs.
- No title events: the champion is the first of the table. No guests, no continental cups, no places anywhere for the Americas.
- Rule texts (rules95.mjs) are `undefined`/empty for d ≥ 64 (phase D). League and bar names are translated in ten languages.

Surprises in the engine:
- A bar's `days` must lie before the winter turn (day 230) for a year league: the ladders use winter days 194–224; league rounds of those
  leagues end by day 190–200. A league that ends later needs its bar days moved.
- weeks90 gives duplicate days silently when a half has more rounds than free weekends between `from`/`to` and the national windows:
  add `extra` days (midweek) until `$S/ligi/etap3/weeks.mjs` prints no DUP. The checker reports it as 'two matches … day'.
- pairs(ids,k) with k beyond a single round repeats rounds reversed; an odd number of full rounds is fine for the checker now.
- Offers are blind to continents: a Polish third-level scorer can get an offer from Argentina's first level (release31 test now reads the
  whole league list). Weighting by zone is open (phase D or later).
- The save grows: records after ten seasons 905 k characters (was 656 k); a three-season career 3.0 MB raw JSON against 2.1 MB with 64
  leagues (write90 keeps it small for iCloud, but the 'lighter save' of phase D matters). release40's limit is 990 k now.
- A new career's club of the academy comes from level 3 of the chosen land (academy()), for all six countries.
- Tools left in $S/ligi/etap3: smoke-a.mjs (career from a code), same2.mjs + head/ (fingerprint against the committed copy, STAGE),
  join.mjs (old save goes on), weeks.mjs, texts.mjs, say.mjs.

### Phase A: last fixes before the commit
- hub.mjs: the box "places in Europe" and "ranking of countries" is not drawn for a league outside Europe (`zone96`); it crashed there. Phase C puts the continental cups in its place.
- world40.mjs `trim40`: the shorter record book now depends on the career (`world.divisions.length>64`), not on the game: a career that has not joined the new leagues keeps every line, as in package 95.
- Tests changed with a reason in a comment: release34 (page limit 1.85 → 1.89 million letters; the page grew by 36 thousand), release43 (a coach may share his name with a star), world.test (two upper groups, Mexico's cup from season 2, club count), save90.test (shorter book by itself above 64 leagues), lands95-smoke.cjs (skips a cup that starts later).
- Still open for D: rules95 has no texts for leagues 64–84 (the rules box is simply empty there).

## Phase B1 done

Real league forms of the Americas: two tournaments a season, titles by play-offs, zones, divisions, the ladders of AR 2, AR 3 and CO 2.

### Rule fields (clubs90-build.mjs writes them, lands90 `rules90[d]`)
- `halves:n` – two tournaments of n rounds each (AR 1 16, MX 1 17, MX 2 15, CO 1 19, CO 2 15). `yearRounds90` = 2n.
- `crown:1` – set by the builder on every league that has a bar with `prize:'title'`. The table alone makes nobody champion (`t.winner` stays null for halves leagues).
- `zones:[a,b]` + `zoneIds` (AR 1: fixed pairs of rivals, index i of zone A is the rival of index i of zone B) + `mix` (AR 1 `{derby:8,shift:7}`; US 2 `{rounds:[…8 rounds…]}` = rounds against the other conference).
- `divs:[[ids]…]` – US 1, five divisions of six. 34 rounds: once against all, a second match in the division.
- `weeks.until` – last spring day of the league (tour83 `weeks90`).

### Bar fields (bars90)
- `prize:'title'`, `half:0|1` (undefined = one title a season), `upper=d`.
- `edge:[…]` per step: a level tie sends the home (better) side on, no extra time or penalties (career `tie47.edge96`, main.mjs, world `resolve`).
- `seed:1` – from the second step on the best left meets the weakest left.
- Seats `[league,place,kind,arg]`: kind `'c'` champion of tournament `place`; `'z'` place in zone `arg`; `'q'` division winners and the best of the rest (US 1); `'l'` loser of the bar named `arg`; `'y'` place of the year table without that bar's winner. A bar whose seats are all one club is a walk-over (`t.walk96`).
- Names: 'Apertura · …', 'Clausura · …', 'Finalización · …' (same word in all ten languages), 'Faza finałowa · …' (US, MX 3).

### Helpers (world.mjs)
`half96(t,h)` table view of tournament h · `year96(t)` summed table · `final96(t)` order of the year (used for up/down, history, climb90) · `now96(t)` running tournament · `crowns96(t)` · `labels96(d)` · `parts96(t)` (parts90 or zones) · `crown96(c,t,r)` (title scene, honour, one medal) · `quiet96(c,bar)` (play-offs nobody watched) · `stale96(w,d)` · `mixed96`, `divided96`, `zones96`, `bar96`.

### Event fields
`first96` (table of the first tournament, set when round===halves), `crown96:[id,id]`, `zones96:[[ids],[ids]]`, `walk96`, `seeded96`, `quiet96`; scenes get `label96`, `league96`, `place96`; `w.crowns96` holds the season's titles until finish().

### Per league
AR 1 zones 15/15, 32 rounds, two title bars of 16 (final on neutral ground, Córdoba / La Plata, swapped when a club of that town plays), 2 down by the year table. AR 2 final of group winners + ladder of 15 (loser of the final enters at the second step). AR 3 places 2–9 per group. US 1 divisions, 16 in the play-offs (two legs in the first two steps). US 2 conferences 12/12, 8+8. US 3 top 8. MX 1–2 Apertura/Clausura with liguilla of 8 (level tie → better side, final with penalties). MX 3 one liguilla in spring. CO 1 two tournaments, top 8 two legs. CO 2 two tournaments, final of champions + repechage. BR, CL, CO 3 as in phase A (BR 2 and CL 2 play-off days moved off match days: 206/210 and 218/224).

### Older careers
A league event keeps its own `rule90`. A year league begun by older rules ends by its table: autumn bars that touch it are not created (`stale96`), climb90 fills promotions from the table so that as many go up as come down, the next event (begun at the turn) has today's rules, its spring days are re-planned at the turn when their number differs, and a first tournament that closed without play-offs gets its champion quietly at the next season start. Tested in lands96b ('a year begun by older rules…') and by hand with 18 careers saved by phase-A code in autumn, at the bars, in spring and late ($S/ligi/etap3/b1/mid.mjs, on.mjs).
The checker of bot90.mjs must see a season from its start; joined mid-season it reports 'moves … 0 0' and day clashes that are its own (same in phase-A code).

### Simplifications left (for B2/C/D)
- AR 1 and CO 1 relegation: last two of the year table (averages are B2).
- AR 1 real calendar has the zone-v-zone match outside the derby round decided by a draw; here the club that rests in its zone meets the resting club of the other one.
- US 1: the seeding of the play-offs is 1–16 overall (division winners first), no wild-card round, no best-of-three.
- Honour text is 'Mistrzostwo · <league>' for each tournament (twice when both are won); the scene name carries the tournament ('Mistrzostwo · Apertura · …'). Zone headings are 'Grupa A/B' (phase D: Zona/Konferencja names, rule texts).
- `zones90` marks on tables: play-off places of the running tournament, drop by the year table.

### Surprises
- `two83` now asks the bar's own step for two legs (a bar mixes one-leg and two-leg steps).
- The fix list of the checker: home balance 1 for divisions, meetings not checked for zones, bars with walk-over, title bars need a crown on the league, nobody twice a day in bars.
- Days: a year league's second-tournament play-offs must end before day 230, the first-tournament ones run in spring after the league's last round (`until`).

### Left for phase D (found at the end of B1)
- Save size: +6 % mid-season (362 → 384 thousand letters), +11 % at a season start. The tables of the five two-tournament leagues stay plain in the packed save (the table of a second tournament does not follow from all games), `first96` is stored whole, and the fixtures of zones/divisions are not re-derived by save90.mjs. The save comes back to the letter (save90.test.mjs); only the size is open.
- World history holds one champion per league and season: the last one crowned (`crown96.findLast`). The summer page and the archive show that one.
- release34 size limit of the page raised to 1.90 million letters (+5 thousand for B1).

## Phase B2 done (league rules: Brazil 3, Chile 3, averages)

Fields of a rule (clubs90-build.mjs -> rules90):
- `split.groups:[[0,3,4,7],[1,2,5,6]]` with `parts:[[4,6],[4,6],[16,0]]`: after the split the listed places form groups
  (t.parts90 = groups..., rest); a part with 0 rounds plays nothing more. `split.zero:1`: the parts start from nothing;
  the rows of the first phase stay in `t.phase96={id:row}` (form is carried).
- `zones` without `mix` and without play-offs (Chile 3): the zones play only inside (t.count90 for odd zones, one club
  rests a round); `north:[names]` in the builder becomes `zoneIds` so North/South follow the map.
- `avg:n`: n of the `down` clubs go down by the average of three years. `w.avg96[d][id]=[[points,matches],...]`
  keeps the last two finished years (written in turn95, only clubs that stay, only leagues with avg).
- Helpers in world.mjs: `avg96(w,d)` (rows [id,avg,points,games], best first), `down96(w,d)` (who goes down, used
  by climb90 and by the table marks in zones90), `rests96` in lands90 (who rests in an odd zone).
- Brazil 3: title bar 'Finał · Liga Brazylijska 3' (two legs, days 206/212) between the group winners; 4 go up.
- rules95.mjs: heads and news for the groups of BR 3 and CL 3 (6 new lines in 10 languages).

Simplifications (say them to the owner):
- Chile 3: the seventh club of the promotion group is the better fourth by the table (points per zone table), not
  a two-leg tie of the two fourths.
- Brazil 3: the groups are called A and B (in reality B and C of the second phase). Chile 3: the lower group is
  called 'Dolna grupa' because nobody goes down from the lowest level.
- Averages: nothing new on screens; only the relegation marks of the table follow the real candidates (down96).
  A club promoted during the career counts only its own years on the level, the first years count what exists.
- A save made mid-season under phase A/B1 keeps the old rule for the running year of BR 3/CL 3 (stale96) and
  moves to the new rule at the winter turn; the checker of bot90 reads an event's own rule.

Tests: lands96c.test.mjs (10), lands96b adapted in four spots (each with a comment), save90 (tables that start
from nothing stay plain, as Portugal 3), lands96b-smoke.cjs (Chile 3 after its zones).

## Phase C1 done (domestic cups of the Americas in their real form)

Builder (clubs90-build.mjs): a land's own `cup:[{…}]` goes before the plan's cup; `cup:[]` = no cup (Mexico: the
real one has not been played since 2020). Fields written to cups90: `year:1` (calendar year), `pool:{groups,size,
rounds,take}`, `home:1` (final at a finalist's, no neutral ground), `out:[ids]` (clubs that stay outside: the three
from Canada), `late:{clubs,from,weak}` (weak: the weakest of the late ones come in first), `legs`, own `levels`.
`dates` of a year cup: spring days (>230) first, then the autumn days (<=230) of the NEXT game season.

World (world.mjs):
- `cup90(w,cup,now)` returns the event; year cups get `days96` (all days), `year96` (2026+season at the turn),
  `pool96` (= take), `group:true,size,phase` (phase = rounds of the groups), `games96` (games of the groups, set
  when they end). `pool96(t,k)` = pairs of group round k (groups84 + pairs). Pots: clubs in the order of level and
  of last year's table, one of each pot per group.
- turn95 (day 230) creates every year cup with its spring days; `summer96(c,cup,before)` in season() carries the
  running one over the summer (same event object, pushed again, autumn days into the calendar) or, in a career
  that meets the cup for the first time, creates it and plays its spring quietly (no news).
- After the groups: take 2 → winner of a group meets the second of the next one (first leg away), no draw for that
  step; take 1 → a draw. step90/start90/enter90/ladder90 know the groups; upcoming says 'Faza grupowa n'.
- `open95` also means a running year cup: finish() leaves it out of honours, history and records until the season
  of its final; the closed one is in the book of that season (tested in lands96d).
- finals88: `home` cups have no neutral final. hub.mjs: the year in the name of the cup in the picker and on the
  cover, groups drawn as for national tournaments, the note about late entries not for year cups. last63: the
  next matches of a group. bot90 checker: days of a year cup, groups, ladder.

Cups (days are game days; 1 Aug = 0, turn 230):
- BR: 64 clubs. 44 lower play down to 12 (40, 24), level 1 enters at the round of 32; two legs from there to the
  semi-finals, one final in Brasília (day 216, early December).
- AR: all 110 clubs, one match a round, 92 in round one, final in Santiago del Estero (day 216).
- US: 69 clubs (no Canada), single matches, the six weakest of level 1 a round before the other 21, final at a
  finalist's ground (day 106, October).
- CO: 36 clubs of levels 1–2, eight play a first round, semi-finals and final over two legs, final at the finalists'.
- CL cup: 32 clubs of levels 1–2, 8 groups of 4 (two of each level), once against everybody, two go on; two legs
  to the semi-finals, one final in Santiago (day 216). CL league cup: 16 clubs of level 1, 4 groups, home and away,
  winners to two-leg semi-finals, one final (day 176).
- MX: none.

Most matches a first-level club can have in a game season (league + title play-offs + cups, before continental):
BR 47 (38+9), AR 47 (32+8+7), US 46 (34+6+6), MX 46 (34+12), CO 57–58 (38+12+7/8), CL 49 (30+10+9).

Simplifications (say them to the owner):
- AR cup: all 110 clubs instead of the real 64, and the ties are at the drawn host, not on neutral ground
  (only the final is neutral).
- CO cup: a plain ladder; the real one has a group phase for part of the field.
- CL cup groups: once against everybody (3 rounds); REAL.md does not say home and away.
- US open cup: every club of the three levels enters (no amateur rounds); entry of level 1 in two waves by strength.
- BR cup: only the 64 clubs of the game (the real one has 92+ with state qualifiers).

Surprises:
- With C1 the random course of careers in the full world changed (draws of pots, quiet springs): finals88.test
  uses career 9 instead of 4 (4 now moves to Mexico). identity90 hashes were recorded again only because of the
  player-of-the-match fix of v96 (with it undone they were equal; LANDS90=2 worlds differ only in award counts).
- release34 page limit 1.91 million letters (+3 thousand); release44 lets '1/16' stand for 'Round of 32';
  lands95 and lands96 count the days of a cup with its groups; lands96 no longer expects a cup in Mexico.
- Saves made mid-season by phase-A/B code (never shipped) show day clashes of the checker in the joined season
  only (old cup days against today's bars); the seasons after are clean. Shipped careers (21, 27, 64 leagues) join clean.
- Save size was not measured again here (phase D): a running cup keeps `days96` and its games over the summer.

Tests: lands96d.test.mjs (18, in four parts), lands96d-smoke.cjs (Chile: autumn, groups, ladder, summer; three
widths and languages).
- release46 ('adverts bring comfort, not results') weighed four careers and their luck turned against it with the
  new course of careers (5,6 | 3,5 | 4,4 | 3,5). Measured over starts 2–25: first top league in season 3.83 with
  adverts, 3.96 without — no effect; the test now weighs six spread careers (2, 5, 8, 11, 14, 17) and takes about
  three minutes alone.
- release78 lets 'Zaczynacie od 1/16 finału' have no figures in a translation (Sechzehntelfinale, Round of 32).
- lands96d-smoke.cjs added to the browser checks.

## Phase C2 done (the cups of the two Americas, with guest clubs)

Data
- clubs90-build.mjs appends the 46 guests of goscie.json after the 1015 league clubs: ids 1707–1736 south (30, six
  countries), 1737–1752 north (16, seven countries). A guest's entry has the NAME of its country in field 3 and the
  zone ('S'/'N') in field 6; it is in teamData only (no league, `isClub90` false). With LANDS90 ≤ 2 neither the guests
  nor the cups exist (same2 fingerprint of stage 2 equal before and after: f4cd8ffa1230).
- lands90.mjs: `guests96(zone)`, `codes96(zone)`, four entries at the end of `cups90` with `zone`, `tier` (1 main,
  2 second, 3 match of the winners), `year`, `pool`, `play`, `legs`, `dates`, `places` {code: clubs}, `guests`, `byes`,
  `cross` (name of the main cup whose thirds come in), `finals` (towns with seats, one a year), `home` (final at a
  finalist's), and `need` (the last country of the zone: the world has to hold it). NO `land`: no country owns them.

| cup | zone | clubs | places | form | days |
|---|---|---|---|---|---|
| Wielki Puchar Południa | S | 32 | BR 7, AR 6, CO 3, CL 3, guests 13 | 8 groups of 4 home and away, two go on; 1/8, 1/4, 1/2 two legs; final one match, neutral | 403–473 (Apr–May), 13–133 (Aug–Oct), 193 (late Nov) |
| Puchar Dwóch Oceanów | S | 32 (+8 thirds) | BR 6, AR 6, CO 3, CL 3, guests 14 | 8 groups, winners to 1/8; seconds v thirds of the main cup (play-off, two legs); two legs to the 1/2; final one match, neutral | groups as above, play-off 3 and 7 (first days of Aug), then 13–133, final 183 |
| Superpuchar Południa | S | 2 | winners of both | two legs, winner of the second cup at home first | 323, 333 (Feb) |
| Wielki Puchar Północy | N | 27 | MX 9, US 7 (one for the best club of Canada in that league), guests 11 | 22 in round one, 5 wait in the 1/8; all two legs; final one match at a finalist's | 293–493 (Feb to the first days of June) |

Engine (world.mjs)
- `merit96` (order of right: champions — both of a year with two — cup winner, table of the year; Chile: champion,
  second, league-cup winner in the main cup and the cup winner first in the second; Colombia: cup winner first in the
  second; nothing finished yet: the strongest), `visitors96` (guests: an equal share per country, the rest by
  strength and luck), `seats96` (second cup never takes a club of the main cup of that year; both holders enter the
  main cup at the cost of a guest), `cont96` (makes the event: pots by strength, no three of a country in a group),
  `cross96` (thirds at home first; group winners host the return of the 1/8), `squads96` (elevens and strength of the
  guests), prize 16 / 10 / 5 salaries for main / second / the rest, stages 'Baraż o 1/8 finału' and 'Pierwsza runda'.
- Event fields: kind 'cup' (never 'world': the code of Europe filters on 'world' and does not see them), `cont96`
  (tier), `zone96`, `year96` (south), `pool96`/`phase`/`group`/`size`, `play90`, `legs95`, `byes96`, `cross96`,
  `more96` (the thirds that came in), `need96`, `days96`.
- South by calendar year: made at the winter turn with the league year that just ended; a new career or a joining one
  finds the spring of the running year played in silence. North: made in the summer, whole inside one game season.
- finals88: a town of `finals` per season, never a finalist's own. hub: results of a club that came in as a third.
- Fixed on the way (bug of phase B2): a club that goes up from a level could also be sent down from it in the same
  year (spring champion last in the year table, Colombia 2) and a relegated L1 club fell to L3. `climb90` now takes
  the next club above.

Simplifications against reality
- No qualifying rounds: Colombia and Chile have 3 + 3 places (the directive said 4), the guests fill the rest.
- Main cup 1/8: winner of a group against the second of the next one, no draw and no seeding table.
- The cup of the north is a plain ladder; who waits in the 1/8 (two best of each league country and the best guest)
  is our rule, the real one was not confirmed. Its final is at the ground of the drawn host.
- The match of the two winners is two-legged (real form) and is made at the winter turn.
- Guests' footballers take the name lists of Colombia (south), Mexico (north) or the USA (Jamaica, Canada).
- Fame is not scaled apart from the prize; marks of continental places in league tables and rule texts: phase D.
- Entrants: a holder or a cup winner of Colombia/Chile may be a second-level club, as in life.

Surprises
- The random course of careers moved again. lands96d: seed 2 'stay' (USA, saved in the summer), seed 16 from Chile
  (groups from inside), seed 20 (Colombia); among 130 climbing seeds from the USA none had its club in the US cup.
- lands96 numbers: 1753 clubs. bot90 checker: a second team that won promotion stays below when its first team is
  relegated into that league (Belgium, old behaviour, seen with the new course) — allowed by exactly that case.
- Most matches of a club in a game season (seed 1, seasons 2 and 3): Brazil 57 / 59, Argentina 56 / 58, USA 47 / 50,
  Mexico 53 / 52, Colombia 60 / 59, Chile 54 / 53; a guest at most 13. Nobody plays twice a day (checker).
- Save of a three-season career in the full world (same2, seed 7 from Brazil): raw 1 758 402 letters (before C2
  1 708 158), packed 557 379 (543 432). A running career with its week: about 3.31–3.33 million letters raw.

Tests: lands96e.test.mjs (3 + 6 careers of four seasons + 4 careers inside a cup with save/load + 3 old careers),
lands96e-smoke.cjs (five moments, four widths and languages). Old saves old0/old1/old2/now and one made at e1f5fba
join with 0 complaints (join2.mjs).

### C2 finished by a second fork (the first ran out of turns)
- The six red unit files of 18:03 were mostly a tree caught in the middle: after `node lang78.mjs` and a build
  release34 (page minus words under 1.92 M), release44 and finals88 pass as they are.
- release78: Indonesian "Baraż o 1/8 finału" read "Play-off 16 besar" (digit 16, Polish has 1 and 8) → "Play-off 1/8 final".
- save90: the table of the second cup of the south did not pack. Its table counts the 96 group games only, but the
  eight thirds of the main cup get an empty line when they play the play-off; `tableOf(ids,all,late)` in save90.mjs
  now gives such late clubs the empty line too (write and read use the same rule; old saves cannot hold that case).
- world.test: the count of plain ladders leaves the cup of the north out (five byes: 2·(11+8+4+2)+1 = 51 matches,
  now asserted), and the year cups are 9 with a winner / 8 running / 4 with groups; the numbers of matches of the
  two cups of the south (125, 141) and the eight thirds are asserted.
- Final checks after the last edit: unit run 109 files 767 ok + release46 alone 6 ok (it needs more than the 400 s
  of u.sh when the league tests run beside it) = 773, 0 failed; league tests lands90 30, lands95 4×18, lands96 15,
  96b 20, 96c 10, 96d 11, 96e 16, all green; four browser smokes ok; stage-2 fingerprints (origins 0, 7, 12, two
  seasons) equal to e1f5fba; old0/old1/old2/now/e1 join with 0 complaints.

## Phase D done

### D1 — lighter save
Limits: Google keeps one career gzipped under 2 900 000 bytes; iCloud keeps LZMA of three careers and the gallery
under 960 000. Local saves are plain files and have no limit.
Two cuts, only in a world with more than 64 leagues (package 95 saves stay identical, save90 round trip to the letter):
1. Record book (`short90` → `low`, applied in `trim40`): the lines of a man who has only ever played far from the
   player below the first level, or for a guest club, and stands on no list. The best scorer of every club (25 goals
   and more) stays. HONEST: such a man who still plays loses his old sums for that far club and is written again from
   the next season on; no list of the "Klasyfikacje" pages changes (save90.test compares every list), but his own
   all-time number at that far lower-league club would start lower if a page ever showed it.
2. `t.scorers` of every event is emptied at the end of a round (they are read once, by the round report).
Measured, Brazil seed 7 'stay', full world of 85 leagues:
| moment | raw | packed | gzip | LZMA (xz -6) |
| before, season 10 mid-season | 3 516 196 | 905 647 | 327 553 | 274 028 |
| after, season 10 mid-season | 2 138 078 | 613 192 | 203 830 | 166 624 |
| after, end of season 10 | 1 739 341 | 562 027 | 187 185 | 148 808 |
| after, HEAVIEST week of season 10 | 3 287 094 | 788 389 | 280 329 | 233 924 |
Argentina seed 3 'climb', heaviest week of season 10: 3 132 273 / 746 976 / 264 527 / 223 300.
Seasons 1/3/6/10 (lands96f, every sixth step): gzip 189k / 221k / 234k / 270k.
Against the limits: Google 280 329 = 9.7 %. iCloud: three careers all at their heaviest week of season 10 =
701 772 = 73 % (before the cut about 86 %); three at a season's end 446 424 = 47 %. TARGET OF 70 % MISSED BY
3 POINTS in that extreme case. The gallery is not in these numbers: it is sent last and sends fewer finished
careers when room is short (old behaviour of cloud57). What is left in a save at its peak: events 47 % (season
stats and results of 221 events), records 20 %, the rest under 8 % each. The next cut, if ever needed: lines of far
first-level men who stand on no list (a visible risk on club pages, so not done).
Tests: lands96f.test.mjs (sizes asserted: gzip under 285 000, three careers under 75 % of iCloud by 0.85·gzip,
under 12 % of Google, round trip, near lines kept), save90.test.mjs (lists equal, best of every club kept).

### D2 — rules in words
rules95.mjs: leagues 64–84 and the ten cups of the Americas (four of the continents), as built; zone names
(AR 1 Strefa A/B, US 2 Konferencja Wschodnia/Zachodnia, CL 3 Północ/Południe), divisions of US 1; 96 new lines in
ten languages (Apertura / Clausura / Finalización kept as names; "Liguilla" is not used, the text says play-off).

### D3 — pages
League page of a first league of the Americas: a box with the places in the cups of the continent and who has
the right to them, marks on the place numbers (blue = main cup, violet = second cup) by the table of the whole
year, legend with the cups' names, "Gra o tytuł" instead of "Baraż" where the play-off gives a title, the table
of the whole year / season (leagues of two tournaments), the table of the three-year average (AR 1, CO 1), the five
divisions of US 1, both champions of a year in the archive. Continental cups show their own rule text.
Browser: lands96f-smoke.cjs — every one of the 21 leagues and the cups, widths 390 pl / 320 en / 820 es / 360 pt,
nothing wider than the screen, nothing cut, no "Europe"; 52 screenshots looked at (v96/d/shots).
Page: "page minus words" 1 914 663 → about 1 938 000 letters (+24 thousand; limit of release34 raised to 1.945 M
with the reason in the test).

### D4 — offers across the ocean (`near96`, world.mjs; no amount changed)
Europe among itself as before. Inside the Americas: first two levels of another country. Europe → Americas:
only first leagues, only for a man of the first two levels. Americas → Europe: first leagues and the second
leagues of the five big countries, only for a man of the first two levels. The childhood club, a coach who moved
and talks behind the scenes are free of the rule (the "far money" tip follows it).
14 bot careers of 9 seasons, offers by the level of the player's club, before → after:
- Europe 3rd level: from the Americas 11 → 0. Europe 2nd: from 2nd/3rd levels of the Americas 8 → 0.
- South America 3rd level: from Europe 26 of 45 → 0 of 73 (home 39, own continent 27, north 7).
- South America 1st: Europe's first leagues 51 of 78 → 52 of 87 (unchanged on purpose: that is the real path).
Moves over the ocean still happen both ways (S→E 8, N→E 5, E→S 5, E→N 3).
Side effect: the random course of careers moved; lands96e test and smoke lead the bot with `want` now (US seed 2
to a club of the cup of the north, AR seed 7 to a holder of a cup of the south).
Test: lands96g.test.mjs (the rule league by league; 10 careers: no offer breaks it, both ways crossed, the six
academies start at home with the board language PT/ES/EN/ES/ES/ES).

### Still different from real life in stage 3 (honest list)
- Marks of continental places use the table of the whole year only; the real order (champions and cup winner
  first) is applied when the season ends (`merit96`), so a mark can differ from the final entrant by the cup winner.
- Offers: Europe's first leagues of small countries (Ireland, Romania) may still ask a first-level Argentine or
  Brazilian; no nationality/passport rules, no foreigner limits, no winter/summer window shift for year leagues.
- MX: no promotion/relegation (as in life today); US: no Open-Cup places by amateur rounds, Canadian place = best
  Canadian club of the league; Leagues-Cup-like summer tournament absent.
- AR 1: 30 clubs in two zones as built in phase B (life changes its format almost yearly).
- Guest clubs of countries without a league here play only the cups; they have no league table.
- Save: 73 % instead of 70 % at the extreme peak (above).

### D5 — final checks after the last edit (1 Jan, 19:26–19:50 UTC)
Unit run 110 files: 773 ok, 0 failed (release46 inside the 900 s of u.sh). League tests: lands90 30, lands95 4×18,
lands96 15, 96b 20, 96c 10, 96d 11, 96e 15 (three led careers instead of four seeds), 96f 2, 96g 2 — all green.
Browser smokes lands95, 96b, 96d, 96e, 96f: ok. Stage-2 fingerprints (origins 0, 7, 12, seed 5, two seasons)
equal to 1eccf46: b8b60ad18892, e109f1af5cb2, c4169cfe5ab1. old0/old1/old2/now join with 0 complaints.

## Audit fixes part 1

Answer to `AUDYT.md`, findings A1–A5, B1, B6, B7, B9 and the one-line C findings. Rule of the owner: formats
100 % real (the 2027 ones), names fictional. Sources: the audit's own notes plus generic searches (format of the
first divisions of Argentina and Colombia for 2027, the U.S. open cup 2027); nothing about the game was sent out.

| Finding | Outcome |
|---|---|
| A1 Argentina 1 | **Fixed.** One table of 30 clubs, 30 rounds a year in two tournaments of 15: everybody once, one round of derbies (15 pairs meet twice). Title play-offs of the best 16 of the tournament (1 v 16 …), one match at the higher club, final on neutral ground. Down: the last of the year and the last of the three-year average. Zones gone (headings stay only for an old save's running year). |
| A2 Colombia 1 and 2 | **Fixed (1), partly (2).** Colombia 1: 20 rounds a tournament (everybody once + a derby round, no. 10), 40 a year; the best eight play two groups of four, twice each from zero (first two of the table apart, the rest drawn), the winners a two-legged final. Colombia 2 gets the same groups but keeps 15 rounds a tournament: its 2027 form is not confirmed (B11 stays for part 2). |
| A3 USA 1 winter | **Fixed.** Rounds to mid-December (day 210), break to mid-February (310), last round by day 430; a sentence about the break in the rules in 10 languages. |
| A4 U.S. open cup | **Fixed.** 69 clubs, seven rounds from March to October (final day 216): ten of the weakest play a first round, then the round of 64, where the clubs of the first level and five of the second come in; one match, home by draw. |
| A5 Argentina's cup | **Fixed.** 64 clubs (30 + 8 + 7 + 7 + 12 of the two groups of levels 2 and 3; really 30 + 15 + 10 + 5 + 4, the fourth level is not in the game), bracket drawn once, every tie one match on neutral ground in one of ten towns, never the town of either club. |
| B1 continental knock-outs | **Fixed.** One draw after the groups (a winner against a second, winner at home in the return; two clubs of one group may meet, as in reality), then a fixed bracket; from the quarter-finals the club with the better group record hosts the return. North: fixed bracket, byes placed in the draw. Also found and fixed while testing: the group draw could put three clubs of one country together (greedy pots); it now repairs itself by swaps inside a pot. |
| B6 Brazil 2 play-off | **Fixed.** Level aggregate → the higher club goes up, no penalties. |
| B7 USA 3 five clubs | **Kept.** No definitive 2027 list found; swapping clubs changes ids in existing saves. Part 2 with B8. |
| B9 Argentina 2 ties | **Kept for part 2.** Their return in 2027 is confirmed, legs and advantage are not. |
| C2 Brazil cup dates | Fixed (final day 202, clear of the Brazil 3 final). |
| C4 Chile cup final, C5 Chile 1 start | Fixed (day 156; from 280). |
| C12 main southern final 2027 | Set to Rio de Janeiro (reported candidate, not officially decided). |
| C13 Barranquilla | 46 788 in league and cup data. |
| C14 Brazil 2/3 strength | −3 and −5. |
| C3, C8, C1, C6, C7, C9–C11, C15–C17 | Kept: not one-line data fixes (C3 needs June–July = B8; C8 is decided in the match screen). |

Engine notes: a league year begun under an older form (a save of adc3a0d in spring) keeps its own autumn days and
ends by its table; the new form starts with the next year (`stale96`). Before this fix such a year ended one round
short. The checker (`bot90.mjs`) re-reads days after the winter turn and knows derby rounds and group bars.

Tests: lands96b (+3: A3 break, A2 forty rounds, save in the middle of Colombia's groups; B6 and groups inside every
career), lands96d (Argentina's cup: 64, fixed bracket, neutral towns; seeds AR 24, CO 22), lands96e (fixed bracket,
better record hosts; led careers AR 7, US 14, BR 4 with the highest skill), lands96c (Chile 3 seed 9), lands96f
(iCloud line 78 %: the new forms add about 11 thousand bytes a career, 75 % of the room at season ten),
lands95/lands96 (ladders after groups), smokes lands96e/lands96f.

Left for part 2: B2–B5, B8, B7, B9, B10–B19, the missing competitions (state championships, summer cup, Canada's
cup, one-off trophies), Colombia's "invisible point", an automated test with a real save of adc3a0d (checked by
hand: `(plik roboczy poprzedniej sesji, niedostępny)` on six saves, 0 complaints).

## Audit fixes part 2

One commit: `aa1555c` (B8 + B13 + B2 + B16 were developed in one tree and tested together).

### Fixed
- **B8 — year leagues play in June and July.** `weeks90` lengthens the spring grid when `until` > 480; every
  `year:1` league of the six countries now plays to day 570 (23 Jul) with the real breaks: Argentina 1 stops
  1 Jun – 10 Jul (Apertura play-offs on days 462–494), Colombia 1 stops for its June pools and final
  (464–502), Chile 1 keeps its break, which the league cup fills; U.S. levels 2 and 3 play from March through July
  and August to October. No club has more than about 70 matches in a game season (BR 62, AR 55, US 51, MX 53,
  CO 70, CL 55, seed 3). Sources: as in AUDYT B8.
- **B13 — Chile's league cup is the mid-year cup**: groups late May – June, final phase in July
  (`dates [476…566]`). A cup that lies wholly in the spring is not begun in the summer; the finished one stays among
  the events (`kept96`) so that it can be looked at in the autumn, is not written into the book twice, and gives
  its winner the seat of the next year (`merit96`). A new career finds the 2027 edition played.
- **B2 — cup of the north, 27 places of 2027** (`north96`): Mexico 6, USA 6 (without the Canadian clubs),
  Canada 3, Central America 6 (+1 for the missing third Caribbean club), Jamaica 2, three "summer" places; five
  byes: champions of Mexico and the USA, the best of Central America, of the Caribbean, and the first summer place.
  Rule texts in 10 languages.
- **B16 — the final of the north** is at the finalist with the better record from the round of 16 on (points, goal
  difference, goals).
- Tests adapted with reasons in comments (lands96, 96b, 96d, 96e, world, finals88, release52) and the seeds that
  depend on the course were searched again (twice). release52: two honours without a picture of their own share the
  key statue — an old gap that a new course showed; the test now says so.

### Checked at the end
All league tests (lands90, 95 ×4, 96, 96b–g) green; whole unit run green after two course-dependent tests were
moved; five browser checks green; build and page weight (release34) green; iCloud 78 % (lands96f) green; stage-2
fingerprints unchanged (b8b60ad18892, e109f1af5cb2, c4169cfe5ab1). Old saves (by hand, `v96/a/join3.mjs`, four
saves): they play on without errors, 0 complaints from the second season on; in the first season the checker
reports "two matches" for saves taken after the first match day — its own day list is positional; the real
calendar was read directly (`v96/b/dbg2.mjs`: Argentina 1 gets 18 spring days and plays 18 rounds). **There is still
no automated test for old saves** (the saves are about 1 MB each).

### Not built (put back whole, nothing half-built shipped)
| Finding | State | Why |
|---|---|---|
| B3 summer cup of both northern leagues | not built | needs a cross-league pool phase, 2-point shoot-out wins and a league pause; the three "summer" places of B2 go to the strongest remaining clubs meanwhile |
| B4 cup of Canada | not built | Canada's three places: best Canadian first-level club + the two guest clubs |
| B5 qualifying rounds of the southern cups, CO/CL 4+4 | not built | engine lacks a ladder that ends with four survivors and fills a cup later |
| B14 state championships of Brazil | not built | large; January–March stays empty for Brazil |
| B15 national super cups | not built | |
| B7 U.S. level 3 clubs of 2027 | kept | the league's list is not published |
| B9 Argentina 2 ties, B10 Argentina 3 provincial zones, B11 Colombia 2 final phase, B12 Colombia's cup pools | kept | medium engine/data work each; B12 waits for the 2027 text |
| B17 Mexico 3 zones, B18 Argentina's neutral semi-finals, B19 Argentina's annual champion | kept | unverified or small honours work not reached |
| Brazil's one-off pause of 2027 (17 Jun – 28 Jul) | not modelled | Brazil plays through June and July every year |
| Third Caribbean seat | Central America gets it | only Jamaica's clubs exist in the game |
| C1–C10 | open | C8 (away goals in the north) and C2–C5 (dates) are the cheapest next |
