# AI Workflow Showcase

How JetBrains Junie was used to build Showfloor Sprint, logged from
actual sessions only.

## Build log

- 2026-12-27 — v0.1 playable core built: single-file offline kart racer
  (attract mode, 90-second races vs 5 AI, drift/boost, local leaderboard).
  JetBrains IDE/Junie usage for the next iterations: TBD.
- 2026-12-27 — Junie CLI 26.12.2 (build 4327.12) installed from the
  official JetBrains installer on the development VM and verified with
  `junie --version` / `junie --help`. A first headless run in this project
  stopped at authentication ("Cannot find authorization"): Junie needs a
  JetBrains account sign-in (or a Junie API key / BYOK provider key)
  before it can edit code. No Junie code changes have been made yet.
  Project guidelines for Junie were added at `.junie/AGENTS.md` so the
  first authenticated session starts with the booth constraints and the
  work queue. Next step: redeem/confirm the hackathon All Products Pack
  + AI Ultimate codes on the owner's JetBrains account, sign Junie in
  with that account, then run the first small iteration and log it here.
- 2026-12-27 — v0.2 split-screen added by yx/Muse (not Junie): 2-player
  same-screen mode (vertical split, per-player cameras, P1 WASD+Space vs
  P2 arrows+`.`, 4 AI fill-in, shared timer, both finishing positions on
  the results screen), verified headlessly (JS syntax check + stubbed-DOM
  simulation of full 1P and 2P races). Junie remains blocked on account
  authentication; no Junie code changes have been made yet.

- 2026-12-28 — Submission pack built by yx/Muse (not Junie): visual QA
  screenshots at four viewport sizes with fixes (split-screen popup slicing,
  HUD/mute overlap, mobile title), 28-assertion headless regression suite
  (`tests/race.test.cjs`), full MIT LICENSE, Devpost copy draft, Pages
  deploy pack, demo-video B-roll recorded via headless Chromium screencast
  plus script/storyboard. Junie status unchanged in this environment:
  installed and configured (`.junie/AGENTS.md`), authentication still
  pending here, no Junie-generated changes merged. The owner reports Junie
  is unlocked on their own computer; the first real Junie iteration still
  needs to run (there or via a token for this VM) and be logged here.

## Planned Junie iteration (once authenticated)

- Small, well-scoped polish task reserved for the first Junie session:
  add a confetti burst + winner spotlight on the results screen (canvas
  particles only, single-file/offline constraints in `.junie/AGENTS.md`
  apply), then log the session here with task, files changed and
  verification. Hosted demo + demo video prep follow after that.

- 2026-12-28 — First authenticated Junie iteration (Junie CLI 26.12.2,
  headless, project guidelines from `.junie/AGENTS.md`). Task given:
  "Add a settlement confetti celebration and champion highlight to the
  race results screen in index.html. Keep the existing visual style and
  single-file structure, do not break existing gameplay or the 28 tests
  in tests/race.test.cjs. After your change, run the tests. Only modify
  index.html." Junie edited `index.html` only (champion row highlight +
  champion tag on the standings table, brief canvas confetti burst with
  reduced-motion support), ran `node tests/race.test.cjs` (28 passed)
  and its own targeted checks (P2/AI champions, escaping, one champion
  tag, confetti lifecycle/reduced motion, reverse crossing cannot add
  laps). yx re-ran the suite after the merge: 28/28 pass.

- 2026-12-29 — Final-10-seconds cue added by yx/Muse (not Junie):
  Junie was attempted twice for this exact task and authenticated
  successfully both times, but stopped with "Could not reach the model
  service" before editing anything, so no Junie changes were merged and
  no credits claim is made for this round. yx implemented the same small
  change directly in `index.html`: a one-time "FINAL 10 SECONDS!" popup
  when the race clock first reaches 10 seconds, a short tick each whole
  second through the existing synth sfx (mute respected), on top of the
  existing urgent timer styling. `demo/index.html` was re-synced from
  `index.html` (it had lagged behind the 2026-12-28 Junie iteration).
  `node tests/race.test.cjs`: 28 passed, 0 failed.
