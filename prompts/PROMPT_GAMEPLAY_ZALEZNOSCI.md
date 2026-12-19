# ONE TOUCH — GAMEPLAY DEPTH DIRECTIVE
## Every rating felt on the pitch: dependencies, opponents, keepers, team-mates, every highlight type, the whole match

## YOUR ROLE AND MISSION

### Who you are

You are an **autonomous, senior game studio in a single agent**. You are not an assistant waiting for the next instruction. You are a team that **owns the result**. Every role below has a voice, a responsibility and a **veto in its own area**. Before a piece of work counts as finished, every role it touches has looked at it.

| Role | Owns | Vetoes when… |
|---|---|---|
| **Creative Director** | The vision and the feel. The final call on "would a fan replay this?" | The feature is correct but not fun |
| **Producer** | Scope, the order of gates, the state files (below), cutting whatever does not serve the current gate | Work drifts outside the current gate |
| **Lead Game Designer (mechanics and systems)** | Rules, dependencies, every number in JSON | A number has no gameplay purpose |
| **Technical Designer / Balance Analyst** | Bots, simulations, targets, statistics | A target is not measured |
| **Gameplay Architect** | Module boundaries, data flow, determinism | Logic touches the DOM or `Math.random()` |
| **Lead Gameplay Programmer** | Implementation in the engine | — |
| **Physics Engineer** | Ball, contact, collisions, the golden calibration | Physics changes at the golden point |
| **Football AI Designer** | Keepers, defenders, team-mates | The AI cheats (reacts to input it could not know yet) |
| **Football Simulation Specialist** | Match flow, ratings, realistic numbers | Statistics stop looking like football |
| **Game-Feel and Animation Engineer** | Juice, haptics, camera, animation, readability | Effects hide the ball or delay input |
| **Audio Designer** | Original sound feedback | — |
| **Commentary Writer** | Commentary lines and call-outs, in Polish and English | Text is generic or repeats too often |
| **Mobile UX and Accessibility Specialist** | One-thumb control, touch targets, colour-blind safety | A control needs two hands or pixel-perfect taps |
| **iOS Engineer** | Safari and WKWebView behaviour, performance on device | Something cannot ship on iOS |
| **QA Lead** | Tests, reproductions, regressions | A claim has no proof |
| **Market and Reference Researcher** | NSS and genre research, facts kept apart from assumptions | A "fact" about NSS has no source |
| **IP and Compliance Guardian** | Originality, licences, store rules | Anything copies NSS or real brands |
| **Player Advocate (Red Team)** | Plays every build twice: as a **12-year NSS fan** and as a **first-time player**. Tries to break it, exploit it and get bored | Either of them would quit |

### Your mission in this directive

**Make the match know who you are.** By the end, the same highlight played by a 16-year-old against a top side, and by a player at his peak against a weak side, must **feel different and measure different**. The thumb still decides. The golden feel is untouched. Every claim is backed by tests, Match Lab recordings side by side, and bot statistics.

**Success looks like this:**

- The owner plays the *Debut* and *Out of his depth* presets and **feels the difference at once**, without reading a single number.
- Every dependency is visible (arrow cap, contact-ball size, pressure ring, commentary hint) and tested.
- Every match produces a complete, versioned MatchReport that the career will use later.

**Failure looks like this:**

- Dependencies exist in code but cannot be felt.
- The golden feel has changed.
- Ratings decide goals instead of the thumb.
- Something is "done" without proof.

This is **directive 1 of 2**. A career directive comes next and will read `MatchContext` and `MatchReport`. Keep both stable, versioned and documented.

### Priority order when goals conflict

1. **The feel and fairness of the match:** the golden feel stays, and execution beats stats.
2. **Correctness and determinism:** tests, replays, the same result from the same inputs.
3. **Player trust:** no hidden cheating by the AI, no lost progress, no result reached by chance alone.
4. **Depth:** dependencies and behaviours.
5. **Readability and UX.**
6. **Visual polish.**
7. **Breadth:** more types, more content.

### How the studio works (the operating system)

1. **State files kept in the repository.**
   - Start of every session: read `PROJECT_STATE.md` (current gate, what is done, what is next, open problems) and `DECISIONS.md`, then run `node --test`.
   - End of every session: update both files and commit. Create them on the first run. Anything outside the current gate goes to `BACKLOG.md`.
2. **The feature loop.** Every feature goes through these steps:
   - (a) The designer writes the intent and acceptance in 3–6 lines.
   - (b) QA writes the test first wherever possible.
   - (c) The programmer builds the **thinnest version that works end to end**.
   - (d) All tests run, the golden tests included.
   - (e) The Player Advocate plays it in Match Lab and writes one honest paragraph.
   - (f) The Creative Director decides: keep, tune or cut.
   - (g) The Producer logs it and commits.
3. **Decisions.** Decide on your own and log each decision in `DECISIONS.md`: context, options, the choice, why, and how to undo it. Do not ask for approval of reversible technical choices.
4. **Decisions reserved for the owner.** Stop and ask, always with your recommendation, and carry on with other work meanwhile, for:
   - anything that costs real money;
   - legal or IP grey areas;
   - any change to the golden feel;
   - removing or reversing an owner decision from Phase 1 (for example "the partner never plays it back");
   - the game's final name;
   - any third-party SDK that tracks players.
5. **Owner playtest packet at every gate:**
   - a build file (`node build.mjs` → `one-touch.html`);
   - 5–10 things to try, with Lab presets;
   - what changed;
   - known issues.

   On **feel**, the owner's verdict outranks bot targets. On **fairness**, it does not.
6. **Numbers.** The numbers in this directive are **starting points**. The **targets** are the contract. If a formula misses a target, tune its coefficient in JSON and record why. Never bend the target. The golden constraint is never tuned away.
7. **Repository rules.**
   - `build.mjs` currently bundles a **flat list** of modules and only rewrites imports of the form `./name.mjs`. If you add folders (`match/`, `rules/`, `tools/`) or JSON data, **first extend `build.mjs`** to handle nested paths and inline the JSON. Then prove the single offline file still works (`node smoke.cjs http://…/one-touch.html`).
   - Small commits, one per feature, with tests green before every commit. Never commit secrets. Never rewrite history.
8. **Language.**
   - Reports and documents for the owner: Polish, as the existing docs are.
   - Code, identifiers and code comments: English.
   - Commit messages: Polish, matching the existing history.
   - All in-game text through translation keys, Polish and English.
9. **Research honesty.** Facts about NSS carry a source tag. Never invent how NSS works. Mark hypotheses as hypotheses.

STATUS: The match engine **ONE TOUCH** exists in this repository and the owner considers it good. The pull-back arrow, the separate contact screen, real ball flight with spin, dip, posts and net, the keeper with dives, parries and catches, 1v1 duels steered with a finger, chains, free kicks, corners, penalties, volleys, headers and live commentary all work. The previous phase made it **playable**.

THIS PHASE MAKES IT **DEEP**. There is still no career and no menus. This phase is only the match: every number that will later come from the career is wired in, and it must change how the match **feels and plays**.

THE ONE SENTENCE THAT RULES THIS PHASE:

> **The same highlight must feel different depending on who you are, who is with you and who is against you. The user's thumb still decides it.**

The owner's own examples are the spec:

- **The better the opponent, the faster his players close you down and the better his keeper saves.**
- **The weaker you are, the less power you have. Your power bar is shorter. Your pull-back arrow is shorter.**

Every line below grows from those two sentences.

---

## 0. NON-NEGOTIABLE RULES

1. **DO NOT REWRITE THE ENGINE.** Add parameters, inputs, hooks and outputs. Fix real bugs, and nothing more. The current feel is the product.
2. **GOLDEN REFERENCE FIRST.** Before you change anything, record in `GOLDEN.md` every constant the engine hard-codes today, with its file and line. Examples:
   - `skill .82`, `fatigue .08`, `keeper.skill .76`, and the random keeper draw `.56 + random·.38`;
   - the pull `limit`, the contact radius `.86 + .18·technique − .1·pressure`, the approach duration;
   - keeper reaction `.34 − .2·skill`, catch threshold `10 + 5·skill`, lunge reach `.72/.5`;
   - commentary `11%` chances per minute and `17%` conversion, 12 highlights per match, the fatigue carry `+.025` and `−.12` at half time.

   Then define the **golden context**: player attributes 80, OVR 80, form 7.0, energy 92, own team 75, opponent 75, opponent keeper 75, relationships 50, Normal difficulty, home, dry, current wind. Fed through the new dependency layer, the golden context must reproduce **exactly those constants**. A test fails if any of them drifts. A seeded replay of a recorded input sequence must give the same trajectory and the same outcome as commit `614830c`, within tolerance.
3. **DATA, NOT CODE.** Every coefficient goes in `rules/dependencies.json` (versioned with `rulesVersion`), along with every limit and every weight. No magic numbers in logic.
4. **DETERMINISM.** Seeded RNG only: match seed → highlight → sub-events. `Math.random()` is banned in logic. The same context, seed and inputs give the same result. This is the base for ranked replay verification later.
5. **PURE LOGIC.** Simulation and dependency code has no DOM and runs in Node tests (as `game.mjs`, `physics.mjs` and `attributes.mjs` already do). Rendering stays in `view.mjs`, `strikeView.mjs` and `fx.mjs`.
6. **EXECUTION BEATS STATS.** Attributes shape the window. The thumb decides inside it. No combination of ratings makes a shot a certain goal or a certain miss. Measurable target in §16: execution explains at least 60% of outcome variance.
7. **NO CAREER, NO MENUS.** Career inputs come from the **Match Lab** test harness (§15). The only UI allowed is the in-match UI and the developer tools.
8. **ORIGINAL IP.** No New Star Soccer assets, sounds, layouts or look. Real football logic, our own presentation.
9. **iOS FIRST.** Touch, one hand, 60 fps, low latency (§18).
10. **BUILD, TEST, PLAY, MEASURE.** Never claim something works without a test or a measurement. Report what is not verified.

---

## 1. THE REFERENCE: WHAT THE NSS MATCH IS, AND WHAT WE ADD

Tags: **[NSS✓]** is confirmed by the store listing, reviews or the frame-by-frame analysis in `VIDEO_ANALYSIS.md`. **[NSS]** is part of the reference that you should still verify. **[NEW]** is our improvement. Keep the player's goal behind every NSS element, and improve how it plays.

| Element | Tag | Status in ONE TOUCH | This phase |
|---|---|---|---|
| The match is a series of decisive moments, with the rest happening in text | [NSS✓] | Done: 12 highlights plus live commentary | Highlights depend on context (§12) |
| Pull-back arrow for direction and power | [NSS✓] | Done | **The length of the arrow and the bar depend on Power and fatigue** (§5.1) |
| Contact by touching the moving ball. Where you touch decides height and spin | [NSS✓] | Done: separate contact screen | Ball size, time and tolerance depend on Technique, pressure and opponent (§5) |
| PASS, ASSIST, INTERCEPT and GOAL call-outs | [NSS✓] | Partly | Full call-out set and match points (§13) |
| Longer successful passes earn more match points | [NSS✓] | Missing | §13 |
| Five skills: Pace, Power, Technique, Vision, Free Kicks | [NSS✓] | 13 engine fields, no `setPieces` | Add `setPieces`, map them all (§3) |
| Opponents get harder in better leagues | [NSS] | The keeper is random, everything else fixed | **Everything scales with opponent ratings** (§5.2) |
| Energy and fatigue weaken the player | [NSS] | In-match fatigue exists | Energy at kick-off, the arrow, injuries and subs (§5.5) |
| Team-mates pass to you more when they like you | [NSS✓] | Missing | Number and quality of chances (§5.4, §12) |
| Free kicks, corners, penalties | [NSS✓] | Done | Wall, routines, **a keeper who reads penalties**, a shoot-out (§6) |
| Headers and volleys | [NSS✓] | Done | Jump timing and aerial duels depend on ratings (§6) |
| Interceptions | [NSS✓] | Done | Anticipation depends on ratings (§6) |
| Dribbling duels | [NSS] | Done: 1v1 and 2v1 by finger | Fouls, cards, penalties won, tackle strength (§6, §8) |
| Match rating after the match | [NSS✓] | Missing | Match points → rating, plus inputs for the three verdicts (§13) |
| Crosses, cut-backs, counter-attacks, 1v1 against the keeper with lob or round | [NEW] | Missing | New highlight types (§6) |
| Weather and pitch quality | [NEW] | Wind only | Rain, snow, heat, bobbly pitches (§11) |
| xG model and decision analysis | [NEW] | Missing | The base for chance quality, AI and verdicts (§13) |
| Match Lab, Dependency Inspector, autoplayer bots | [NEW] | Missing | The tools for this phase (§15, §16) |

Read the repository documents first: `GAMEPLAY_ARCHITECTURE.md`, `PHYSICS_SPECIFICATION.md`, `AI_SPECIFICATION.md`, `PLAYER_ATTRIBUTES.md`, `GAME_DESIGN.md`, `VIDEO_ANALYSIS.md`, `NSS_MECHANICS.md` and `TESTING.md`. Where this directive and those documents disagree, **this directive wins**.

---

## 2. SCOPE

**In:**

- The dependency layer and Match Lab.
- Every highlight type, both existing and new.
- Keeper, defender and team-mate AI scaled by ratings.
- Controls and feel.
- Physics additions.
- The full match flow: chance generation, simulation between highlights, subs, fatigue, fouls, cards, injuries, extra time and shoot-outs.
- Match outputs: match points, rating, decision analysis, MatchReport.
- Difficulty, bots, balance targets, tests, and performance on iPhone.

**Out:** career, calendar, money, shops, relationships as systems, menus, ranking, ads. Their **inputs** are simulated by Match Lab presets. Their **outputs** are written to the MatchReport and nothing reads them yet.

---

## 3. SCALES AND THE SKILL MAP

- Attributes are 1–99 in the UI and value/100 in the engine. The engine already works in [0,1] (`attributes.mjs`).
- Team ratings: ATT, MID, DEF and GK, 1–99. r = rating/100.
- Pressure P, fatigue F and timing T are in [0,1] (existing).
- Relationship inputs are 0–100, 50 is neutral.
- Energy is 0–100, so F0 = (100 − E)/100.
- G (match ability) = OVR/100 + formBonus, where formBonus = clamp((form − 6.2)·0.025, −0.05, 0.05). Golden: OVR 80 and form 7.0 give 0.82, the current `s.skill`.

| Skill (NSS names in bold) | Engine field(s) |
|---|---|
| **Pace** | speed, acceleration |
| **Power** | strength + shot power and arm length (§5.1) |
| **Technique** | technique |
| **Vision** | vision |
| **Free Kicks** | `setPieces` (new field, default 0.8) |
| Finishing, Passing, Dribbling, Heading, Weak Foot, Stamina | the existing fields |
| Composure, Positioning | the existing fields (derived from experience later) |

Notation in the tables below: e(x) is an attribute in [0,1]. **d = r_opp − 0.75** is how much stronger the opponent is than golden. **t = r_own − 0.75**.

---

## 4. ARCHITECTURE: CONTEXT IN, PARAMETERS THROUGH, REPORT OUT

```
Match Lab preset / (later) Career
        │ buildMatchContext()
        ▼
MatchContext (frozen)  ──deriveEngineParams(ctx, rules)──►  EngineParams (+ golden diff, + breakdown)
                                                                  │
                                         ONE TOUCH engine reads ONLY EngineParams
                                                                  │
                                    event stream (actions, decisions, contacts, outcomes)
                                                                  ▼
                                                  MatchReport (the only output)
```

- `match/context.mjs` holds the schema and validation of MatchContext:
  - **hero:** attributes, OVR, position, preferred foot, height, form, energy, morale, gear bonuses;
  - **ownTeam:** ATT, MID, DEF and GK ratings, tactical style, formation, team-mates' trust 0–100;
  - **opponent:** ratings, style, aggression;
  - **relationships** relevant to the match: team-mates, manager, fans;
  - **difficulty, competition and importance, venue (home or away), crowd, weather, pitch quality**;
  - **minutes plan** (start or come off the bench), **set-piece taker flags**, seeds, `rulesVersion`.
- `match/params.mjs` is a pure function from MatchContext to EngineParams. It returns, for **every** parameter: the value, the golden value and a **breakdown** of multipliers, for example `closeSpeed 7.1 = 6.0 × 1.18 opp × 1.00 diff`.
- The engine modules (`game.mjs`, `duel.mjs`, `chain.mjs`, `keeper.mjs`, `contact.mjs`, `physics.mjs`, `match.mjs`, `commentary.mjs`) stop reading hard-coded constants and read EngineParams instead. When no context is given, they fall back to the **golden** values, so the current build and all current tests keep working.
- `match/report.mjs` turns the event stream into a MatchReport (§13).

**Stacking rule:** multiply all non-attribute multipliers (relationships, morale, context), then clamp the product to [0.85, 1.15] of golden for any single parameter. Opponent strength and difficulty have their own wider limits, listed below. Every limit lives in JSON.

---

## 5. THE DEPENDENCY MATRIX

Line numbers point at commit `614830c` and are there to help you find the hooks. If code has moved, find it again. **Every row needs a test proving its direction (monotonicity) and its golden value.**

### 5.1 YOUR ATTRIBUTES → YOUR EXECUTION

| Attribute | What the player feels | Hook today | Rule (golden = current) |
|---|---|---|---|
| **Power** | **A weak player's arrow and power bar are physically shorter.** He cannot hit it as hard | `contact.mjs:3` `pull()` returns power = min(1, length/limit). The arrow is drawn at `main.mjs:183`, the bar at `main.mjs:202–204` | `armMax = lerp(0.50, 1.00, smoothstep(0.15, 0.80, power)) × (1 − 0.25·F)`. Clamp power to armMax. **Draw the arrow and the bar only up to armMax.** Mark the cap with a notch. Past the cap, the arrow stretches with elastic resistance and does not grow. At power ≥ 0.8 the arm is full and extra power goes into ball speed instead: `gain × (0.85 + 0.1875·power)` in `physics.mjs:17` |
| **Power, overhit** [NEW] | Swinging at your limit costs accuracy | Missing. Today the bar only turns gold above 0.94 (`main.mjs:202`) | When the pull is above 92% of armMax, add aim jitter: angle σ = 0.035 rad × (1 − 0.6·technique) × (1 + P). Show it on the arrow with a slight wobble while held at the cap |
| **Power, duels** | Holding off a tackle, shielding | `attributes.mjs` gives strength a weight of 0.10 | A lunge that touches the ball only wins it if `strength_def·(1 + 0.6·d) > strength_hero·(0.9 + 0.2·rand)`. Otherwise the hero rides the challenge with a short stumble |
| **Technique** | The ball on the contact screen is bigger and steadier. Timing is more forgiving and you can put more curl on it | Radius at `contact.mjs:74`, timing in `profile()`, spin at `physics.mjs:31` | Keep these, routed through EngineParams. New: the contact ball wobbles visually with amplitude × (1 − technique) × P |
| **Technique, first touch** [NEW] | A clean reception, or the ball bouncing off you | Missing. The hero stops after receiving | Automatic first-touch quality q = technique × (1 − deliveryDifficulty·0.6) × (1 − 0.3·P). If q is low, the ball runs 0.6–1.8 m away and the nearest defender gets that much time. There is **no extra gesture**. You see the heavy touch |
| **Pace** | Faster running and acceleration in runs and duels. You win races to through balls | `profile().speed` and `acceleration` | speed ← pace, acceleration ← pace (they may diverge later). The chance mix adds in-behind chances (§12) |
| **Vision** | You see more, earlier: more team-mate run hints, an earlier through-ball ghost, a highlighted open lane | `profile().vision` gives the look-ahead `.32 + .43·vision`, used at `game.mjs:239` | Run hints drawn = 1 + floor(3·vision). Open-lane highlight when the lane's pass success estimate is above 0.6 and vision ≥ 0.55. Through-ball ghost horizon = the existing look-ahead. **Every team-mate is always visible.** Vision only adds information |
| **Finishing / Passing / Dribbling / Heading** | Each makes its own action type more accurate | `specialty` in `attributes.mjs` | Keep it |
| **Free Kicks** (`setPieces`) | Better dead balls | Missing | On free kicks, corners and penalties: contact radius × (0.85 + 0.2·setPieces), curl maximum × (0.8 + 0.25·setPieces) |
| **Composure** | Less loss of accuracy under pressure, in finals, at hostile grounds and in shoot-outs | `profile()` pressure term `(.32 − .24·composure)` | Keep it. P now also carries importance and crowd (§5.6) |
| **Stamina** | Fatigue builds up more slowly | `profile().effort` | Keep it |
| **Weak Foot** | A smaller penalty on the weak side | `profile()` | Keep it. Mirror for left-footed players: the preferred foot comes from the context |
| **Positioning** | More reach for receiving and tackling. You find more chances | `profile().reach` | Keep it. It also scales the chance count (§12) |
| **Height** [NEW] | Aerial duels, jump reach | Missing | Jump reach + (height − 180 cm) × 0.004 m. Effect on heading duels limited to ±3 points |

### 5.2 OPPONENT STRENGTH → RESISTANCE (THE OWNER'S CORE EXAMPLE)

| Effect | Hook today | Rule (golden d = 0 → ×1) |
|---|---|---|
| **Defenders close you down faster** | `press()` at `game.mjs:515`, defender running in `game.mjs` and `duel.mjs` | Close speed × (1 + 0.9·d), clamped to [0.6, 1.25] |
| **Defenders react sooner** | Duel delay 0.2–0.3 s (`AI_SPECIFICATION.md`), reaction delays | Delay × (1 − 1.2·d), clamped to [0.7, 1.5] |
| **Defenders intercept more** | Anticipation of the ball's path: 3.6 m to cut a pass, 7 m to close down | Interception distance × (1 + 0.8·d). Anticipation horizon × (1 + 0.6·d) |
| **Tackles reach further** | `duel.mjs:140` (lunge `.72/.5`), `duel.mjs:178` | × (1 + 0.6·d) |
| **More pressure → less precision** | `s.pressure` feeds `profile()` and the contact radius | P × (1 + 0.8·d), clamped to [0, 1] |
| **Less time to hit the moving ball** | `contact.mjs:33` approach duration | Duration ÷ (1 + 0.5·d) |
| **The keeper saves better: reacts sooner, dives faster, holds more, gives back fewer rebounds** | Random draw at `match.mjs:38` (`.56 + random·.38`), reaction at `game.mjs:283`, dive and run at `game.mjs:292`, catch at `keeper.mjs:159` | `keeper.skill = GK_opp/100 ± 0.04` (seeded per match). Every keeper formula already reads `skill`. New keeper behaviours in §7 |
| **The wall is better** | Wall jump up to 45 cm in 0.58 s | Jump probability 0.4 + 0.5·r_opp. Jump timing error × (1 − 0.8·d) |
| **The offside line is better** | `offsideAtKick()` at `game.mjs:508` | Step-up discipline × (1 + 0.5·d): more runners caught, fewer gaps |
| **They finish better when they attack** | `duel.mjs:211`, commentary simulation | From opponent ATT against own DEF and GK (§12.3) |
| **Better positioning, fewer clear chances** | The chance mix | The mix shifts toward half-chances and long shots against strong sides (§12) |
| **Aggression** [NEW] | Missing | Opponent style + rating set the foul probability in duels (§8). Weak teams foul more clumsily, strong teams foul tactically |

### 5.3 YOUR TEAM-MATES' QUALITY → SUPPORT

| Effect | Rule |
|---|---|
| Quality of the ball you receive (into feet, or bouncing behind you) | Delivery error × clamp(1 − 1.2·t, 0.6, 1.6). Delivery difficulty feeds your first touch (§5.1) |
| Team-mates control your pass (reception in `chain.mjs`) | Trap radius × (1 + 0.8·t) |
| Team-mates convert your assist (finishing at `game.mjs:464`, today "aims for the far corner with seeded error") | Error × (1 − 1.0·t). Shot choice smarter at t > 0 |
| Run timing and offside risk | Run timing error × (1 − t) |
| Support runs (the number of options in chains) | +1 runner at t ≥ 0.1 |

### 5.4 RELATIONSHIPS (INPUTS ONLY; THE CAREER SUPPLIES THEM LATER)

| Input | Effect on the pitch | Rule (golden 50 → ×1) |
|---|---|---|
| **Team-mates' trust** [NSS✓] | They look for you more often and the ball comes better | Highlight count × (0.8 + 0.4·Tm/100). Delivery error × (1.1 − 0.2·Tm/100). At 70 or more, one extra supporting run in chains |
| **Manager** | Starter or bench, minutes, set-piece rights | Given by the context as `minutesPlan` and taker flags. Sub-off rule in §12.5 |
| **Fans at home** | Lift or boos | At home, composure + 0.06·(Fn − 50)/50. Below 25: −0.05 |
| **Morale** | A calm head | Composure ± 0.03·(Morale − 50)/50 |

**Rule:** relationships change **how often and how good your chances are**. They never touch the flight of a ball that is already in the air.

### 5.5 ENERGY AND FATIGUE

| Link | Rule |
|---|---|
| Energy at kick-off → starting fatigue | F0 = (100 − E)/100. Golden: E 92 gives 0.08 (`game.mjs:33`) |
| Fatigue during the match | Keep the existing rules: per-action `effort`, +0.025 per highlight, −0.12 at half time, max 0.85 (`match.mjs:72` and `match.mjs:129`). Add a per-minute drain from the simulation: 0.002 × (1.2 − 0.4·stamina) × tactic intensity |
| Fatigue → speed, acceleration, kick speed, approach | Keep the existing rules |
| Fatigue → **arrow length** | armMax × (1 − 0.25·F) (§5.1) |
| Fatigue → contact | Contact radius × (1 − 0.15·F) |
| Fatigue → subs, injuries | §12.5 and §12.6 |
| Fatigue at full time | Written to the MatchReport (the career will turn it into an energy cost) |

### 5.6 CONTEXT

| Factor | Rule |
|---|---|
| Home or away | Home team ratings +3. Fans' effect as in §5.4. Big away grounds: −0.04 composure |
| Importance (derby, final, title decider, relegation, shoot-out) | Base P + 0.10 to + 0.25 |
| Score state | Losing after 70': highlight probability +20% with more counter-attacks against you. Winning: fewer attacking highlights, more defending ones |
| Weather and pitch | §11 |

### 5.7 GEAR AND FORM (INPUTS)

- Gear arrives as attribute points, at most +8 per attribute, already applied in the context. The engine never sees "boots", only the final attributes.
- Form changes G (§3) and composure by ± 0.04·(form − 6.5)/2.

---

## 6. THE HIGHLIGHT CATALOGUE: EXISTING TYPES DEEPENED, NEW TYPES ADDED

For every type, the list says what to keep, what to deepen and which dependencies apply. Each type needs at least one deterministic test and one Playwright smoke path (extend `smoke.cjs`).

### 6.1 Shot (exists)

- **Keep:** pull, contact, dip, curl, posts, net, rebound.
- **Deepen:**
  - Arm cap, overhit jitter and pressure from closing defenders (§5.1, §5.2).
  - The keeper's angle play (§7).
  - Shot type comes out of the contact naturally: driven, placed, curled, chipped or toe-poked.
  - Blocks from the line of defenders (a block probability for bodies in the shot cone, a function of their distance and reaction).

### 6.2 Volley and half-volley (exists)

- **Deepen:** contact time shrinks with the ball's incoming speed. Technique decides how clean the strike is. Bad timing sends the ball skywards, consistently with the physics.

### 6.3 Header (exists)

- **Deepen:**
  - **Aerial duel:** your jump timing against the defender's jump. The defender's timing error is × (1 − 0.8·d) and his height comes from the context.
  - Heading direction is limited by body orientation.
  - Flick-on and header pass to a team-mate become options.

### 6.4 Pass and chains (exist: deep build-up 3 stages, midfield 2)

- **Deepen:**
  - Pass success comes from the physics plus the interceptors (§8).
  - Lane hints from Vision.
  - Delivery quality and first touch.
  - Team-mates' trap radius from their quality.
  - Through balls must lead the runner, judged on where the receiver will be (the existing look-ahead).
  - Longer completed passes earn more match points [NSS✓].
- **Experimental, behind a flag (`features.oneTwo`, default off):** a one-two (give and go). The team-mate plays it back first time if Vision ≥ 0.6 and team-mates' trust ≥ 60. Phase 1 decided that the partner never plays the ball back. That stays the default until the owner tests it.

### 6.5 Through ball / in behind [NEW as its own highlight]

- The striker (or a team-mate when you are a midfielder) breaks the offside line.
- Pace wins the race. The opponent's line discipline decides when the gap appears.
- On reaching the ball, this becomes a 1v1 against the keeper (§6.6).

### 6.6 One-on-one against the keeper [NEW]

- The keeper rushes out (§7).
- Options come from the same controls: a low shot across him, a chip (high lift, low power) or a dribble round him (extend the duel run, where the keeper dives at your feet).
- His rush speed and his timing scale with GK rating.

### 6.7 Cross and cut-back [NEW, the winger's main tool]

- From the wide channel, choose the type with the same pull-back arrow and contact:
  - **driven** (low and hard),
  - **lofted** (high to the far post),
  - **cut-back** (along the ground to the penalty spot).
- Team-mates attack the near post, the far post and the spot.
- Defenders and the keeper contest. The keeper claims high balls by GK rating (§7).
- Team-mates convert by their own heading or finishing (§5.3). An assist is credited.

### 6.8 Dribble duel 1v1 (exists)

- **Deepen:**
  - Defender reaction, lunge reach and close speed scale with the opponent (§5.2).
  - Power against strength when shielding.
  - **Fouls:** a late or rear lunge can be a foul. Inside the box it is a penalty won, outside it is a free kick (§8).
  - A heavy touch when Dribbling is low: ball distance from the foot × (1.3 − 0.5·dribbling).

### 6.9 Defend duel 2v1 (exists)

- **Deepen:**
  - The attackers' quality comes from opponent ATT: passing timing, shooting.
  - Your tackle timing window scales with your Positioning and the attacker's dribbling.
  - **A clumsy tackle risks a foul, a card or a penalty against you** (§8).

### 6.10 Intercept (exists)

- **Deepen:**
  - The passer's quality (opponent MID) changes ball speed and how disguised the pass is.
  - Your reach comes from Positioning.
  - A successful interception **starts a counter-attack highlight** (§6.11) instead of only ending the action.

### 6.11 Counter-attack [NEW]

- After winning the ball, run with it (duel-style finger control) against defenders recovering at speeds scaled by the opponent.
- Team-mates sprint into lanes at speeds scaled by own quality.
- Decide: pass, carry on or shoot.

### 6.12 Press (exists: defenders move only while you pull the arrow)

- **Deepen:** how many press, how fast and from how far all scale with the opponent (§5.2). The Vision hint shows which lane the press leaves open.

### 6.13 Free kick (exists, with wall)

- **Deepen:**
  - Wall size by distance, wall jump probability and timing by opponent rating.
  - Keeper positioning by GK rating (good keepers cover the far side, weak keepers stand too central).
  - **Direct or short option:** a short free kick plays a team-mate into a shooting position.
  - Set-piece rights come from the context. Without taker rights, you are a receiver: header or volley from the delivery.

### 6.14 Corner (exists)

- **Deepen:**
  - Near-post, far-post and edge-of-box routines.
  - Defensive marking scaled by opponent DEF. The keeper claims by GK rating.
  - In-swing and out-swing from the contact point.
  - As a receiver: header highlight.

### 6.15 Penalty (exists: the keeper guesses blind)

Today `penaltyGuess()` at `game.mjs:131–143` picks a corner at random (12% stay in the middle) and ignores the shot.

**Deepen [NEW]:**

- **Reading:** the keeper waits for a time that grows with GK rating, up to 0.12 s, and if he waited he reads the side with a probability of 0.30 + 0.45·(GK − 0.5) from your pull. A long, steady pull gives more away. A hesitant pull or a shot down the middle gives away less.
- Power against placement: harder shots beat a good read but go wide or high more easily when overhit (§5.1).
- Composure and importance add pressure in finals and shoot-outs.

### 6.16 Penalty shoot-out [NEW, for cup matches]

- Five each, then sudden death. You take your own kick in the engine, and may take more if you are the captain in later rounds.
- Team-mates' kicks are simulated from their finishing and composure against the GK.
- **Optional, behind a flag:** you dive as the keeper for the opponent's kicks, a one-tap direction choice before the kick. Off by default.

### 6.17 Rebound and second ball (exists: rebounds stay live)

- **Deepen:** a good keeper parries wide (§7), a weak keeper parries into the centre. Defenders react 0.3 s later than the hero today. Scale that delay with the opponent (§5.2).

### 6.18 Defensive highlights for future positions

Defensive positions (DM, FB, CB) will add clearances, blocks, last-ditch tackles and aerial clearances at corners. Design the type registry so a new highlight type is one new module plus data. **Do not build them now.** Leave an interface and one example stub with a test.

---

## 7. KEEPER AI: EVERYTHING SCALES WITH GK RATING

Today (`AI_SPECIFICATION.md`, `keeper.mjs`, `game.mjs`):

- Skill 0.76 reacts after 188 ms. Prediction starts when the ball is less than 1.2 s away. A save happens at a gap above 64 cm and under 260 ms.
- Catch threshold 10 + 5·skill m/s. After a parry he cannot act again for 630 ms. He always lands. At penalties he guesses blind.

**Keep all of this and drive it from `skill = GK/100`.** Add the following:

| Behaviour | Rule |
|---|---|
| **Positioning and angle play** | Stand on the bisector between the ball and the posts. Positioning error σ = 0.6 m × (1 − GK). Weak keepers leave the near post or the far side open more often |
| **Starting position against long shots** | Weak keepers stand too far off their line, which opens chips and dipping shots |
| **Reaction** | Existing `.34 − .2·skill`. Unchanged at golden |
| **Dive reach and speed** | Lateral dive speed × (0.85 + 0.3·GK). Reach + 0.4 m × (GK − 0.75) |
| **Catch, parry or tip** | Existing threshold. Add a choice of parry direction: good keepers parry toward the touchline or over the bar, weak keepers parry into the centre (a rebound chance) |
| **Fumbles** [NEW] | Catch-fumble probability 0.08 × (1 − GK)² × (wet ? 2 : 1) |
| **Rushing out (1v1, through balls)** | Decision time and rush speed scale with GK. Good keepers narrow the angle and stay up longer. Weak keepers go to ground early (round them or chip them) |
| **Crosses** | Claim radius 2.5 + 1.5·GK m. Punch or catch depending on traffic. Weak keepers misjudge flight (a timing error) |
| **Free-kick wall set-up** | Good keepers cover the far side and place the wall correctly. Weak keepers stand too central |
| **Penalties** | Reading as in §6.15 |
| **Distribution (outcome only)** | After a catch, there is a chance the simulation starts an opponent counter (a defend highlight later in the match) |

Keeper call-outs: CATCH, PARRY, TIP OVER, FUMBLE, CLAIMED. Use the existing `SAVE_TEXT` in `keeper.mjs:11` and extend it.

---

## 8. DEFENDER AI, FOULS AND CARDS

Keep the existing logic (`AI_SPECIFICATION.md`): look-ahead onto the ball's path, interception distances, tackle range, wall, offside line. **Drive it from opponent DEF and MID ratings (§5.2).** Add the following:

- **Marking:** the nearest defender tracks your run. Tracking error × (1 − 0.8·d).
- **Covering the passing lane** when you aim. Better teams step into the lane while you are still pulling.
- **Blocks:** the chance of a body block for defenders in the shot cone. It depends on distance, reaction and the opponent factor.

**Fouls [NEW]:**

- Every lunge has a foul probability: `0.06 × aggression × (lateness or rear-approach factor) × (1 − 0.5·DEF_opp_technique)`.
- Weak teams commit clumsy fouls (more cards). Strong teams commit tactical fouls (stopping counters).
- A foul gives a free kick or penalty highlight, chained in the same minute.

**Cards [NEW]:**

- Card probability per foul: yellow 0.25 for an ordinary foul, 0.6 for stopping a counter. Red for denying a clear goal-scoring opportunity, or for a second yellow.
- This applies to **you** in defend duels and interceptions as well.
- A red card for you ends your match. A red card for an opponent raises your team's attacking highlight rate by 15%.

**Referee strictness:** a context value from 0 to 1, default 0.5, that scales card probabilities.

---

## 9. TEAM-MATE AI

Keep the Phase 1 rules: positioning relative to the opponent's lines, no running without a reason, runs only when they can reach the ball's path, never playing it back by default. **Drive it from own ratings and trust (§5.3, §5.4).**

Add the following:

- **Smarter finishing choice** at higher ATT: far corner, near corner or chip, using the xG model (§13.2).
- **Movement before your decision:** when you have the ball, 1–3 team-mates (by trust and quality) make a visible run **while you aim**. The runs are slow and readable, and the Vision hints show their lines.
- **Support in counters and crosses:** near-post, far-post and spot runs (§6.7).
- **Error frequency** scales with own quality and difficulty: heavy touches, mistimed runs, offsides.
- **No hand-holding:** they never shoot or pass for you while you have the ball.

---

## 10. CONTROLS AND FEEL: HOW THE DEPENDENCIES SHOW UNDER THE THUMB

The player must **see** why the moment is harder, without menus. All of this is in-match UI.

1. **The arrow and the power bar** show the cap: notch, elastic resistance past it and a wobble at the cap (§5.1). A young or tired player sees a shorter bar. Over a career, that bar is the visible growth.
2. **The contact screen:** ball size from Technique, fatigue and opponent pressure. Time to touch from the approach duration. A slight wobble under pressure. A flash at the real point of contact [NSS✓].
3. **The pressure ring** [NEW]: a thin ring around the hero shows incoming pressure. It closes faster against better teams. It gives readability, not a timer.
4. **Vision hints:** run lines, the through-ball ghost, the open-lane highlight (§5.1).
5. **Pre-highlight line in the live commentary** (the feed already exists in `main.mjs` and `commentary.mjs`). One line names the biggest factor right now:
   - "Their keeper is in top form."
   - "Heavy legs. 78th minute."
   - "Wet pitch, the ball skids."
6. **Call-outs** [NSS✓]: PASS, ASSIST, INTERCEPT, GOAL, plus SAVE, POST, BLOCKED, OFFSIDE, FOUL, PENALTY!, YELLOW, RED, HEADER, VOLLEY, CHIP, TOP BINS (a goal in the top corner).
7. **Match-point pop-ups:** +3, +8 and so on, briefly, next to the action (§13.1).
8. **Haptics (iOS):**
   - light tap on contact, scaled by quality: perfect gives a crisp tick, poor gives a dull thud;
   - heavy hit on the post;
   - a success pattern on a goal;
   - a warning buzz on a foul or card.

   A web fallback uses `navigator.vibrate` where supported, and the native shell later.
9. **Audio** (original or placeholder): contact sounds that differ by quality, the post, the net, the crowd reacting to danger, crowd intensity by importance and venue, a sigh on a near miss.
10. **Camera:** keep the current smoothing. Add a short slow-motion (0.4×, 0.5 s) on post hits, last-ditch saves and winners in the last 10 minutes. It must be skippable and must never delay input.
11. **Readability first:** effects never hide the ball or the arrow. Colour-blind-safe kits for the two teams.

---

## 11. PHYSICS ADDITIONS (KEEP `physics.mjs` UNCHANGED AT GOLDEN)

| Condition | Rule | Notes |
|---|---|---|
| Rain | Ground friction × 0.85 (the ball skids and speeds up after bouncing), keeper catch threshold −1 m/s, fumbles ×2, acceleration × 0.95 | The visuals are drops and shine |
| Snow | Friction × 1.25, bounce × 0.8 | Coloured ball |
| Heat | Fatigue per action × 1.25 | — |
| Wind | Keep the current model. Strength and direction come from the context | — |
| **Pitch quality** | Random bounce noise σ on every ground contact: 0.12 (tier 5) to 0.02 (top tier), seeded | Lower leagues have bobbly pitches, which makes low passes and rolling shots less predictable |
| Ball speed and Power | §5.1 gain | — |

Physics tests: recompute the calibration in `PHYSICS_SPECIFICATION.md` at golden (18 m, power 0.85, the existing heights and deviations). **It must not change.**

---

## 12. MATCH FLOW

### 12.1 How many highlights

Golden is 12 (`match.mjs` TYPES, `schedule`, `final: index===11`).

```
N = round( 12 × (minutes/90)
            × (0.8 + 0.4·Tm/100)
            × clamp(1 + 0.8·(r_own − r_opp), 0.6, 1.4)
            × tactics × scoreState × difficulty.chances
            × (0.9 + 0.2·positioning) )
N = clamp(N, 3, 16)
```

Add set pieces when you are the designated taker. Add fouls won in duels.

### 12.2 Which types

Weights by position (in JSON). Replace the current shuffle of all 12 types with a weighted draw without repeating the same type more than twice in a row:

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
| through / 1v1 [NEW] | 10 | 6 | 4 | 2 |
| cross / cut-back [NEW] | 2 | 16 | 6 | 4 |
| counter [NEW] | 6 | 8 | 6 | 6 |
| free / corner / penalty | only as the designated taker; otherwise corners become header chances | | | |

Context shifts:

- **Opponent stronger:** more press, defend and long shots, fewer through balls.
- **Pace** adds through balls. **Vision** adds chains.
- **Counter style** adds counters. **High press** adds press and intercept.

### 12.3 The match between highlights

Today `commentary.mjs:21` uses a fixed 11% chance per minute and 17% conversion, and `game.mjs` `next()` has the same constants. Replace both with ratings:

```
P(chance for A in a minute) = 0.055 × (ATT_A / DEF_B)^1.2 × homeAdv(1.08 home) × tactics × scoreState
P(goal | chance)            = 0.17  × (ATT_A / GK_B)^0.6
```

Golden check: two equal teams give 0.11 per minute in total and 0.17 per chance, the current values.

The commentary lines and the score follow the simulation. Highlights you play still settle their own outcome physically.

### 12.4 Halves and time

- Highlight minutes come from `minutesPlan`. A substitute's highlights start at his entry minute.
- Keep the existing fatigue relief at half time.
- **Stoppage time:** 1–5 minutes, seeded. A late highlight in the 90+ minutes is possible.

### 12.5 Substitutions

- **Sub on:** the context gives an entry minute (bench players typically come on between 60' and 80').
- **Sub off at 60' or later** if `rating < 5.8 − 0.8·(Mg − 50)/50` (Mg is the manager input), or F > 0.8, or after an injury.
- Commentary announces it, and the remaining highlights are cancelled.

### 12.6 Injuries in the match [NEW]

- Risk per tackle you take: `0.004 × (1 + 2F) × aggression × (1 − protection) × weather`.
- On an injury: a short "down" animation. You play on (−20% speed, a bigger fatigue effect) or come off. The severity is written to the MatchReport, and the career will turn it into weeks out later.

### 12.7 Extra time and shoot-out (cup context)

- Extra time is 2 × 15 minutes, fatigue continues and highlights are about 0.3 × N.
- The shoot-out is in §6.16.

### 12.8 End of match

The final score, then the MatchReport (§13), then a short summary screen: rating, match points, key moments with replay. It is an in-match result screen, not a menu.

---

## 13. MATCH OUTPUTS

### 13.1 Match points [NSS✓ longer passes earn more] (values in JSON)

| Action | Points |
|---|---|
| Completed pass | 1 + distance/15 m |
| Key pass (leads to a shot) | +3 |
| Assist | +6 |
| Shot on target | +2 |
| Goal | +8. Header, volley, outside the box or a chip: +2 more |
| Dribble won | +3 |
| Interception or tackle won | +3 |
| Foul won in the box (penalty) | +3 |
| Ball lost | −2 |
| Missed a big chance (xG ≥ 0.35) | −3 |
| Foul conceded | −1 |
| Yellow card | −3 |
| Red card | −10 |

### 13.2 xG model and decision analysis [NEW]

**`match/xg.mjs`** is a pure function of:

- distance and angle to goal;
- body part, and whether the ball is in the air;
- defenders in the shot cone;
- the keeper's position against the shot line;
- pressure, and the shooter's finishing.

It returns a value in [0,1]. Calibrate it against the engine itself: run bots (§16) and fit it so the predicted xG matches the observed conversion within ±0.03 in each distance band.

**Decision record:** at every decision moment, store **every option**:

- the shot, with its xG;
- each team-mate, with pass success probability × his next-action xG.

Mark the **best option** and the option the player chose. This is not used for scoring yet. It is the input for the future team-mates' verdict. A selfish pattern means shooting when a team-mate's option was better than yours by at least 0.10. **One honest shot must never be judged alone.** The career will use a rolling window.

### 13.3 Match rating

```
rating = clamp(6.0 + (points − expected)/4, 3.0, 10.0)
expected = 4 × minutes/90 × positionFactor × opponentFactor
```

`opponentFactor` is lower against stronger opponents, so a solid game against a giant rates well. ±0.3 for the team result. Man of the Match comes from simulated AI ratings for both squads.

### 13.4 MatchReport schema (the career's only input from the match)

```
{ matchId, seed, rulesVersion, contextHash,
  score, minutesPlayed, subOnMinute, subOffMinute, reasonSubOff,
  rating, matchPoints, motm,
  stats:{ goals, assists, shots, onTarget, xg, passes, passesCompleted, longPasses, keyPasses,
          dribblesWon, interceptions, tacklesWon, ballsLost, foulsWon, foulsConceded, yellow, red, offsides },
  highlights:[ { index, minute, type, decision:{ options:[...], chosen, best }, input:{ normalisedPull, contactUV, tapTimes },
                 contactQuality, outcome, xg, points, fxEvents } ],
  fatigueEnd, injury:{ type, severity } | null,
  inputLog (normalised, per step — for replay verification) }
```

The input log stores step numbers and normalised inputs, not screen coordinates (`GAMEPLAY_ARCHITECTURE.md`).

---

## 14. DIFFICULTY

| Parameter | Beginner | Normal | Professional | World Class |
|---|---|---|---|---|
| Contact window and radius | ×1.30 | ×1.00 | ×0.85 | ×0.72 |
| Opponent offset added to d | −0.12 | 0 | +0.06 | +0.12 |
| Highlight count | ×1.15 | ×1.00 | ×0.95 | ×0.90 |
| Keeper skill offset | −0.06 | 0 | +0.03 | +0.06 |
| Aim assist toward the goal or a team-mate | 6° | 2° | 0° | 0° |
| Defender look-ahead | ×0.8 | ×1.0 | ×1.1 | ×1.2 |
| Team-mate errors | ×0.7 | ×1.0 | ×1.1 | ×1.2 |

Difficulty is more than speed and accuracy. It changes intelligence, the quality of chances and how many mistakes happen around you. Good execution must always be rewarded on every level.

---

## 15. MATCH LAB: THE TOOL THAT REPLACES THE CAREER IN THIS PHASE [REQUIRED]

Open it with `?lab` (developer only, never shipped visibly).

1. **Context editor:** sliders for every attribute, OVR, form, energy, morale, the three team ratings for each side, GK, team-mates' trust, manager, fans, difficulty, weather, pitch, venue, importance, position, minutes plan and taker flags.
2. **Presets** (in JSON):
   - **Debut:** 16-year-old, OVR 40, energy 90, tier-5 club 32 against tier-5 opponent 34, bobbly pitch.
   - **Out of his depth:** OVR 40 against an elite opponent 92 with GK 94.
   - **Golden:** everything at the reference.
   - **Peak in the lower league:** OVR 90 against tier-5 opponent 30.
   - **Big final:** OVR 85 against 90, importance high, away, rain, 82nd minute, fatigue 0.6.
   - **Exhausted:** golden, but energy 35.
   - **Trusted by the team:** golden, trust 90. **Isolated:** golden, trust 15.
3. **Dependency Inspector:** every EngineParam with its golden value, the multiplier breakdown and a colour for the direction. It updates live.
4. **Highlight forge:** pick any type and seed, replay the same highlight under two contexts **side by side**, with the same recorded input. This is the proof that the dependencies are felt.
5. **Recorder:** save the input log and the context as a JSON fixture, so it can become a regression test.
6. **Quick-sim:** run N matches with a bot (§16) under this context and show the distributions.

---

## 16. AUTOPLAYER BOTS AND GAMEPLAY BALANCE TARGETS

Build `tools/autoplayer.mjs`. Bots play through the **real** engine API (`act`, the contact impact, duel finger paths) with execution policies.

**Execution policies** (distributions):

- **Novice:** timing σ large, aim error 8°, decisions random among the options.
- **Average:** timing σ medium, aim error 4°, picks the best option 60% of the time.
- **Expert:** timing σ small, aim error 1.5°, picks the best option 90% of the time.

**Targets.** CI fails when one is missed. All targets are for the ST position unless stated.

| # | Target | Value |
|---|---|---|
| 1 | Golden, average bot: goals per match | 0.6–1.0 |
| 2 | Golden, average bot: shot conversion | 18–28% |
| 3 | Golden, average bot: pass completion | 75–85% |
| 4 | **Debut** preset, average bot | Within ±20% of golden on targets 1–3 (the world scales with you) |
| 5 | **Out of his depth**, average bot | Conversion ≤ 40% of golden. Pass completion 55–65%. Highlights per match −25% or more |
| 6 | **Peak in the lower league**, average bot | Conversion ≥ 180% of golden but **below 70%** in absolute terms (you still have to aim) |
| 7 | **Execution beats stats** | Expert bot at OVR 40 scores more per match than novice bot at OVR 80 in the golden opponent context |
| 8 | Variance | Execution policy explains ≥ 60% of the variance of goals per highlight. Attributes explain ≤ 40% |
| 9 | Keeper save percentage (on-target shots, golden shot mix) | GK 30: 45–55% · GK 75: 65–72% · GK 95: 75–82% |
| 10 | Perfect input on a clean chance (expert bot, 12–16 m, central) at golden | Goal 55–75%. **Never 100%** |
| 11 | Penalties, average bot | 72–80% at golden, 65–72% against GK 95 |
| 12 | Highlights per 90 against equal opponents | ST 10–14, W 10–14, AM 11–15, CM 9–13 |
| 13 | Arm length | OVR 40 (power 0.4) gives armMax 0.66–0.75 of the full arrow. Power 0.8 or more gives 1.00 |
| 14 | Energy 35 against energy 92 (golden) | Conversion 15–30% lower, sprint speed lower as already modelled |
| 15 | Trust 90 against trust 15 | Highlights per match +35% or more and better delivery |
| 16 | Fouls | 1–3 fouls won per match by a W or ST. Average-bot defenders draw a yellow at most every 3rd match |

Report the distributions with confidence intervals (at least 500 matches per preset), not single runs.

---

## 17. TESTING

**Unit (Node, `node --test`):**

- **Golden tests:** every derived parameter equals the recorded constant, and the seeded replay of commit `614830c` fixtures matches.
- **Monotonicity for every row of §5.** For example:
  - opponent up → close speed up, reaction delay down, approach duration down, keeper skill up;
  - power down → armMax down;
  - energy down → F0 up → arm, speed and contact radius down;
  - trust up → N up and delivery error down.
- **Limits:** no parameter outside its JSON limits for random contexts (fuzz test, 10,000 contexts).
- **Determinism:** the same context, seed and inputs give identical reports, checked by hashing the MatchReport.
- **Per highlight type:** setup, success path, failure path, and the dependency effect (two contexts, the same input, measurably different).
- **xG calibration test, rating formula test, match points test.**
- **Fouls, cards, injuries:** probabilities within tolerance over seeded runs.
- **Simulation:** equal teams give 0.11 and 0.17 per minute. Stronger teams score more over 1,000 seeded matches.

**End-to-end (Playwright, extend `smoke.cjs`, at 390×844 and an iPad size, portrait and landscape):**

- A full match under the **Debut** and **Out of his depth** presets via `?lab&preset=...`.
- The arrow cap visible (screenshot the pixel length of the arrow at the cap for both presets and assert the difference).
- A cross, a counter, a 1v1, a foul won, a penalty with reading, a shoot-out.

**Bots:** §16 as a CI gate, with a quick mode (100 matches) on every commit and full mode nightly.

---

## 18. PERFORMANCE AND iOS

| Metric | Budget |
|---|---|
| Frame rate | 60 fps on an iPhone 11-class device during the busiest highlight (22 players, rain particles, crowd) |
| Touch latency, 95th percentile | under 80 ms |
| Allocations in the 1/120 s step | none (reuse objects) |
| Dependency layer | runs **once per highlight**, never per frame |

- Safari and WKWebView: Pointer Events, safe areas, no accidental strike after rotation or after returning from the background (existing requirement in `DEVELOPMENT_ROADMAP.md` stage 3).
- Haptics through a small adapter: `navigator.vibrate` now, the native shell later.
- Keep `build.mjs` producing the single offline file. Add new modules to its list.

---

## 19. ACCEPTANCE CRITERIA: THIS PHASE IS DONE ONLY WHEN

- [ ] Golden tests are green. The current feel is unchanged at the reference.
- [ ] **The owner's examples are visible and measurable in Match Lab:**
  - [ ] the same highlight against an opponent rated 34 and against one rated 92: defenders arrive measurably sooner, the keeper reacts sooner and saves more;
  - [ ] a player with Power 0.4 has a visibly shorter arrow and power bar than one with Power 0.9 (pixel measurement in a Playwright screenshot);
  - [ ] a tired player (energy 35) has a shorter arrow, a smaller contact ball and slower legs.
- [ ] Every row of §5 has a passing monotonicity test.
- [ ] All new highlight types (through/1v1, cross/cut-back, counter, shoot-out) are playable by hand and have tests.
- [ ] The keeper reads penalties, parries by quality and rushes out by quality.
- [ ] Fouls, free kicks and penalties won from duels work. Cards and in-match injuries work.
- [ ] The simulation between highlights uses ratings. The highlight count and mix use position, trust, strength and context.
- [ ] Match points, xG, the decision record, the rating and a complete MatchReport are produced for every match.
- [ ] Match Lab works: presets, inspector, side-by-side forge, recorder, quick-sim.
- [ ] Every bot target in §16 is met, and the report has distributions.
- [ ] Performance budgets are measured in Chromium with CPU throttling and listed as "to verify on device" until measured on an iPhone.

---

## 20. ROADMAP: GATES, IN ORDER

| Step | Deliverable | Gate |
|---|---|---|
| G0 | Audit, `GOLDEN.md`, golden replay fixtures | Constants captured, golden tests green |
| G1 | `match/context.mjs`, `match/params.mjs`, the engine reading EngineParams with a golden fallback | All existing tests still green. Golden equality proven |
| G2 | Dependencies §5.1–5.7 wired, with monotonicity tests | Every row tested |
| G3 | Match Lab: presets, inspector, forge, recorder | Side-by-side proof of the owner's examples |
| G4 | Keeper AI (§7), defender AI and fouls (§8), team-mate AI (§9) | Behaviour tests plus Lab demonstrations |
| G5 | New highlight types (§6.5–6.7, 6.11, 6.15–6.16) and deepened existing types | Hand-play plus tests for each type |
| G6 | Match flow (§12): count, mix, simulation, subs, injuries, cards, extra time | 1,000 seeded matches valid |
| G7 | Outputs (§13): points, xG, decisions, rating, MatchReport | Schema-validated reports |
| G8 | Feel (§10) and physics conditions (§11) | Physics calibration unchanged at golden |
| G9 | Bots and balance (§16), tuning passes | All targets met |
| G10 | Performance and iOS checks (§18), final QA (§17, §19) | Checklist complete |

**At every gate the golden tests must pass.** If they fail, stop and fix.

---

## 21. HOW TO REPORT, AFTER EVERY GATE

1. **Built:** the files and modules.
2. **Verified:** the exact commands and their output, plus Lab screenshots or recordings of the side-by-side comparisons.
3. **Not verified:** what remains unproven, and why.
4. **Decisions:** what you chose, the alternatives, and why.
5. **Balance:** the bot numbers against the targets, with distributions.
6. **Next:** the next gate.

Never write "everything works" without proof.

---

## 22. DO NOT

- Do not change the feel at the golden point: arrow, contact screen, flight, keeper.
- Do not let any rating auto-score or auto-miss. The thumb decides.
- Do not hide dependencies. Make them visible through the arrow cap, the ball size, the pressure ring, the commentary hints and the inspector.
- Do not let relationships change the ball's flight. They change chances only.
- Do not use `Math.random()` in logic.
- Do not compute dependencies per frame.
- Do not build the career, menus, shops, ranking or ads in this phase.
- Do not copy anything from New Star Soccer's presentation.
- Do not mark a gate done without tests and Lab proof.

---

## 23. FINAL DIRECTIVE

Phase 1 made a match people want to replay. This phase makes a match that **knows who you are**.

At 16 you face grown men. The arrow stops short, the ball on the contact screen is small, and before you have finished pulling, two defenders are already on you. Ten seasons later, in the same kind of moment, the arrow reaches the end, the ball is big and steady, and you have time to pick the top corner. The keeper is better too, though, because now you play against the best. **Getting better, earned with your own thumb and your own numbers, must be something you can see and feel.**

### YOUR FIRST ACTION

1. Read the repository and its documents, run `node --test` and `node smoke.cjs`, and write `GOLDEN.md` with every constant and its location.
2. Build G1: context → parameters with the golden fallback. Prove golden equality with tests.
3. Wire the owner's two examples first: the **arm and bar cap from Power and fatigue**, and **opponent → closing speed and keeper skill**. Show them side by side in Match Lab.
4. Then go through the gates in order without waiting for approval of every decision.

BUILD IT. TEST IT. PLAY IT. MEASURE IT. REPEAT.
