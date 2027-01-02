# Stage 2: review of the preparation

Verdict: ready to build. The engine design closes against the plan and against the code. Nothing has run inside the game yet: all numbers come from scripts next to it. One thing should come before the countries: the smaller save (point 1).

`ligi-gra`, `kraje/` and `/home/user/IOS-Game` were only read.

## What was checked

| Part | How | Result |
|---|---|---|
| Design against the code | every file and line `SILNIK.md` names, opened | references right |
| Design against the plan | ten country files, `puchary.json`, `swiat.json`, both ZASADY files | five things were missing, now in N14, N16, N17 |
| Clubs up and down | `reguly.mjs` 300 drawn seasons, `krytyk-grupy.mjs` 1 000 seasons by strength, with reserve sides and unequal groups | every league keeps its size, 37 leagues, 18 play-offs |
| Days | `dni.mjs`, seasons 1–8, leagues, cups, Europe, play-offs | no two matches of a club on one date, nothing in national windows |
| Names | the check script, and all pools read | passes; four surnames changed. From memory only |
| Parameters | against `swiat.json` | agree; five transfer records are estimates |
| Rule sentences | every one against `kraje/<CODE>.json` | agree after the changes below |
| Translations | all lines in nine languages read; then put into a temporary copy of the game together with all 557 club names | 98 of 98 lines come out as written, no Polish left in the rules |

Club names: none changes in eight languages. In Turkish only capitals differ (İZMİR for İzmir), as with every name in the game today.

Not checked: anything on a screen, the names against a source outside.

## What was corrected

**Engine (`SILNIK.md`, `tmp/dni.mjs`, `tmp/reguly.mjs`)**
- Austria: winter break from 14 December to 26 January, as in the plan; new days on all three levels. Ireland: normal days without a long break.
- Turkey: the two groups of level 3 are drawn, not north and south. Clubs keep their group, the four newcomers go in turn. For the other countries the direction of `axis` is written out.
- Belgium 2 (15 clubs): the free place stands still in the draw. Before, a club could play four in a row at home or away; now two.
- Five cities of the European finals (Bucharest, Dublin, Stockholm, Vienna, Oslo) were missing in `local88`: a finalist could have played at home.
- N16, new: a reserve side goes down when its first team comes into its league.
- N17, new: parts of the plan the design did not name (`pay`, `board`, `rank`, `skoki`, `transferyPrzed18`, `wx`, languages).
- Portugal 3: the promotion eight start from zero (`zero:1`). `halve:0`, as proposed before, would have been read like `halve:false`.
- Romania 1: level points after halving go by the real rule.
- Ireland: the match against the 9th club is on neutral ground.

**Texts (`zasady.mjs`, word lists): 98 lines, 93 before**
- New: the reserve side rule, the name and sentence of the Superpuchar Elity, zero points in Portugal 3, level points in Romania 1.
- Belgium 3: "mostly" from Flanders. In about 38 % of the seasons a Flemish club has to play in the second group.
- Dutch: "een uit- en een thuiswedstrijd", as in stage 1. German and Turkish: the stage 1 words for reserve teams.
- `ruleText90` counts two groups on level 3 and gives keys 27–63.
- The winter break sentence appears only where a league rests more than 40 days.

**Names (`nazwiska.mjs`)**: four pairs met known people. Out: O'Riordan (Connor, footballer), Comerford (Cormac, skier), Gilsenan (Conor, rugby), Lindskog (Anton, handball). In: Hassett, Considine, Kinnane, Nordenberg. The four are now on the known list.

**Parameters (`kraje-own.mjs`)**: comment for Scotland, 6 instead of 8. With 8 it would stand above Poland; the plan has it 14th.

## What remains, with my decision

### Needs the main agent or the owner

1. **Save in iCloud, most urgent.** Three careers at the end of season 21 take about 983 thousand bytes already today; iCloud takes 960. Decision: build the lean save (step 2) first and release it with stage 1, before the ten countries. Season 21 of one career was measured at 320 KB, 141 KB lean.
2. **Ranking of countries.** Today a country only gains. Decision: build the small yearly change (±1 for the three best and the three worst against their place), only in careers with all 18 countries. Otherwise the European places never move, and the plan says they follow the ranking.
3. **Reserve sides (N16)** are not in the plan. Decision: build it, for the Netherlands too. Without it a first team and its second team share a league in about 165 of 1 000 Belgian seasons. It can be left out without harm to anything else.
4. **Portugal 3, zero points.** Two press sources say so, one of them also mentions bonus points; the plan is silent and the federation's rules were not seen. Decision: zero. Way back: one word in the data and one sentence.
5. **"Irish League"** in English is also the everyday name of the league of Northern Ireland. Decision: keep, it follows the pattern of the game.

### For the builder

6. Netherlands 11 and Scotland 6 as start values, and once −1 and −2 in careers of version 3.
7. Ireland, neutral match: a Dublin ground of about 5 000–10 000 seats, another city when a Dublin club plays. Not the ground of the cup final.
8. `hub.mjs` must read `legs`, `split`, `notes`, `winter` and `europe` from `zasady.mjs`. 'Każda para gra mecz i rewanż.' is wrong for Turkey 2–3 and Ireland 2. Two old sentences stop being true: 'Ten kraj ma co sezon tyle samo miejsc w europejskich pucharach.' and 'W Holandii i Szkocji te liczby ważą mniej...'.
9. Stage 1 lines to change when merging: German 'Górna szóstka' = 'Die ersten sechs', 'Dolna szóstka' = 'Die letzten sechs' ('Hälfte' is wrong for Romania); French 'Les clubs européens' = 'Les clubs engagés en Europe'.
10. `names90.test.mjs`: line 13 (list of countries), line 20 (De, Van, von, O'), and `known2` into the list of known people.
11. Weight of a goal 2 / 1.5 / 1 only when a career has all 18 countries; today's formula before, else the oracle breaks.
12. `transferyPrzed18`: not in this stage. Its rules of 2027 are to be checked first and its message has no line. `wx` (weather of towns): stage 3, as in the plan.
13. On a 320-point screen: 'Oeiras pod Lizboną' and the long rules (lines 36, 60, 65, 67, 72, 74, 80, 94, 97 of the word lists). If Oeiras is too long: 'Oeiras' alone.

### Accepted as it is

14. Sweden and Norway play from July with a break of 108 days. The plan says so.
15. A reserve side never goes up, in Sweden and Romania too, where the plan only forbids the league of the first team. Over many seasons most of them end on level 3.
16. French 'Exempt' stands for a free round and for a bye in the cup.
17. Transfer records of CH 8, DK 9, NO 5, RO 3 and IE 0.4 million euros are estimates.
18. Austria has 660 names for 660 players. One more club needs one more first name.
19. Names that sound familiar, but no certain footballer comes to mind, kept: Oliver Overgaard, Manuel Thurner, Kevin Rüegsegger, Shane and Conor Twomey, Afonso Taborda.

## Web

Four searches on real league rules (Portugal 3, Ireland, Romania), with nothing about the game in them. The pages themselves could not be opened from here, so points 4 and 7 and the Romanian rule rest on search results:
- Portugal 3: [A Bola](https://www.abola.pt/opinioes/noticias/reflexao-a-volta-da-liga-3-2025072215434701346), [Flashscore](https://www.flashscore.pt/noticias/futebol-liga-3-liga-3-as-oito-equipas-que-continuam-a-sonhar-com-o-futebol-profissional/ITjTXj8K/)
- Ireland: [League of Ireland](https://www.leagueofireland.ie/news/play-offs-everything-you-need-know/)
- Romania: [Flashscore](https://www.flashscore.ro/stiri/fotbal-superliga-format-play-off-play-out-criterii-de-departajare/rZ4ZSdJl/)

## Scripts of this review

In `tmp/`: `krytyk-grupy.mjs` (groups, reserve sides), `krytyk-dni.mjs` (trial days), `krytyk-nieparzysta.mjs` (15 clubs), `krytyk-slowa.mjs` (find a line).
