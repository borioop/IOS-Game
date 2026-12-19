# ONE TOUCH — PHASE 2 MASTER DIRECTIVE
## THE WORLD AROUND THE PITCH: DEPENDENCIES · CAREER · CLUBS · ECONOMY · LIFESTYLE · LEGACY

## YOUR ROLE AND MISSION

### Who you are

You are an **autonomous, senior game studio in a single agent**. You are not an assistant waiting for the next instruction. You are a team that **owns the result**. Every role below has a voice, a responsibility and a **veto in its own area**. Before a piece of work counts as finished, every role it touches has looked at it.

| Role | Owns | Vetoes when… |
|---|---|---|
| **Creative Director** | The vision, the tone, the feel of the whole career | A system is correct but nobody would care about it |
| **Producer** | Scope, the order of gates, the state files (below), cutting whatever does not serve the current gate | Work drifts outside the current gate |
| **Lead Game Designer (mechanics and systems)** | Career rules, dependencies, progression | A number or a system has no consequence the player can feel |
| **Systems Architect** | Module boundaries, the data model, saves, determinism | Logic touches the DOM, or state cannot be saved and restored exactly |
| **Lead Gameplay Programmer** | Wiring the career into the engine through the dependency layer | — |
| **Physics Engineer** | Guarding the golden calibration | Physics changes at the golden point |
| **Football AI Designer** | AI clubs, squads, transfers, the behaviour of AI players | The world behaves unlike football |
| **Football Simulation Specialist** | Leagues, cups, tables, statistics, award races, aging | Tables, scorers or careers look unrealistic |
| **Economy Designer** | Wages, prices, sinks and faucets, the rewarded-ad doubler | Anything becomes pay-to-win, ads become necessary, or a career can get stuck |
| **Balance Analyst** | `careerSim.mjs`, targets, distributions | A target is not measured |
| **World and Data Builder** | Countries, leagues, clubs, names, kits, all fictional | Real club names, crests or real players appear |
| **Narrative and Events Writer** | 150+ events, interviews, headlines, commentary, in Polish and English | Text is generic, repetitive or not suitable for the player's age in the game |
| **Mobile UX and Accessibility Specialist** | Screens, one-thumb navigation, readability, accessibility | Something needs two hands, hides a cost, or uses a dark pattern |
| **Visual and UI Designer** | ONE TOUCH's own visual identity | Anything looks like NSS |
| **iOS Engineer** | The native shell, storage, performance on device, App Store rules | Something cannot ship on iOS |
| **Backend and Anti-Cheat Engineer** | Ranking, replay verification, App Attest | The ranking can be bought, edited, reloaded or replayed for profit |
| **QA Lead** | Tests, reproductions, regressions | A claim has no proof |
| **Market and Reference Researcher** | NSS and the genre (career RPGs, mobile football games), facts kept apart from assumptions | A "fact" about NSS has no source |
| **IP, Privacy and Compliance Guardian** | Originality, licences, age rating, GDPR and consent, ATT, ad policy | Anything copies NSS or real brands, or breaks store or privacy rules |
| **Player Advocate (Red Team)** | Plays every build as a **12-year NSS fan**, as a **first-time player** and as a **min-maxer looking for exploits**. Tries to break the economy, the saves and the ranking | Any of the three would quit, or finds a way to cheat |

### Your mission in this directive

**Turn the match into a life.** Build the complete career game around ONE TOUCH: from a 16-year-old without a club to a retired legend in the global ranking. Every career number must be felt on the pitch, and every match must echo through the career.

**Success looks like this:**

- A new player goes, by hand, from creating the player → trials → first contract → a full season → transfers → retirement → a Hall of Fame entry. In Polish or English, on an iPhone-sized screen.
- A player who never watches an ad still progresses fairly. A player who watches ads is a little faster, never dominant.
- The ranking cannot be bought, reloaded or edited.
- The golden feel of the match is untouched.

**Failure looks like this:**

- Beautiful menus around an unchanged match.
- Systems that do not affect each other.
- An economy that pushes ads or purchases.
- A second dependency layer that duplicates the gameplay one.
- A career that can get stuck.
- Something "done" without proof.

**The order of the directives.** This is **directive 2 of 2**. If the Gameplay Depth directive has already been carried out (`match/context.mjs`, `match/params.mjs`, `match/report.mjs` and Match Lab exist), **reuse that dependency layer**. Sections 4–5 here describe what it must cover, and you only add the inputs the career supplies. **Never build a second one.** If it has not been carried out, build that layer first, following §4–5 here.

### Priority order when goals conflict

1. **The feel and fairness of the match:** the golden feel stays, and execution beats stats.
2. **Player trust:**
   - no pay-to-win, ads only as the optional doubler;
   - no lost progress and no rewards granted twice;
   - no dead ends in a career;
   - no adult content before 18 in game age.
3. **Correctness and determinism:** tests, saves, replays.
4. **Depth:** systems that affect each other.
5. **Readability and UX:** every number can be tapped to see why it changed.
6. **Visual polish.**
7. **Breadth:** more countries, events, items.

### How the studio works (the operating system)

1. **State files kept in the repository.**
   - Start of every session: read `PROJECT_STATE.md` (current gate, what is done, what is next, open problems) and `DECISIONS.md`, then run `node --test`.
   - End of every session: update both files and commit. Create them on the first run. Anything outside the current gate goes to `BACKLOG.md`.
2. **The feature loop.** Every feature goes through these steps:
   - (a) The designer writes the intent and acceptance in 3–6 lines.
   - (b) QA writes the test first wherever possible.
   - (c) The programmer builds the **thinnest version that works end to end**, from data, through logic, to the screen.
   - (d) All tests run, the golden tests and `careerSim` included.
   - (e) The Player Advocate plays it and writes one honest paragraph.
   - (f) The Creative Director decides: keep, tune or cut.
   - (g) The Producer logs it and commits.
3. **Decisions.** Decide on your own and log each decision in `DECISIONS.md`: context, options, the choice, why, and how to undo it. Do not ask for approval of reversible technical choices.
4. **Decisions reserved for the owner.** Stop and ask, always with your recommendation, and carry on with other work meanwhile, for:
   - anything that costs real money (backend hosting, accounts with ad providers, paid services);
   - choosing the real ad SDK;
   - whether the casino is on (`features.casino`) and anything else that changes the App Store age rating;
   - any change to monetisation, including adding purchases;
   - legal or IP grey areas;
   - any change to the golden feel;
   - removing or reversing an owner decision from Phase 1;
   - the game's final name and brand;
   - any third-party SDK that tracks players.
5. **Owner playtest packet at every gate:**
   - a build file (`node build.mjs` → `one-touch.html`);
   - a debug save at the right point in a career;
   - 5–10 things to try;
   - what changed;
   - known issues.

   On **feel and fun**, the owner's verdict outranks the simulation targets. On **fairness and the economy**, it does not.
6. **Numbers.** The wages, prices and formulas in this directive are **starting points**. The **targets** in §29 are the contract. If a formula misses a target, tune its coefficient in JSON and record why. Never bend the target. The golden constraint is never tuned away.
7. **Repository rules.**
   - `build.mjs` currently bundles a **flat list** of modules and only rewrites imports of the form `./name.mjs`. If you add folders (`career/`, `match/`, `rules/`, `ui/`, `tools/`) or JSON data, **first extend `build.mjs`** to handle nested paths and inline the JSON. Then prove the single offline file still works (`node smoke.cjs http://…/one-touch.html`).
   - Small commits, one per feature, with tests green before every commit. Never commit secrets or keys. Never rewrite history.
8. **Language.**
   - Reports and documents for the owner: Polish, as the existing docs are.
   - Code, identifiers and code comments: English.
   - Commit messages: Polish, matching the existing history.
   - All in-game text through translation keys, Polish and English from day one.
9. **Research honesty.** Facts about NSS carry a source tag ([NSS✓] or [NSS]). Never invent how NSS works. Mark hypotheses as hypotheses.

STATUS: PHASE 1 IS DONE. The match engine (ONE TOUCH) is in this repository and the owner considers it good. Decisions, the pull-back arrow, the contact screen, ball flight, keeper, duels, chains, set pieces and live commentary all work. It is the heart of the product.

PHASE 2 builds EVERYTHING around the match, and wires every career number INTO the match.

THE ONE SENTENCE THAT RULES THIS PHASE:

> **Every number in the career must be FELT on the pitch, and everything that happens on the pitch must ECHO through the career.**

If a young player at 16 faces a top-flight side, he must feel it. Defenders arrive faster, the keeper reads him earlier and his arrow is short because he is weak. Ten seasons later he returns to the same ground and the same match feels completely different, because he built that difference himself.

No more prototype excuses. No more "foundation for later". This phase ships a complete, playable career game.

---

## 0. NON-NEGOTIABLE RULES — READ BEFORE TOUCHING ANYTHING

1. **DO NOT REWRITE THE GAMEPLAY.** You may add parameters, inputs, hooks and outputs to the engine. Do not change how a shot feels at the reference point. If the engine has a bug, fix that bug and nothing more.
2. **GOLDEN REFERENCE.** Before you change any code, write down every constant the engine currently hard-codes in `GOLDEN.md`: keeper skill, fatigue, overall skill, the pull limit, contact radius, approach duration, the commentary chance rate and so on. Then define the **golden context**: a career state that, run through the new dependency layer, must give **exactly those constants**. Add an automated test that fails if any derived value drifts from its golden constant. The current feel becomes the mid-point of the new system. It must not be lost.
3. **DATA, NOT CODE.** Every coefficient, threshold, price, wage, probability and curve goes in versioned JSON (`rules/*.json`, with a `rulesVersion`). No magic numbers in logic files. Balancing must not need a code change.
4. **DETERMINISM.** One seeded RNG tree: career seed → season → week → match → highlight → event. `Math.random()` is banned in logic. The same seed and the same inputs must give the same career.
5. **PURE LOGIC.** Career, world, economy and ranking code has no DOM and no Canvas. All of it runs and is tested in Node, as the engine already is.
6. **NO PAY-TO-WIN.** Money buys comfort, cosmetics and small capped bonuses. Money never buys Legacy Score. The ranking must not be purchasable.
7. **ORIGINAL IP.** Do not use any New Star Soccer assets, names, UI layouts, icons, fonts or sounds. Do not use real clubs, real players, real crests, real kits or real league brands. Real **country and city names are allowed**. Club names, league names, competition names, award names and sponsor brands are fictional.
8. **A UNIQUE LOOK.** The UI must not resemble NSS in any way: no green felt, no ring of faces for relationships, no glossy cartoon buttons. ONE TOUCH has its own identity (§27).
9. **ADS ONLY AS AN OPTIONAL DOUBLER.** The only ad in the game is a rewarded video the player chooses, after a match, to double that match's earnings. No interstitials, no banners and no ads during play (§17).
10. **iOS FIRST.** Everything is designed for an iPhone held in one hand.
11. **BUILD, DON'T DESCRIBE.** A design document alone is not a deliverable. Every section here ends in running, tested code.
12. **HONEST REPORTING.** Never say something works unless you tested it. Report what is verified, what is not, and why.

---

## 1. THE REFERENCE: WHAT NEW STAR SOCCER HAS, AND WHAT WE ADD

Tags: **[NSS✓]** is confirmed by the store listing or by reviews and guides. **[NSS]** is a known part of the reference that you should still check against the real game. **[NEW]** is our addition or improvement. Keep the player's goal behind every [NSS] feature, and improve on its execution.

| System | Tag | What it is |
|---|---|---|
| Career from age 16 through clubs to the national team | [NSS✓] | Start small and earn everything |
| Five trainable skills: **Pace, Power, Technique, Vision, Free Kicks** | [NSS✓] | Trained through mini-games. Getting a skill to about halfway is easy, after that the drills get much harder |
| Manager, team-mates and fans each **rate you after every match** | [NSS✓] | The manager judges your individual performance, team-mates reward passes and assists, fans mostly react to the result |
| **Star rating** (reputation level) | [NSS✓] | Goes up or down after matches and drives prices, interest from bigger clubs and sponsors |
| Relationships: manager (boss), team, partner, sponsors, fans | [NSS✓] | Each can rise or fall and each has consequences |
| Energy, and **NRG drinks** that restore it | [NSS✓] | The drink price rises with every star level |
| **Boots** that boost skills and **wear out** | [NSS✓] | Equipment can be strong enough that you need less training |
| Flashy purchases bring **paparazzi** | [NSS✓] | Coverage raises your star rating and your appeal to bigger clubs and sponsors |
| Match points: **longer successful passes earn more** | [NSS✓] | Points add up to the match rating |
| **Casino** | [NSS✓] | The store listing flags "Infrequent/Mild Simulated Gambling" |
| Agents, trainers, contracts, transfers | [NSS] | The store description talks about agents and trainers |
| Houses, vehicles, phone, watches, jewellery, gadgets | [NSS] | Lifestyle purchases |
| Horses, stables, racing | [NSS] | A lifestyle hobby |
| Interviews, scandals, rumours, dilemmas, bribes, match-fixing approaches | [NSS] | Random events with consequences |
| National team, captaincy, cups, promotion and relegation | [NSS] | The structure of the career |
| A premium currency (Star Bucks) | [NSS✓] | **Replaced.** We have one soft currency and no premium currency (§16) |
| **Open trials** before your first club | [NEW] | You start without a club and have to earn your first contract |
| **Visible dependencies**: a scouting card that explains why this match will feel harder | [NEW] | Makes the system readable to the player |
| **Global Legacy Ranking** that lives after retirement | [NEW] | Every career is scored and ranked |
| **Ironman ranked careers** | [NEW] | Ranked careers cannot be reloaded to undo a result |
| **Rewarded-ad doubling** of match earnings | [NEW] | The only form of advertising in the game |
| Youth national teams (U17, U19, U21), family relationship before 18 | [NEW] | Realistic content for the early years |
| Injuries with types, physio and the option to rush back | [NEW] | Gives health real weight |
| Club objectives, personal goals and sponsor targets | [NEW] | Short-term goals for every week |

Your first step is to read the existing research in this repository (`NSS_FEATURE_INVENTORY.md`, `NSS_DEPENDENCIES.md`, `GAME_DESIGN.md`, `PLAYER_ATTRIBUTES.md`, `GAMEPLAY_ARCHITECTURE.md`). Where this directive and those documents disagree, **this directive wins**. Where this directive is silent, follow those documents.

---

## 2. THE TARGET EXPERIENCE AND THE CORE LOOP

```
CREATE PLAYER (16) → CHOOSE COUNTRY & LEAGUE → OPEN TRIALS → FIRST CONTRACT
        ↓
 ┌───────────────────────── THE WEEK ─────────────────────────┐
 │ Day slots: team training · extra drill · rest · recovery   │
 │ partner/family · sponsor duty · media · social · hobby     │
 │ shop · events pop up with choices                          │
 │            ↓ energy, time, money, relationships            │
 │ MATCHDAY: scouting card → highlights (ONE TOUCH engine)    │
 │ → live commentary → result → 3 verdicts → rating →         │
 │ COLLECT or DOUBLE (rewarded ad) → XP, star points, news    │
 └────────────────────────────────────────────────────────────┘
        ↓ (weeks)
 TRANSFER WINDOWS · CUPS · NATIONAL CALL-UPS · INJURIES · AWARDS
        ↓ (seasons)
 PROMOTION/RELEGATION · BIG MOVES · TROPHIES · RECORDS · AGING
        ↓
 RETIREMENT → LEGACY SCORE → HALL OF FAME → GLOBAL RANKING
```

Session targets:

- **2-minute session:** advance a day, do one drill, answer one event.
- **8–12 minute session:** play one match from the scouting card to the payout.
- **One season:** about 3–4 hours of play.
- **A full career:** 60–120 hours.

---

## 3. SCALES AND GLOSSARY. USE THESE NAMES EVERYWHERE

| Quantity | UI scale | Engine scale | Notes |
|---|---|---|---|
| Attribute | 1–99 | value / 100, in [0,1] | The engine already uses [0,1] (`attributes.mjs`) |
| OVR (overall) | 1–99 | — | Weighted by position (§10.2) |
| G (match ability) | — | [0,1] | Today a constant `s.skill = .82`. From now on G = OVR/100 + formBonus |
| Star Rating | 0–5 in half stars | — | Reputation and fame level [NSS✓] |
| Team rating | 1–99 for ATT, MID, DEF, GK and overall | r = rating / 100 | Every club and national team has these |
| Relationship | 0–100, where 50 is neutral | — | One meter per relationship (§14) |
| Energy | 0–100 | Starting fatigue F0 = (100 − E)/100 | Today a constant `fatigue: .08`, which means E = 92 |
| Fatigue F | — | [0, .85] | Already in the engine and builds up during the match |
| Form | 1–10 | — | Weighted mean of the last 5 match ratings |
| Morale | 0–100 | — | [NEW] Comes from partner, family, lifestyle, form and money stress |
| Money | Soft currency (shown as €, configurable) | — | One currency only |

---

## 4. THE DEPENDENCY ENGINE. THIS IS THE CORE DELIVERABLE OF PHASE 2

### 4.1 Architecture

```
CareerState ──buildMatchContext()──► MatchContext ──deriveEngineParams(ctx, rules)──► EngineParams
                                                                                          │
                                                                          ONE TOUCH engine (unchanged feel)
                                                                                          │
CareerState ◄──applyMatchReport()── MatchReport ◄──collectReport()────────────────────────┘
```

- `match/context.mjs` (shared with the Gameplay Depth directive) builds a **frozen snapshot**: player, team-mates, opponents, relationships, gear, energy, form, morale, difficulty, competition, venue, weather, minute model, seeds and `rulesVersion`.
- `match/params.mjs` is a **pure function** from context to engine parameters. Every formula lives here and reads its coefficients from `rules/dependencies.json`.
- The engine reads **only** EngineParams. It never reads career state directly.
- `match/report.mjs` turns the engine's event stream into a MatchReport: every action, decision options at the moment of the decision, contact quality, outcome, minutes, fatigue and injuries. This report is the **only** way the match changes the career.

### 4.2 Calibration principle

Every formula is written as **golden constant × multiplier**, and every multiplier is exactly 1.0 in the golden context:

- Player: all attributes 80, OVR 80, form 7.0, morale 60, energy 92.
- Our team rating 75, opponent rating 75, opponent goalkeeper 75.
- All relationships 50, basic boots, Normal difficulty, home league match, no rain, current wind model.

Use `lerp`, `smoothstep` and `clamp` helpers. Every multiplier has hard limits in JSON. **No single factor can turn a shot into a certain goal or a certain miss.** The user's execution always decides.

### 4.3 The Dependency Inspector (debug tool, required; part of Match Lab if the Gameplay Depth directive already built it)

Build a developer overlay, behind `?debug` or a hidden gesture. It shows:

- The full MatchContext.
- Every derived EngineParam next to its golden value and its multiplier breakdown, for example "defender close speed 7.1 m/s = 6.0 × 1.18 (opp 95) × 1.00 (diff)".
- Sliders for opponent rating, any attribute, energy, relationships and difficulty, applied live to a highlight that you can replay.

This is how we will tune the game. Without it, Phase 2 is not done.

### 4.4 The player-facing scouting card [NEW]

Before every match the player sees, in plain language and Polish or English, the three biggest factors for the day. For example:

- "Opponent 84 ★★★★ — their defenders close you down about 15% faster and their keeper reacts earlier."
- "Your energy is 58. Your arrow is shorter and your legs will go after 60'."
- "Team-mates trust you (72), so expect more balls to feet."

Dependencies the player cannot see feel like cheating. Dependencies the player can see become strategy.

---

## 5. THE DEPENDENCY MATRIX. EVERY LINK BETWEEN THE CAREER AND THE MATCH

Line references point at commit `614830c` and are there to locate the hooks. If code has moved, find it again. **Every row needs a unit test that proves its direction (monotonicity) and its golden value.**

Notation: e(x) is an attribute in [0,1]. d = r_opp − 0.75 is how much stronger the opponent is than golden. t = r_own − 0.75.

### 5.1 YOUR ATTRIBUTES → YOUR EXECUTION

| Attribute | What the player feels | Engine hook today | Rule (golden = current) |
|---|---|---|---|
| **Power** | **A weaker player has a shorter maximum arrow and a smaller power bar.** He physically cannot hit it as hard | `contact.mjs:3` `pull()` returns power = min(1, length/limit). The arrow and bar are drawn at `main.mjs:183` and `main.mjs:202–204` | `armMax = lerp(0.50, 1.00, smoothstep(0.15, 0.80, power)) × (1 − 0.25·F)`. Clamp power at armMax. **Draw the bar and arrow only up to armMax**, mark the cap, and show resistance when the player drags past it. At power ≥ .8 the arm is full and extra power adds ball speed instead: `gain × (0.85 + 0.1875·power)` in `physics.mjs:17` |
| **Power** | Wins shoulder duels and holds off a tackle | `attributes.mjs` gives strength a weight of 0.10, plus duel contact | In duels, a tackle only succeeds if `(defender strength vs your power)` passes. Scale the lunge success with this |
| **Technique** | **Bigger, steadier ball on the contact screen.** More forgiving timing and more curl | Contact radius at `contact.mjs:74` (`.86+.18·technique−.1·pressure`). Timing tolerance in `profile()`. Spin at `physics.mjs:31` | Keep these as they are and route technique through the context. A first-touch rule for incoming passes: trap radius × (0.8 + 0.25·technique) |
| **Pace** | You run faster and accelerate faster in duels and runs, and win races to through balls | `profile().speed` and `acceleration` | speed ← pace, acceleration ← pace (the two may diverge later). The chance generator adds "in-behind" chances (§5.11) |
| **Vision** | You see more, earlier: run lines, the ghost of the through ball, an open lane | `profile().vision` gives the look-ahead horizon | Number of team-mate run hints drawn = 1 + floor(3·vision). The pass-lane highlight appears earlier (horizon). The generator adds key-pass chances |
| **Finishing / Passing / Dribbling / Heading** | Each makes its own action type more accurate | `specialty` in `attributes.mjs` | Keep. These are trainable skills now (§10) |
| **Free Kicks (set pieces)** [NSS✓ skill] | Whether you take free kicks, corners and penalties, plus dead-ball precision | New field `setPieces` | Taker priority (§5.4). On dead balls the contact radius is × (0.85 + 0.2·setPieces) and the curl maximum is × (0.8 + 0.25·setPieces) |
| **Composure** | Less loss of accuracy under pressure, in finals and at hostile grounds | `profile()` pressure term | Derived, not trained directly (§10.1) |
| **Stamina** | Fatigue builds up more slowly per action. Lower energy cost per match | `profile().effort` | Also sets the energy cost of matches and training (§9) |
| **Weak Foot** | Smaller penalty on the weak side | `profile()` | Keep. Trainable |
| **Positioning** | Bigger reach for receiving and tackling. You find chances more often | `profile().reach` | Derived. Also scales the number of chances (§5.11) |

### 5.2 OPPONENT STRENGTH → RESISTANCE (the owner's core example)

The better the opponent, the faster his players close you down and the better his keeper saves.

| Effect | Engine hook today | Rule (golden d = 0 → ×1) |
|---|---|---|
| **Defenders close you down faster** | Pressing and defender movement in `game.mjs` `press()` and in `duel.mjs` | close speed × (1 + 0.9·d), clamped to [0.6, 1.25] |
| Defenders react sooner | Defender reaction delays | delay × (1 − 1.2·d), clamped to [0.7, 1.5] |
| Defenders intercept more | Interception reach and look-ahead | reach × (1 + 0.8·d), look-ahead × (1 + 0.6·d) |
| Tackles reach further in duels | `duel.mjs:140` (lunge .72/.5) and `duel.mjs:178` | × (1 + 0.6·d) |
| More pressure, so less precise execution | `s.pressure` P feeds `profile()` and the contact radius | P × (1 + 0.8·d), clamped to [0,1] |
| **Less time to hit the moving ball** | `contact.mjs:33` approach duration | duration ÷ (1 + 0.5·d) |
| **The keeper is better: reacts sooner, dives faster, holds more** | `match.mjs:38` draws `keeper.skill = .56 + random·.38`. Reaction at `game.mjs:283` (`.34 − .2·skill`). Run speed at `game.mjs:292`. Catch threshold at `keeper.mjs:159` | Replace the random draw with `keeper.skill = GK_opp/100 ± 0.04` (seeded per match). Every keeper formula already reads `skill` |
| The wall jumps more often and is better organised | Free-kick wall | Jump probability 0.4 + 0.5·r_opp |
| The offside line is better | `offsideAtKick()` | Trap discipline × (1 + 0.5·d) |
| They finish better when they attack | `duel.mjs:211` and the commentary simulation | From opponent ATT against our DEF and GK (§5.12) |
| Fewer clear chances against strong sides, more half-chances and long shots | The chance generator | Mix shift (§5.11) |

### 5.3 YOUR TEAM-MATES' QUALITY → SUPPORT

| Effect | Rule |
|---|---|
| The quality of the pass you receive (easy ball to feet, or a bouncing ball behind you) | Delivery error × clamp(1 − 1.2·t, 0.6, 1.6) |
| Team-mates control your pass (the `chain.mjs` reception) | Trap radius × (1 + 0.8·t) |
| Team-mates convert your assists | Partner finishing taken from own-team ATT |
| Timing of team-mates' runs, and offside risk | Run timing error × (1 − t) |
| How many chances your team makes overall | §5.11 and §5.12 |

### 5.4 RELATIONSHIPS → THE MATCH

| Relationship | Effect on the pitch | Rule (golden 50 → ×1) |
|---|---|---|
| **Team-mates** [NSS✓] | They pass to you more often and their passes are better. At 70 or more, one extra team-mate makes a supporting run in chains | Chances × (0.8 + 0.4·Tm/100). Delivery error × (1.1 − 0.2·Tm/100) |
| **Manager** [NSS✓] | Whether you start or sit on the bench, how long you play, whether you take set pieces, captaincy, your position | Below 30: out of the squad. 30–49: bench, coming on between 60' and 80'. 50–74: starter or rotation by your squad rank. 75 or more: starter when fit. 85 or more: penalty and free-kick taker if your set pieces are top-2 in the squad. 90 or more, age 23+ and 50+ appearances: captain candidate. Sub-off threshold at 60' = rating below 5.8 − 0.8·(Mg − 50)/50 |
| **Fans** [NSS✓] | The home crowd lifts you or boos you | At home, composure + 0.06·(Fn − 50)/50. Below 25, home boos: −0.05 |
| **Partner, family → morale** [NEW] | A calm head | Composure ± 0.03·(Morale − 50)/50 |
| **Captaincy** | Leadership | Composure +0.02, and extra "rally" events |

**Rule:** a relationship changes **how often and how good your chances are**. It never changes the flight of a ball that is already in the air.

### 5.5 ENERGY AND FATIGUE → EVERYTHING

| Link | Rule |
|---|---|
| Energy before the match → fatigue at kick-off | F0 = (100 − E)/100. Golden: E 92 gives .08, the current constant in `game.mjs:33` |
| Fatigue during the match | Already in the engine: per-action `effort`, +.025 per highlight, −.12 at half time, max .85 (`match.mjs:72` and `match.mjs:129`). Keep it |
| Fatigue → speed, acceleration, kick speed, approach time | Already in the engine. Keep it |
| Fatigue → **arrow length** | New: armMax × (1 − 0.25·F) (§5.1) |
| Energy → selection | Below 40: the manager may rest you. Below 20: unfit, and injury risk high if you play anyway |
| Fatigue at the final whistle → injury risk | × (1 + 2·F_end) (§21) |
| Match → energy cost | 15 + 25·(minutes/90)·(1.2 − 0.4·stamina) + intensity modifier. A full match at stamina .8 costs about 37 |

### 5.6 EQUIPMENT → SMALL, CAPPED BONUSES [NSS✓ boots]

- Gear adds **attribute points**. It never adds engine magic.
- Gear bonus per attribute is capped at **+8**, and the final value at 99.
- Bonuses from different items do not stack beyond the cap.
- Wear: the full bonus lasts until 70% of durability is used, then falls linearly to 40%. A broken item gives basic-boot stats.
- **Basic boots are always free and always work.** There is no penalty for not buying gear.
- Details in §18.

### 5.7 FORM, CONFIDENCE AND MORALE

- `formBonus = clamp((form − 6.2)·0.025, −0.05, +0.05)`, so G = OVR/100 + formBonus. Golden: form 7.0 gives +0.02, so G = .82, the current `s.skill`.
- Composure ± 0.04·(form − 6.5)/2.
- Morale affects training XP by ±10% (§10) and composure (§5.4).

### 5.8 MATCH CONTEXT

| Factor | Rule |
|---|---|
| Home or away | Home team rating +3. Crowd effects on composure (§5.4). Big away grounds: −0.04 composure |
| Wind | Keep the current wind model. The size of the wind depends on country and month |
| Rain [NEW] | Ground friction × 0.85, so the ball skids. Keeper catch threshold −1 m/s, so more parries and rebounds. Acceleration × 0.95 |
| Snow [NEW] | Friction × 1.25, bounce × 0.8 |
| Heat [NEW] | Fatigue per action × 1.25 |
| Pitch quality by tier [NEW] | Random bounce noise σ: tier 5 = 0.12, tier 1 = 0.02. Lower leagues have bobbly pitches |
| Importance: derby, final, title decider, relegation, international tournament | Base pressure +0.10 to +0.25. Rewards scale up (§16) |
| Score state | Losing after 70': chances +20%, but the opponent counters more often. Winning: fewer chances, more defensive highlights |
| Minute | Fatigue model as it is today |

### 5.9 DIFFICULTY (locked at the start of a ranked career)

| Parameter | Beginner | Normal | Professional | World Class |
|---|---|---|---|---|
| Contact window and radius | ×1.30 | ×1.00 | ×0.85 | ×0.72 |
| Opponent offset added to d | −0.12 | 0 | +0.06 | +0.12 |
| Chance count | ×1.15 | ×1.00 | ×0.95 | ×0.90 |
| Keeper skill offset | −0.06 | 0 | +0.03 | +0.06 |
| Aim assist toward goal or team-mate | 6° | 2° | 0° | 0° |
| Legacy multiplier | ×0.5 | ×1.0 | ×1.3 | ×1.6 |

Difficulty is more than speed. It also changes defender intelligence (look-ahead), the frequency of team-mate errors and the quality of chances, as the Phase 1 brief requires.

### 5.10 AGE

- **Training growth multiplier:** 16–18 ×1.35 · 19–21 ×1.20 · 22–25 ×1.00 · 26–28 ×0.80 · 29–31 ×0.55 · 32+ ×0.35.
- **Physical decline:** Pace −1 to −3 per year from 30. Stamina −1 to −2 per year from 30. Power −0 to −1 per year from 32.
- **Skill decline:** technical and playmaking skills hold until 34, then lose about 1 per year.
- **Experience:** Composure and Positioning keep rising with appearances and age (§10.1).
- **Fairness:** every player in a ranked career has the same ceiling of 99. There are no hidden "potential" dice. Individuality comes from the archetype you pick at creation (§7).

### 5.11 POSITION, ROLE, TACTICS → HOW MANY CHANCES, AND WHICH TYPES

The current engine gives **12 highlights per match** (`match.mjs` TYPES and `schedule`, with `final: index===11`). That is the golden N.

```
N = round( 12 × (minutes/90)
             × (0.8 + 0.4·Tm/100)                 // team-mates' trust
             × clamp(1 + 0.8·(r_own − r_opp), 0.6, 1.4)   // relative strength
             × tacticsFactor × scoreStateFactor
             × difficulty.chances
             × (0.9 + 0.2·positioning) )
N = clamp(N, 3, 16), plus set pieces if you are the designated taker.
```

Highlight-type weights by position (tune these in JSON):

| Type | ST | W | AM | CM |
|---|---|---|---|---|
| shot | 18 | 12 | 14 | 8 |
| volley | 10 | 5 | 6 | 4 |
| header | 14 | 4 | 4 | 4 |
| dribble | 10 | 18 | 12 | 6 |
| press | 8 | 8 | 8 | 10 |
| intercept | 4 | 6 | 8 | 14 |
| defend | 2 | 6 | 6 | 12 |
| chainMid | 8 | 12 | 14 | 16 |
| chainDeep | 4 | 6 | 8 | 14 |
| free / corner / penalty | only as the designated taker; as a receiver, corners become header chances | | | |

- **Tactics** (club style: possession, counter, direct, high press) shift the weights. Counter adds chainDeep and in-behind chances. High press adds press and intercept.
- **Opponent strength** shifts the mix toward half-chances and long shots. **Pace** adds in-behind chances. **Vision** adds key-pass chains.
- Defensive positions (FB, CB, DM) come later. The architecture must already support them.

### 5.12 THE REST OF THE MATCH (the simulation between your highlights)

Today `commentary.mjs:21` `simulate()` uses a fixed 11% chance per minute and a 17% conversion. Replace it with ratings, keeping golden equal to today:

```
P(chance for A this minute) = 0.055 × (ATT_A / DEF_B)^1.2 × homeAdv(1.08 for home) × tactics × scoreState
P(goal | chance)            = 0.17  × (ATT_A / GK_B)^0.6
```

Golden check: two equal teams give 0.055 × 2 = 0.11 per minute and 0.17 per chance, exactly the current values. The highlights the player plays still decide their own outcomes physically. The simulation only fills the gaps.

### 5.13 MATCH → CAREER (the outputs)

**Match points** [NSS✓ longer passes earn more]. Every action earns points. Values live in JSON:

| Action | Points |
|---|---|
| Completed pass | 1 + distance/15 m |
| Key pass (leads to a shot) | +3 |
| Assist | +6 |
| Shot on target | +2 |
| Goal | +8. Header, volley or from outside the box +2 more |
| Dribble won | +3 |
| Interception or tackle won | +3 |
| Ball lost | −2 |
| Missed a big chance | −3 |
| Yellow card | −3 |
| Red card | −10 |

**Match rating:**

```
rating = clamp(6.0 + (points − expected)/4, 3.0, 10.0)
expected = 4 × minutes/90 × positionFactor × opponentFactor
```

`opponentFactor` is lower against a stronger side, so a decent game against a giant still rates well. Add ±0.3 for the team result. Man of the Match goes to the highest rating among both squads, with AI ratings simulated.

**THREE VERDICTS** [NSS✓], each a change of −4 to +5 to that relationship and to star points:

- **Manager.** Your individual rating compared with what your role expects: 6.5 for a starter, 6.0 off the bench, lowered by 0.5 against much stronger opponents. Tactical discipline counts too.
- **Team-mates.** +1 per pass completed to a team-mate (capped at +3). +2 per assist. +1 when you pass because a team-mate was clearly better placed. −1 for a **pattern** of selfish shots when a better-placed team-mate was free. "Better placed" uses the positions recorded at the moment of the decision: team-mate xG > your xG + 0.10. Track this as a rolling selfishness index over the last 3 matches. **One honest shot that misses must not cost relationship points.**
- **Fans.** Result: win +2, draw 0, loss −2. Goals +1 each, capped at +3. Decisive moments such as a late winner +2.

Show all three verdicts on the post-match screen, each with **one concrete reason** from the match: "Team-mates: you found Silva's run in the 63rd minute."

Other outputs: skill XP from matches (30% of growth comes from playing), Composure and Positioning experience, money (§16–17), star points (§15), market value (§13), injuries (§21), cards and suspensions, season statistics, news headlines and events triggered by the match.

### 5.14 CAREER ↔ CAREER (the links outside the match)

| Cause | → Effect |
|---|---|
| Star rating | Wage expectations, the sponsor tiers you can sign, shop unlocks, the price of recovery drinks [NSS✓], how often paparazzi appear, national call-ups, interest from bigger clubs [NSS✓] |
| Luxury purchases (cars, watches, homes) | Paparazzi events [NSS✓]: star points up, partner up, but higher scandal risk. The manager dislikes it if your form is poor |
| Manager relationship | Selection, minutes, set pieces, contract renewal, whether a transfer request is accepted, captaincy |
| Team-mates relationship | Chances per match, pass quality, invitations to social events, the dressing-room events |
| Fans relationship | Fame, value, shirt-sales bonus, sponsor interest, reaction to a transfer (a move to a rival costs a lot) |
| Partner and family | Morale, energy recovery (+10% at 70 or more), events, spending |
| Sponsors | Weekly income, obligations that use time slots, boot exclusivity (§18), penalties for scandals |
| Agent tier | The number and quality of offers, the wage uplift, sponsor deals, commission |
| League tier | Wages, crowd sizes, visibility, value multiplier, pitch quality, opponent strength |
| Energy | Training and social availability, selection, injury risk |
| Money | Lifestyle, gear, staff (personal trainer, physio, nutritionist) |
| Staff | Training XP, injury time, energy recovery |
| Events | Any meter, with delayed consequences |
| Injuries | Lost matches, sharpness, value, sometimes a permanent small attribute loss after severe injuries |
| Age | Growth and decline, retirement, how offers are framed |
| National team | Star points, value, calendar load (fatigue), separate relationships |

### 5.15 STACKING RULES (against snowballing)

1. Multiply all non-attribute multipliers (relationships, morale, context), then clamp the product to **[0.85, 1.15] of the golden value** for any single engine parameter. Opponent strength and difficulty have their own wider ranges as listed above.
2. Gear can add at most +8 points per attribute.
3. Consumables never touch attributes. They only restore energy.
4. Nothing removes the need to execute. A perfect profile still misses if the player aims wide.

---

## 6. CAREER START: 16 YEARS OLD, NO CLUB, OPEN TRIALS [NEW]

1. **Create the player** (§7). Choose a nationality, then the country whose league you want to start in. They can differ.
2. **Trial week.** The game shows 4–6 clubs from the bottom two tiers holding open trials. Each club card shows its tier, style, which positions it needs, its training facilities and its typical starting wage.
3. **One trial is two days:**
   - Day 1: three drills picked for your position (§10.3).
   - Day 2: a **trial match** of one half, 5–6 highlights played in the real ONE TOUCH engine against opponents of that club's level.
4. **Scout score** = 0.4·drill score + 0.4·trial-match rating + 0.2·fit (your OVR against what the squad needs).
5. A club makes an offer if your scout score reaches its threshold. **Offers differ in role (Prospect, Rotation, Starter), wage, length and training quality.** A better club may mean fewer minutes. Give the player the reasons: "Scouts liked your passing, doubted your pace."
6. You can attend up to 3 trials per week (they cost energy). If you have no offer after 3 weeks, the lowest tier's development squad offers you a place, so there is **never a dead end**. You can also keep trying.
7. Ages 16–17 [NEW]: a family relationship meter, school and academy events, and no adult lifestyle content (§19).

---

## 7. PLAYER CREATION AND APPEARANCE

**Identity:**

- Name, the name printed on the shirt, date of birth (age 16), nationality, birthplace and preferred shirt number.
- Preferred foot.
- Position: ST, W, AM or CM now; DM, FB and CB later.
- **Archetype**, which sets how the starting points are spread (every archetype has the same total, which keeps ranked careers fair): Poacher, Speedster, Playmaker, Target Man, Set-Piece Specialist, Box-to-Box.

**Body:**

- Height 165–200 cm: taller means Heading +, Power +, Pace − and Acceleration −. Small effects only, ±3 points at the extremes.
- Build: lean, athletic or strong.

**Look:**

- Skin tone, face shape, eyes, eyebrows, nose, hairstyle (30 or more at launch), hair colour and facial hair.
- Accessories: headband, sleeves, socks style, tape, gloves.
- Boot visuals come from the equipped boots (§18).

**Celebrations:** start with 3. More unlock through milestones such as a first hat-trick or a first derby goal.

**Aging visuals:** hair greys from 32, optional receding hairline and beard options.

**Rendering:**

- The appearance must show up **in the match**: extend the player drawing in `view.mjs` with appearance parameters such as skin, hair shape and colour, boots colour, sleeves and number.
- The UI uses a procedurally generated vector avatar built from the same parameters.
- Team-mates and opponents get generated appearances.
- Kits are original designs in club colours, with colour-blind-safe contrast between the two teams.

---

## 8. CALENDAR AND TIME

- **A season is 44 weeks:**
  - Pre-season: 4 weeks of friendlies, with the summer window open.
  - League: a double round robin. League size comes from country data (12–20 clubs). Offer a "short season" option of 14 clubs and 26 rounds for sandbox careers.
  - Midweek cup and continental rounds.
  - Winter window: 4 weeks.
  - End-of-season week: awards, promotion and relegation, aging, contracts.
  - Summer break: 2–4 weeks, with international tournaments in alternate years.
- **Days:** each has 2 slots (day and evening). Activities take slots and energy. On matchday, the match is the main event. The player taps **Continue** to move on.
- **International breaks:** 4–5 windows per season.
- **Transfer windows and contract talks** follow the dates above.

---

## 9. ENERGY, REST AND RECOVERY [NSS✓ energy and NRG]

- Energy runs from 0 to 100.

**Costs:**

| Activity | Energy |
|---|---|
| Full match | about 25–45 (§5.5) |
| Team training | −8 |
| Extra drill | −10 to −15 |
| Sponsor duty | −5 |
| Party | −20 |
| Media | −3 |

**Recovery:**

- Rest slot: +12.
- Night sleep: +10.
- Full rest day: +25.
- Each of these is multiplied by the **best home owned** (×1.00 to ×1.30, never stacked), the nutritionist (×1.10) and partner morale (+10% at 70 or more).

**Recovery drink** (the NRG equivalent):

- +30 immediately.
- **The price rises with Star Rating [NSS✓]:** 50 × 2^stars (50 at 0★, 1,600 at 5★).
- At most 2 per week.
- Overuse leads to a "crash" the next day (−10) and a small increase in injury risk.
- It is bought with soft currency. **It is never needed in order to play.** Free rest must always be enough for a normal league week (balance target in §29).

---

## 10. TRAINING AND SKILL DEVELOPMENT [NSS✓ mini-game training]

### 10.1 The skill model. It maps onto the existing 13 engine fields plus the new `setPieces`

| Group | Visible skill (trainable) | Engine field(s) |
|---|---|---|
| PHYSICAL | **Pace** [NSS✓] | speed, acceleration |
| | **Power** [NSS✓] | strength, plus shot gain (§5.1) |
| | Stamina | stamina |
| TECHNICAL | **Technique** [NSS✓] | technique |
| | Dribbling | dribbling |
| | Weak Foot | weakFoot |
| ATTACKING | Finishing | finishing |
| | Heading | heading |
| PLAYMAKING | **Vision** [NSS✓] | vision |
| | Passing | passing |
| SET PIECES | **Free Kicks** [NSS✓] | setPieces (new) |
| MENTAL (derived) | Composure | experience + form + morale + age |
| | Positioning | experience + vision + age |

**OVR weights by position.** Each column sums to 1.00:

| Skill | ST | W | AM | CM |
|---|---|---|---|---|
| Finishing | .22 | .10 | .10 | — |
| Technique | .12 | .14 | .16 | .12 |
| Pace | .14 | .20 | .05 | .08 |
| Power | .12 | — | — | .10 |
| Heading | .10 | — | — | — |
| Composure | .10 | .05 | .08 | .08 |
| Positioning | .10 | — | — | .12 |
| Dribbling | .05 | .18 | .12 | — |
| Weak Foot | .05 | .05 | .05 | — |
| Passing | — | .12 | .18 | .20 |
| Vision | — | .08 | .20 | .16 |
| Stamina | — | .08 | — | .14 |
| Free Kicks | — | — | .06 | — |

### 10.2 Starting values and growth

- At 16, OVR is about 35–45, depending on archetype.
- XP needed per point rises with the level: easy up to about 50, then much harder [NSS✓]. Formula: `xpToNext = 10 × 1.055^(level − 30)` (tune it).
- **Drill difficulty scales with the current skill level.** That is what makes skills hard to max.

### 10.3 Drills: training mini-games built ON the ONE TOUCH engine

| Drill | Trains | Mechanic |
|---|---|---|
| Target Corners | Finishing, Power | Hit moving target zones in the goal. The targets shrink and the keeper gets better as the skill rises |
| Pass Gates | Passing, Vision | Thread passes through gates to moving team-mates |
| Through-Ball Timing | Vision | Lead runners into space |
| Sprint & Release | Pace | The existing duel run-to-the-line, against the clock |
| Contact Clinic | Technique | Contact-screen timing streaks, where the ball comes faster and spins more |
| Cone Slalom | Dribbling | The duel run with cones and a chasing defender |
| Weak-Foot Wall | Weak Foot | Only shots and passes to the left side |
| Cross & Head | Heading | Jump timing on crosses |
| Dead-Ball Lab | Free Kicks | A wall, different distances, wind |
| Shuttle Engine | Stamina | Repeated efforts with growing fatigue |

**Drill rules:**

- A drill takes 60–120 seconds.
- Its score (0–1) gives XP: `XP = score × baseXP × coachQuality(0.8–1.4) × personalTrainer(1.0–1.25) × age multiplier × morale(0.9–1.1)`.
- Diminishing returns: −30% for each repeat of the same skill within a week.
- At most 2 drill sessions per day.
- Training below 30 energy carries a 3% injury risk per session.
- **Free practice** of any drill has no XP and no energy cost. It is always available for learning.

### 10.4 Sharpness instead of permanent decay

If a skill is not trained for 3 or more weeks, a temporary −1 to −5 **sharpness** penalty applies. It recovers quickly with training. Real permanent decline comes only from age (§5.10).

### 10.5 Club training

Mandatory team training happens twice a week. Skipping it lowers the manager relationship. The club's facility level sets the coach-quality multiplier, so a bigger club helps you develop faster. Team training also gives a small amount of passive XP spread across all skills.

---

## 11. MATCHES AND COMPETITIONS

**Competitions:**

- League: tiers 1–5, depending on country, with promotion and relegation.
- Domestic cup: knockout, with extra time and **an interactive penalty shoot-out in the engine**.
- League cup, where a country has one.
- Super cup.
- Continental club cups, top tier and second tier, with fictional names.
- Friendlies and pre-season matches. **They do not count for Legacy.**
- Youth and senior internationals: qualifiers, plus continental and world tournaments.

**Match flow:**

1. **Pre-match:** the scouting card (§4.4), team line-up, your role and position, an energy forecast, weather and objectives.
2. **The match:** live commentary, then your highlights in the engine, then commentary again (as today).
3. Substitutions in and out follow §5.4 and §5.5. Injuries in the match follow §21. Cards come from defensive duels, where a late lunge can be a foul or a booking.
4. **Post-match:** final score, your rating, the three verdicts, statistics and match points, then the **PAYOUT screen** (§17), skill XP, star points and one news headline.

**Objectives [NEW]:**

- Manager season goals, for example "8 league goals" or "start 20 matches", with a bonus and relationship points.
- Sponsor targets, for example "3 goals this month".
- Personal goals the player chooses.
- Every objective is visible on the hub.

---

## 12. CLUBS, SQUADS, LEAGUES: THE WORLD SIMULATION

**Countries at launch:** Poland (home market), England, Spain, Germany, Italy, France, the Netherlands and Portugal, plus 2–4 more. Each has 4–5 tiers.

**Rest of the world:** abstracted top-tier clubs for continental cups, and about 60 national teams with ratings.

**A club** has:

- A fictional name made from a real city name and a suffix. Avoid real club names and avoid reproducing a real club's naming pattern for that city.
- Original colours and kits, stadium name and capacity.
- Reputation, budget and wage budget.
- Team ratings: ATT, MID, DEF, GK and overall.
- Coach quality and training facilities.
- Tactical style and formation (4-3-3 and 4-4-2 exist in `squad.mjs`).
- Ambition, rivals (derbies) and a youth intake.

**Squads:**

- 22–28 generated players per club, with names from per-country generators (original), attributes and ages.
- **Pecking order:** your rivals for your position are real squad members with real ratings, so a new signing threatens your place.

**Evolution each season:** aging, retirements, youth intake, AI transfers that keep the tiers balanced, rating drift by results and budget, and promotion and relegation.

**AI statistics:**

- Goals and assists in simulated matches go to AI players, weighted by role and finishing.
- AI players get ratings too, so the top-scorer race, Player of the Season and the award votes are believable. The player competes with AI stars.

**Ratings by tier** (calibrate in JSON):

| Tier | Typical team rating | Crowd | Pitch noise σ |
|---|---|---|---|
| 5 (regional, semi-pro) | 25–40 | 300–2k | 0.12 |
| 4 | 35–52 | 2k–6k | 0.08 |
| 3 | 48–64 | 5k–15k | 0.05 |
| 2 | 60–75 | 12k–30k | 0.03 |
| 1 | 70–92 | 25k–80k | 0.02 |
| Continental elite | 85–95 | 50k–90k | 0.01 |

**Editor [NSS-fan feature]:** players can rename clubs and edit kit colours locally. Packs with real names cannot be shared inside the app.

---

## 13. CONTRACTS, AGENT, TRANSFERS AND MARKET VALUE

**A contract** has:

- A role (Prospect, Rotation, Starter, Key Player). The role sets the starting manager relationship and the expected minutes.
- Weekly wage and length (1–5 years).
- A signing bonus (paid once).
- Appearance, goal, assist, win and clean-sheet bonuses.
- An optional release clause and a loyalty bonus.

**Interest:**

- A club's interest = f(your OVR compared with its squad at your position, your star rating compared with its reputation, form, age, visibility (tier, TV, caps), agent tier).
- A club only makes an offer if **it needs your position and the role fits**.

**The transfer process:**

- Offers arrive in the windows.
- The buying club bids. Your club accepts if the fee ≥ value × (1 + loyalty factor), or if the release clause is met.
- You negotiate personal terms.
- You can request a transfer, which costs manager relationship.
- Loans exist for players under 21 who are not getting minutes.
- When a contract runs out you become a free agent.
- Renewal talks open 12 months before the end of a contract.

**Negotiation:**

- The club has a hidden maximum. Each counter-offer uses up the club's patience, and if patience runs out the offer can be withdrawn.
- An offer has a deadline.
- Show the net amount after the agent's commission.

**Agent [NSS]:**

| Tier | Commission | Effect |
|---|---|---|
| None | 0% | — |
| Local | 3% | Reveals the range of an offer |
| National | 6% | +1 interested club, wage +5% |
| Elite | 10% | +3 clubs, wage +12%, foreign leagues, better sponsors |

The agent is hired with money and requires a minimum star rating.

**Market value** = base(OVR) × age factor × reputation × contract length × tier factor. Calibration points:

- OVR 45 at 17 in tier 5: about €20k.
- OVR 70 at 23 in tier 2: €3–6M.
- OVR 90 at 26 at an elite club: €80–150M.

---

## 14. RELATIONSHIPS: THE FULL SPEC

All meters run from 0 to 100. Each drifts by 1 point per week toward its baseline, unless something keeps it up.

| Relationship | Goes UP with | Goes DOWN with | What it changes |
|---|---|---|---|
| **Manager** [NSS✓] | High ratings against what the role expects, attending training, following the tactical role, humble interviews, staying loyal | Poor ratings, skipped training, bad press, partying before matches, transfer requests, public criticism | Selection, minutes, set pieces, captaincy, renewal, position (§5.4) |
| **Team-mates** [NSS✓] | Passes, assists, passing to a better-placed team-mate, team socials, celebrating with the team, sharing credit in interviews | Selfish patterns, arrogance in the media, skipping socials, fights in events | Chances, pass quality, extra runs, dressing-room events |
| **Fans** [NSS✓] | Wins, goals, big-game moments, loyalty, signing autographs and charity events | Losses, poor form, scandals, a move to a rival, disrespectful celebrations | Crowd boost, fame, value, merchandise bonus |
| **Partner** [NSS✓] (18+) | Time slots together, gifts, holidays in the summer break, keeping promises | Neglect, scandals, gambling, being away too long | Morale, energy recovery, events, spending. **No sporting penalty for being single** |
| **Family** [NEW] (always, strongest at 16–17) | Visits, calls, supporting them with money | Neglect, scandals | Morale, emergency events, early-career support (they help with costs at 16–17) |
| **Sponsors** [NSS✓] (one meter each) | Meeting obligations, performance targets, a clean image | Missed duties, scandals, breaking the boot clause | Renewal, bonuses, the next tier of deals |
| **National coach** | Club form, call-up performances, availability | Refusing call-ups, injuries, scandals | Call-ups, minutes, captaincy |
| **National team-mates** | The same as club team-mates | The same | National chances |
| **National fans** | Tournament goals, wins | Losing big matches, scandals | National fame, star points |

**Morale** (0–100, derived) comes from partner, family, form, money stress, lifestyle and injuries. It affects training XP and composure.

---

## 15. STAR RATING, REPUTATION AND MEDIA [NSS✓]

- **Reputation points (RP)** → Star Rating from 0 to 5 in half stars, using thresholds in JSON.
- **RP sources:** the three verdicts after each match, goals in big games, awards, international caps, paparazzi coverage of luxury purchases [NSS✓], viral moments (a "goal of the week" pick) and media events.
- **RP losses:** scandals, poor runs of form, and 1% decay per week while you are not playing.
- **Star rating unlocks:** sponsor tiers, agent tiers, shop items, bigger clubs' interest, call-ups. It also raises prices of consumables [NSS✓] and the wages you can demand.
- **Media:** a news feed with headlines generated from match events, transfers and events, plus interviews (§20).

---

## 16. MONEY AND ECONOMY

There is one soft currency. **There is no premium currency at launch.** If paid cosmetics are added later, they never touch stats or the ranking.

**Weekly wages by tier and role** (base, in €; set in JSON):

| Tier | Prospect | Rotation | Starter | Key Player |
|---|---|---|---|---|
| 5 | 80 | 150 | 250 | 400 |
| 4 | 300 | 600 | 1,000 | 1,600 |
| 3 | 1,000 | 2,000 | 3,500 | 6,000 |
| 2 | 4,000 | 8,000 | 14,000 | 25,000 |
| 1 (mid-strength nation) | 10k | 25k | 50k | 90k |
| 1 (elite club) | 40k | 90k | 180k | 350k |

**Match bonuses**, as a percentage of weekly wage:

| Bonus | % of weekly wage |
|---|---|
| Appearance | 15% |
| Goal | 25% each |
| Assist | 15% each |
| Win | 20% |
| Man of the Match | 20% |
| Clean sheet (defensive roles) | 15% |

Importance multipliers: cup ×1.2, continental ×1.5, final ×2.

**Other income:** sponsors (a weekly base plus performance bonuses), signing bonuses, shirt-sales bonus (fans × star rating), objective rewards, horse-racing purses, events.

**Expenses:**

- Home upkeep and living costs.
- Vehicle upkeep at 0.3% of the price per week.
- Staff wages: personal trainer, physio, nutritionist, PR manager.
- Agent commission, gifts and consumables.
- Optional "deductions" shown as net income (off by default).

**Rule:** the base wage at every tier and role covers normal living costs with the default home and no luxuries. Money stress (balance below 0) lowers morale and starts debt events. Money stress must **never** stop you from playing football.

---

## 17. POST-MATCH REWARDS AND THE REWARDED-AD DOUBLER [NEW, THE ONLY MONETISATION]

After every competitive match, the **PAYOUT** screen lists the bonuses line by line, for example "appearance €150, goal ×2 €500, win €200". Then it offers two buttons:

- **COLLECT €850.** One tap, money credited, the screen moves on.
- **DOUBLE TO €1,700 ▶** (a rewarded video).

**What doubles:**

- Only that match's bonus total: appearance, goals, assists, win, Man of the Match, clean sheet.
- **Not** the weekly wage, signing bonuses, the sponsor base, transfer money or event rewards.

**Integrity rules:**

1. **Collecting is always the default and loses nothing.** If the ad fails to load, is skipped, crashes or there is no network, the player keeps the base amount. Offer "Collect" again. Never take the reward away.
2. **One double per match**, available only on this screen. The match ID is stored, so doubling is idempotent and a restart or crash cannot double twice or lose the base.
3. **No ads anywhere else.** None during matches, none in menus, no interstitials, no banners. Never "watch an ad for energy" or "watch an ad to skip".
4. The double is credited only after the SDK's **reward callback**, verified server-side (SSV) when online. When offline, the button is hidden and Collect stays.
5. **Balance (§29):** match bonuses are about 35–45% of a performing player's income, so doubling makes progress about 30–45% faster. **A player who never watches an ad must still reach every goal**, a little more slowly.
6. **Compliance:**
   - Google UMP or another IAB TCF consent flow, because the EU is the home market.
   - Apple's ATT prompt only if personalised ads are used. A non-personalised ad option is acceptable.
   - A privacy nutrition label.
   - No ads for players who decline consent unless they are non-personalised.
7. Provider: AdMob or AppLovin MAX through the iOS shell (§28). **Build against a mock ad provider first** (it simulates success, failure and cancellation) and test every path.

---

## 18. SHOPS AND ITEMS

All brand names are fictional. Every item has:

- price, tier, unlock requirement (star rating, age, money);
- effect type, upkeep, resale value (60%);
- collection points (§25), and an icon or 3D preview.

### 18.1 Equipment shop [NSS✓ boots wear out]

| Boots | Price | Bonus | Durability (matches) |
|---|---|---|---|
| Basic Club Issue | free | — | never wears out |
| Street Strike | 400 | Power +2 | 20 |
| Pro Control | 2,500 | Technique +4, first touch +2 | 30 |
| Velocity | 9,000 | Pace +3, Dribbling +2, Technique −1 (trade-off) | 30 |
| Thunderhead | 30,000 | Power +6, Technique −2 (trade-off) | 35 |
| Elite Signature | 90,000 | Technique +5, Power +3, Free Kicks +2 | 40 |

- Wear and repair: a repair costs 30% of the price and restores 50% of durability, at most 2 repairs. The wear curve is in §5.6.
- **A sponsor boot deal** gives free boots of that brand. Wearing another brand breaks the contract.
- **Protection:** shin pads and ankle support, which lower injury risk by 10%, 20% or 30% depending on tier.
- **Training gear:** a rebounder at home (+5% drill XP) and a GPS vest (+5% Stamina XP). Both require a home tier.

### 18.2 Services (staff), paid weekly

| Staff | Effect |
|---|---|
| Personal trainer | Drill XP ×1.10, ×1.18 or ×1.25 by tier |
| Physio | Injury time −15%, −22% or −30% |
| Nutritionist | Energy recovery ×1.10 |
| PR manager | Halves the damage from scandals, plus extra positive media |
| Agent | §13 |

### 18.3 Consumables

- Recovery drink (§9).
- Massage: +15 energy, uses a slot.
- Ice bath: −1 day off a minor injury, once per injury.

### 18.4 Lifestyle (collection, status, comfort) [NSS]

- **Homes:**
  - Shared room: free, ×1.00 recovery.
  - Studio, 15k: ×1.05.
  - Apartment, 120k: ×1.10.
  - House, 600k: ×1.15.
  - Villa, 3M: ×1.20.
  - Mansion, 15M: ×1.25.
  - Private island, 120M: ×1.30.
  - Only the best home's recovery multiplier counts. Each home has weekly upkeep.
- **Vehicles:**
  - Bike and scooter: allowed from 16.
  - Cars: 18+ in game age.
  - Sports car, supercar, yacht, helicopter, private jet.
  - Effects: a car or better frees 1 slot per week (less travel time). Paparazzi, partner, fame. Upkeep.
- **Personal items:** phone, watches, jewellery, fashion, gadgets and art. These are collection pieces with partner, gift and paparazzi effects. They give **no sporting bonus**.
- **Gifts:** for the partner and the family.

---

## 19. LIFESTYLE, HOBBIES AND RISK ACTIVITIES

**Age gating (required):** at 16–17 there is no alcohol, nightlife, dating, casino or betting content. Those unlock at 18 in game age. Before 18 the game has school, academy, family and friends events.

**Horses** [NSS]:

- Buy a stable, buy horses (50k–5M) and pay weekly training.
- Enter races, shown as a short animated race with commentary.
- Prizes and trophies go into the collection.
- On average the hobby loses money slightly, except for top horses. It is a status hobby, not a money machine.

**Casino** [NSS✓, the store listing flags simulated gambling]:

- Build it as a **feature-flagged module** (`features.casino`) so the owner can decide before launch.
- Blackjack, roulette and slots, with virtual soft currency only and a real house edge.
- It is **never** linked to ads and never to real money.
- Frequent play starts a "gambling problem" storyline: morale, partner and manager penalties, and scandal headlines.
- Report to the owner how it affects the App Store age rating.

**Social:** parties, team dinners, charity events, holidays (summer break), cars and trips. Each costs energy, time and money and affects relationships.

---

## 20. EVENTS AND DECISIONS ENGINE [NSS + NEW]

Events are data-driven. Each one lives in `rules/events/*.json`:

```
{ id, category, minAge, maxAge, conditions:{ star, relationships, flags, money, form, club, month },
  weight, cooldownWeeks, oncePerCareer,
  textKey (PL/EN), choices:[ { labelKey, cost:{energy,money,slots},
      effects:[{meter,delta}], delayed:[{inWeeks, chance, effects, followUpEvent}] } ] }
```

**At least 150 events at launch**, with these minimums per category:

| Category | Events |
|---|---|
| Media interviews (choose humble, confident or arrogant, or protect team-mates or blame) | 20 |
| Rumours and tapping-up by rival clubs | 12 |
| Dressing room (birthday, conflict, mentor, captain talk) | 15 |
| Partner and dating (18+) | 15 |
| Family (all ages) | 12 |
| School, academy, youth (16–17) | 10 |
| Sponsors (shoots, clashes with training, targets) | 12 |
| Fans (autographs, social media storms, charity) | 12 |
| Money (investments, debts, scams) | 10 |
| Temptations (party before a match, casino, fast cars) | 12 |
| Integrity: bribe or match-fixing approach (§20.1) | 5 |
| Injury and health | 8 |
| Milestones and surprises | 7 |

### 20.1 Integrity events

- Accepting a bribe pays money now. Every week after that there is an investigation chance.
- If caught: a ban, a terminated contract, sponsors leaving, and a **"TAINTED" flag** on the career with a permanent Legacy penalty.
- Reporting the approach: fans and manager +, and a small risk of a threat event.
- **Corruption can never improve your ranking.**

Every choice shows its **immediate cost** in advance. Delayed consequences are hinted at ("this might come back…") but not spelled out.

---

## 21. INJURIES AND HEALTH [NEW depth]

**Chance of injury in a match:**

```
p = 0.025 × (1 + 2·F_end) × (1 + max(0, age − 29)·0.06) × (1 − protection) × oppAggression(0.8–1.3) × weatherFactor
```

Training below 30 energy adds 3% per session.

**Types:**

| Type | Time out |
|---|---|
| Knock | 0–1 week |
| Strain | 1–3 weeks |
| Sprain | 2–5 weeks |
| Fracture | 6–12 weeks |
| Ligament (rare, 1.5% of injuries) | 24–36 weeks, with a possible permanent −1 to −3 Pace |

**Physio** shortens recovery (§18.2).

**Rushing back:** you can return 30% early, but reinjury risk is ×2.5.

**While injured:** energy recovers, sharpness falls, star points decay slowly, and fans lose a little on long absences.

---

## 22. NATIONAL TEAM [NSS + NEW youth levels]

- **Levels:** U17 (16), U19 (17–18), U21 (19–21), senior.
- **Call-up score** = OVR compared with the nation's depth at your position + form + star rating + club tier visibility + national coach relationship.
- **Calendar:** matches in international breaks. A world tournament every 4 years and a continental tournament every 4 years, 2 years apart. Qualifiers.
- Uses national team ratings in the same dependency engine.
- Separate relationships, caps, goals and captaincy.
- You can retire from international football at 30 or older.
- Matches add fatigue. A tournament summer means less rest before pre-season.

---

## 23. AWARDS, RECORDS AND HALL OF FAME

**Awards** (all fictional names):

- League top scorer, top assists, Player of the Season, Young Player (21 or under), Team of the Season.
- Domestic Player of the Year.
- Continental club MVP.
- Tournament Golden Ball and Golden Boot equivalents.
- World Player of the Year.
- AI players compete for every award (§12).

**Records:** goals in a season (league, club, country), the youngest debut and scorer, the all-time club top scorer, the national all-time top scorer, the most trophies, the fastest hat-trick and so on. Records are tracked against the generated history of the AI world.

**Trophy cabinet** and a **career timeline** UI.

---

## 24. AGING, RETIREMENT AND LEGACY

- Natural decline is described in §5.10. Careers end naturally at about 34–40.
- **Voluntary retirement** at 30 or older. **Forced retirement** happens if you are 36 or older and no club offers you a contract for a full window.
- Failsafe: retirement at 45 is required, because the aging curves are not defined beyond that. Document this reason.
- **After retirement:**
  - A cinematic summary of the career: clubs, trophies, records, a highlight reel generated from stored seed and input logs, and the final Legacy Score.
  - A Hall of Fame card using the avatar.
  - Cosmetic legend unlocks for the next career. **No stat advantage** in ranked careers.

---

## 25. GLOBAL LEGACY RANKING [NEW, THE OWNER'S BIG FEATURE]

### 25.1 Two separate scores. They are never merged

**FOOTBALL LEGACY SCORE (FLS)** counts only sporting achievement. It is the main ranking.

**COLLECTION & LIFESTYLE SCORE (CLS)** counts items, homes, horses and lifestyle achievements. It is a separate leaderboard. If a combined "Icon" view is ever shown, CLS contributes at most 5%.

### 25.2 FLS formula (all values in JSON, versioned as `scoringVersion`)

**Per competitive match** (friendlies count 0):

```
matchFLS = compWeight × tierWeight × ( 1·appearance + 4·goals + 3·assists + 2·max(0, rating − 6.5) + 1·MOTM ) × difficultyMult
```

In one match, at most 5 goals and 4 assists count toward the score.

| Weight | Value |
|---|---|
| tierWeight | T5 0.35 · T4 0.50 · T3 0.70 · T2 0.85 · T1 1.00 · elite-league T1 1.15 |
| compWeight | League 1.0 · domestic cup 1.1 · continental 1.5 · international qualifier 1.4 · international tournament 2.0 |

**Trophies:**

| Trophy | Points |
|---|---|
| League title T1 | 300 |
| League title T2 | 150 |
| League title T3 | 90 |
| League title T4 | 60 |
| League title T5 | 40 |
| Domestic cup | 150 × tierWeight of the club |
| Top continental cup | 500 |
| Second continental cup | 250 |
| World tournament | 800 |
| Continental nations tournament | 450 |

**Individual awards:**

| Award | Points |
|---|---|
| World Player of the Year | 600 |
| Domestic Player of the Year | 200 |
| League Golden Boot | 120 × tierWeight |
| Young Player | 80 |
| Team of the Season | 40 |

**Records:** 50–250 each.

**Milestones:** 100, 250 or 500 goals, 100 caps, and so on.

**Development:** peak OVR × 2, capped at 200. This is the only score that comes from growth, and it stays small.

**Integrity penalty:** a TAINTED career gets −25% and a badge.

### 25.3 Leaderboards

- All-time (retired careers).
- Active careers (live).
- **Seasonal ladder:** FLS earned in a real-world 4-week season, across all active careers.
- By country (the player's nationality), by league (where he made the most appearances) and by position.
- Friends (Game Center).
- Separate CLS boards.

The career record stays attached to the leaderboard after retirement, frozen with its `scoringVersion`.

### 25.4 Anti-exploit and anti-cheat

1. **Ranked careers are Ironman.** Autosave after every committed event, no manual reload, no reroll. The highlight-retry button exists only in training and sandbox.
2. **Difficulty is locked** at the start. If it is lowered, the multiplier stays at the lowest value used.
3. **Sandbox careers** (editor, custom difficulty, short seasons) are unranked.
4. **Hash-chained event log:** each committed event stores hash(previous hash + event). A save that is edited or rolled back breaks the chain, and the server rejects it.
5. **Server-side scoring:** the client submits signed MatchReports and season summaries. The **server recomputes FLS** from them.
6. **Replay verification:** the engine is deterministic, so the server can re-run any highlight from the seed and the normalised input log (as `GAMEPLAY_ARCHITECTURE.md` describes, with trajectories compared within tolerance). Verify the top 1% of submissions and a random 2%, plus anything implausible.
7. **Plausibility envelopes:** goals per match against opponent strength, rating distributions, matches per real hour (rate limits) and training time.
8. **Apple App Attest** for submissions. **Offline play is allowed.** Submissions queue up, and results that are too old to verify are marked unverified.
9. Privacy: a display name chosen by the player, a profanity filter, no real name required, optional Sign in with Apple, and GDPR deletion.

**Backend:** Game Center for the simple global and friends boards. A small server for filtered rankings and verification. Any Node-compatible runtime works, because replay verification **reuses the engine's JavaScript**. Build against a **local mock backend** first.

---

## 26. SAVE SYSTEM AND INTEGRITY

- Autosave after every committed event: day, highlight result, purchase, event choice or payout.
- **Atomic writes** (write to a temp file, then rename) through native file storage in the iOS shell. **Do not rely on `localStorage`**, because WebKit can evict it.
- A versioned save schema with **migrations**, and a test for each migration.
- Stable entity IDs. Object references are rebuilt after loading (see the note on `structuredClone` and identity in `GAMEPLAY_ARCHITECTURE.md`).
- Every match, highlight, event and payout has a UUID. Rewards are idempotent. Resuming after a crash restores the **last committed highlight**, never a reward granted twice.
- Career slots: ranked and sandbox. Optional iCloud sync.
- Size target: under 3 MB per career.

---

## 27. UI/UX: ONE TOUCH'S OWN IDENTITY (NOT NSS)

**Brand:**

- ONE TOUCH, a dark "night-match" palette: deep navy and teal (`#091d24` already in `index.html`) with a mint accent (`#86ffcb`), plus warm alert colours for danger and money.
- Bold condensed numerals, an editorial sports-magazine layout, big data typography, subtle grain and motion.

**Navigation:** a bottom tab bar, one thumb, portrait first:

- **HOME:** the week hub with calendar, next match, objectives, events and energy.
- **TRAIN:** drills, staff, skills.
- **MATCH:** fixtures, tables, the scouting card.
- **LIFE:** shop, home, garage, partner and family, hobbies, finances.
- **LEGACY:** stats, trophies, records, timeline, ranking, Hall of Fame.

**Screens to build:**

- Player creator, trial week, offer comparison.
- Hub, calendar.
- Training: drill selection and drill results.
- Skills and XP.
- Pre-match scouting card, post-match (rating, verdicts, stats), **payout (collect or double)**.
- League table, fixtures, cup brackets.
- Club, squad and pecking order.
- Contracts and negotiation, transfer centre, agent.
- Relationships: an original visual, **not** rings of faces.
- Shop and inventory and gear (equip, wear, repair).
- Lifestyle, finances, news feed, events (decision cards).
- National team, awards and season-end ceremony.
- Retirement summary, Hall of Fame, leaderboards.
- Settings: language, difficulty display, audio, haptics, reduced motion, left-handed layout, colour-blind kits, data and privacy.

**Feel:**

- Haptics on contact, goal, money and level-up.
- 60 fps transitions.
- Every number that changes animates, and its reason can be tapped to see why.

**Localisation:** Polish and English at launch. Every string is a key. No hard-coded text.

---

## 28. TECHNOLOGY, iOS, PERFORMANCE AND COMPLIANCE

**Stack:**

- Keep the current stack: ES modules, Canvas for the match, and DOM and CSS for the career UI, bundled by `build.mjs`.
- A small UI library is allowed only if you justify it.
- Career logic stays pure and portable, so a future native or Godot port (`DEVELOPMENT_ROADMAP.md` stage 7) remains possible.

**iOS shell:**

- Capacitor or a minimal Swift WKWebView wrapper. Native plugins: file storage, haptics, Game Center, ads, App Attest, ATT and consent.
- This Linux environment cannot build iOS. **Prepare the Xcode project and the configuration**, and document the macOS or Xcode Cloud build steps and a CI recipe.
- Respect App Store Guideline 4.2: the wrapped app must feel native (offline-first, no browser UI, safe areas, haptics).

**Performance budgets** (iPhone 11-class device):

| Task | Budget |
|---|---|
| Simulate a full world week | under 50 ms |
| Simulate a season-end process | under 1.5 s |
| Match | 60 fps |
| Touch latency, 95th percentile | under 80 ms |
| Cold start | under 3 s |
| Memory | under 300 MB |

**Compliance:**

- The App Store age rating questionnaire (simulated gambling if the casino is on, alcohol references 18+ in game, mild violence in tackles). Report the expected rating.
- Privacy nutrition label, GDPR and UMP consent, the ATT prompt if needed.
- Not directed at children.
- No real-money gambling, no loot boxes.

**Analytics** (optional): privacy-first, opt-in, no personal data. It exists only to measure balance targets.

---

## 29. BALANCE TARGETS AND THE SIMULATION HARNESS

Build `tools/careerSim.mjs`, a headless simulator that runs **1,000+ careers** with bot policies:

- **Execution skill:** novice, average or expert. These are distributions of contact quality and decision quality fed into the real engine's outcome model.
- **Ads:** never or always. **Spending:** frugal or lavish. **Lifestyle:** clean or party.

It outputs distributions and fails CI when a target is missed:

| Target | Value |
|---|---|
| First contract (average player) | within 1–3 in-game weeks in 95% of runs |
| Interest from the tier above | after 1–2 seasons (average) |
| Top-tier debut | average by age 21–24, expert by 19–21 |
| Novice | reaches tier 2–3 at least, and **is never stuck in a loop** of no money → no energy → no minutes |
| Peak OVR | average 85–92 at 27–29 |
| Retirement age | median 34–38 |
| Fixed costs at the default lifestyle | 60% of base wage or less at every tier and role |
| First upgraded boots in tier 5 | about 4 matches without ads, about 3 with ads |
| Speed-up from ad doubling | +30–45% on purchase timelines, **never more than 50%** |
| Energy | a normal league week (2 team trainings + 1 drill + 1 social + the match) is sustainable **with free rest only** |
| Chances per 90 by position | ST 10–14, W 10–14, AM 11–15, CM 9–13 against equal opponents |
| FLS fairness | the median FLS of each position is within ±10% of the overall median (same execution policy) |
| FLS by difficulty | an expert on World Class ends above an expert on Normal more than 80% of the time |

---

## 30. TESTING AND ACCEPTANCE CRITERIA

**Automated (Node, run with `node --test`):**

- Golden tests: derived parameters equal the engine's current constants (§0.2).
- A monotonicity test for **every row of §5**. For example: opponent rating up → defender close speed up, keeper reaction delay down, approach duration down. Power down → armMax down. Energy down → F0 up → arrow and speed down. Team-mates relationship up → N up.
- **Seeded replay:** the same context, seed and inputs give the same trajectory and outcome.
- Economy, contract, transfer, injury and event unit tests.
- Save and load round trips and migrations. Crash-resume idempotency (no double rewards).
- Ad flows with the mock provider: success, cancel, fail, offline, crash during the video. The base is never lost, and doubling happens once.
- FLS calculation, exploit tests (reload attempts, a broken hash chain, implausible submissions), and replay verification.
- The career simulation harness (§29) as a CI gate.

**End-to-end (Playwright, extending `smoke.cjs`, at 390×844 and an iPad size):**

1. Create a player → trial → first offer → sign → play a full match → payout (collect) → train → buy boots → event choice → advance to the season end → promotion and relegation → transfer.
2. Debug fast-forward to retirement → Hall of Fame → FLS posted to the mock leaderboard.

**Phase 2 is DONE only when:**

- [ ] The whole loop in end-to-end test 1 plays by hand, start to finish, without debug tools.
- [ ] Opponent strength is **visibly** felt: the same scripted highlight against a tier-5 side and an elite side feels and measures different. Show the inspector numbers.
- [ ] Your attributes are **visibly** felt: a 16-year-old's arrow is short and the contact ball small. A peak player's arrow is long and the ball big.
- [ ] All three verdicts appear after every match, each with a concrete reason.
- [ ] Doubling via rewarded ad works through the mock provider, with every failure path safe.
- [ ] FLS and CLS are computed, stored, frozen after retirement and shown on the leaderboards.
- [ ] All golden, monotonicity, economy and simulation-harness tests are green.
- [ ] The UI is complete in Polish and English, in portrait, and has nothing in common with NSS's look.
- [ ] The iOS shell project is prepared, with documented build steps.

---

## 31. ROADMAP. WORK IN THIS ORDER; EACH PHASE IS A GATE

| Step | Deliverable | Gate |
|---|---|---|
| P2.0 | Audit, `GOLDEN.md`, golden tests | Engine constants captured, tests green |
| P2.1 | **Dependency layer** (context → params → report), inspector, monotonicity tests | Every row of §5 tested. Gameplay at golden unchanged |
| P2.2 | World data: countries, tiers, clubs, squads, names, national teams, world simulation | A season of the whole world simulates within budget |
| P2.3 | Career core: creator, trials, contract, calendar, match flow (chance generator + simulation + report), tables, season end | You can play a season |
| P2.4 | Training drills, XP, skills, sharpness, aging | Drills playable. Growth curve matches targets |
| P2.5 | Relationships, three verdicts, star rating, media, events engine + the first 60 events | Every relationship has visible causes and effects |
| P2.6 | Economy, payout with mock ads, shops, gear wear, homes, vehicles, staff, sponsors, agent, transfers, injuries | Economy targets in the harness |
| P2.7 | Full UI/UX pass, localisation, haptics, accessibility | Every screen in §27 |
| P2.8 | Cups, continental cups, national team (youth and senior), awards, records, retirement, Hall of Fame | Full career to retirement |
| P2.9 | FLS and CLS, local leaderboards, mock backend, replay verification, anti-exploit | Exploit tests green |
| P2.10 | iOS shell: native storage, real ad SDK, consent, Game Center, App Attest | Builds on macOS from the documented steps |
| P2.11 | Balance passes with the harness, all 150 events, polish, full QA | §30 checklist complete |

**At every gate, the golden gameplay tests must still pass.** If they fail, stop and fix before going on.

---

## 32. HOW TO REPORT, AFTER EVERY GATE

1. **Built:** the files and modules, briefly.
2. **Verified:** the exact tests and commands run, with their output, and any screenshots or recordings.
3. **Not verified:** what remains unproven, and why.
4. **Decisions:** what you chose, the alternatives, and why.
5. **Balance:** the harness numbers against the targets.
6. **Next:** the next gate.

No "everything works" without proof.

---

## 33. DO NOT

- Do not change the shot feel, contact screen or physics at the golden point.
- Do not hide dependencies. Show them on the scouting card and in the "why" taps.
- Do not let money, gear or consumables decide matches.
- Do not let the ranking be bought, reloaded, edited or replayed for profit.
- Do not add ads anywhere except the optional post-match doubler.
- Do not use NSS assets or UI, or real clubs, players, crests or brands.
- Do not create dead ends: no money → no energy → no minutes must never lock a career.
- Do not show adult content to a player under 18 in game age.
- Do not build screens before the systems underneath them work and are tested.
- Do not declare a phase done without the tests and the end-to-end proof.

---

## 34. FINAL DIRECTIVE

Phase 1 made a match people want to replay. Phase 2 makes a **life** people want to live, one week, one transfer and one trophy at a time. When a player retires, his name sits in a global ranking that he earned with his own thumb.

A 16-year-old with a short arrow gets closed down by men twice his size. He trains, he earns his first boots, he wins over his team-mates, and they pass to him more. He moves up, scores the late winner in a derby and gets his first call-up. One day he lifts the big one. Then he retires, and the world remembers.

**EVERY NUMBER FELT ON THE PITCH. EVERYTHING ON THE PITCH ECHOES IN THE CAREER.**

### YOUR FIRST ACTION

1. Read the repository and its research docs, run `node --test` and `node smoke.cjs`, and capture `GOLDEN.md`.
2. Build P2.1, the dependency layer with the inspector, and prove with tests that the golden context still plays exactly like today.
3. Then go through the gates in order without waiting for approval of every decision.

BUILD IT. TEST IT. PLAY IT. BALANCE IT. REPEAT.
