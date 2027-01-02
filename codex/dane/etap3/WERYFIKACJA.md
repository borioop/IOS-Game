# WERYFIKACJA — Americas line-ups and formats for 2027, checked on full pages

Date of check: 1–2 Jan 2027. Read-only with respect to the project; only the game-data snapshots in
`codex/dane/kraje/*.json` and `etap3/PLAN.md` were compared.
Machine-readable line-ups: `codex/dane/etap3/sklady2027.json`
(393 clubs; per club: club, town, state_or_region, stadium, capacity (Wikipedia) and capacity_fotmob, stadium_fotmob,
stadium_town_fotmob, kit_primary (+hex), kit_secondary, club_colours_wikipedia, position_2026, group, sources, game_club = the game's club it corresponds to).
Raw pages: `(plik roboczy poprzedniej sesji, niedostępny)` (Wikipedia, 356 club pages in `wiki/clubs/`) and
`(plik roboczy poprzedniej sesji, niedostępny)` (official sites, news, FotMob JSON in `web/fm/`).

## 0. How to read the evidence marks

- **[O]** official page of the organiser (federation / league / confederation) fetched in full.
- **[W]** full Wikipedia page (title given; language prefix pt/es/en). **[F]** FotMob league or team data. **[N]** named news article fetched in full. **[S]** search summary only.
- **VERIFIED** = one [O] or two independent sources. **SINGLE** = one non-official source. **UNVERIFIED** = nothing better than [S], or sources disagree.
- "2027 page" = the line-up was read from a page for the 2027 season; "derived" = 2026 final table plus promotion/relegation.

Sources refused or unreachable (not bypassed): transfermarkt, fbref, whoscored, sofascore; ligamx.net (no answer); canadasoccer.com (403);
fmfmt.com.br (bot check); agorarn.com.br (403). CBF pages for Série B/C 2027 exist but are still empty.

Limits of this check, stated up front:
1. **Guest clubs (`goscie.json`, 46 clubs of ten other countries) were NOT verified** — their real counterparts are not identifiable from the file (no mapping is stored) and the task's diff covered the six countries. Open item.
2. Kit colours: Wikipedia infobox text colours and FotMob team colour are both noisy (FotMob gives a brand colour, sometimes the away or a dark neutral; e.g. it gives green for Temperley and Alvarado, which is wrong). A colour difference is reported only where both sources contradict the game.
3. 2026 position is one season only; it is a weak guide to strength. It is given as data, and only large rank gaps are listed.
4. Mapping game club → real club is by town + capacity + colours (the game stores no real name). Where two clubs share a town and a ground the pairing was decided by colours (Mexico City trio, Manaus pair, Bogotá Techo pair); those pairings are inferences.

---

## 1. Line-ups 2027 per country and level, and diff against the game

Summary table (real size / game size):

| Country | L1 | L2 | L3 | Towns wrong in the game |
|---|---|---|---|---|
| BR | 20 / 20 ✓ | 20 / 20 ✓ | 24 / 24 ✓ | none |
| AR | 30 / 30 ✓ | 36 / 36 ✓ | **59 (23 + 36) / 44 (22 + 22)** | 5 to remove, ≥2 to add in the metropolitan group, 14–18 missing provincial towns, 1 club in the wrong group |
| US (+CAN) | 30 / 30 ✓ | 24 / 24 ✓ | **16 / 18** | 5 to remove, 3 to add, 1 uncertain |
| MX | 18 / 18 ✓ | 16 / 16 ✓ | 18 / 18 ✓ (two groups of 9, game has one table) | none |
| CO | 20 / 20 ✓ | 16 / 16 | amateur (game's 28 are fictional, as the game's own note says) | L2: 1 town without a club, 2 towns differ from the real home |
| CL | 16 / 16 ✓ | 16 / 16 ✓ | 14 / 14 | 2 to remove, 2 to add |

### 1.1 Brazil — VERIFIED, no town or level differences
- L1 Série A 2027 — **2027 page**; [O] cbf.com.br Série A 2027 table names all 20; [W] pt "Campeonato Brasileiro de Futebol de 2027 - Série A"; [F] league 268 season 2027 (20/20).
  Athletico-PR, Atlético-MG, Bahia, Corinthians, Coritiba, Cruzeiro, Flamengo, Fluminense, Fortaleza, Grêmio, Juventude, Mirassol, Novorizontino, Palmeiras, RB Bragantino, Santos, São Paulo, Vasco, Vila Nova, Vitória.
- L2 Série B 2027 — **2027 page** [W] pt "…de 2027 - Série B", cross-checked by derivation from [F] 2026 tables of A (bottom 4: Botafogo 17th, Internacional, Remo 19th, Chapecoense), B and C. CBF page empty → two independent non-official sources = VERIFIED.
  Athletic, Atlético-GO, Botafogo, Botafogo-SP, Ceará, Chapecoense, CRB, Criciúma, Cuiabá, Ferroviária, Goiás, Inter de Limeira, Internacional, Maringá, Náutico, Operário-PR, Remo, Santa Cruz, São Bernardo, Sport.
- L3 Série C 2027 — **2027 page** [W] pt "…de 2027 - Série C" + derivation from [F] 2026 B/C/D. 24 clubs:
  ABC, Amazonas, América-MG, Anápolis, ASA, Avaí, Barra-SC, Botafogo-PB, Brusque, Caxias, Figueirense, Floresta, Gama, Goiatuba, Guarani, Ituano, Londrina, Maranhão, Nacional-AM, Paysandu, Ponte Preta, Uberlândia, Volta Redonda, Ypiranga.
- Game: all 64 towns at the right level. Note only: "Itajaí Estaleiros" = Barra FC, whose registered seat is Balneário Camboriú but whose ground (Arena Barra FC, 5,500) is in Itajaí ([W] pt club page, [F] venue city "Itajaí") — the game's town is the stadium town, acceptable.
- Formats [W] (2027 pages): Série A 27 Jan–1 Dec, pause for the Women's World Cup 24 Jun–25 Jul; Série B 20 Mar–27 Nov, top 2 up + play-offs 3v6 and 4v5 over two legs, 4 down; Série C 24 clubs, single round of 23, top 8 into two groups of 4, 2 down (SINGLE for B/C details: CBF regulations not yet published).

### 1.2 Argentina
- L1 — **2027 page**, VERIFIED: [W] es "Campeonato de Primera División 2027 (Argentina)"; [F] league 112 season 2027 (30/30); [O] ligaprofesional.ar names the clubs (24 matched by my name-matcher, the rest are spelling variants). Up: Godoy Cruz, Deportivo Madryn. Down: Aldosivi, Estudiantes (Río Cuarto). Game 30/30 towns correct.
- L2 Primera Nacional — **2027 page** [W] es "Campeonato de Primera Nacional 2027" + derivation from [F] league 8965 (2026). 36 clubs, two zones of 18. Game 36/36 towns correct and the **zone membership is identical** to the real draw. Size ✓, rounds ✗ (see §4).
- L3 — the game has two groups of 22; reality is two different competitions:
  - **Primera B 2027 (metropolitan)** — [W] es "Campeonato de Primera B 2027 (Argentina)", **23 clubs**, starts 6 Feb. Acassuso, Argentino de Merlo, Argentino de Quilmes, **Berazategui**, Brown (Adrogué), Comunicaciones, Defensores Unidos (Zárate), Deportivo Armenio, Camioneros, Laferrere, Deportivo Merlo, Dock Sud, Flandria, Liniers, **Luján**, Nueva Chicago, Real Pilar, San Martín (Burzaco), San Miguel, Sportivo Italiano, Talleres (RE), Villa Dálmine, Villa San Carlos.
    - REMOVE from game group 1: **Villa Lynch Ovillos** (UAI Urquiza, relegated 2026), **Ituzaingó Arboleda** (Ituzaingó, relegated 2026).
    - ADD: **Berazategui**, **Luján**.
    - WRONG GROUP: **Zárate Puente** (Defensores Unidos) is in the game's provincial group 2 but plays Primera B.
  - **Torneo Federal A 2027 (provincial)** — [W] es "Torneo Federal A 2027" (list dated 20 Dec 2026), **36 clubs**; format not yet official (SINGLE). Full list in the JSON.
    - REMOVE from game group 2: **Tandil Picapedreros** (Santamarina, relegated 2026), **Resistencia Algodón** (Sarmiento de Resistencia, relegated 2026), **Neuquén Pehuenes** (no club of Neuquén city at this level; Neuquén province is represented by Deportivo Rincón of Rincón de los Sauces).
    - AMBIGUOUS: "Entre Ríos Palmares" uses a province name; real Entre Ríos clubs at this level are Gimnasia (Concepción del Uruguay) and Juventud Unida (Gualeguaychú).
    - Real towns with a 2027 Federal A club and no game club: Rafaela (9 de Julio), Palpalá, Monte Maíz, Ingeniero Maschwitz (Atlético Escobar), Comandante N. Otamendi, Puerto Vilelas (Greater Resistencia — the natural replacement for "Resistencia"), Rincón de los Sauces, Lincoln, Russell (Mendoza), Chivilcoy (two clubs), Gualeguaychú / Concepción del Uruguay, Ingeniero White (Bahía Blanca port), Las Heras (Mendoza), General Alvear, San Martín (Mendoza), La Banda, Formosa (Sol de América).
  - Size: real 23 + 36 = **59**, game 22 + 22 = 44. If the game keeps 22 provincial clubs, they should at least all be real 2027 towns.

### 1.3 USA and Canada
- L1 MLS 2027–28 — [O] mlssoccer.com/clubs (30/30) + [W] en "2027–28 Major League Soccer season" + [F] league 130. 30 clubs in five divisions — identical to the game. VERIFIED.
- L2 USL Championship 2027 — **derived + news**: [W] en "2026 USL Championship season" (25) minus Brooklyn, Oakland, Las Vegas, plus Atlético Dallas and AC Boise; [N] Albuquerque Journal 23 Dec 2026 quoting the USL statement; USL sanctioning release. = 24. Game 24/24 correct, including Boise and Dallas. VERIFIED (two sources), no official club list page found.
- L3 USL League One 2027 — **derived; official list not published; UNVERIFIED as a set.** Out: AC Boise (promoted), Spokane Velocity, New York Cosmos (Paterson), Corpus Christi (hiatus, back 2028), Westchester; Tormenta (Statesboro) inactive since 2026. In: Cascades FC (Eugene, OR), Fort Lauderdale United, Port St. Lucie SC, a not-yet-named Thousand Oaks (CA) club. Sarasota Paradise announced withdrawal (13 Nov 2026) but was later reported retained under new owners. → 16 (the article says "19" without a list).
  - REMOVE from game: **Spokane Lilacs, Paterson Great Falls, Corpus Christi Bayfront, Westchester Aqueduct, Statesboro Pecans**.
  - ADD: **Eugene, Fort Lauderdale, Thousand Oaks**. Port St. Lucie is already in the game at L3 ✓.
  - UNCERTAIN: Sarasota. Re-check when USL publishes the 2027 schedule (season starts March 2027).

### 1.4 Mexico — towns all correct
- L1 Liga MX 2026–27 [W] es "Torneo Clausura 2027 (México)" + [F] league 230 (18/18): 18 clubs incl. Atlante (back, Mexico City). ligamx.net unreachable → VERIFIED by two non-official sources.
- L2 Liga de Expansión [W] es "Torneo Clausura 2027 Liga de Expansión MX" + [F] league 8976: 16. Dorados now play in Mazatlán; Piratas (Boca del Río) founded 2026. Game 16/16.
- L3 Serie A / Primera Premier 2026–27 [W] es "Anexo:Primera Premier 2026-27": 18 in **two groups of 9** (SINGLE; no FotMob coverage). Game 18/18 towns; structure differs (§4).

### 1.5 Colombia
- L1 [W] es "Torneo Apertura 2027 (Colombia)" + [F] league 274 season 2027 (20/20) + [O] dimayor.com.co (15 of 20 names matched on the fetched page). Up: Deportes Quindío, Real Cartagena. Down: Jaguares, Boyacá Chicó. Game 20/20.
  - Águilas Doradas: the es 2027 table says Medellín / Estadio Cincuentenario (4,000); [F] team page says Estadio Alberto Grisales, Rionegro, 14,000 — which equals the game ("Rionegro Claveles", 14,000). Sources disagree → keep Rionegro, UNVERIFIED which ground is used in 2027.
- L2 [W] es "Primera B 2027 (Colombia)": 16 clubs (SINGLE; FotMob has no table for it, but its team pages exist).
  - **Barrancabermeja Iguanas: no club in Barrancabermeja in 2027** per the es page (Orsomarso moved to Yumbo). But [F] still lists Orsomarso's venue as Estadio Daniel Villa Zapata, Barrancabermeja (10,400 — exactly the game's capacity) and lists Independiente Valle del Cauca at Yumbo. **Sources conflict** → UNVERIFIED; do not change until a Dimayor 2027 fixture list shows the home grounds.
  - Floridablanca Obleas = Real Santander, which plays in **Piedecuesta** (Estadio Villa Concha, 5,000–5,500; [W] + [F] agree) → town and capacity (game 12,000) wrong. VERIFIED.
  - Zipaquirá Socavón = Tigres FC, listed in **Bogotá** (Techo / Olaya Herrera) by the es page (SINGLE).
- L3: no professional third level. Primera C (Difutbol, amateur; C1 = 30 clubs, starts 21 May) [W]. The game's 28 clubs are a stated fiction.

### 1.6 Chile
- L1 [O] campeonatochileno.cl (16/16) + [W] es "Liga de Primera 2027" + [F] league 273 season 2027. Up: Cobreloa, San Luis. Down: Unión La Calera, Universidad de Concepción. Game 16/16. VERIFIED.
- L2 [W] es "Liga de Ascenso de Chile 2027" + derivation from [F] league 9126 (2026). Game 16/16. VERIFIED.
- L3 [W] es "Liga de Segunda 2027" (SINGLE): 14 in two zones of 7.
  - REMOVE: **Lo Barnechea Nieves** (Barnechea disaffiliated before 2026), **San Joaquín Telares** (Real San Joaquín relegated 2026).
  - ADD: **Buin** (Lautaro de Buin), **Quintero** (Quintero Unido). Rangers (Talca) came down from L2 and the game already has Talca at L3 ✓. Santiago Volantines = Santiago Morning (home in La Pintana).

---

## 2. Brazil — state championships 2027

### 2.1 The five towns
| Game town | Real club | National 2027 | State level 2027 | Evidence |
|---|---|---|---|---|
| Limeira | Inter de Limeira | Série B | **Paulista A2** (played A2 in 2026, not promoted: Juventus and Ferroviária went up) | [W] pt Paulista 2027 + A2 2026 |
| Itu | Ituano | Série C | **Paulista A2** | same |
| Campinas (club 1) | Guarani | Série C | Paulista **A1** ✓ | [W] pt Paulista 2027, [F] league 10244 |
| Campinas (club 2) | Ponte Preta | Série C (relegated from B, 20th) | **Paulista A2** (relegated from A1 in 2026) | same |
| São João del-Rei | Athletic | Série B | **Mineiro Módulo II** (relegated from Módulo I in 2026) | [W] pt Mineiro 2026 + 2027 |
| Florianópolis (club 1) | Avaí | Série C (relegated from B, 17th) | Catarinense **Série A** ✓ | [W] pt Catarinense 2027 |
| Florianópolis (club 2) | Figueirense | Série C | **Catarinense Série B** (relegated from Série A in 2026) | same |

So five of the game's clubs (Limeira, Itu, the Ponte Preta club of Campinas, São João del-Rei, the Figueirense club of Florianópolis) must not appear in their state's top division in 2027.
Also: the game's capacities for the two Campinas clubs look swapped (29,130 is Guarani's Brinco de Ouro; 17,728 is Ponte's Moisés Lucarelli) — check which colours carry which number.

### 2.2 Participants and format per state (top division 2027)
All [W] pt "Campeonato <Estado> de Futebol de 2027" unless another source is named. "SINGLE" where only that page supports it.

| State | Clubs | Dates | Format | Down |
|---|---|---|---|---|
| SP (16) | Botafogo-SP, Capivariano, Corinthians, Ferroviária, Novorizontino, Guarani, Juventus, Mirassol, Noroeste (Bauru), Palmeiras, Portuguesa, Primavera (Indaiatuba), RB Bragantino, Santos, São Bernardo, São Paulo | 10 Jan–7 Mar (pt + en pages agree) | one table of 16, 8 matches each by draw, top 8 → QF, SF, final | 2 |
| RJ (12) | Americano (Campos), Bangu, Boavista (Saquarema), Botafogo, Flamengo, Fluminense, Madureira, Nova Iguaçu, Portuguesa-RJ, Sampaio Corrêa (Saquarema), Vasco, Volta Redonda | 13 Jan–7 Mar | two groups of 6 playing the other group (6 rounds); QF single inside group; SF two legs after a draw; final single; Taça Rio for QF losers; "Grupo X" (5th–6th) double round | 1 |
| MG (12) | América, Atlético, Betim, Cruzeiro, Democrata-SL, Minas do Sul (Varginha; ex-Itabirito), North (Montes Claros), Pouso Alegre, Tombense, Uberlândia, URT, Villa Nova | 3 Jan–7 Mar | (format text on page; not Athletic) | — |
| RS (12) | Brasil de Pelotas, Caxias, Guarany de Bagé, Grêmio, Internacional, Juventude, Monsoon, Passo Fundo, São José, Novo Hamburgo, São Luiz, Ypiranga | 9 Jan–7 Mar | groups; QF single (pens); SF and final two legs; relegation quadrangular | 2 |
| PR (12) | Athletico, Azuriz, Cascavel, Cianorte, Coritiba, Foz do Iguaçu, Londrina, Maringá, Operário, Paraná, Paranavaí, São-Joseense | 6 Jan–7 Mar | QF, SF, final all two legs; bottom two of each group play two-leg ties | 2 |
| SC (10) | Avaí, Barra, Brusque, Camboriú, Chapecoense, Concórdia, Criciúma, Hercílio Luz, Marcílio Dias, Santa Catarina | 9 Jan–7 Mar | single round (9); top 4 SF single; third-place match; final two legs | 2 |
| GO (12) | Agro (Ouvidor), Anápolis, Anapolina, Aparecidense, Jataiense, Atlético-GO, CRAC, Rio Verde, Goianésia, Goiás, Goiatuba, Vila Nova | 3 Jan–7 Mar | three groups of 4 playing the other 8; top 8 QF single; SF and final two legs | 2 (possible play-off 10th v 11th) |
| BA (10) | Bahia, Feira Forte, Fluminense de Feira, Galícia, Jacuipense, Jequié, Juazeirense, Porto (Porto Seguro), SSA, Vitória | 9 Jan–7 Mar | single round (9); SF single; final single at better record; pens | 2 |
| PA (12) | Águia, Amazônia Independente, Cametá, Capitão Poço, Castanhal, Izabelense, Paysandu, Remo, Santa Rosa, São Raimundo-PA, Tuna Luso, Urumajó | — | one table, 6 matches each by draw, top 8 QF | 2 |
| AM (8) | Amazonas, Fast, Itacoatiara, Manauara, Manaus, Nacional, Parintins, Princesa | 9 Jan–20 Mar | single round (7); top 2 → SF; 3v6 and 4v5 two legs; SF two legs | 1 |
| PE (10 in the decisive turn) | Sport, Retrô, Decisão, Náutico, Santa Cruz, Maguary, Vitória das Tabocas, Central, Íbis, Petrolina | Turno Frevo Jan 2027 ([W] pt "…de 2026–27": unified 31-club season that began 17 Oct 2026) | two groups of 5 playing the other group; two-leg ties; two-leg final | — |
| CE (10) | Ceará, Fortaleza, Floresta, Ferroviário, Horizonte, Maranguape, Maracanã, Iguatu, Icasa, Itapipoca | 3 or 6 Jan–7 Mar ([N] Diário do Nordeste, O Povo — start date differs) | single round (9); top 4 SF; third-place match; final two legs | 2 |
| AL (8) | CRB, CSA, ASA, Cruzeiro (Arapiraca), Coruripe, Murici, Penedense, Sporting | from 9/10 Jan ([N] TNH1, FAF basic table) | single round (7); SF and final two legs (34 matches) | 1 (2026 rule; 2027 unconfirmed) |
| PB (10) | Atlético-PB, Atlético Santa Rita, Botafogo-PB, Campinense, Cruzeiro-PB, Esporte de Patos, Nacional de Patos, Serra Branca, Sousa, Treze | from 16 Jan ([N] Jornal da Paraíba) | single round (9); SF two legs; final single at better record | 2 |
| MA (8) | IAPE, Maranhão, Sampaio Corrêa, Moto Club, Luminense, Imperatriz, Olímpia, Lago Verde | 9 Jan–13 Mar ([N] Imirante, technical congress) | single round (7); SF and final two legs | 1 |
| DF (10) | Brasiliense, Canaã, Capital, Ceilândia, Gama, Paranoá, Real Brasília, Samambaia, Sobradinho, Taguatinga | from 9 Jan; final 20 Mar, Mané Garrincha ([N] soubrasilia table page) | single round (9); SF; single final | 2 |
| RN (8) | ABC, América, Alecrim, Laguna, Palmeira, Potiguar de Mossoró, QFC, Santa Cruz de Natal | 9 Jan–21 Mar | single round (7); SF and final two legs | **[S] only — UNVERIFIED** |
| MT | — | — | — | **NOT VERIFIED** (federation site behind a bot check; no Wikipedia page) |

Status: SP VERIFIED (pt + en + FotMob). All other states SINGLE (one full page each). No state federation regulation PDF could be read, so
**berths per state (Copa do Brasil, Série D, regional cups) were not collected — open item.** Known frame [W]: Copa do Brasil 2027 has 128 clubs = 20 Série A + 6 champions + 102 through state competitions by federation ranking.

---

## 3. Formats re-verified

| # | Competition | Verified facts | Status | Game as built (PLAN.md) |
|---|---|---|---|---|
| C8/B2/B16 | **Northern cup (CONCACAF Champions Cup 2027)** | 27 clubs; 5 byes to R16 (MLS Cup champion, Liga MX champion with more points, Leagues Cup, Central American Cup and Caribbean Cup winners); 22 in round one. Berths MEX 9, USA 5, CAN 4, Central America 6, Caribbean 3. Two-leg ties R1–SF: **away goals first, then 30 min extra time (away goals not applied to extra time), then penalties**. Single final 5 Jun at the higher-ranked finalist. Dates: R1 2–4/16–18 and 9–11/23–25 Feb; R16 9–11/16–18 Mar; QF 6–8/13–15 Apr; SF 27–29 Apr/4–6 May | SINGLE but regulation-cited: [W] en "2027 CONCACAF Champions Cup" quoting Regulations Art. 12 | 27 places, 5 byes ✓; final at better finalist ✓; check that away goals + extra time are both implemented |
| B3 | **Summer cup (Leagues Cup 2027)** | 3 Aug–5 Sep; **36 clubs = 18 Liga MX + 18 MLS (top 9 of each 2026 conference)**; Phase One 3–12 Aug, 3 matches each, every match MLS v Liga MX (54); two league tables; top 4 of each → QF 24–26 Aug, SF 31 Aug–1 Sep, final and third place 5 Sep; no draws (penalties straight after 90'), points 3/2/1/0; five Phase One matches in Mexico, all else at MLS grounds; top three → 2028 Champions Cup | **VERIFIED [O]** leaguescup.com release 9 Dec 2026 + mlssoccer.com. Hosts of knock-out matches: not stated → UNVERIFIED | not built |
| B4 | **Canada's cup** | 2026: 15 clubs (3 MLS + 8 CPL + 4 regional), 5 May–21 Oct, preliminary single, QF and SF two legs, single final, extra time then penalties; Forge won. 2027 format not published | 2026 [W] en "2026 Canadian Championship"; **2027 UNVERIFIED** | not built |
| A4 | **US open cup 2027** | **96 clubs, 13 Apr–15 Dec**, 7 rounds: R1 13–14/20–21 Apr (64: 29 USL Championship/League One, 3 NextPro, 32 open division); round of 64 8–11 Jul (+27 MLS + 5 seeded USL Championship); R32 14–15 Sep; R16 tbc; QF 23–24 Nov; SF 1 Dec; final 15 Dec | SINGLE [W] en "2027 U.S. Open Cup" (ussoccer.com not read) | built as 69 clubs, 7 rounds Mar–Oct, final day 216 → **size and calendar differ** |
| B5 | **Southern main cup (Libertadores 2027)** | 47 clubs, 2 Feb–27 Nov. Phase 1 (6) 2–4/9–11 Feb; Phase 2 (16) 16–18/23–25 Feb; Phase 3 (8) 2–4/9–11 Mar; groups 6–8 Apr … 25–27 May; R16 10–12/17–19 Aug; QF 7–9/14–16 Sep; SF 12–14/19–21 Oct; final 27 Nov, **venue not announced**. Berths: BRA 7 (5 groups + 2 Phase 2), ARG 6 (5 + 1), CHI 4 (2 + 2), COL 4 (2 + 2) | **VERIFIED [O]** conmebol.com calendar (Council 25 Aug 2026) + [W] | qualifying rounds not built; final fixed in Rio → **unsupported** |
| B5 | **Second southern cup (Sudamericana 2027)** | 23 Feb–20 Nov; **first stage over two legs from 2027** (23–25 Feb and 2–4 Mar), same-country ties for the 8 associations other than ARG/BRA (6 each straight to groups); play-offs 20–22/27–29 Jul; final 20 Nov, Estadio Ramón Tahuichi Aguilera, Santa Cruz de la Sierra | two legs + dates **VERIFIED [O]**; final venue [W] + onefootball (two sources) | check legs (previously single match) and final venue |
| — | Recopa 2027 | 17 and 24 Feb, two legs | [O] | — |
| A5 | **Argentina's cup 2027** | 64 clubs = **30 first level + 15 second level (top 7 of each zone + best 8th) + 5 Primera B + 10 Federal A + 4 Primera C**; starts 20 Jan | SINGLE [W] es "Copa Argentina 2027" | built 30 + 8 + 7 + 7 + 12 → **composition differs**, size ✓, neutral grounds ✓ |
| B15 | Argentina one-offs | Trofeo de Campeones: Apertura champion v Clausura champion, single match (19 Dec 2026, Córdoba). Supercopa Argentina: Trofeo winner v cup winner, extra time used. Supercopa Internacional: Trofeo winner v first of annual table. Recopa de Campeones (triangular): first edition (Jan 2027) suspended | SINGLE [W] es pages | not built |
| B15 | Mexico one-offs | Campeón de Campeones 2025–26 played in Carson, USA (Cruz Azul 3–1 Toluca); Campeones Cup 16 Sep 2026: MLS Cup champion v Campeón de Campeones at the MLS club | SINGLE [W] | not built |
| B15 | Brazil | Supercopa Rei 24 Jan 2027, Flamengo v Palmeiras, Mané Garrincha. Copa do Brasil 2027: 128 clubs, 5 Jan–5 Dec, phases 1–4 single match, from phase 5 two legs, **single-match final 5 Dec** | SINGLE [W] pt pages | check cup final is one match |
| — | Argentina L2 2027 | two zones of 18, **36 matches each** (34 + an interzonal pair home and away), zone winners play a neutral final, reducido for the 2nd promotion, last two of each zone down + 16th of each zone plays one permanence match | SINGLE [W] | 34 rounds |
| — | Mexico L2 | 15 rounds per tournament; **top 8** liguilla, all ties two legs | SINGLE [W] | top 4 |
| — | Mexico L3 | **two groups of 9**, 28 rounds (18 in group + 10 cross-group), top 4 per group → 8-club liguilla two legs, last place relegated; one season-long tournament 28 Aug 2026–May 2027 | SINGLE [W] | one table, 34 rounds, 4-club liguilla |
| A2 | Colombia L1 | 20 dates per tournament (19 + derby date), top 8 → two cuadrangulares, two-leg final; starts 22 Jan | [W] es (rule approved 11 Dec 2026) + [F] fixture count | 20 rounds ✓ — but `CO.json` `levels` text still says 19 + 19 and a 4-club single-match play-off |
| A2 | Colombia L2 | **16 dates** per tournament (15 + derby date), top 8 → cuadrangulares → final; grand final two legs; **no relegation** | SINGLE [W] | built 15; `CO.json` text shows a fictional L2 relegation |
| — | Chile cups 2027 | Copa Chile: 32 (L1 + L2), 8 groups of 4, R16/QF/SF two legs, single neutral final. Copa de la Liga: 16 L1 clubs, 4 groups double round, winners → two-leg semis, single neutral final, winner → Libertadores 2028. Supercopa: four teams, semis + final. League: 3rd place plays the Copa Chile winner for a Libertadores place | SINGLE [W] es pages | not built (B-items) |
| — | Chile L3 | two zones of 7, then 7-club promotion liguilla and 7-club relegation liguilla, last 2 down | SINGLE [W] | — |
| — | US L3 | season starts March 2027; format not announced | UNVERIFIED | — |
| — | Colombia cup | 2026: 36 clubs (groups for the 20 non-qualifiers, 8 ties for the rest, two-leg knock-out). No 2027 page | 2027 UNVERIFIED | — |

### 3.1 The five "A" findings as built
| Finding | Built | Full-page check | Verdict |
|---|---|---|---|
| A1 Argentina L1 | one table of 30, 15 + 15, best 16, "one match at the higher club, final on neutral ground" | no zones, 15 matches per tournament, top 16, single-match knock-out; **R16 and QF at the better-placed club, semi-finals AND final on neutral ground**; 2 down (averages + annual table) | correct except the **semi-finals should be neutral** |
| A2 Colombia | L1 20 rounds + cuadrangulares + two-leg final; L2 15 rounds | L1 ✓; **L2 is 16** | L1 correct; L2 one round short; stale text in `CO.json` |
| A3 US L1 winter break | break built | season July 2027–Apr 2028, break mid-December to early February; play-offs: rounds 1–2 two legs, semi-finals and final single at the better record | correct |
| A4 US open cup | 69 clubs, 7 rounds, Mar–Oct | **2027: 96 clubs, 13 Apr–15 Dec** (the 69/Mar–Oct shape is an earlier edition) | rounds ✓, **size and dates wrong for 2027** |
| A5 Argentina cup | 64 clubs (30 + 8 + 7 + 7 + 12), neutral | 64 ✓, neutral ✓, **split 30 + 15 + 5 + 10 + 4** | size correct, composition wrong |

---

## 4. Where the game as built differs from what was verified — ordered by visibility to a fan

1. **Towns whose club is not at that level in 2027** (the owner's hard rule):
   Argentina L3 — Villa Lynch, Ituzaingó, Tandil, Resistencia, Neuquén; USA L3 — Spokane, Paterson, Corpus Christi, Westchester, Statesboro; Chile L3 — Lo Barnechea, San Joaquín; Colombia L2 — Floridablanca (club plays in Piedecuesta), Zipaquirá (club listed in Bogotá), Barrancabermeja (conflicting sources).
2. **Towns missing although their club is at that level**: Argentina L3 — Berazategui, Luján (metropolitan) and the provincial towns of §1.2; USA L3 — Eugene, Fort Lauderdale, Thousand Oaks; Chile L3 — Buin, Quintero.
3. **League size**: Argentina L3 59 real (23 + 36) v 44; USA L3 16 v 18 (provisional).
4. **Brazil state championships** (when B14 is built): Limeira, Itu, Ponte Preta's Campinas club, São João del-Rei and Figueirense's Florianópolis club are in their state's second division in 2027.
5. **Mexico L3 structure**: two groups of 9 with an 8-club liguilla, not one table of 18; **Mexico L2 liguilla of 8, not 4**; Mexico L1 quarter-finals over two legs (game: single).
6. **Argentina L1 semi-finals on neutral ground**; Argentina L2 36 matches, not 34; Zárate in the wrong L3 group.
7. **Colombia L2: 16 rounds, no relegation**; stale `CO.json` level texts.
8. **Cups**: US open cup 96 clubs Apr–Dec; Argentina cup split 30/15/5/10/4; second southern cup first stage over two legs; southern main final venue not announced (Rio is unsupported); southern qualifying phases and berths (BRA 7, ARG 6, CHI 4, COL 4) not built; summer cup (36 clubs, league phase, no draws) not built; Canada's cup not built; super cups / one-off trophies not built; Chile's two cups not built.
9. **Northern cup tie-break**: away goals, then extra time, then penalties — confirm both steps exist.
10. **Stadium capacities** off by more than 10 % against both sources — list in Appendix A (64 of 367 matched clubs; biggest: Dallas 15,000 v 92,100; Uberlândia 40,000 v 53,352; Londrina 31,000 v 10–13,000; UNAM 58,445 v 72,000; Cúcuta 32,163 v 42,000; Real Santander 12,000 v 5,000; All Boys 12,199 v 21,500; Temperley 13,000 v 19,500–26,000; possible swap of the two Campinas capacities).
11. **Kit colours**: after resolving shared-ground pairs only one solid disagreement remains — the La Paz (Mexico L2) club: game blue/white, both sources black with gold/teal. Everything else agrees or the sources are too weak (Appendix B lists the weak signals).
12. **Relative strength** (one-season signal only): rank correlation between the game's `p` and 2026 positions is high for USA (0.92 / 0.93 / 0.80), Brazil (0.78 / 0.85 / 0.87), Mexico (0.84 / 0.88), Colombia L1 (0.79); lower for Argentina L1 (0.61), Chile L1 (0.49), Chile L2 (0.57) and almost none for Argentina L2 zone B (0.18). Named outliers in Appendix C.

## 5. Still unverified (do not treat as fact)
- Guest clubs of the ten other countries (`goscie.json`) — not checked.
- USL League One 2027 membership (incl. Sarasota, Port St. Lucie, Thousand Oaks name) and format.
- Federal A 2027 format; Canada's cup 2027; Colombia's cup 2027; hosts of the summer cup knock-out; southern main final venue.
- Brazil: Mato Grosso state (nothing), Rio Grande do Norte (search summary only), berths of every state, regulations of Série B/C 2027.
- Águilas Doradas' 2027 ground (Rionegro v Medellín); Barrancabermeja / Yumbo / Palmira homes of Orsomarso and Independiente Valle del Cauca; Tigres' ground.
- All facts marked SINGLE above rest on one Wikipedia page for a season that has not started.


---

## Appendix A — capacities more than 10 % away from both sources
(game `s` | Wikipedia league/club page | FotMob venue). Where the two sources disagree strongly (e.g. Junior, Godoy Cruz, NYCFC) the club uses two grounds; the game's value may then be one of them.

```
 AR L1 Puerto Madryn Ballenas         Deportivo Madryn           game   8000 | wiki  25000 | fotmob   6000
 AR L1 Barracas Adoquines             Barracas Central           game  12000 | wiki  10000 | fotmob   4400
 AR L1 Avellaneda Curtiembres         Independiente              game  42069 | wiki  49592 | fotmob  52364
 AR L1 Mendoza Arrieros               Godoy Cruz                 game  18000 | wiki  21000 | fotmob  40268
 AR L2 San Telmo Anticuarios          San Telmo                  game   2000 | wiki  10000 | fotmob   7500
 AR L2 Floresta Corralón              All Boys                   game  12199 | wiki  21500 | fotmob  21500
 AR L2 Formosa Bañados                San Martín                 game   5000 | wiki   3000 | fotmob   2000
 AR L2 Almagro Vitrales               Almagro                    game  12500 | wiki  19000 | fotmob  19000
 AR L2 Temperley Chalets              Temperley                  game  13000 | wiki  26000 | fotmob  19500
 AR L2 Córdoba Peperina               Racing                     game  15000 | wiki  22000 | fotmob  22000
 AR L2 Villa Crespo Fileteado         Atlanta                    game  14000 | wiki  18000 | fotmob  24500
 AR L2 Villa Maipú Tornos             Chacarita Juniors          game  19000 | wiki  26530 | fotmob  24300
 AR L2 Bolívar Trigales               Ciudad de Bolívar          game   5000 | wiki   4000 | fotmob   3300
 AR L2 Merlo Trocha Angosta           Ferrocarril Midland        game   5000 | wiki   6000 | fotmob   6000
 AR L2 San Juan Zonda                 San Martín                 game  25286 | wiki  21500 | fotmob  19000
 AR L2 Isidro Casanova Crisol         Almirante Brown            game  16200 | wiki  25000 | fotmob  19000
 AR L2 Santiago del Estero Vidala     Mitre                      game  12000 | wiki  21000 | fotmob  10500
 AR L3 Villa Ramallo Acero            Defensores de Belgrano     game   6000 | wiki   None | fotmob   2000
 AR L3 San Luis Ónix                  Juventud Unida Universitario game   5000 | wiki   None | fotmob  13000
 AR L3 Merlo Carretas                 Deportivo Merlo            game   5000 | wiki  10000 | fotmob   None
 AR L3 Dock Sud Grúas                 Dock Sud                   game   5000 | wiki   9500 | fotmob   None
 AR L3 Pergamino Semillas             Douglas Haig               game  10000 | wiki   None | fotmob  18000
 AR L3 Puerto Madryn Aluminio         Guillermo Brown            game  15000 | wiki   None | fotmob   8500
 AR L3 Quilmes Juncos                 Argentino de Quilmes       game   4000 | wiki   7000 | fotmob  12000
 AR L3 Las Parejas Arados             Sp. Las Parejas            game   5000 | wiki   None | fotmob   3000
 AR L3 Burzaco Ladrilleros            San Martín                 game   4000 | wiki   6500 | fotmob   2500
 AR L3 San Francisco Molinos          Sp. Belgrano               game  11000 | wiki   None | fotmob   7000
 AR L3 Monte Grande Eucaliptos        Deportivo Camioneros       game   3000 | wiki   5000 | fotmob   2000
 AR L3 Berisso Inmigrantes            Villa San Carlos           game   4000 | wiki   6000 | fotmob   None
 AR L3 Río Cuarto Maní                Sp. Atenas                 game   5000 | wiki   None | fotmob   7000
 AR L3 Laferrere Telón                Deportivo Laferrere        game  10000 | wiki  13000 | fotmob   5000
 AR L3 Merlo Tropilla                 Argentino de Merlo         game   9000 | wiki  11000 | fotmob  11000
 AR L3 Bahía Blanca Estuario          Olimpo                     game  18000 | wiki   None | fotmob  15000
 AR L3 San Justo Herreros             Liniers                    game   4000 | wiki   3500 | fotmob   None
 AR L3 Buenos Aires Fugazzeta         Sportivo Italiano          game   8000 | wiki   7000 | fotmob   6200
 BR L1 Novo Horizonte Canavial        Novorizontino              game  18000 | wiki  12398 | fotmob  16000
 BR L1 Santos Cais                    Santos                     game  16068 | wiki  20360 | fotmob  17923
 BR L3 Manaus Cupuaçu                 Nacional-AM                game  10400 | wiki  44500 | fotmob  44896
 BR L3 Londrina Igapó                 Londrina                   game  31000 | wiki  13000 | fotmob  10000
 BR L3 Goiatuba Goiabeiras            Goiatuba                   game  10000 | wiki  15000 | fotmob  15000
 BR L3 Arapiraca Feirantes            ASA                        game  17000 | wiki  12000 | fotmob  12000
 BR L3 Uberlândia Buritis             Uberlândia                 game  40000 | wiki  53352 | fotmob  72000
 BR L3 Brusque Tecelões               Brusque                    game   5000 | wiki   6000 | fotmob   5603
 CL L1 Viña del Mar Jardines          Everton                    game  18037 | wiki  20298 | fotmob  23360
 CL L3 Colina Piedra Rosada           Atlético Colina            game   2000 | wiki   4000 | fotmob   None
 CL L3 Linares Crin                   Deportes Linares           game   7000 | wiki   4000 | fotmob   None
 CL L3 Coronel Pescadores             Lota Schwager              game   5700 | wiki   4000 | fotmob   None
 CL L3 San Fernando Espueleros        Colchagua                  game   5900 | wiki   7200 | fotmob   None
 CO L1 Barranquilla Cumbiamba         Junior                     game  46788 | wiki  65010 | fotmob  20000
 CO L1 Ibagué Bambuco                 Deportes Tolima            game  28100 | wiki      0 | fotmob  38000
 CO L1 Cúcuta Tejares                 Cúcuta Deportivo           game  32163 | wiki  42000 | fotmob  42901
 CO L1 Bogotá Frailejones             Fortaleza                  game   8000 | wiki  10000 | fotmob  10000
 CO L1 Bogotá Colibríes               Internacional de Bogotá    game   8000 | wiki  10000 | fotmob  10000
 CO L1 Villavicencio Joropo           Llaneros                   game  15000 | wiki      0 | fotmob  18000
 CO L2 Floridablanca Obleas           Real Santander             game  12000 | wiki   5500 | fotmob   5000
 CO L2 Zipaquirá Socavón              Tigres F. C.               game   5000 | wiki  10000 | fotmob   None
 CO L2 Barranquilla Malecón           Barranquilla F. C.         game  11000 | wiki   8600 | fotmob   None
 CO L2 Envigado Ceibas                Envigado F. C.             game  11000 | wiki  14000 | fotmob   None
 CO L2 Bogotá Ajiaco                  Bogotá F. C.               game   8000 | wiki  10000 | fotmob   None
 MX L1 México Organilleros            UNAM                       game  58445 | wiki  72000 | fotmob  72449
 MX L2 Tepatitlán Granjas             Tepatitlán                 game   8085 | wiki  12500 | fotmob   3000
 US L1 New York Brownstones           New York City FC           game  28743 | wiki  25000 | fotmob  54251
 US L2 Dallas Fairgrounds             Atlético Dallas            game  15000 | wiki  92100 | fotmob   None
 US L2 Louisville Steamboats          Louisville City FC         game  11700 | wiki  15304 | fotmob  15304
 US L2 Miami Mangroves                Miami FC                   game  20000 | wiki  25000 | fotmob  22682
```

## Appendix B — colour signals (weak unless listed under 'two sources')
Two sources against the game:
```
 BR L3 Caxias do Sul Basalto        Caxias                   game red/blue | wiki ['black', 'white'] | fotmob purple #84385C
 MX L2 La Paz Perlas                Atlético La Paz          game blue/white | wiki ['black', 'gold', 'teal'] | fotmob black #101010
```
Note: the Caxias line is a false alarm (FotMob's purple is the club's grená = the game's maroon; the Wikipedia text parse is wrong). Real disagreement: La Paz.

One source only (FotMob colour, or Wikipedia text) not found among the game's two colours — mostly FotMob neutrals (#333333 = no data) and dark brand colours:
```
COLOUR primary absent from game a/b: 55 ; only as secondary: 74
 BR L1 Curitiba Cerejeiras            Coritiba                 game green/white (#00693E,#FFFFFF) | real primary teal #00736C ; wiki colours ['green', 'white']
 BR L2 Maringá Canção                 Maringá                  game black/red (#111111,#D71920) | real primary green #368F57 ; wiki colours []
 BR L3 Caxias do Sul Basalto          Caxias                   game red/blue (#7A1F3D,#2C7FC4) | real primary purple #84385C ; wiki colours ['black', 'white']
 BR L3 Campinas Jequitibás            Guarani-SP               game green/white (#00693E,#FFFFFF) | real primary teal #006850 ; wiki colours []
 AR L2 Villa Crespo Fileteado         Atlanta                  game yellow/blue (#FFD200,#0A3A8C) | real primary grey #333333 ; wiki colours ['yellow', 'blue']
 AR L2 Munro Celuloide                Colegiales               game blue/red (#0A3A8C,#D71920) | real primary grey #333333 ; wiki colours ['blue', 'yellow', 'red']
 AR L2 Buenos Aires Barrancas         Defensores de Belgrano   game red/black (#D71920,#111111) | real primary grey #333333 ; wiki colours ['red', 'black']
 AR L2 Temperley Chalets              Temperley                game skyblue/white (#75AADB,#FFFFFF) | real primary green #0A7E07 ; wiki colours ['skyblue', 'white']
 AR L3 San Isidro Veleros             Acassuso                 game blue/white (#1F4E9E,#FFFFFF) | real primary black None ; wiki colours ['blue', 'white']
 AR L3 Adrogué Laberinto              Brown                    game skyblue/black (#6CB4E4,#111111) | real primary red #A04060 ; wiki colours ['skyblue', 'red', 'black']
 AR L3 Escobar Orquídeas              Deportivo Armenio        game red/blue (#D71920,#0A3A8C) | real primary white None ; wiki colours []
 AR L3 Dock Sud Grúas                 Dock Sud                 game yellow/blue (#FFD200,#1F4E9E) | real primary black None ; wiki colours ['yellow', 'blue']
 AR L3 San Justo Herreros             Liniers                  game skyblue/navy (#6CB4E4,#12264F) | real primary grey #333333 ; wiki colours []
 AR L3 Pilar Tranqueras               Real Pilar               game blue/yellow (#1B3A8C,#FFD200) | real primary black None ; wiki colours ['black', 'white', 'pink']
 AR L3 Burzaco Ladrilleros            San Martín               game blue/white (#1F4E9E,#FFFFFF) | real primary black None ; wiki colours []
 AR L3 Mar del Plata Rambla           Alvarado                 game blue/white (#1F4E9E,#FFFFFF) | real primary green #00A060 ; wiki colours []
 AR L3 Pergamino Semillas             Douglas Haig             game red/black (#D71920,#111111) | real primary grey #404040 ; wiki colours []
 AR L3 Santiago del Estero Mistol     Güemes                   game blue/red (#1F4E9E,#D71920) | real primary grey #333333 ; wiki colours []
 AR L3 Bahía Blanca Camarones         Villa Mitre              game green/white (#00843D,#FFFFFF) | real primary teal #305048 ; wiki colours []
 CO L1 Valledupar Acordeones          Alianza Valledupar       game blue/red (#1D3C8F,#D71920) | real primary gold #d6a100 ; wiki colours ['blue', 'white', 'red']
 CO L1 Armenia Guadua                 Deportes Quindío         game green/yellow (#00693E,#F2C200) | real primary grey #333333 ; wiki colours ['yellow', 'green', 'red']
 CO L1 Bogotá Frailejones             Fortaleza                game white/blue (#FFFFFF,#1D3C8F) | real primary red #DC0230 ; wiki colours []
 CO L1 Bogotá Colibríes               Internacional de Bogotá  game white/black (#FFFFFF,#111111) | real primary orange #c4a473 ; wiki colours ['white', 'black', 'gold']
 CO L1 Cartagena Balcones             Real Cartagena           game green/yellow (#00693E,#F2C200) | real primary grey #333333 ; wiki colours ['yellow', 'green', 'red']
 CO L2 Cali Pance                     Atlético F. C.           game blue/yellow (#1D3C8F,#F2C200) | real primary grey #333333 ; wiki colours []
 CO L2 Cali Chontaduro                Boca Juniors de Cali     game orange/black (#F47B20,#111111) | real primary navy #00458a ; wiki colours []
 CO L2 Envigado Ceibas                Envigado F. C.           game orange/white (#F47B20,#FFFFFF) | real primary red None ; wiki colours ['green', 'orange']
 CO L2 Itagüí Telares                 Itagüí Leones            game yellow/green (#F2C200,#00693E) | real primary grey #333333 ; wiki colours ['green', 'yellow']
 CO L2 Mosquera Humedales             Real Cundinamarca        game blue/yellow (#2C7FC4,#F2C200) | real primary grey #333333 ; wiki colours []
 CO L2 Zipaquirá Socavón              Tigres F. C.             game yellow/black (#F2C200,#111111) | real primary grey None ; wiki colours []
 CL L3 Salamanca Nogales              Brujas de Salamanca      game purple/white (#6A2C91,#FFFFFF) | real primary teal None ; wiki colours ['red', 'yellow', 'orange']
 MX L2 La Paz Perlas                  Atlético La Paz          game blue/white (#117FA6,#FFFFFF) | real primary black #101010 ; wiki colours ['black', 'gold', 'teal']
 MX L2 Tula Obsidiana                 Cruz Azul Hidalgo        game blue/white (#2350A2,#FFFFFF) | real primary red None ; wiki colours []
 MX L2 Durango Claqueta               Durango                  game red/white (#D3232C,#FFFFFF) | real primary green #13633A ; wiki colours []
 MX L2 Guadalajara Barranca           Leones Negros            game black/red (#121212,#D2222D) | real primary gold #e09d00 ; wiki colours []
 MX L2 Veracruz Danzón                Piratas                  game red/blue (#C6172B,#1D418F) | real primary black None ; wiki colours ['black', 'white', 'grey']
 MX L3 Xochitepec Bugambilias         Colibríes F. C.          game green/white (#0E7C40,#FFFFFF) | real primary teal None ; wiki colours []
 MX L3 Celaya Río Laja                Lobos ULMX               game skyblue/white (#6FB5E3,#FFFFFF) | real primary black None ; wiki colours []
 MX L3 Los Cabos Cardones             Los Cabos United         game blue/pink (#1696E0,#EC4F9C) | real primary black None ; wiki colours []
 MX L3 Puerto Vallarta Malecón        Tritones Vallarta        game teal/orange (#117D9A,#F16C25) | real primary white None ; wiki colours []
 MX L3 Celaya Mezquites               Atlético Celaya          game navy/red (#16336C,#C5192B) | real primary white None ; wiki colours ['white', 'blue']
 MX L3 Playa del Carmen Cenotes       Inter Playa del Carmen   game blue/white (#1E9CD5,#FFFFFF) | real primary green None ; wiki colours []
 MX L3 Tuxtepec Flor de Piña          Racing de Veracruz       game yellow/green (#F2C51B,#116C3C) | real primary skyblue None ; wiki colours ['purple', 'white']
 US L1 Philadelphia Boathouse         Philadelphia Union       game black/orange (#0C1F33,#B99B62) | real primary navy #002850 ; wiki colours []
 US L1 San Diego Tidepools            San Diego FC             game blue/white (#1D3F92,#C9CED6) | real primary black #04182C ; wiki colours []
 US L2 Lexington Paddocks             Lexington SC             game green/white (#1F7A4A,#F3F0E3) | real primary black #003A0E ; wiki colours []
 US L2 Monterey Bay Cannery           Monterey Bay FC          game blue/red (#1C6E8C,#E9573E) | real primary black #000738 ; wiki colours []
 US L2 Rhode Island Regatta           Rhode Island FC          game navy/orange (#16284C,#F0A93A) | real primary black #071A35 ; wiki colours []
 US L2 Boise Cottonwoods              Athletic Club Boise      game green/black (#1E7B5A,#111111) | real primary grey #292A2A ; wiki colours []
 US L2 Dallas Fairgrounds             Atlético Dallas          game red/yellow (#7A2233,#F1E3C2) | real primary grey None ; wiki colours ['black']
 US L3 Lancaster Tailwinds            AV Alta FC               game green/yellow (#1F4D3A,#D9C08C) | real primary teal #225751 ; wiki colours []
 US L3 Charlotte Dogwood              Charlotte Independence   game blue/white (#1E3E7B,#F4F4F4) | real primary black #001441 ; wiki colours ['navy', 'blue']
 US L3 Maine Buoys                    Portland Hearts of Pine  game green/orange (#155239,#F0B23C) | real primary black #0E2E17 ; wiki colours []
 US L3 Sarasota Trapeze               Sarasota Paradise        game red/yellow (#E4497A,#F6D24A) | real primary black None ; wiki colours []
 US L3 Omaha Stockyards               Union Omaha              game black/white (#141414,#F2F2F2) | real primary green #82ba00 ; wiki colours []
```

## Appendix C — strength: game `p` rank against 2026 position inside the same 2026 league
Only clubs that played in the same league in 2026 are compared (promoted/relegated clubs are left out). Spearman rank correlation; outliers = rank gap of at least max(6, n/3).
```
 AR L1 [Primera División 2026 annual table, zone phases] n=28 spearman=0.61 outliers: La Plata Observatorio(p71: real #5, game rank 19); Córdoba Andén(p70: real #8, game rank 22); Mendoza Acequias(p66: real #17, game rank 28); Córdoba Cuarteto(p76: real #21, game rank 11); Avellaneda Transbordador(p81: real #23, game rank 3)
 AR L2 [Primera Nacional 2026 Zona A] n=14 spearman=0.85 outliers: 
 AR L2 [Primera Nacional 2026 Zona B] n=16 spearman=0.18 outliers: Temperley Chalets(p56: real #3, game rank 9); Merlo Trocha Angosta(p54: real #5, game rank 14); Maipú Olivares(p55: real #6, game rank 12); Munro Celuloide(p53: real #7, game rank 16); San Juan Zonda(p60: real #9, game rank 2); Tucumán Ingenio(p61: real #10, game rank 1); Quilmes Muelle(p58: real #13, game rank 6); Villa Maipú Tornos(p57: real #14, game rank 7); Paraná Túnel(p57: real #16, game rank 8)
 AR L3 [Primera B 2026] n=18 spearman=0.78 outliers: Burzaco Ladrilleros(p38: real #12, game rank 16); Merlo Tropilla(p38: real #13, game rank 17); Zárate Puente(p41: real #19, game rank 9); Adrogué Laberinto(p40: real #20, game rank 12)
 BR L1 [Série A 2026] n=16 spearman=0.78 outliers: São Paulo Garoa(p79: real #12, game rank 6); Porto Alegre Gasômetro(p77: real #16, game rank 10)
 BR L2 [Série B 2026] n=12 spearman=0.85 outliers: 
 BR L3 [Série C 2026 first stage] n=14 spearman=0.91 outliers: 
 CL L1 [Liga de Primera 2026] n=14 spearman=0.49 outliers: Limache Casonas(p61: real #6, game rank 13); Rancagua Sewell(p67: real #12, game rank 5); La Florida Parrón(p66: real #13, game rank 7)
 CL L2 [Liga de Ascenso 2026] n=13 spearman=0.57 outliers: Arica Azapa(p46: real #6, game rank 10); Recoleta Mapocho(p45: real #7, game rank 13)
 CO L1 [Primera A 2026, Apertura+Clausura league phases] n=18 spearman=0.79 outliers: Barranquilla Cumbiamba(p75: real #9, game rank 2); Bogotá Funicular(p74: real #10, game rank 4)
 MX L1 [Liga MX Apertura 2026] n=18 spearman=0.84 outliers: Monterrey Acordeón(p74: real #15, game rank 6)
 MX L2 [Liga de Expansión Apertura 2026] n=16 spearman=0.88 outliers: Tampico Escolleras(p55: real #14, game rank 7)
 US L1 [MLS 2026 Supporters Shield] n=30 spearman=0.92 outliers: 
 US L2 [USL Championship 2026, both conferences by points] n=22 spearman=0.93 outliers: 
 US L3 [USL League One 2026] n=12 spearman=0.80 outliers: 
```
