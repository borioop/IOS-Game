# Europe: real regulations 2026/27 (2027 for SE/NO/IE) against the game's set-up

Checked 2 Jan 2027. The game's side was read from `lands90.mjs` (rules90, bars90, cups90, weeks), `clubs90.mjs` (plan90), `world.mjs` (order, places95, draw27, bracket27), `finals88.mjs`, `weather.mjs` (date codes → dates, season 1 = 2026/27). Nothing in the repository was changed.

## How to read the tables

Verdict: **SAME / DIFFERENT / NOT MODELLED / COULD NOT VERIFY**. Each real fact carries the strength of its evidence:

- **[O]** an official page or regulation was read directly.
- **[2]** two independent secondary sources agree (normally English + local-language Wikipedia season pages, which cite the federation; or Wikipedia + the Flashscore fixture list).
- **[1]** one secondary source only: the verdict is provisional.

Official pages read: UEFA regulations (documents.uefa.com, full text of UCL/UEL/UECL/Super Cup 2026/27 regulations), efl.com, dfb.de, ekstraklasa.org, spfl.co.uk, tff.org, bundesliga.at, leagueofireland.ie. **Not reachable from here** (HTTP 403 or time-out), so their facts come from [2]/[1] only: uefa.com, pzpn.pl, 90minut.pl, fff.fr, fpf.pt, rbfa.be, proleague.be, football.ch, kicker.de; rfef.es answers but renders nothing without a browser. Calendars were cross-checked against Flashscore round lists (`flashscore.com/football/<country>/<league>/fixtures/` and `/results/`), abbreviated **FS**.

Official URLs:
- UEFA: `https://documents.uefa.com/r/Regulations-of-the-UEFA-Champions-League-2026/27-Online` (same pattern for Conference League; Europa League and Super Cup read through the same document API). Enforcement date 29 July 2026.
- EFL: `https://www.efl.com/news/2026/march/05/efl-statement--sky-bet-championship-play-off-format/`
- DFB: `https://www.dfb.de/news/rahmenterminkalender-fuer-saison-2026/2027-festgelegt`
- Ekstraklasa: `https://ekstraklasa.org/terminarz/2026-2027/`
- SPFL: `https://spfl.co.uk/news/key-dates-for-202627`
- TFF: `https://www.tff.org/default.aspx?pageID=204&ftxtID=49875`
- Austrian Bundesliga: `https://www.bundesliga.at/de/news/artikel/neu-ab-2026-27-keine-punkteteilung-neuer-tv-verteilungsschluessel-inkl-oesterreicher-topf`
- League of Ireland: `https://www.leagueofireland.ie/news/play-offs-everything-you-need-know/`

Wikipedia pages are named by language and title (for example en "2026–27 Eredivisie"); the downloaded copies are in `(plik roboczy poprzedniej sesji, niedostępny)`.

## Rules the game applies to every country

| Item | Game |
|---|---|
| Tie-break in leagues | points, goal difference, goals scored (`world.mjs order()`); Romania after halving: un-rounded points first |
| Calendar of the first six countries, NL, SC, PT | 15 Aug – 20 Dec, 8 Jan – 20 May; play-offs 22–28 May |
| National super cups | none in any country |
| League cups | England, Scotland, Portugal only |
| Level 3 | never relegates (there is no level 4) |
| B teams, first six countries | no special rule: may be promoted, play in the cup |
| B teams, twelve later countries | never promoted (except PT, AT and BE "climb" rules), no play-offs, no cup |

---

## Poland

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Sizes, rounds | 18 / 18 / 18, double round-robin [O ekstraklasa.org; 2] | 18 / 18 / 18, double | SAME |
| Tie-break | points, head-to-head points, head-to-head goal difference, goal difference, goals [2 pl+en wiki] | points, GD, goals | DIFFERENT |
| Ekstraklasa relegation | 3 down (16–18) [2] | 3 down (2 direct + the place taken by the I liga play-off winner) | SAME |
| I liga promotion | 1–2 up; 3–6 play-off, single matches at the higher-placed club (3v6, 4v5, final) [2] | identical | SAME |
| I liga relegation | 3 down [2] | 3 down (same mechanism from level 3) | SAME |
| II liga promotion | 1–2 up; 3–6 single-match play-off [2] | identical | SAME |
| II liga relegation | 15–18 down; 13–14 play a play-off against III liga runners-up [2] | no relegation | NOT MODELLED |
| B teams | may play up to II liga/I liga, not in the same level as the first team [1] | no restriction | COULD NOT VERIFY |
| Calendar | Ekstraklasa 24 Jul – 22 May; break 17 Dec – 29 Jan [O ekstraklasa.org; FS]. I liga break 14 Dec – 5 Feb, ends 29 May, play-off final 6 Jun [2, FS] | 15 Aug – 20 May; break 20 Dec – 8 Jan | DIFFERENT (start 3 weeks late, spring restart 3–4 weeks early) |
| Cup | 70 teams (54 league clubs + 16 regional winners), single matches, final 2 May 2027, Warsaw [2; pzpn.pl unreachable] | 54 clubs of the three levels, single matches, final 4 May, Warsaw (58 580) | SAME (entrants: regional winners NOT MODELLED) |
| Super cup | 16 Jul 2026, champion v cup winner [2] | none | NOT MODELLED |
| Europe for 2027/28 | 5 clubs: 1st CL play-off round, 2nd CL Q2, 3rd EL Q2 / cup winner EL, 4th UECL Q2 [2 en wiki table + en cup page] | 3 clubs: champion in CL qualifying, cup winner EL, one UECL | DIFFERENT |

## England

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Sizes, rounds | 20 / 24 / 24 [2] | 20 / 24 / 24 | SAME |
| Tie-break | points, GD, goals, then head-to-head [2] | points, GD, goals | SAME |
| Premier League relegation | 3 down [2] | 3 down | SAME |
| Championship play-offs | **new from 2026/27: six clubs (3rd–8th)**. 5th v 8th and 6th v 7th single eliminators at the higher club; two-leg semi-finals against 3rd and 4th; final at Wembley [O efl.com] | four clubs (3–6), single-leg semi-finals, final in London | DIFFERENT |
| League One play-offs | 3rd–6th, two-leg semi-finals, final at Wembley [2] | single-leg semi-finals, final in London | DIFFERENT (legs) |
| League One relegation | 4 down [2] | none | NOT MODELLED |
| Championship relegation | 3 down [2] | 3 down | SAME |
| Calendar | Premier League 21 Aug – 30 May, **no winter break**, matches 26–30 Dec and 1–3 Jan [2, FS]; EFL from 7–8 Aug | 15 Aug – 20 May with a break 20 Dec – 8 Jan | DIFFERENT (no Christmas/New Year football) |
| FA Cup | 700+ clubs, the 92 league clubs from R1/R3, single matches, no replays, semi-finals and final at Wembley, final 22 May 2027 [2] | 68 clubs, single matches, final 4 May, London (90 000) | SAME form; final date DIFFERENT; semi-finals at the final ground NOT MODELLED |
| League cup | 92 clubs, single matches, **two-leg semi-finals**, final 21 Mar 2027 at Wembley; winner enters the UECL play-off round [2] | same entrants, two-leg semi-finals, final 19 Mar in London; no European place | SAME format and date; European place NOT MODELLED |
| Super cup | Community Shield 16 Aug 2026, Cardiff [2] | none | NOT MODELLED |
| Europe for 2027/28 | 4 CL, 2 EL (5th + FA Cup winner), 1 UECL (league cup winner) [O UEFA Art. 3 + 2] | 4 CL, 2 EL (cup winner first), 1 UECL by league place | SAME numbers; UECL route DIFFERENT |

## Germany

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Sizes, rounds | 18 / 18 / 20 [O dfb.de] | 18 / 18 / 20 | SAME |
| Tie-break | points, GD, goals, then head-to-head [2] | points, GD, goals | SAME |
| Direct promotion/relegation | 2 down / 2 up between each pair of levels [O, 2] | 2 / 2 | SAME |
| Relegation play-offs (16th v 3rd) | **two legs**, lower-division club at home first; Bundesliga tie 27 and 31 May [O dfb.de] | one single match, 24 May | DIFFERENT |
| 3. Liga relegation | 4 down to the Regionalligen [2] | none | NOT MODELLED |
| B teams | second teams may play no higher than the 3. Liga and are excluded from the DFB-Pokal [2] | may be promoted to level 2, play in the cup | DIFFERENT |
| Calendar | Bundesliga 28 Aug – 22 May; break 20 Dec – 8 Jan [O dfb.de; FS]. 2. Bundesliga and 3. Liga from 7 Aug, break 20 Dec – 15 Jan [O; FS] | 15 Aug – 20 May; break 20 Dec – 8 Jan | SAME (start of level 1 two weeks early) |
| Cup | 64 teams (36 from levels 1–2, top 4 of the 3. Liga, 24 regional), 6 rounds, single matches, final 29 May 2027, Berlin [O dfb.de; 2] | 56 clubs of the three levels, 6 rounds, single, final 4 May, Berlin (74 475) | SAME form; final date DIFFERENT (real is the last match of the season); entrants simplified |
| Super cup | 22 Aug 2026, champion v cup winner [O dfb.de] | none | NOT MODELLED |
| Europe for 2027/28 | 4 CL, 2 EL (5th + cup winner), 1 UECL [2] | 4 / 2 / 1 | SAME |

## Spain

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Sizes | 20 / 22 / 2 × 20 [2 es+en wiki] | 20 / 22 / 2 × 20 | SAME |
| Tie-break | points, head-to-head points, head-to-head GD, GD, goals [2] | points, GD, goals | DIFFERENT |
| La Liga relegation | 3 down [2] | 3 down | SAME |
| Segunda play-off | 3rd–6th, **two-leg** semi-finals and **two-leg** final [2] | single-leg semi-finals, single final at the higher club | DIFFERENT |
| Segunda relegation | 4 direct (19–22) [2] | 2 direct + 2 single ties against level-3 runners-up | DIFFERENT |
| Level 3 promotion | group winners up; 2nd–5th of both groups in two-leg play-offs for 2 more places (4 up) [2] | winner up; runner-up plays one match against a level-2 club | DIFFERENT |
| Level 3 relegation | 5 per group [2] | none | NOT MODELLED |
| B teams | may not be in the same division as the first team; **no B teams in the Copa del Rey** [2] | may be promoted freely, play in the cup | DIFFERENT |
| Calendar | 15 Aug – 30 May; pause about 21 Dec – 2 Jan [2, FS] | 15 Aug – 20 May; break 20 Dec – 8 Jan | SAME |
| Cup | about 126 teams, single matches at the lower club's ground, **two-leg semi-finals**, final 24 Apr 2027, Seville (La Cartuja) [2; rfef.es not readable] | 82 clubs, single, two-leg semi-finals, final 4 May, Seville (70 000) | SAME |
| Super cup | four teams, semi-finals and final, 2–6 Feb 2027; venue given as Istanbul by en wiki only [1] | none | NOT MODELLED |
| Europe for 2027/28 | 4 CL, 2 EL, 1 UECL [2] | 4 / 2 / 1 | SAME |

## Italy

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Sizes | 20 / 20 / 3 × 20 [2 it+en wiki] | 20 / 20 / 3 × 20 | SAME |
| Tie-break | head-to-head first; title and 17th place decided by a play-off match if level on points [2] | points, GD, goals | DIFFERENT |
| Serie A relegation | 3 down [2] | 3 down | SAME |
| Serie B promotion | 1–2 up; play-off of **six** clubs (3rd–8th): 5v8 and 6v7 single, two-leg semi-finals v 3rd/4th, two-leg final [2] | four clubs (3–6), single-leg semi-finals and final | DIFFERENT |
| Serie B relegation | 18–20 down + two-leg play-out 16th v 17th (4 down) [2] | 3 direct + 3 single ties v Serie C runners-up | DIFFERENT |
| Serie C promotion | 3 group winners + 1 through a national play-off of 28 clubs (4 up) [2] | winner up; runner-up plays one match against a Serie B club | DIFFERENT |
| Serie C relegation | 9 down (last of each group + play-outs) [2] | none | NOT MODELLED |
| B teams | under-23 teams play in Serie C, may go up to Serie B but never into the first team's division; not in the Coppa Italia [1] | no restriction | COULD NOT VERIFY |
| Calendar | 22 Aug – 30 May; no real break (round 16 on 20 Dec, round 17 on 2 Jan) [2, FS] | 15 Aug – 20 May; break 20 Dec – 8 Jan | SAME (break one week longer) |
| Cup | 44 teams (20 A, 20 B, 4 C), seeded bracket, single matches, **two-leg semi-finals**, final 19 May 2027, Rome [2] | 100 clubs of the three levels, two-leg semi-finals, final 4 May, Rome (70 634) | SAME form; entrants DIFFERENT (all of Serie C included) |
| Super cup | single match 22 Dec 2026, Milan [2 it+en] | none | NOT MODELLED |
| Europe for 2027/28 | 4 CL, 2 EL, 1 UECL [2] | 4 / 2 / 1 | SAME |

## France

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Sizes | 18 / 18 / 18 (Ligue 3 is the new professional third level from 2026/27) [2 fr+en wiki; fff.fr unreachable] | 18 / 18 / 18 | SAME |
| Tie-break | points, GD, then head-to-head [2] | points, GD, goals | SAME (third criterion differs) |
| Ligue 1 ↔ Ligue 2 | 17–18 down, 1–2 up; Ligue 2 play-off 4th v 5th (single), winner v 3rd (single), winner v Ligue 1 16th over **two legs** [2] | 2/2 + one single match 3rd v 16th | DIFFERENT |
| Ligue 2 ↔ Ligue 3 | 1–2 up; 3rd–6th play-off, winner v Ligue 2 16th over two legs [1 en wiki] | 2/2 + one single match 3rd v 16th | DIFFERENT |
| Ligue 3 relegation | 3 down [1] | none | NOT MODELLED |
| B teams | reserve teams are not admitted to Ligue 3 or the Coupe de France main rounds [1] | no restriction | COULD NOT VERIFY |
| Calendar | Ligue 1 21 Aug – 29 May; break 13 Dec – 2 Jan [2, FS] | 15 Aug – 20 May; break 20 Dec – 8 Jan | SAME |
| Cup | thousands of amateur clubs; Ligue 1 enters in the round of 64; single matches; final 15 May 2027, Stade de France [2] | 54 clubs, single, final 4 May, Paris (81 338) | SAME form |
| Super cup | Trophée des Champions 16 Aug 2026, Lens [2] | none | NOT MODELLED |
| Europe for 2027/28 | 3 CL league phase + 4th in CL Q3, 2 EL (incl. cup winner), 1 UECL [2] | 3 CL + 1 in qualifying, 2 EL, 1 UECL | SAME |

## Netherlands

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Sizes | 18 / 20 / 18 [2 nl+en wiki] | 18 / 20 / 18 | SAME |
| Tie-break | points, GD, goals, head-to-head [2] | points, GD, goals | SAME |
| Eredivisie ↔ Eerste Divisie, direct | 17–18 down, 1–2 up [2] | 2 / 2 | SAME |
| Promotion/relegation play-off | **six** Eerste Divisie clubs (period winners and best-placed others, 3rd–8th) + Eredivisie 16th, three two-leg rounds. Regular form: the 16th enters at the semi-final. In 2025/26, as a one-off for the World Cup calendar, the 16th entered only in the final [2 nl "Play-offs Nederlands voetbal 2026" + en] | four clubs (3v6, 4v5) + the 16th entering in the final, all two legs | DIFFERENT (six clubs, and normally the 16th plays a semi-final) |
| Eerste Divisie ↔ Tweede Divisie | **no promotion of clubs into the Eerste Divisie and no relegation from it** (closed professional level) [2 nl+en] | 2 up / 2 down | DIFFERENT |
| B teams | Jong teams play in the Eerste/Tweede Divisie, cannot be promoted to the Eredivisie, not in the KNVB Cup [2] | never promoted, no cup (6 reserve sides) | SAME |
| Calendar | Eredivisie 7 Aug – 23 May; break 20 Dec – 8 Jan [2, FS] | 15 Aug – 20 May; break 20 Dec – 8 Jan | SAME |
| Cup | about 110 teams, Eredivisie clubs from the first/second round, single matches, final 18 Apr 2027, Rotterdam (De Kuip) [2] | 6 rounds, single, final 18 Apr, Rotterdam (47 500) | SAME |
| Super cup | Johan Cruijff Schaal, 2 Aug 2026 [1] | none | NOT MODELLED |
| European play-offs | places 4–7 (shifted when the cup winner is among them) play single-match semi-finals and a final at the higher club for the UECL Q2 place [2 nl+en] | none; the UECL place goes by league position | NOT MODELLED |
| Europe for 2027/28 | 1st CL league phase, 2nd CL Q3, 3rd EL Q2, cup winner EL, play-off winner UECL: 2 + 2 + 1 [2] | 1 CL + 1 in CL qualifying, 1 EL, 2 UECL | DIFFERENT (EL/UECL split) |

## Scotland

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Sizes, rounds | Premiership 12: 33 rounds, then split 6/6 for 5 more (38); Championship 10 × 36; League One 10 × 36 [O spfl.co.uk; 2] | 12 (33 + split 6/6 × 5) / 10 × 36 / 10 × 36 | SAME |
| Tie-break | points, GD, goals, head-to-head [2] | points, GD, goals | SAME |
| Premiership relegation | 12th down; 11th plays the Championship play-off winner over two legs (20 and 23 May) [O] | same, two legs | SAME |
| Championship play-off | 3rd v 4th, winner v 2nd, winner v Premiership 11th, all two legs [2] | identical | SAME |
| Championship ↔ League One | 10th down, 1st up; 9th + League One 2nd–4th in two-leg semi-finals and final [2] | identical | SAME |
| League One relegation | 10th down, 9th in a play-off with League Two clubs [2] | none | NOT MODELLED |
| B teams | none in the SPFL [2] | none | SAME |
| Calendar | 1 Aug – 16 May, **no winter break** (rounds on 26 Dec, 2–3 Jan and 9 Jan) [O; FS] | 15 Aug – 20 May, break 20 Dec – 8 Jan | DIFFERENT (start two weeks late; no festive fixtures) |
| Cup | Premiership clubs enter in the fourth round (January), single matches, semi-finals and final at Hampden, final 22 May 2027 [O key dates; 2] | top clubs enter from round 2, single, final 16 May, Glasgow (51 866) | SAME form; final one week early |
| League cup | **group stage**: 8 groups of 5 in July (penalty shoot-out bonus point after draws), group winners + 3 best runners-up + the 5 European clubs in the round of 16; final 13 Dec 2026, Hampden [O; 2] | pure knock-out from 18 Aug, 4 clubs enter late; final 12 Dec, Glasgow | DIFFERENT (no groups); final date and place SAME |
| Super cup | none | none | SAME |
| Europe for 2027/28 | 4 clubs: champion CL Q2, cup winner EL, 2nd and 3rd UECL Q2 [2 en wiki table] | 3 clubs: champion in qualifying, cup winner EL, one UECL | DIFFERENT |

## Turkey

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Sizes | Süper Lig 18; 1. Lig 20; 2. Lig 2 × 18 [2 tr+en wiki] | 18 / 20 / 2 × 18 | SAME |
| Tie-break | points, head-to-head points, head-to-head GD, GD, goals [2] | points, GD, goals | DIFFERENT |
| Süper Lig relegation | 3 down [2] | 3 down | SAME |
| 1. Lig promotion | 1–2 up; play-off: 4v7 and 5v6 **single** matches at the higher club, winners play a two-leg semi-final (one of them against 3rd, who has a bye), single final on neutral ground [2 en "2025–26 TFF 1. Lig" + tr] | seats 4,7,5,6,3; first round **two legs**, semi two legs, final single neutral | DIFFERENT (first round legs) |
| 1. Lig relegation | 4 down [2] | 4 down | SAME |
| 2. Lig promotion | group winner up; 2nd–5th play-off, final single on neutral ground [2] | identical | SAME |
| 2. Lig relegation | 3 per group [2] | none | NOT MODELLED |
| Calendar | 14 Aug – 23 May; break 21 Dec – 15 Jan [O tff.org start dates; FS] | 15 Aug – 20 May; break 20 Dec – 14 Jan | SAME |
| Cup | 2026/27: the group stage of the last two seasons is dropped; knock-out, single matches, **two-leg semi-finals**, final 29 May 2027 on neutral ground [2 tr+en] | 7 rounds, single, two-leg semi-finals, final 17 May, Antalya | SAME form; final venue COULD NOT VERIFY (not announced in the sources read) |
| Super cup | exists (champion v cup winner) [1] | none | NOT MODELLED |
| Europe for 2027/28 | 1st CL league phase, 2nd CL Q3, 3rd EL Q2, cup winner EL, 4th UECL Q2 [2] | 1 CL + 1 qualifying, 1 EL, 2 UECL | DIFFERENT (EL/UECL split) |

## Portugal

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Sizes | 18 / 18 / Liga 3 in 2 × 10 [2 pt+en wiki; fpf.pt unreachable] | 18 / 18 / 2 × 10 | SAME |
| Tie-break | points, head-to-head points, head-to-head GD, GD, wins, goals [2] | points, GD, goals | DIFFERENT |
| Primeira ↔ Liga 2 | 17–18 down, 1–2 up; 16th v Liga 2 3rd over two legs [2] | identical | SAME |
| Liga 2 ↔ Liga 3 | 17–18 down; 16th v third of the Liga 3 promotion group, two legs [2] | identical | SAME |
| Liga 3 format | 18 rounds; top 4 of each series into a promotion group of 8 starting from zero (14 rounds), top 2 up; others in relegation groups with bonus points [2, FS] | identical | SAME |
| Liga 3 relegation | 4 down [1] | none | NOT MODELLED |
| B teams | B teams may be promoted to Liga 2 but not to the Primeira; not in the cups [2] | may climb to Liga 2, at most three there; no cup | SAME (the cap of three COULD NOT VERIFY) |
| Calendar | 7 Aug – 16 May; no break longer than ten days [2, FS] | 15 Aug – 20 May; break 20 Dec – 8 Jan | DIFFERENT (break) |
| Cup | Primeira clubs from the third round, single matches; from 2026/27 **semi-finals single on neutral ground** (22–23 May); final 30 May 2027, Oeiras [1 en wiki citing fpf.pt] | single throughout, final 17 May, Oeiras | SAME form (provisional); final two weeks early |
| League cup | 8 clubs (top 6 of the Primeira + top 2 of Liga 2), quarter-finals, final four in Leiria in January [2] | season 1: the same 8-club form with a final four in Leiria; from season 2 a larger 22-club form | SAME for 2026/27; the enlarged later form COULD NOT VERIFY (no announcement found) |
| Super cup | Supertaça 1 Aug 2026 [1] | none | NOT MODELLED |
| Europe for 2027/28 | 1st–2nd CL league phase, 3rd CL Q3, 4th EL Q2, cup winner EL, 5th UECL Q2 [2] | 2 CL + 1 qualifying, 2 EL, 1 UECL | SAME |

## Belgium

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Pro League | **18 clubs, 34 rounds, no play-offs** (new in 2026/27), 17–18 down [2 nl+en wiki; proleague.be unreachable] | 18, double round-robin, 2 down | SAME |
| Tie-break | points, **wins**, GD, goals [2] | points, GD, goals | DIFFERENT |
| Challenger Pro League | 15 clubs, 30 rounds (FS shows 30), champion up; 2nd–5th play-off, two-leg semi-finals and final, winner up; 2 down; U23 teams cannot go up but can go down [2] | 15, 30 rounds, 1 up + play-off 2–5 (two legs) for a second place, 2 down | SAME |
| Third level | Division 1 VV 16 clubs (champion up); Division 1 ACFF 12 clubs: 22 rounds, then play-offs 6 + 6 with halved points [1 nl wiki] | groups of 16 and 12, double round-robin, winner of each up | DIFFERENT for the ACFF group (no split) — provisional |
| B teams | U23 sides in levels 2–3, never promoted to the Pro League, not in the cup [2] | never promoted to level 1, no cup (9 reserve sides) | SAME |
| Calendar | 7 Aug – 23 May; break 27 Dec – 15 Jan [2, FS] | 15 Aug – 20 May; break 20 Dec – 14 Jan | SAME |
| Cup | Pro League clubs from the round of 32, single matches, **two-leg semi-finals**, final in Brussels (King Baudouin) [2 nl+en] | 6 rounds, two-leg semi-finals, final 17 May, Brussels | SAME |
| Super cup | 31 Jul 2026 [1] | none | NOT MODELLED |
| Europe for 2027/28 | 1st CL league phase, 2nd CL Q3, 3rd EL Q2, cup winner EL, 4th UECL Q2 [2] | 1 CL + 1 qualifying, 1 EL, 2 UECL | DIFFERENT (EL/UECL split) |

## Austria

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Bundesliga | 12 clubs, 22 rounds, split 6/6 for 10 more; **points no longer halved from 2026/27** [O bundesliga.at] | 12, 22 + 10, no halving | SAME |
| Tie-break | points, head-to-head, GD [1] | points, GD, goals | COULD NOT VERIFY |
| Relegation | 12th down, champion of the 2. Liga up [O, 2] | 1 / 1 | SAME |
| European play-off | kept: winner of the lower group v 4th (single), then v 3rd for the last UECL place [2 en table + de wiki] | none | NOT MODELLED |
| 2. Liga | 16 clubs; relegated: 15–16 per de wiki, 14–16 per en wiki [sources disagree] | 16, 1 up, 2 down | COULD NOT VERIFY (2 or 3 down) |
| Third level | Regionalliga in **four** groups from 2026/27 with a promotion round for two places [1 de wiki] | two groups of 16, winners up | DIFFERENT (provisional) |
| B teams | second teams may play in the 2. Liga, cannot go up to the Bundesliga, not in the ÖFB-Cup [2] | may climb to level 2 (max three), no cup | SAME |
| Calendar | Bundesliga 31 Jul – 23 May; break 13 Dec – 22 Jan. 2. Liga break 13 Dec – 26 Feb [FS; 2] | 15 Aug – 20 May; break 14 Dec – 26 Jan for all three levels | SAME for level 1; level 2 restarts a month early in the game |
| Cup | 64 teams, single matches, final 1 May 2027, Klagenfurt [2] | 6 rounds, single, final 1 May, Klagenfurt | SAME |
| Super cup | none | none | SAME |
| Europe for 2027/28 | champion CL Q2, cup winner EL, 2nd UECL Q2, play-off winner UECL [2] | 3 clubs: champion qualifying, cup winner EL, one UECL | DIFFERENT (4 clubs in reality) |

## Switzerland

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Super League | 12 clubs, 33 rounds, split 6/6 for 5 more [2 de+en wiki; FS 33 rounds to 24 Apr] | 12, 33 + split 6/6 × 5 | SAME |
| Tie-break | points, GD, goals [2] | points, GD, goals | SAME |
| Relegation | 12th down; 11th v Challenge League 2nd over two legs (1 and 4 Jun) [2] | same, two legs | SAME |
| Challenge League | 10 clubs × 36, champion up, last down [2, FS 36 rounds] | 10 × 36, 1 up, 1 down | SAME |
| Promotion League | 18 clubs, the best club that is not an under-21 team goes up [2] | 18, 1 up, reserves never promoted | SAME |
| B teams | under-21 teams no higher than the Promotion League, not in the cup [2] | never promoted, no cup (5 reserve sides) | SAME |
| Liechtenstein club | plays in the Swiss leagues, not in the Swiss Cup, takes no Swiss European place [2] | club 1015 set apart: no cup, no Europe | SAME |
| Calendar | 24 Jul – 30 May; break 20 Dec – 16 Jan; Challenge League break 19 Dec – 22 Jan [2, FS] | 15 Aug – 20 May; break 20 Dec – 20 Jan (level 2 to 1 Feb) | SAME (start three weeks late) |
| Cup | 64 teams, single matches, final 6 Jun 2027, Bern [1 for the date] | 6 rounds, single, final 17 May, Bern | SAME form; final date DIFFERENT (provisional) |
| Super cup | none | none | SAME |
| Europe for 2027/28 | champion CL Q2, cup winner EL, 2nd–3rd UECL Q2 [2] | 3 clubs | DIFFERENT (4 clubs in reality) |

## Denmark

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Superliga | 12 clubs, 22 rounds, championship group 6 and relegation group 6 for 10 more, points carried over [2 da+en wiki; FS] | 12, 22 + 10, 6/6 | SAME |
| Tie-break | points, GD, goals [2] | points, GD, goals | SAME |
| Relegation | bottom 2 of the relegation group down [2] | 2 down | SAME |
| 1. Division, 2. Division | 12 clubs each, 22 rounds + split 6/6, 2 up and 2 down [2, FS 22 rounds] | identical | SAME |
| European play-off | one match: 4th (home) v winner of the relegation group (7th) for the UECL Q2 place [2] | none | NOT MODELLED |
| B teams | reserve teams play in a separate reserve league | none | SAME |
| Calendar | 24 Jul – 30 May; break 7 Dec – 19 Feb [FS; 2] | 15 Aug – 20 May; break 6 Dec – 19 Feb | SAME (start three weeks late) |
| Cup | single matches, **quarter-finals and semi-finals over two legs**, final 6 May 2027, Copenhagen (Parken) [2 da+en] | legs [1,1,1,2,2,1], final 5 May, Copenhagen | SAME |
| Super cup | none | none | SAME |
| Europe for 2027/28 | 5 clubs: champion CL play-off round, 2nd CL Q2, cup winner EL, 3rd UECL Q2, play-off winner UECL [2] | 3 clubs | DIFFERENT |

## Sweden (season 2027)

| Item | Real | Game | Verdict |
|---|---|---|---|
| Sizes | Allsvenskan 16 × 30, Superettan 16 × 30, Ettan in two groups of 16 [2 sv+en wiki] | 16 / 16 / 2 × 16 | SAME |
| Tie-break | points, GD, goals [2] | points, GD, goals | SAME |
| Allsvenskan ↔ Superettan | 15–16 down, 1–2 up; from 2026 Superettan 3rd v 4th, winner v Allsvenskan 14th over two legs [1 en wiki 2026; 2027 page not yet written] | identical | SAME (provisional) |
| Superettan ↔ Ettan | 15–16 down, group winners up; 13th and 14th v the Ettan runners-up over two legs [2] | identical | SAME |
| Ettan relegation | 3 per group + play-off [1] | none | NOT MODELLED |
| Calendar | Allsvenskan 2027 from 4 Apr to November [FS]; summer pause 6 Jun – 4 Jul | 15 Mar – 27 Nov | SAME (start three weeks early) |
| Cup 2026/27 | qualifying rounds in autumn, then a **group stage of 8 groups of 4** in February–March, quarter-finals, semi-finals, final at a finalist's ground [2 sv "Svenska cupen 2026/2027" + en] | pure knock-out, 6 rounds, final 17 May fixed in Stockholm (Gothenburg as spare) | DIFFERENT (no groups; final venue) |
| Super cup | none (abolished) | none | SAME |
| Europe | champion CL Q2, cup winner EL Q1, 2nd–3rd UECL Q2 [2] | 3 clubs | DIFFERENT (4 clubs in reality) |

## Norway (season 2027)

| Item | Real | Game | Verdict |
|---|---|---|---|
| Sizes | Eliteserien 16 × 30, 1. divisjon 16 × 30, 2. divisjon 2 × 14 [2 no+en wiki] | 16 / 16 / 2 × 14 | SAME |
| Tie-break | points, GD, goals [2] | points, GD, goals | SAME |
| Eliteserien ↔ 1. divisjon | 15–16 down, 1–2 up; play-off is a **ladder of single matches**: 5th v 6th, winner v 4th, winner v 3rd, then two legs against Eliteserien 14th [2] | 3v6 and 4v5 over two legs, final two legs, then two legs v 14th | DIFFERENT |
| 1. divisjon ↔ 2. divisjon | 15–16 down, group winners up; runners-up meet, winner v 1. divisjon 14th, two legs [2] | identical | SAME |
| 2. divisjon relegation | 3 per group [1] | none | NOT MODELLED |
| Calendar | 2027 season from 13 Mar [FS] to late November/December | 15 Mar – 27 Nov | SAME |
| Cup | now played autumn to spring; single matches; final 29 May 2027, Oslo (Ullevaal) [2 no+en] | 6 rounds, single, final 17 May, Oslo | SAME form; final twelve days early |
| Super cup | none | none | SAME |
| Europe | 5 clubs: champion CL play-off round, 2nd CL Q2, cup winner EL, 3rd–4th UECL Q2 [1 no wiki 2027 table] | 3 clubs | DIFFERENT (provisional) |

## Romania

| Item | Real 2026/27 | Game | Verdict |
|---|---|---|---|
| Liga I | 16 clubs, 30 rounds; play-off of 6 (10 matches) and play-out of 10 (9 matches); points halved and rounded up [2 ro+en wiki; frf.ro/lpf.ro pages cited there] | 16, 30 + [6 × 10] / [10 × 9], halved | SAME |
| Tie-break after halving | points, un-rounded points first, then regular-season results / head-to-head [2] | un-rounded first, then GD, goals | SAME (later criteria differ) |
| Liga I relegation | 15–16 down; 13th and 14th v Liga II 4th and 3rd over two legs [2] | identical | SAME |
| European play-off | 7th v 8th (single), winner v the last European place of the play-off group (single) for a UECL place [2] | 7 v 8, winner v 3rd, single matches | SAME |
| Liga II | 22 clubs, single round-robin (21), then play-off of 6 (10 matches) and two play-out groups of 8 (7 matches); 1–2 up, 3rd–4th to the ties; 4 direct down + a tie between the 6th-placed of the two play-out groups [2 ro+en; FS] | identical | SAME |
| Liga III | **96 clubs in 8 series of 12**, 22 rounds, then play-offs/play-outs, 5 promoted [2] | two groups of 16, 2 up each + a tie between the third-placed | DIFFERENT (deliberate reduction) |
| B teams | second teams cannot be promoted to the first team's level [1] | never promoted | SAME (provisional) |
| Calendar | Liga I 18 Jul – May; break 21 Dec – 15 Jan. Liga II 1 Aug – 23 May, break 15 Dec – 27 Feb [2, FS] | 15 Aug – 20 May; Liga I break 20 Dec – 20 Jan; Liga II resumes 3 Mar | SAME (Liga I starts four weeks late) |
| Cup | play-off round, then a **group stage (4 groups of 6, three matches each)**, quarter-finals, semi-finals, final 12 May 2027 [2 ro+en] | pure knock-out, 7 rounds, final 11 May, Bucharest | DIFFERENT (no groups); final date SAME; venue COULD NOT VERIFY |
| Super cup | 12 Jul 2026 [1] | none | NOT MODELLED |
| Europe for 2027/28 | 4 clubs: champion CL Q1, cup winner EL Q1, 2nd UECL Q2, play-off winner UECL [2] | 3 clubs | DIFFERENT |

## Ireland (season 2027)

| Item | Real | Game | Verdict |
|---|---|---|---|
| Premier Division, First Division | 10 clubs × 36 rounds each [O leagueofireland.ie; 2] | 10 × 36 / 10 × 36 | SAME |
| Tie-break | points, GD, goals [2] | points, GD, goals | SAME |
| Promotion/relegation | Premier 10th down, First Division champion up; play-off: 2nd v 5th and 3rd v 4th over two legs, **single final on neutral ground**, then a single match on neutral ground against Premier 9th [O leagueofireland.ie] | semi-finals two legs, **final two legs**, last match single on neutral ground | DIFFERENT (the final's legs) |
| Third level | FAI National League (new in autumn 2026): in 2027 North and South divisions and a final; the champion meets the bottom First Division club [1 en wiki] | one league of 15, 30 rounds; winner v First Division 10th over two legs | DIFFERENT in form (provisional); the tie with the bottom club SAME |
| Calendar | Premier 2027: 4 Feb – 29 Oct; mid-season pause 4–18 Jun [FS; 2] | 13 Feb – 23 Oct | SAME |
| Cup | single matches, final 7 Nov 2027, Dublin (Aviva) [2] | 6 rounds, single, final 8 Nov, Dublin | SAME |
| Super cup | President's Cup in February [1] | none | NOT MODELLED |
| Europe | 4 clubs: champion CL Q1, cup winner and 2nd–3rd in UECL qualifying [2 en table] | 2 clubs: champion in qualifying, cup winner UECL | DIFFERENT |

---

## The three European club cups, 2026/27

Source: the regulations themselves on documents.uefa.com [O]; dates from the UEFA match calendar as reproduced on en wiki "2026–27 UEFA Champions League / Europa League / Conference League" [1 for exact dates, since uefa.com is unreachable and Annex C of the regulations is an image].

| Item | Real | Game | Verdict |
|---|---|---|---|
| League phase size | 36 clubs in each competition (UCL/UEL/UECL Art. 17) | 36 in each | SAME |
| Matchdays | UCL 8 (4 home, 4 away), UEL 8, UECL 6 (3 + 3) (Art. 17.01) | 8 / 8 / 6 | SAME |
| UCL draw | four pots of nine by club coefficient, title holder top of pot 1; two opponents from each pot, one home and one away; no club of the same association; at most two opponents from one association (Art. 16.01–16.02) | four pots of nine, two opponents per pot, no same country, at most two per country (relaxed only when the draw would fail) | SAME; pots by club strength instead of UEFA coefficient, title holder not forced into pot 1 |
| UEL draw | same pot system as the UCL (UEL Art. 16) | no pot draw | DIFFERENT |
| UECL draw | six pots of six, one opponent from each pot (UECL Art. 16) | no pot draw | DIFFERENT |
| Ranking and tie-break | one table; points, GD, goals, away goals, wins, away wins, opponents' points… (Art. 18) | points, GD, goals | SAME for the first three criteria |
| Who goes through | 1–8 to the round of 16, 9–24 to the knock-out play-offs, 25–36 out; **no drop to a lower competition** (Art. 17.04) | identical | SAME |
| Knock-out play-off pairing | pairs 9/10 v 23/24, 11/12 v 21/22, 13/14 v 19/20, 15/16 v 17/18; seeded clubs at home in the second leg (Art. 19.02) | the game's comment reads "pair 1/2 faces 15/16 or 17/18, 3/4 faces 13/14 or 19/20": the bracket is fixed by league position in the same way | SAME |
| Round of 16 and later | 1/2, 3/4, 5/6, 7/8 placed in a fixed bracket; no new draw; higher-ranked clubs (1–4 in the quarter-finals, 1–2 in the semi-finals) play the second leg at home; the seeding passes to whoever knocks a seeded club out (Art. 19.03–19.04) | fixed bracket from the league table | SAME; second-leg home right by league rank COULD NOT VERIFY in the code read |
| Legs | two legs, extra time and penalties, no away-goals rule; single final on neutral ground (Art. 20–22) | two legs, single final | SAME |
| Dates, league phase | UCL 8 Sep – 27 Jan; UEL 16 Sep – 28 Jan; UECL 15 Oct – 17 Dec | 28 Aug – 9 Jan for all; UECL its first six dates (to 22 Nov) | DIFFERENT (two to three weeks early; the UECL should start in October) |
| Dates, knock-out | play-offs 16–25 Feb, round of 16 9–18 Mar, quarter-finals 6–15 Apr, semi-finals 27 Apr – 6 May | play-offs 21 Jan and 2 Feb, round of 16 14/26 Feb, quarter-finals 16/28 Mar, semi-finals 15/27 Apr | DIFFERENT (about three weeks early until the semi-finals) |
| UCL final 2027 | **Saturday 5 June 2027**, Madrid (Metropolitano) | 26 May, Madrid (70 692) | venue SAME; date DIFFERENT |
| UEL final 2027 | 26 May 2027, Frankfurt | 26 May, Frankfurt (60 100) | SAME |
| UECL final 2027 | 2 June 2027, Istanbul (Beşiktaş) | 26 May, Istanbul (42 590) | venue SAME; date DIFFERENT |
| Later finals | UCL 2028 Munich, 2029 Barcelona; UEL 2028 Bucharest, 2029 Belgrade; UECL 2028 Turin, 2029 Budapest [1 en wiki final pages citing UEFA] | identical lists | SAME |
| Qualifying structure | UCL: champions path Q1–Q3 + play-offs, league path Q2–Q3 + play-offs; all two legs; losers move to the UEL or UECL (UCL Art. 13.02, 15.03). UEL and UECL have their own champions and main paths | one simplified summer phase: champions of the lower-ranked countries and a small league path, two-leg ties, losers drop to the lower cup | SAME in principle; rounds reduced (deliberate) |
| Title holders | UCL and UEL holders are guaranteed a UCL league-phase place; UECL holder enters the UEL (UCL Art. 3.03; UEL regulations) | identical | SAME |
| Cup winners | domestic cup winner takes the association's best UEL place, or the UECL place in the lowest associations (UEL/UECL Art. 3) | identical | SAME |
| Extra UCL places | the two associations with the best collective club results of the previous season get one more league-phase place each (Annex A) | identical | SAME |
| Super cup | single match, UCL winner (home) v UEL winner, neutral ground (Super Cup regulations Art. 11, 14); 12 Aug 2026 in Salzburg; 2027 in Amsterdam [1 for venues] | single match on 12 Aug between the two winners, from the second season on; venue taken from the game's own rotation | SAME form and date; no edition in the first season (NOT MODELLED); 2027 venue probably DIFFERENT |

### Places per country for the next season (game against reality)

| Country | Real | Game | Verdict |
|---|---|---|---|
| England, Spain, Italy, Germany | 4 CL, 2 EL, 1 UECL | 4 / 2 / 1 | SAME |
| France | 3 CL + 1 CL Q3, 2 EL, 1 UECL | 3 + 1 / 2 / 1 | SAME |
| Portugal | 2 CL + 1 CL Q3, 2 EL, 1 UECL | 2 + 1 / 2 / 1 | SAME |
| Netherlands, Belgium, Turkey | 1 CL + 1 CL Q3, **2 EL, 1 UECL** | 1 + 1, **1 EL, 2 UECL** | DIFFERENT |
| Poland, Denmark, Norway | 5 clubs (2 in CL qualifying, 1 EL, 2 UECL) | 3 clubs | DIFFERENT |
| Scotland, Austria, Switzerland, Sweden, Romania | 4 clubs (1 CL qualifying, 1 EL, 2 UECL) | 3 clubs | DIFFERENT |
| Ireland | 4 clubs (1 CL qualifying, 3 UECL) | 2 clubs | DIFFERENT |

The real numbers come from the 2026–27 league tables on en wiki (which copy the UEFA access list); the access list itself (Annex A) is published only as an image. The game ranks only its 18 countries, so the lower ones fall to the bottom of its list; that is why they lose places.

## Announced changes for 2027/28

- UEFA: no format change announced for 2027/28 in the sources read; the 2027–28 Champions League and Conference League pages repeat the 2024–27 format. Finals: Munich (UCL), Bucharest (UEL), Turin (UECL).
- England: the six-club Championship play-off started in 2026/27 and stays.
- Nothing else officially announced for 2027/28 was found for the other 17 countries. This is an absence of evidence in the pages read, not a confirmation.

---

## All DIFFERENT and NOT MODELLED items, most visible first

**A. A fan notices in the first season**

1. England: no football between 20 Dec and 8 Jan; the real Premier League and EFL have no winter break (Boxing Day and New Year rounds). Scotland and Portugal likewise play through.
2. England: Championship play-off is six clubs (3rd–8th) with eliminators and two-leg semi-finals [official]; the game has four clubs and single-leg semi-finals. League One semi-finals are also two legs.
3. Netherlands: the Eerste Divisie is closed at the bottom; the game relegates 2 and promotes 2 from the third level.
4. Germany: both relegation play-offs are two legs [official]; the game plays one match. France: the Ligue 1 tie is two legs after a Ligue 2 play-off of 3rd–5th; the game plays one match 3rd v 16th.
5. Spain: Segunda play-off semi-finals and final are two legs; 4 clubs go down directly from the Segunda; third-level promotion is by group winners plus two-leg play-offs of 2nd–5th. Italy: Serie B play-off is six clubs (3rd–8th) plus a play-out 16th v 17th; Serie C promotes 4 through a national play-off.
6. Champions League final on 5 June and Conference League final on 2 June; the game plays all three finals on 26 May. European league phase and knock-out rounds run about three weeks earlier than in reality; the Conference League starts in August instead of October.
7. Europa League and Conference League league-phase draws have no pots in the game (real: 4 × 9 with two opponents per pot; 6 × 6 with one per pot).
8. Scotland's League Cup, Sweden's cup and Romania's cup have group stages; the game plays them as pure knock-outs. Sweden's final is at a finalist's ground, not fixed in Stockholm.
9. European places: Netherlands, Belgium and Turkey have 2 EL + 1 UECL (game 1 + 2); Poland, Denmark and Norway send 5 clubs, Scotland, Austria, Switzerland, Sweden, Romania and Ireland 4 (game 3, Ireland 2). England's league cup winner gets the UECL place.
10. National super cups exist in Poland, England, Germany, Spain (four teams), Italy, France, Netherlands, Turkey, Portugal, Belgium, Romania and Ireland; the game has none. The UEFA Super Cup is missing in the first season.

**B. A fan of that league notices**

11. Head-to-head comes before goal difference in Poland, Spain, Italy, Turkey and Portugal; Belgium ranks by wins before goal difference.
12. Norway: the 1. divisjon play-off is a ladder of single matches (5v6, then 4th, then 3rd) before the two-leg tie with the 14th.
13. Turkey: the first play-off round of the 1. Lig (4v7, 5v6) is a single match.
14. Ireland: the First Division play-off final is a single match on neutral ground [official].
15. Netherlands: six clubs in the promotion play-off and the Eredivisie 16th normally enters at the semi-final; European play-offs for the UECL place (places 4–7) are missing. Austria and Denmark also have a European play-off that is missing.
16. Germany and Spain: second teams cannot rise as the game allows (Germany: not above the 3. Liga; Spain: never into the first team's division) and do not play in the national cup.
17. Calendars: Poland starts on 24 Jul and resumes only on 29 Jan; Scotland, Switzerland, Denmark and Romania start three to four weeks before the game's 15 Aug; Austria's second level resumes at the end of February.
18. Cup final dates: FA Cup 22 May, DFB-Pokal 29 May, Scottish Cup 22 May, Taça de Portugal 30 May, Swiss Cup 6 Jun, Norwegian Cup 29 May, Turkish Cup 29 May; the game plays them between 4 and 17 May. FA Cup semi-finals at Wembley are not modelled.

**C. Structural reductions (deliberate, low visibility)**

19. No relegation from the third level anywhere (real: Poland 4 + play-off, England 4, Germany 4, Spain 5 per group, Italy 9, France 3, Turkey 3 per group, Portugal 4, and so on).
20. Romania's third level is 8 series of 12 (game 2 × 16); Austria's Regionalliga has four groups from 2026/27 (game 2 × 16); Belgium's ACFF group has a 6 + 6 play-off; Ireland's third level is split North/South.
21. Cup entrants: amateur and regional clubs (Poland's 16 regional winners, England's non-league clubs, Germany's 24 regional qualifiers, France's amateur rounds) are not present; Italy's cup has 44 clubs, not all of Serie C; Spain's cup has no B teams.
22. European qualifying is one reduced phase instead of Q1–Q3 + play-offs in two paths.

## What could not be verified

- Exact official wording for Poland (pzpn.pl), France (fff.fr), Portugal (fpf.pt), Belgium (proleague.be, rbfa.be), Switzerland (football.ch) and Spain (rfef.es): sites refuse or render nothing; facts rest on two Wikipedia language editions and Flashscore.
- Austria 2. Liga: 2 or 3 relegated (de and en wiki disagree). Austrian tie-break order.
- Portugal: the cap of three B teams in Liga 2 and the game's larger league-cup form from the second season.
- B-team rules in Poland, Italy and France.
- Venue of the Turkish and Romanian cup finals; Spanish Supercopa venue; UEFA Super Cup 2027 venue (one source).
- Sweden 2027 and Norway 2027 play-off forms are taken from the 2026 pages; the 2027 season pages are not written yet.
- UEFA access list per association (Annex A is an image) and the exact match calendar (uefa.com unreachable).
