# Stage 2: the engine for ten more countries

Countries, in the fixed order: TR, PT, BE, AT, CH, DK, SE, NO, RO, IE.
Code read: `ligi-gra` (world version 3, 27 leagues, 772 numbers used). `W:` below means `ligi-gra/world.mjs`, with line numbers of 30 December.
Nothing in the game was changed. Everything below was checked with small scripts in `etap2/tmp/` (list in section 11).

## 0. In short

- 37 new leagues (64 in all), 11 cups, 18 play-offs a season, 528 new clubs, 29 of today's guests get a league.
- Seven things are new in the engine: play-offs as free lists of seats, two groups on level 3, splits with parts of any size, a merged group (PT), leagues with an odd number of clubs (BE), winter breaks, European places by the ranking with qualifying.
- The rules of all ten countries are ready as data in `etap2/tmp/reguly.mjs`; in 300 drawn seasons per country every league keeps its size. The days are ready in `etap2/tmp/dni.mjs`; no club has two matches on one date in seasons 1–8.
- The save must be made smaller **before** the countries are released. Today three careers at the end of season 21 already need 983 thousand bytes packed and iCloud takes 960. With 64 leagues and no change: about 615 KB for one career. With the lean form: about 220 KB.
- One release, world version 4. Running careers get all ten countries at the start of their next season.

## 1. The ten countries against today's engine

"Has" = the present engine can do it. "New" = number of the point in section 3.

| | Level 1 | Level 2 | Level 3 | Has | New |
|---|---|---|---|---|---|
| TR | 18 clubs, 34 rounds, 3 down | 20, 38; 2 up, 4–7 two legs, winner v 3rd, one match, neutral; 4 down | 2 × 18, 34; 1 up each, 2–5 in each group, final one match, neutral | cup of 74 | N1 N2 N3 N4 N14 |
| PT | 18, 34; 2 down, 16th v 3rd | 18, 34; 2 up, 2 down, 16th v 3rd of the eight | 2 × 10, 18 rounds, then an eight (14) and two sixes (10); 2 up | both ties, 4 B sides, cup of 52 | N4 N8 N9 N10, league cup N14 |
| BE | 18, 34; 2 down | **15**, 30; 1 up, 2–5 two legs up; 2 down | 16 clubs/30 rounds and 12/22; 1 up each | cup of 52, 9 reserve sides | N1 N4 N5 N11 |
| AT | 12, 22 + 10 in sixes; 1 down | 16, 30; 1 up, 2 down | 2 × 16, 30; 1 up each | nothing else | N4 N7 N12 |
| CH | 12, 33 + 5 in sixes; 1 down, 11th v 2nd | 10, 36; 1 up, 1 down | 18, 34; 1 up | **everything** (as SC and NL) | N13 (Vaduz) |
| DK | 12, 22 + 10 in sixes; 2 down | the same; 2 up, 2 down | the same; 2 up | up and down | N7 N12 N14 (second reserve city) |
| SE | 16, 30; 2 down, 14th v winner of 3–4 | 16, 30; 2 up, 2 down, **13th and 14th in two ties** | 2 × 16, 30; 1 up each, both seconds play | level 2 play-off (as SC level 2) | N1 N4 N12 |
| NO | 16, 30; 2 down, 14th v winner of 3–6 | 16, 30; 2 up, 2 down, 14th v winner of both seconds | 2 × 14, 26; 1 up each | level 2 play-off (as NL) | N1 N4 N12 |
| RO | 16, 30, points halved, six (10) and ten (9); 2 down, 13th v 4th, 14th v 3rd | 22, **once each** (21), then 6, 8, 8 (10, 7, 7), every second place; 2 up, 4 down + loser of both sixths | 2 × 16, 30; 2 up each + winner of both thirds | cup form with 4 late clubs | N1 N4 N6 N7 N8 |
| IE | 10, 36; 1 down, 9th **one match** | 10, 36; 1 up, 2–5 two legs, then the 9th; 10th v champion of level 3 | 16, 30; **0 up**, the champion only gets a tie | 36 rounds, cup of 36 | N1 N2 |

All ten also use the days of section 4 (`weeks90`, N12); for CH that is the only change in the world besides Vaduz.

What stops the builder today (`clubs90-build.mjs`): `l.groups!==1`, `l.rounds%(n-1)` (BE 2 has 15 clubs and 30 rounds), `bar.up` must start at `up+1`, `bar.challenge!==1`, `split.halve`, parts above 6, `above.down!==l.up`, an old club whose strength or seats differ from the game, `entry.from` other than two words, and `reserves=[...cup.out,...noEurope]`.

## 2. The data model

### 2.1 One rule per league (`rules90[d]`)

```js
{up, down,                       // straight, per group
 rounds,                         // before a split; missing = everybody twice
 split:{after, parts:[[size,rounds],...], zip:1, halve:'up', merge:4, zero:1},
 weeks:{autumn,to,from,extra,skip}}   // days, section 4; missing = weeks83 as today
```

- Old seasons in a save hold `split:{after,parts:[6,6]}` with `rounds` counting everything (Scotland, `t.rule90`). `rounds90(t)` reads both forms: a part that is a plain number means the old form. Do not change `rule90` inside a running season.
- `t.rule90=rule` stays as it is (W:211): a season always ends by the rules it began with.

### 2.2 Play-offs: a list per country instead of one `bar` per league

```js
bars:[{d, upper, name?, seats:[[league,place],...], play:[4,2,2], legs:[2,2,1], neutral:1, prize:'tie'|'up'|'down', turn:1}]
```

- `seats` stand in the order of `t.alive`: the first `play[0]` clubs play first, the rest wait. `seed` disappears.
- In the lower league a place counts among clubs that may go up; in the upper league, and when `prize` is `down`, it is the place in the table.
- `tie`: the winner plays above, the loser below. `up`: the winner takes a free place. `down`: the loser goes down.
- `turn:1` (SE): the two seats of the upper league change places in every second season.

All rules in this form, as in `reguly.mjs` (seat = [level, group, place]):

| | Play-offs of the season |
|---|---|
| TR 2 | seats 4, 7, 5, 6, 3; play 4,2,2; legs 2,2,**1**; neutral; up |
| TR 3 | in each group: 2, 5, 3, 4; play 4,2; legs 2,**1**; neutral; up |
| PT 2 / PT 3 | [L1 16, L2 3] tie / [L2 16, third of the eight] tie |
| BE 2 | 2, 5, 3, 4; play 4,2; legs 2,2; up |
| CH 2 | [L1 11, L2 2] tie |
| SE 2 / SE 3 | [3, 4, L1 14] play 2,2 legs 2,2 tie / [L2 13, 2nd of group 1] and [L2 14, 2nd of group 2], two ties, `turn` |
| NO 2 / NO 3 | [3, 6, 4, 5, L1 14] play 4,2,2 legs 2,2,2 tie / [2nd of group 1, 2nd of group 2, L2 14] play 2,2 legs 2,2 tie |
| RO 2 | [L1 14, L2 3] tie; [L1 13, L2 4] tie; [17, 18] **down** |
| RO 3 | [3rd of group 1, 3rd of group 2] up |
| IE 2 / IE 3 | [2, 5, 3, 4, L1 9] play 4,2,2 legs 2,2,**1** neutral, tie / [L2 10, L3 1] tie |

Check of the balance at every border (ups = downs, tested 300 seasons): TR 3/4, PT 2/2, BE 2/2, AT 1/2, CH 1/1, DK 2/2, SE 2/2, NO 2/2, RO 2/5, IE 1/0, plus one exchange per tie that the lower club wins.

### 2.3 New fields in a season (event `t`)

| Field | Where set | Meaning |
|---|---|---|
| `t.bar90` (list form), `t.legs83` | `season` | `legs83` = number of two-legged steps. They always come first, so `resolve` can count it down as today |
| `t.count90:[n,...]` | `split90`, `merge90` | matches in every round, only where the number changes during the season (PT 3, RO 1, RO 2). Without it every round has `Math.floor(ids.length/2)`. Everything that cuts `t.games` into rounds uses the helper `slice90(t,k)` |
| `t.late90`, `t.parts90` | `split90` | as today; an empty pair list for a part that rests |
| `w.super90:[a,b]` | `finish` | clubs of the next Superpuchar Elity |
| `w.quali90:{champions,league}` | `europe22` | results of the summer qualifying, for one message and the page of the cup |
| `w.year90:[...]` | `finish` | points of every country in Europe in the last season, for the two bonus places |

## 3. Every new rule: place in the code and smallest change

**N1. Play-offs without a rival, with a waiting club, two ties, "loser goes down", a champion with only a tie.**
- `season` (W:232–243): one `playoff` event for each entry of `bars90`, not one for each league. Days from section 4. Names must be unique, because pages and history look events up by name: `Baraż · <league>`, for a second one `Baraż 2 · Liga Rumuńska 2`, `Baraż o utrzymanie · Liga Rumuńska 2`, and without a group number `Baraż · Liga Rumuńska 3`, `Baraż · Liga Norweska 3`.
- `schedule` (W:448, branch `bar90`): `t.ids=t.alive=seats.map(club)`. Home rule: the club from the upper league is the better side, then the better place, then more points; better side at home in the return or in the only match.
- `climb90` (W:1207): collect for each country all moves first, then change the lists once: `up` best able clubs of every group, `down` last clubs, then every bar by its `prize`. `t.beaten90` (the loser of the last step) is needed for `down`; with `winner` and `ids` it can be read for two clubs, so no new field.
- `moves90`, `zones90` (W:874, 881): places that go up, play, go down come from `up`, `down` and all seats that point at this league, not from `places` and `rival`. A tie with 0 straight ups (IE 3): place 1 is `playoff`, not `promote`.
- `bar90()` (names of the steps), `ladder90` (W:563), `upcoming` (W:585), `enter90` in `lands90.mjs`: step and leg by one helper.

```js
// lands90.mjs
export function step90(t,round=t.round){ // which step and which leg
 const legs=t.bar90.legs;let step=0
 for(;step<legs.length-1&&round>=legs[step];step++)round-=legs[step]
 return {step,leg:round,legs:legs[step]}
}
```
  It replaces every `Math.floor(t.round/legs)`: W schedule, `bar90`, `ladder90`, `lands90.enter90`, `last63.mjs`. `ladder90` today assumes the same number of legs in every step.
- Screens with the old form: `stakes38.mjs` 39–47, `last63.mjs` 107–114, `hub.mjs` 909 and 942 ("Każda para gra mecz i rewanż." is wrong for TR and IE; the right sentences are in `etap2/zasady.mjs`, `legs`), `poster361.mjs` 40 and 63.
- A season in progress: the one written by version 3 has `bar90:{places,rival,legs:2,play,seed}`. One function at load turns it into the list form (`seats` from `d`, `upper`, `direct`; `legs` into an array). Test inputs: `ligi-testy/fundament/zapisy/baraz-24-0..3.json`, `sc-24..26.json`, `nl-21.json`.

**N2. A final of one match on neutral ground.** `finals88.mjs`: `final88` returns true for a `bar90` with `neutral` in its last step; `nobody90` then works. `arena88`: for a play-off take the final city of the cup of that country with its reserve rule (N14): TR Antalya, Gaziantep when Antalya Falez plays. `two83`/`firstLeg83` need no change, because `legs83` has reached 0 by then. IE: the match against the 9th club is one match on neutral ground too (`neutral:1`, point 2 of section 10). Not on the ground of the cup final with its 51 711 seats: a Dublin ground of about 5 000 to 10 000 seats, and another city when a club from Dublin plays.

**N3. Three clubs up, four down.** Falls out of N1. Only `checker` (`bot90.mjs`, "moves") has 1 bar per border fixed in it.

**N4. Two groups on level 3 (TR, PT, BE, AT, SE, NO, RO).** Two groups are two leagues, as in the first six countries, so events, tables, pages and scorers work at once. What is new is who plays in which group next season.
- **TR has no `axis`**: its two groups are drawn, not north and south, and the plan mixes them (Hatay, Adana and Ankara stand in both halves). Every group loses exactly two clubs a season (the first and the winner of its play-offs) and four come down, so a club that stays keeps its group and the four newcomers go in turn: 17th of level 2 to group 1, 18th to group 2, 19th to 1, 20th to 2. Checked in `krytyk-grupy.mjs`.
- Data for the other six (375 clubs): a number `axis` per club, 0 to 1. PT and SE by latitude, north first. NO the coast first: south coast and west (Halden, Tønsberg, Grimstad, Stavanger, Bergen, Molde), then the east round Oslo and the north; by latitude alone the groups of the plan do not come out. AT east and south first, then north and west (Velden with the west, as in the plan). RO east and south first, then Oltenia, Transylvania and Banat. BE Flanders, Brussels, Wallonia; inside Flanders the clubs near Brussels and the language border last (Leuven, Tienen, Denderleeuw), because they are the ones that cross over. The clubs of level 3 must fall into the groups of the plan in season 1 (the builder checks it). The number is **not in the plan**; step 1 writes it. It is not text and needs no translation.
- `groups90(next,w)` in `world.mjs`, called at the end of `climb90` and after a bankruptcy in `sagas40`: all clubs of level 3 of the country sorted by `axis`, the first 10/16/16/16/14/16 (PT, BE, AT, SE, NO, RO) into group 1, the rest into group 2. Sizes never change. In the simulation 0.4–0.8 clubs a season change the group, at most 3.
- This also solves Belgium: both clubs that come down may speak Dutch. With tables by real strength this happens often: in about 38 % of the seasons at least one Flemish club has to play in the second group. So the sentence on the page says "mostly" (`zasady.mjs`, `notes.BE`).
- Readers that take "the league below" as one: `world40.mjs` 211 and `sagas40` (strongest club of the level below: search both groups), `stakes38.mjs` 27, `record55.mjs` 29–36, `academy` (W:31, already works with groups).
- `climb90` reads `upper90(d)` for the lower leagues; that works for two groups. The other direction ("who feeds league d") must be a list.

**N5. Groups of different size (BE 16 and 12).** `perGroup` goes into two rules with their own `rounds`. Nothing else: every loop takes `ids.length`. Builder: check `perGroup[g].teams` against the clubs with `g`.

**N6. Everybody only once (RO 2, 22 clubs, 21 rounds).** `pairs()` and `leaguePairs90` already give it: tested, 10 or 11 home matches, every pair once. In `season` the total is 21 + 10 = 31 dates. The checker line "meetings" expects an even number of meetings with equal home rights and must take `rounds/(n-1)`.

**N7. Splits with parts of any size and any number of rounds** (`split90`, W:259).
- `M` = the longest part. A part with fewer rounds rests on `Math.floor((j+1)*M/(r+1))`, j = 0..r−1, r = M − rounds: RO ten rests on round 5, RO eights on 2, 5, 7, PT sixes on 2, 5, 8, 11. Everybody plays on the last day.
- A part with rounds = 2(n−1) (AT, DK sixes, RO sixes, PT) uses `pairs(part,k)`. No search is needed.
- A part with n−1 rounds: up to 6 clubs keep today's full search, so Scotland stays the same to the bit. For 8 and 10 clubs (RO) the full search is impossible (2^28, 2^45). Use `hosts90` from `etap2/tmp/podzial.mjs`: turn one match, two of one club or three in a ring while the cost falls. Result in 300 draws: nobody more than one home match from equal in the eights (14 of 28 is impossible for some), half a match in the ten; 2 ms a part.
- `half` is per part: (after + rounds of the part)/2, not `t.rule90.rounds/2`.
- `rounds90(t)` = after + M. New `left90(t,id)` = matches this club still has: before the split `after − round` + rounds of the part in which it stands now, after it the rounds of `late90` with this club. Replace `rounds90(t)-t.round` in `record55`, `stakes38`, `dare43`, `events49`, `hub`, `last63`, `life`.
- `leaguePairs90` returns `[]` for a round in which nobody of the event plays; `resolve` must pass over it (the loop does nothing, the round goes up). To test.
- The text in `resolve` (W:802) and in `hub.mjs` (`j%6===0`, "Po 33 kolejkach…", "dolnej szóstki") comes from `etap2/zasady.mjs`, `split[code][level]`: one heading and one message per part.

**N8. Parts filled by every second place, table of RO 2.** `zip:1` in `split90`: the six, then places 7, 9, … 21 and 8, 10, … 22. In `order()` (W:160) the six stands first, then the two eights are read row by row: 7th = better of the two firsts, and so on. So the two sixth clubs are always places 17 and 18, the last four are the last two of each eight, and `down:4` and the seats [17, 18] are right without a special case. The page shows three tables, not this one list.

**N9. Halved points (RO 1).** `halve:'up'`: in `split90`, after the parts are cut, `t.table[id][0]=Math.ceil(points/2)`; goals and matches stay. Rule of the country: a half is rounded up (as written in `zasady.mjs`). The order at the split is taken before halving. Level points inside a part: first the club that got no half point extra, then the one with more points after 30 rounds, then goal difference as everywhere (point 3 of section 10). Data: `split90` keeps `t.half90={id:points before halving}`, `order()` (W:160) compares `half90[i]%2`, then `half90` downwards, before the goals. Only an event with `half90` takes this way, so the oracle is safe. Everything that recomputes a table from results must know it: `save90` (section 6) and the checker.

**N10. The common eight (PT 3).** Leagues 31 (north) and 32 (south), 18 rounds each, both end on day 230.
- When the second of them has played round 18, `merge90(c,a,b)`: the four best southern clubs move to event 31, with their table rows and lines of statistics, and in `w.divisions`. Event 31 then has `parts90=[eight, northern six]`, event 32 `[southern six]`. Event 32 rests as in N7, so both have 32 rounds.
- `t.count90` for both events, because the number of matches in a round changes: 5 before, then 7 or 4 in event 31 (the sixes rest in four rounds) and 3 or 0 in event 32.
- Up: `up:[2,0]`, the bar takes the third club of the eight. B sides may play in the eight, their place goes to the next one.
- The winner of event 32 is fifth in the south: no title for it. `resolve` (W:807, `push52`) and `finish` (honours, history, prize for the first place) must skip a league with `merged`. The champion is the first of the eight.
- Before the split places 1–4 of both groups have the colour of play-offs. After the season `groups90` makes 10 and 10 again.
- Points: the eight start from zero (`zero:1`: the row in `t.table` becomes `[0,0,0]`; statistics of players and `t.games` stay). The two sixes keep their points. Do not write it as `halve:0`: `halve:false` of the plan and a missing `halve` read the same. Point 1 of section 10. The sentence is in `zasady.mjs`.

**N11. A league of 15 (BE 2).** `pairs()` gives 7 matches a round, 14 home and 14 away, 2 free rounds per club: tested. But with an odd number a club gets up to four matches in a row at home or away. `leaguePairs90` therefore calls `pairs([-1,...ids],k)` for an odd league: the free place stands still, nobody plays more than two in a row, everything else stays equal (`krytyk-nieparzysta.mjs`). `pairs` itself does not change, so the oracle is safe. To change:
- `rounds:30` in the rule (the default would be 28).
- `hub.mjs` 948 `size=e.ids.length/2` = 7.5: use the helper `slice90(t,k)` (2.3). The same in `bot90.mjs` 131–138.
- The own club without a match: `upcoming` gives no opponent and `seek` passes over it, as with a bye in a cup. The list of rounds shows `Wolna kolejka` (`zasady.mjs`, `rest`).
- Tables in the middle of the season: clubs have a different number of matches; `stakes38` and `record55` count with `left90`.

**N12. Winter breaks and countries that play from spring to autumn.** There is one calendar for the whole world (1 July to 30 June) and careers move between countries, so SE and NO also begin in July: autumn 15 rounds until 27 November, spring 15 from 15 March. The real order spring–autumn would need a second season clock; the plan (`pause 11-30 → 03-14`) does not ask for it.
- `weeks90(total,rule)` in `tour83.mjs` beside `weeks83`, as in `etap2/tmp/dni.mjs`. `season` calls it only for a rule with `weeks`.
- **The winter market.** It opens only in `complete` when the own league has a match on day 230 (W:1366). In DK, AT, SE, NO and in a free round in BE it would never open. In `seek`: remember the date, `resolve(c)`, then `if(date<=230&&w.calendar[0]?.[0]>230){market(c,false);if(w.market)return}`. In the old world the own league always plays on 230, so this line is never reached there and the oracle stays the same.
- `life.mjs` 6 takes the month from the number of the round: use `matchDay31`. `events49.mjs` 36, 53, 58 (`afterWinter: f.date>230&&f.date<=252`): the first match after the break, whatever its date.
- `health.mjs` counts by dates: a long break heals. That is right.

**N13. Vaduz (CH) and the second teams.** The builder makes three lists: `reserves` (never up, no cup, no Europe), `noCup`, `noEurope`. Vaduz is only in the last two. `reserve90` keeps its meaning; `cup90` (W:249) leaves out `noCup`; `europe22` passes over `noEurope`, also for the champion. Vaduz can be champion of Switzerland and play in play-offs.

**N14. Cups.**
- The ladder: `puchary.json` gives `play` for RO and the league cup of PT; for the others "byes first, then a power of two". All eleven close (`drabinki.mjs`): TR [20,64,32,16,8,4,2], PT [40,32,16,8,4,2], league cup [22,16,8,4,8,4,2], BE [40,32,…], AT [48,32,…], CH [4,32,…], DK [8,32,…], SE [62,32,…], NO [56,32,…], RO [32,48,24,16,8,4,2], IE [8,32,…].
- League cup of PT: field `levels:[1,2]`, 33 clubs without B sides; the builder takes `all` from `cup.levels`. Six come in at the quarter-final: clubs that play in Europe first, then **the best places of last season**. `cup90` sorts by strength; it needs `w.divisions` in the order of last season (the order after `climb90` is not kept) or `w.last90[land]=[six ids]`, written in `finish`. In the first season: strength.
- `late.from`: `{1/8 finału:4, Ćwierćfinał:3}` covers both countries. The four of RO: clubs in Europe first, then strength, as SC.
- Final and reserve city: `final:[city,country,seats,club?]` plus `spare:[{for:[ids],local:[ids],city,seats}]`. `arena88`: when a finalist is in `for`, take `spare`, unless the other finalist is in `local`; then the first city stays (DK: the second `spare`, Esbjerg). Data: TR Gaziantep, AT Wiedeń, DK Brøndby and Esbjerg, SE Göteborg, RO Cluj. CH: the final in Bern is on the ground of Bern Zytglogge, `hosted90` does it already.
- **European finals.** `local88` in `finals88.mjs` has no line for five cities of `europe88` that now have clubs with a league: Bukareszt, Dublin, Sztokholm, Wiedeń, Oslo. Without it a finalist could play a European final or the Superpuchar in its own city. Add `Bukareszt:/^București/,Dublin:/^(Dublin|Inchicore)/,Sztokholm:/^(Stockholm|Solna|Bromma)/,Wiedeń:/^Wien/,Oslo:/^Oslo/`. Lizbona, Porto, Stambuł and Kopenhaga are there already.
- League cup of PT: semi-finals and final in Leiria. `neutral` from the step "4": `final88` asks `t.neutral90>=t.alive.length`.

**N15. Reading the kraje files.** Old clubs whose strength changes together with the countries (`swiat.json`, `dzisiejszaGra`): Salzburg Festspiel 75, Linz Donauhafen 74, Graz Uhrturm 72, Lugano Riva 74, Craiova Olteni 74, Bodø Nordlys, Stavanger Fjord, Bergen Brygge, Lillestrøm Sag +1, Mjällby Fyr 6 000 seats, Saint-Gilles Tram 9 400. The files still hold today's values. The builder keeps comparing them and gets a short list `fix` (id, power, seats) that `lands90.mjs` applies only when `on90` is on and at `join90`. `base31` and `seats42` stay untouched, else the oracle breaks.

**N16. A first team that comes down into the league of its reserve side.** In reality the reserve side then goes down as well (Belgium, Austria, Portugal, the Netherlands). With tables by strength a first team and its second team would stand together in one season out of six in Belgium and one out of eight in Austria. After `climb90`: for every reserve side in a level 2 whose first team is in the same league in `next`, swap it with the best of the clubs that were to go down from there. On level 3 both may stay. 1 000 seasons a country (`krytyk-grupy.mjs`): sizes hold, there is always a club that can stay, it happens about four times in a hundred seasons in Belgium, three in Austria, one in Portugal. The sentence is `notes` in `zasady.mjs`. The plan does not have this rule; it can be left out without harm to anything else.

**N17. What the plan gives every country and the points above do not name.**
- `pay` (PT .7, IE .8): `wage35` at W:938, W:1019 and W:1025 times the factor of the country of the club that pays. Builder: `pay90(n)`, 1 where nothing is written.
- `board` (`kraje-own.mjs`): the list of academy words in `career.mjs:219` goes by `c.origin` and ends at 8 countries; without new words an academy in Turkey says AKADEMIA.
- `rank`, the weight of a goal for the Kryształowy But (`swiat.json`, `rangi`): 2, 1.5 or 1 by country. Today `leaders` (W:831) takes `1+coeff/50`, so a goal in Ireland would be worth 1.04 against 1.38 in England, not half. Use the table of the plan when the career has all 18 countries, today's formula before (oracle).
- `skoki`: from a league of rank 5 (IE) an offer comes at most from a club 12 points stronger, except after a great prize. The plan builds it before `drogi`, so it belongs to step 9, in front of the offers by roads.
- `transferyPrzed18`: no move abroad before the 18th birthday outside the list of the plan. The plan wants the rules of 1 January 2027 checked first, and its message has no line in the word lists. Not in this stage unless somebody checks it.
- `wx` (TR, SE, NO: cold, rainy and hot towns): the builder keeps the field in the data. The plan builds the weather of towns in stage 3; until then Turkey is all Mediterranean, also Erzurum in January.
- `tongues90` (`lands90.mjs`): Irlandia speaks Anglia, Austria speaks Niemcy. Belgium and Switzerland have two or three languages: a list per country, any common one is enough.

## 4. The days

### 4.1 What is fixed

Step to date: 230 = 20 December, 250 = 10 January, 470 = 20 May, 508 = 10 June. The leagues play on tens; national windows (72–104, 158–174, 374–388) and the days moved by `clear83` stay empty; Europe plays on 32, 62, 112, 122, 152, 182, 212, 252, 272, 292, 312, 332, 362, 392, 412, 432, 482. The transfer market of the winter opens after 230 and closes before 250: no league or cup match lies between them. National tournaments from 508.

Free midweeks without Europe: 15, 25, 45, 55, 135, 145, 195, 205, 225 in autumn; 265, 285, 305, 325, 345, 355, 405, 425, 445, 455, 465 in spring.

```js
// even choice of n days from the tens of one half, plus extra midweeks, inside [from,to]
weeks90(total,{autumn=ceil(total/2),to=230,from=250,extra=[],skip=[]})
```

### 4.2 The rule for every country

| | League | Cup days (dates of season 1) | Play-offs |
|---|---|---|---|
| TR | all `from:260` (14 Jan); level 2 `autumn:18` | 15 45 135 195 285 405 465 (18 Aug … 11 Apr, 17 May) | L2 474+478, 484+488, 494; L3 474+478, 484 |
| PT | 1, 2 default; 3 `autumn:18, from:300` (7 Feb) | 25 145 225 305 405 465; league cup 15 45 55 135 205 265 285 (final 29 Jan) | 474+478 both |
| BE | all `from:260` | 45 145 205 265 305 465 | 474+478, 484+488 |
| AT | all `autumn:16,to:220,from:280,skip:[440]` (one break for the whole country, as in the plan) | 25 55 135 285 405 438 (1 May) | none |
| CH | `autumn:18`, from 270 / 290 / 310 | 25 55 145 305 405 465 | 474+478 |
| DK | all `autumn:17,to:205,from:320,extra:[45,145]` | 25 55 135 195 405 445 (5 May) | none |
| SE | all `autumn:15,to:190,from:360,extra:[145,405,425,445,455]` | 25 45 135 345 355 465 | L2 474+478, 484+488; L3 474+478 |
| NO | 1, 2 as SE; 3 `autumn:13,to:190,from:360,extra:[405,445]` | as SE | L2 474+478, 484+488, 494+498; L3 474+478, 484+488 |
| RO | 1 `autumn:20,extra:[45,145],from:270`; 2 `autumn:18,from:340`; 3 `from:300` | 15 55 135 205 345 425 455 (11 May) | 474+478 all |
| IE | default (`pause:null`: no long break) | 25 55 145 285 405 465 | L2 474+478, 484+488, 494; L3 474+478 |

Last match before and first after the break: AT 220 (14 Dec) and 280 (26 Jan); DK 200 (3 Dec) and 320 (19 Feb); SE, NO 190 (27 Nov) and 360 (15 Mar); CH 230 and 270; TR, BE 230 and 260; the rest 230 and 250–340.
Splits fall after: AT day 340 (3 Mar), DK 360 (15 Mar), CH 420 (20 Apr), RO 360 (15 Mar), PT 230 (20 Dec). Superpuchar Elity: 6 (12 Aug), three days before the first league day.

### 4.3 All days, written out

```
TR level 1, 3: 10 20 30 40 50 60 70 110 130 140 150 180 190 200 210 220 230 260 270 290 300 310 320 340 350 360 370 400 410 420 430 450 460 470
TR level 2: 10 20 30 40 50 60 70 110 120 130 140 150 180 190 200 210 220 230 260 270 280 290 300 310 320 330 340 350 370 390 400 410 420 430 440 450 460 470
PT level 1, 2: 10 20 30 40 50 60 70 110 130 140 150 180 190 200 210 220 230 250 260 280 290 300 320 330 340 360 370 390 400 420 430 440 460 470
PT level 3: 10 20 30 40 50 60 70 110 120 130 140 150 180 190 200 210 220 230 300 310 320 340 350 360 370 400 410 420 430 450 460 470
BE level 1: 10 20 30 40 50 60 70 110 130 140 150 180 190 200 210 220 230 260 270 290 300 310 320 340 350 360 370 400 410 420 430 450 460 470
BE level 2 and level 3 group 1: 10 20 30 50 60 70 110 130 140 150 180 190 210 220 230 260 270 290 300 320 330 350 360 370 400 410 430 440 460 470
BE level 3 group 2: 10 30 40 60 110 130 140 180 200 210 230 260 280 300 320 340 360 390 410 430 450 470
AT level 1: 10 20 30 40 50 60 70 110 130 140 150 180 190 200 210 220 280 290 300 310 330 340 350 360 370 390 400 410 430 450 460 470
AT level 2, 3: 10 20 30 40 50 60 70 110 130 140 150 180 190 200 210 220 280 290 310 320 330 350 360 370 390 410 420 430 460 470
CH level 1: 10 20 30 40 50 60 70 110 120 130 140 150 180 190 200 210 220 230 270 280 290 300 310 320 330 340 350 360 370 390 400 410 420 430 440 450 460 470
CH level 2: 10 20 30 40 50 60 70 110 120 130 140 150 180 190 200 210 220 230 290 300 310 320 330 340 350 360 370 390 400 410 420 430 440 450 460 470
CH level 3: 10 20 30 40 50 60 70 110 120 130 140 150 180 190 200 210 220 230 310 320 330 340 350 360 370 390 400 410 420 430 440 450 460 470
DK level 1, 2, 3: 10 20 30 40 45 50 60 70 110 120 130 140 145 150 180 190 200 320 330 340 350 360 370 390 400 410 420 430 440 450 460 470
SE level 1, 2, 3: 10 20 30 40 50 60 70 110 120 130 140 145 150 180 190 360 370 390 400 405 410 420 425 430 440 445 450 455 460 470
NO level 1, 2: 10 20 30 40 50 60 70 110 120 130 140 145 150 180 190 360 370 390 400 405 410 420 425 430 440 445 450 455 460 470
NO level 3: 10 20 30 40 50 60 110 120 130 140 150 180 190 360 370 390 400 405 410 420 430 440 445 450 460 470
RO level 1: 10 20 30 40 45 50 60 70 110 120 130 140 145 150 180 190 200 210 220 230 270 280 290 300 310 320 330 340 350 360 370 390 400 410 420 430 440 450 460 470
RO level 2: 10 20 30 40 50 60 70 110 120 130 140 150 180 190 200 210 220 230 340 350 360 370 390 400 410 420 430 440 450 460 470
RO level 3: 10 20 30 50 60 70 110 130 140 150 180 190 210 220 230 300 310 320 330 350 360 370 390 400 410 420 440 450 460 470
IE level 1, 2: 10 20 30 40 50 60 70 110 120 130 140 150 180 190 200 210 220 230 250 260 270 290 300 310 320 340 350 360 370 400 410 420 430 450 460 470
IE level 3: 10 20 30 50 60 70 110 130 140 150 180 190 210 220 230 250 270 280 300 310 330 340 360 370 400 410 430 440 460 470
```

Check (`dni.mjs`, seasons 1–8, every league with its cups, all European days, play-offs and the Superpuchar): no two matches of a club on one date; nothing in a national window; the right number of rounds. Smallest gap: 1 day between league day 30 and Europe 32, which today's leagues have too; without Europe 2–3 days. Most matches in 30 days: 7–11, in spring in SE and NO level 2 12.
The cup days lie outside Europe's midweeks, and the first cup rounds are played by clubs without Europe anyway.
Most matches of one club in a season: TR 57, PT 59, BE 56, AT 54, CH 60, DK 54, SE 53, NO 52, RO 61 (accepted in the plan), IE 58.

## 5. Europe

### 5.1 Places

`places22(w)` (W:1148). When `w.coeff.length===lands.length` and the season just finished had all leagues, order all 18 countries and read the row k = place:

```js
const row=k=>[k<4?4:k<5?3:k<6?2:k<9?1:0, k<6?2:k<17?1:0, k<6?1:k<9?2:1, k<4?0:1] // Elity, Kontynent, Odkrywcy, one club in the qualifying
```

and add one place in Elity for each of the two countries with the best last season among the places 1–9. Checked against `puchary.json` (`miejsca.mjs`): with the bonus at EN and ES it is the plan's table line by line, 24+2 / 23 / 21 straight places, 14 clubs in the qualifying. Otherwise today's function, unchanged: old careers in their first summer, and every career in its first season.

- Strength of the countries at the start (`coeff` in the builder): the numbers of `kraje-own.mjs`: PT 12, BE 10, TR 9, DK 7, NO 7, AT 6, CH 6, SE 6, RO 5, IE 2. Then NL must be 11 (today 12) and SC 6 (today 8), or the ranking on the screen puts Scotland above Poland. Ties are broken by a fixed list EN ES IT DE FR PT NL BE TR PL DK NO AT SC CH SE RO IE, not by the number of the country. For a career of version 3 `join90` takes 1 from NL and 2 from SC once.
- Season points for the bonus: 2 for a win, 1 for a draw in the three cups, divided by the number of clubs of the country; `finish` writes `w.year90`.
- Today a country gains only by winning a cup (+2, W:794) and nobody ever loses. The table of places would almost never change. Proposal: once a year ±1 for the best and the worst three countries against their place (open point 4).

### 5.2 Order in `europe22` (W:1160)

1. Straight places in Elity, by the table of the league, without `noEurope`.
2. Qualifying, by strength (`w.power`) with luck, two legs, only the result is kept. Champions' path, 12 clubs: champions of the places 10–18 and 3 champions from other countries. The 8 weakest play, 4 losers to Odkrywcy; the 4 winners meet the 4 strongest: 4 to Elity, 4 to Kontynent. League path, 6 clubs: the first club without a place in Elity from the places 5–9 and 1 other: 3 to Elity, 3 to Kontynent.
3. Kontynent: the cup winner first, when he is not in Elity already, then the table. For place 18 the cup winner is first in Odkrywcy.
4. Odkrywcy by the table.
5. Clubs from other countries: 3 / 6 / 11 straight.
6. Winners of last season's cups go up as today, in place of a club from another country.
Sum 36 / 36 / 36, all 108 different.

Messages for the own club: the three texts in `zasady.mjs`, `europe.news`. Place: the summer page and `c.log`, from `w.quali90`.
`draw27` accepts three clubs of one country against one opponent only as a last way; at most 6 English clubs can stand in Elity (4 + bonus + holder), today's limits hold.

### 5.3 Today's guests

- 68 guests: 29 from the ten countries (NO 4, PT 5, BE 5, TR 4, DK 4, AT 3, CH 2, RO 1, SE 1; places in the three cups 8 / 9 / 12), 8 Dutch and Scottish clubs that have a league since stage 1, 31 from other countries (5 / 11 / 15).
- First season with the new leagues: the same 29 clubs play in Europe under the same numbers. They now also play in their league and cup, their results count for `w.coeff`, and they have full pages. Nothing in `europe` (season26) changes.
- From the next summer they need a place like everybody else.
- Of the 31 guests from other countries 20 get straight places and 4 come into the qualifying (3 champions, 1 other). Which ones: strength plus luck each summer, so all of them appear over the years. The stage with their own countries can replace them one by one, because `isClub90(id,w)` decides, never the number.

### 5.4 Superpuchar Elity

One match on day 6 between `w.super90`, from the second season. `season` adds an event `cup` with two clubs, `finals88` gives a neutral city (from the European list, not a city of a finalist). The two winners are always different clubs, because nobody plays in both cups in one season. The name has a line in ten languages now (`zasady.mjs`, `europe.super`); it had none. Two medals, one line in history. The domestic super cups come in the last stage, as the plan says.

## 6. Numbers, size, time

### 6.1 Clubs, ids, leagues

| | New clubs | Ids | Old guests | Leagues |
|---|---|---|---|---|
| TR | 70 | 772–841 | 4 | 27–30 |
| PT | 51 | 842–892 | 5 | 31–34 |
| BE | 56 | 893–948 | 5 | 35–38 |
| AT | 57 | 949–1005 | 3 | 39–42 |
| CH | 38 | 1006–1043 | 2 | 43–45 |
| DK | 32 | 1044–1075 | 4 | 46–48 |
| SE | 63 | 1076–1138 | 1 | 49–52 |
| NO | 56 | 1139–1194 | 4 | 53–56 |
| RO | 69 | 1195–1263 | 1 | 57–60 |
| IE | 36 | 1264–1299 | 0 | 61–63 |

528 new clubs, next free id 1300. In every country level 3 first (group 1, group 2), then 2, then 1. The builder has `[3,2,1]` and `d0=leagues.length+3*lands.length`: count the rows instead. New players 2 000 881 to 2 006 688 (608 clubs × 11), room for 2 000 clubs. League clubs 502 → 1 059, league matches a season 9 394 → 18 206.
`zasady.mjs` numbers `ruleText90` in this order now (27–63).

### 6.2 Size of the save

Measured on careers played by the bot with 27 leagues (KB; xz = LZMA as on iPhone, gz = GZIP as on Android):

| | raw | xz | gz |
|---|---|---|---|
| start of season 1 | 95 | | |
| end of season 1 | 945 | 154 | 234 |
| end of season 3 | 1 000 | 184 | 261 |
| end of season 21 | 1 686 | 320 | 412 |
| of it: records (12 552 lines) | 430 | 133 | |
| own match history | 343 | 22 | |
| lines of cups and Europe | 237 | 37 | |
| league matches | 170 | 25 | |
| league lines (5 523) | 160 | 35 | |

The end of a season is the largest moment; the start is about 560 KB smaller. Limits: `ios/Cloud.swift` 960 000 bytes for **all three careers and the gallery together**; `android Play.kt` 2 900 000 for **one** career.

| One career, season 21, KB | raw | xz | gz | three careers packed, in thousand bytes (limit 960) |
|---|---|---|---|---|
| today, 27 leagues | 1 686 | 320 | 412 | 983: **already too much** |
| stage 2, no change | ≈ 2 900 | ≈ 615 | ≈ 780 | only one fits |
| 24 countries, no change | ≈ 3 600 | ≈ 780 | ≈ 990 | only one fits |
| today, lean | 853 | 141 | 178 | 433 |
| stage 2, lean | ≈ 1 300 | ≈ 220 | ≈ 280 | ≈ 680 |
| 24 countries, lean | ≈ 1 600 | ≈ 270 | ≈ 340 | ≈ 830 |

Android has room in every case. iCloud needs the lean form, and needs it now.

What to make leaner, in the order of gain (measured with `chudy.py` on the same save):
1. **Packed form, nothing lost**: matches as two numbers in the order of the fixtures, lines of players by club and place in the team, league tables computed from the matches. 1 686 → 1 292 raw, 320 → 247 xz.
2. **Light lines abroad**: in foreign leagues below level 1 and in foreign cups only goals and assists. → 227 xz.
3. **Records of the world** (`trim40`, `world40.mjs` 157): own country and national teams as today. Abroad on levels 1–2: per club the 3 best present and 2 best former scorers, 1 in assists, 1 in clean sheets, from 10 up. Level 3 abroad: only from 60 goals. Rating rounded. 12 552 → 4 947 lines. → **141 xz**.
4. Kept for later, if needed: only the changed places of the squads (3 162 of 7 381), no history of foreign third levels.

Points 2 and 3 change what a career holds, so they work only when `on90` is on: the oracle hashes the whole career with `LANDS90=0` and must not see them. Point 1 works only on the text that is written, never on the career in memory.

Form: new module `save90.mjs` with `write90(c)` and `read90(text)`, used by `save()` and `read()` in `hub.mjs` (152, 220) and by `cloud57`. The text keeps `stage` and `ability` at the top, because `save()` and the copy `.bak` look at them. Old plain saves open as before. A file written in the new form needs a higher world version, so that an older game keeps it closed (`newer90`): 4 when it comes out together with the countries. If the lean save is released earlier (open point 7), it takes 4 and the countries take 5.
The table of RO 1 (halved), PT 3 (merged) and an unfinished split must be computed with the rule, or be stored as they are: store the table when `t.parts90` exists.

### 6.3 Time

Measured here, on a busy computer: round 24–30 ms, start of a season 47–74 ms, end of a season 309 ms (870 ms under load). Share of the time: `resolve` 30–33 % (more than half of it `score`), `finish` 15 %, `leaders` 12 %, `table52` 5 %, writing the save 13–16 ms per MB.
Projection for 64 leagues: round ≈ 34 ms, start ≈ 125 ms, end ≈ 600 ms; a phone needs about four times as long. The end of a season (≈ 2.4 s) must be cut:
- `finish`: `whole()` (W:1264) walks through all lines for every name. Build one Map by player once.
- `objective22` (W:1199) builds and sorts the scorers of all leagues to read one line: read `t.stats[w.me+'.0']` directly.
- `leaders` (W:828): choose and sort first, make names (`athlete`) only for the lines that are shown.
- `season` (W:202): `athlete()` for every player of the world only to get a level: use `level90(c,pid)` (W:653); keep `band31` in a table.
- `score`: in foreign leagues below level 1 no ratings, only scorers and assists (goes with light lines).
Aim: round ≤ 30 ms, start ≤ 80 ms, end ≤ 300 ms with 64 leagues, measured with `ligi-testy/etap1/czas.mjs`.

## 7. Running careers

- `world90=4`. One release with all ten countries: no career ever has a part of them.
- `join90` (W:104) already works for any number of missing leagues: version 2 (21 leagues) and version 3 (27) get theirs at the start of the **next** season. The running season ends with its own leagues, rules and days.
- The 29 guests keep number, strength, squad and what they won. `join90` writes `base31` only for ids from 692: correct. `fix` (N15) is added there: `w.power[id]+=new−old`, so a career keeps its own development.
- Added to `join90` for version 3: coeff of NL −1 and SC −2. For version 2: the start values.
- The first summer uses today's European places, because the season was played with fewer countries (5.1).
- `trim40` works once at the first save with version 4: the own club, own country, the player's own records and the national teams are never cut. Records that the player holds or that name him are never cut.
- A season of version 3 in the middle of play-offs, a cup or the Scottish split: `bar90` in the old form (N1), split in the old form (2.1).
- After version 4 the career cannot go back to an older game: `newer90` keeps it closed, as today.

## 8. Tests

Seconds each, except the last three.

1. `clubs90-build.mjs` stops on: a border that does not balance (sum of ups, bars and downs), a ladder that does not close, a season-1 group that does not follow from `axis`, a day used twice (code of `dni.mjs`), an unknown word in the plan.
2. `rules90.test.mjs`: the table of 2.2 for all 37 leagues; 300 drawn seasons per country (code of `reguly.mjs`) through the real `climb90`.
3. Splits: 300 drawn tables for AT, CH, DK, RO 1, RO 2, PT: rounds per club, home matches within 1 of equal, last day everybody, no club overtakes a part, RO halving (31 → 16, 30 → 15) and level points after it, PT 8 + 6 + 6 with the eight from zero, and no title for the winner of event 32.
4. `sprawdz.mjs` / `bot90.mjs` checker, to be made general: the last autumn day comes from the rule (today 230 for all, line 135); matches in a round from `slice90`; moves counted by level; sizes of the groups; bars with their `prize` and one-match steps (lines 156–160); two matches on one day for leagues, cups, bars, Superpuchar and Europe together; European places against the table; 108 different clubs, 24 others at most in the draw.
5. Winter: careers that start in SE, DK, AT and with a free Belgian club: `market` opens exactly once between 230 and 250.
6. Every kind of play-off for the **own** club: 18 bars × win, loss, waiting club (TR 3rd), neutral final, one match in IE; page, message and next season's league. Every league as own league for two seasons.
7. Saves: `write90`/`read90` equal for all saves in `ligi-testy`, then one season played from both copies, byte for byte.
8. Old careers: `fundament/zapisy/*.json` (version 2, version 3 in play-offs, cups, after the split) play on for three seasons; before and after: own records, medals, history, money the same.
9. Identity: `wyrocznia.mjs` short after every step (`LANDS90=0`), full at the end. It must stay `IDENTICAL`; the changes in `seek`, `split90`, `finish`, `leaders` are where it can break.
10. Long careers: 16 origins × 20 seasons with the checker; size and time of every season; strength of the leagues per season (no country may drift by more than 3).
11. `bundle.mjs` and `extract44.mjs` know the new modules (`save90.mjs`, `axis` data); no text without translation in ten languages.

## 9. Order of the work

One agent after another in one folder. After every step: `wyrocznia` short IDENTICAL, the checker over 4 origins × 3 seasons, and the check in the last column. Steps 2 and 3 come before the big data goes live, so that the first run with 64 leagues is already small and fast.

| | Step | Files | Finished when |
|---|---|---|---|
| 1 | Builder: rules as data, `axis`, three lists of clubs without rights, `fix`, league cup levels, spare cities, money and coeff from `kraje-own.mjs`. Countries behind a second switch (`LANDS90=3` = as stage 1) | `clubs90-build`, `clubs90`, `lands90` | tests 1, 2; numbers of 6.1; with the switch at stage 1 the hash of today's careers is the same |
| 2 | Lean save: packed form, light lines, records | `save90` new, `hub` read/save, `cloud57`, `world40.trim40` | test 7; season 21 ≤ 150 KB xz with 27 leagues |
| 3 | Speed | `world` finish, leaders, objective22, season, score | same hash with 27 leagues as after step 2; end of season half of today |
| 4 | Calendar and winter market | `tour83`, `world` season/seek, `events49`, `life` | test 5, check of days |
| 5 | Play-offs and moves, two groups, reserve sides under their first team (N16), bankruptcy, academy | `world`, `lands90`, `finals88`, `world40`, `last63`, `stakes38` | tests 2, 6; old seasons in play-offs open |
| 6 | Splits: AT, DK, CH, then RO, then PT; league of 15 | `world`, `record55`, `dare43`, `hub` tables | test 3 |
| 7 | Cups: league cup PT, spare cities, five cities in `local88` | `world.cup90`, `finals88` | ladders, two-matches check |
| 8 | Europe: places, bonus, qualifying, Superpuchar | `world` places22, europe22, finish, season | 108 clubs over 30 seasons, table of 5.1 |
| 9 | Screens and texts in ten languages, `pay`, `board`, weight of a goal by `rank`, the limit of `skoki`, then offers by `drogi`, neighbours and languages of `swiat.json` | `hub`, `words44`, `lang78/*`, `transfers31` | text check, browser on the small phone |
| 10 | Switch on, long careers, all old saves, full oracle, bundle | tests only | tests 8–11 |

Steps 5 and 6 are the largest; do not put them into one hand. Only step 9 needs a browser. Not in this list because other files prepare them: names of players, texts (`zasady.mjs`, `slowa-pl-en.txt`), money.

## 10. Open points, each with what is built if nobody decides

1. **PT, points of the first phase in the common eight.** The plan says only that they are not halved. Built: the eight start from zero (`zero:1`), as two press sources describe it (one of them also mentions bonus points and contradicts itself); the federation's own rules were not seen. If the points should stay after all: drop `zero:1` and put 'Punkty zostają.' back into `zasady.mjs`.
2. **IE, last match against the 9th club.** Built: one match on neutral ground (`neutral:1`), as in the real play-offs of 2023, 2024 and 2025.
3. **RO, equal points after halving.** Built: the real rule, the club without the extra half point first, then more points after 30 rounds, then goal difference (N9).
4. **Ranking of countries.** Built: +2 for a trophy as today. Proposal: a small change every year, or the places move only once in many seasons.
5. **`axis`** for 375 clubs has to be written (step 1).
6. **Record transfers** of CH, DK, NO, RO, IE are missing in the plan; `kraje-own.mjs` has estimates.
7. **iCloud today**: three long careers of the present game do not fit already. The lean save could be released before the countries.
8. **SE and NO** play from July, with the real winter break, not from March to November. That is what the plan says; a fan will see it.
9. A second team in the same league as its first team: see N16.

The critic's decision on every point stands in `PRZEGLAD.md`.

## 11. Scripts

All in `codex/dane/etap2/tmp/`, run with `NODE_OPTIONS= node <file>` from that folder; some seconds each.

| File | What it gives |
|---|---|
| `reguly.mjs` | the rules of all ten countries as data; 300 seasons of ups and downs |
| `dni.mjs`, `lista.mjs` | `weeks90`, the days of every country, the check for two matches on one date |
| `podzial.mjs` | `hosts90` for parts of 8 and 10 clubs |
| `kolejki.mjs` | rounds of every league from `pairs()`: 15, 22, 10, 14 clubs |
| `drabinki.mjs` | ladders of the eleven cups |
| `miejsca.mjs` | table of European places against the plan |
| `goscie.mjs` | today's guests by country |
| `pomiar.mjs`, `rozmiar.mjs`, `pozny.mjs`, `chudy.py`, `prof.mjs` | size, lean forms, time |
