# Handover from Claude — map of everything

Written on 2 January 2027 for the next agent (Codex) taking over league stages 4 and 5.
Rules of work: `../AGENTS.md`. The task: `PROMPT-ETAP-4-5.md`.

## Where the project stands

| Part | State |
|---|---|
| Stage 0–1 (engine, Netherlands, Scotland) | in the game |
| Stage 2 (10 more European countries, European cup berths for 18 countries) | in the game |
| Europe checked against official rules (play-offs, super cups, cup calendars, 2027 line-ups) | in the game, see `dane/raporty/RAPORT-EUROPA.md` |
| Stage 3 (Brazil, Argentina, USA+Canada, Mexico, Colombia, Chile, continental cups, summer cup, Canada's cup, super cups, southern qualifying) | in the game; last items (Brazil state championships, Argentina L2 36 rounds) being finished by Claude — wait for a commit "stage 3 closed" |
| Stage 4 (Asia + Australia) | researched and verified, NOT built — your task |
| Stage 5 (world club tournaments, Africa/Oceania clubs) | planned, NOT built — your task |
| After stages 4–5 | weather/temperature per country and season; transfer review (club budgets, 5 offers per window, one "absurd money" offer from a rich non-European league, no earnings forecasts) — not started |

Also in progress on Claude's side (do not duplicate): a new bottom-bar tab "Życie" (switch
Relacje | Prywatne | Styl życia), package 96 to TestFlight, moving the iCloud save out of the 1 MB
key-value store (`dane/raporty/PLAN-ZAPIS.md`).

## Files in `codex/`

| File | What it is |
|---|---|
| `dane/PLAN-LIG-strona.txt` | The approved plan of all leagues and cups, as the owner saw it (Polish). Sections "Puchary" and "Kolejność prac" define stages 4 and 5. |
| `dane/ETAP-0-1.md`, `dane/ZASADY.md` | Brief and rules used for stages 0–1 (paths in them point to old working folders; the ideas still hold). |
| `dane/etap2/SILNIK.md`, `PRZEGLAD.md` | Engine design of stage 2: play-offs as seat lists, groups, splits, winter breaks, save. |
| `dane/etap3/PLAN.md` | Stage 3 working spec and log: rule fields, bar fields, helpers, event fields, older careers, audit fixes, honest list of differences from reality. The most useful technical document. |
| `dane/etap3/AUDYT.md`, `REAL-3.md`, `WERYFIKACJA.md`, `sklady2027.json`, `goscie.json` | Stage 3 audit, real formats, verification on full pages, verified 2027 line-ups, guest clubs. Use as the template for stage 4. |
| `dane/etap4/REAL.md` | Real 2026/27–2027 formats of Japan, Korea, Saudi Arabia, China, Australia, India and the Asian club cups, with [C] confirmed / [A] announced / [NC] not confirmed marks. |
| `dane/etap4/WERYFIKACJA.md`, `sklady2027.json` | Line-ups, towns, stadiums, capacities, colours checked on full pages, paired with the plan's clubs; list of differences to fix. |
| `dane/kraje/*.json` | The plan's data for the six stage-4 countries (clubs with fictional names, strength, stadium, colours, derbies, sources). |
| `dane/puchary.json`, `puchary-2.json` | Continental and world cups of the plan (berths, formats, dates). |
| `dane/swiat.json` | Rank of leagues, wages and attendance per country. |
| `dane/europa-regulaminy.md` | How Europe was compared with official rules (format of a verification file). |
| `dane/raporty/*.md` | Reports the owner received (Polish). `PLAN-ZAPIS.md` = save size measurement and plan. |
| `narzedzia/build.sh`, `unit-tests.sh`, `league-tests.sh` | Build and test commands. |
| `narzedzia/same2.mjs` | Fingerprint of a bot career in an older world: `node codex/narzedzia/same2.mjs . 2 <origin> <seed> <seasons>`. |

## Things that surprised earlier agents

- Format changes shift the random course of every career, so scenario tests that relied on a lucky
  seed broke after each change. Build scenarios deterministically.
- `career.html` is ~80 MB; two browser checks (release86/87) need a lot of memory and may not open
  it on a small machine — they run on GitHub (`smokes/run.txt`).
- The Colombian and Chilean "year" leagues play January–December, European ones August–May; the game
  day is ≈ 1.6 × days after 1 August; league Saturdays fall on game days ending in 0; the winter turn
  is at day 230.
- A new league list changes old saves — append new leagues at the end and migrate at the season turn.
