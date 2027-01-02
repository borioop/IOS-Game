# One Touch — instructions for coding agents

This file is read automatically by Codex and other agents. The task for the current agent is in
`codex/PROMPT.md`. Everything the previous agent (Claude) learned is in `codex/` — read
`codex/README.md` first.

## The project in one paragraph

"One Touch" (store name "One-Touch: Football Career") is a football CAREER game for iPhone, iPad and
Android. Own engine: plain JavaScript ES modules + Canvas 2D, shown in a WKWebView (`ios/Web`) or an
Android WebView. The player is one footballer from the academy to retirement: matches (one-touch
shooting), training, contracts, transfers, relationships, lifestyle shop, trophies, 10 languages.
Version 1.0 is waiting for Apple's review; testers get builds through TestFlight and Google Play's
closed test. The owner is NOT a programmer, writes in Polish, uses Windows (no Mac) and an iPhone.

## Working rules

- Work on the branch `claude/exciting-darwin-yw845j` (the previous agent has finished and handed it over;
  package 96 was built from commit 564467a). Never force-push, never rewrite history, never push to `main`.
  If a push is rejected: `git fetch origin claude/exciting-darwin-yw845j && git merge --no-edit FETCH_HEAD`.
- Commit after every green step; every commit message ends with `[skip ci]` unless you want the
  GitHub browser checks to run (see "GitHub checks").
- The repository is PUBLIC. Never commit e-mail addresses, personal data of the owner or testers,
  keys, passwords, signing files, screenshots of the owner's accounts.
- Talk to the owner in Polish, simply, without jargon; one step at a time; own your mistakes; never
  claim something works without a test that shows it.
- Do NOT send builds to Apple or Google: the signing keys are not in the repository. The owner or
  Claude does the upload. Your job ends with a green, pushed branch and a Polish report.

## Sources, build, tests

Root sources (edit these, never the built files): `index.html`, `hub.template`, `studio88.css`,
`hub.mjs`, `world.mjs` (season engine), `lands90.mjs` (league rules per stage), `clubs90-build.mjs`
(generates `clubs90.mjs` — clubs, leagues, rule fields; never edit `clubs90.mjs` by hand), `tour83.mjs`
(national teams), `season26.mjs`, `names90.mjs` (surnames), `rules95.mjs`, `bot90.mjs` (plays whole
careers without a human, used by tests), `save90.mjs` (save format), `cloud57.mjs`, `finals88.mjs`,
`gala52.mjs` + `scene52.mjs` (trophy room), `words44.mjs` (Polish|English texts), `lang78/*.txt`
(de, es, fr, it, pt, nl, tr, id), `words78.mjs`, `rules44.mjs`.

- Build: `bash codex/narzedzia/build.sh` (after changing texts first `node lang78.mjs`). It writes
  `career.html` (dev page, ~80 MB, inline images) and `ios/Web/index.html` (the app page; Android
  uses the same). **Never run `node build-app.mjs --check`.** Do not rebuild while a browser check runs.
- Bundle rules: no circular imports; modules use only `export function` / `export const`; a new
  module must be added to the lists in `bundle.mjs` and `extract44.mjs`. No CSS `:has()`.
- Texts: every new Polish|English line goes at the END of `words44.mjs`; each `lang78/xx.txt` gets
  the translation appended; run `node lang78.mjs`. Every digit of the Polish text must appear in each
  translation (test release78); every text must be translated (release44). 10 languages.
- Unit tests: `node --test --test-reporter=tap X.test.mjs`; all of them: `bash codex/narzedzia/unit-tests.sh`
  (must end with 0 failures). League tests: `bash codex/narzedzia/league-tests.sh`.
- Browser checks (Playwright + Chromium): `node NAME-smoke.cjs`, e.g. `lands95-smoke.cjs`,
  `lands96b-smoke.cjs`, `lands96d/e/f-smoke.cjs`, `peak96-smoke.cjs`, `shop96-smoke.cjs`,
  `release86-smoke.cjs`, `release87-smoke.cjs` (the last two need a lot of memory).
- GitHub checks: `.github/workflows/smokes.yml` runs the browser checks listed in `smokes/run.txt`
  (line 2 "Last: …" describes the change; from line 3 `all` or smoke names without `-smoke.cjs`).
  Push game changes with `[skip ci]` first, then push a change of `smokes/run.txt` alone.
- Guards that must stay green: `release34.test.mjs` (page weight limit — raise it only with a comment
  saying why and by how much), `identity90.test.mjs` (career fingerprints — re-record only when a
  career-affecting change is intended, say so), save-size tests (see below).

## League engine — how the stages were built

Read, in this order: `codex/dane/PLAN-LIG-strona.txt` (the approved plan, Polish),
`codex/dane/etap2/SILNIK.md` (engine of stage 2), `codex/dane/etap3/PLAN.md` (stage 3 working spec:
rule fields, bar fields, helpers `merit96 visitors96 seats96 cont96 cross96 squads96 near96 guests96
codes96 zone96 all96 steps96 climb90`, older careers, what is still different from reality),
`codex/dane/raporty/RAPORT-AMERYKI.md` and `RAPORT-EUROPA.md` (what the owner was told).

- `globalThis.LANDS90` selects the world (0 = before v90, 2 = stage 2 world, 3 = default = today).
  The world of an older stage must NOT change: `node codex/narzedzia/same2.mjs . 2 <origin> <seed> <seasons>`
  gives a fingerprint; compare before/after your change for world 2 (values are in the last report).
- Old saves: a running career must load and finish its season; new leagues/cups/formats start at
  the next season turn; a changed format keeps the old one for the season already running. Test
  `lands96h.test.mjs` plays careers made by older code — extend it for every new thing.
- New line-ups (2027) go to NEW careers; old careers keep theirs.
- Tests that need "a career that reaches cup X" must build the situation deterministically through
  the test's own setup, not by searching random seeds (searching seeds cost earlier agents most of
  their time and breaks after every format change).

## Realism and names (owner's rules — do not bend them)

- Formats, calendars, numbers of clubs, promotions/relegations, play-offs, cup berths, stadium
  capacities, colours, towns: 100 % real for the 2027 season (2026/27 for autumn–spring leagues).
  Only NAMES are fictional. Nothing "by eye": a fact counts only with an official page (league,
  federation, confederation rules) or two independent sources (national-language Wikipedia, RSSSF,
  Flashscore, FotMob, Soccerway-like sites, club sites). Unconfirmed → unchanged, listed as open.
  transfermarkt/fbref/whoscored refuse robots — do not try to bypass them.
- Never use real names of clubs, leagues, stadiums, players, brands, trophies or confederations
  ("Copa", "Libertadores", "Champions", "World Cup", "AFC", "Asian Cup", "Club World Cup" …). Use the
  game's own generic names (e.g. "Wielki Puchar Wschodu", "Puchar Siedmiu Mórz", "Superpuchar Planety",
  "Klubowy Turniej Planety" — see the plan). Club names: fictional, in the country's style, not close
  to a real club's name or nickname.
- Player is always male, partner always a woman. App is rated 9+: no gambling, no loot boxes.
- Never change existing photos, characters, the strike feel (167 ms), the logo, or screens the owner
  did not ask about.

## Save size (important for stages 4 and 5)

Careers are synced to iCloud. Today the whole career goes into Apple's key-value store (1 MB for the
whole app, our limit 960 000 bytes, 3 careers). Read `codex/dane/raporty/PLAN-ZAPIS.md`: at season 20
three careers already take ~94 %. A move of the career body to iCloud Drive is planned (needs the
owner's click on developer.apple.com and Swift changes in `ios/Cloud.swift`). Until it lands:
anything that can be derived from the seed and results must NOT be stored (guest clubs, draws, other
leagues' tables — see `lean90` in `save90.mjs`); measure three heaviest careers at season 10 and 20
after every stage and write the numbers in the report.

## Trophies

Trophy photos: `assets/t52-*.webp` (384×384), owner's drafts in `grafiki-trofea/`, list and missing
ones in `grafiki-trofea/GRAFIKI-TROFEA.md`. Every new trophy: pick the most fitting existing photo as a
fallback, add a row for its own photo to that list (the owner prepares the pictures), wire the file
name so the photo appears as soon as the file exists.
