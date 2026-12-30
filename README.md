# Showfloor Sprint

*a 90-second booth kart GP*

**▶ Play now: <https://lhgsjm.github.io/showfloor-sprint/>** · **▶ Watch the demo video: <https://youtu.be/6NdO1n4Q420>**

- **90 seconds** per race, most ground covered wins
- **1P vs 5 AI, or 2P same-screen split-screen vs 4 AI**
- **One self-contained `index.html`, fully offline** — no assets, no network
- Junie evidence: one real iteration, two failed attempts — see [`AI_SHOWCASE.md`](AI_SHOWCASE.md)

A 90-second, booth-ready kart racer built for the Cloud9 x JetBrains
"Sky's The Limit" Hackathon (Category 3: Event Mini Game).

Designed for event booths: walk-up-and-play, an attract mode that races itself
until someone steps up, big UI readable from across the aisle, AI-controlled
rivals, a local leaderboard, and keyboard / gamepad / touch input. Play solo
against 5 AI, or grab a friend for **2-player same-screen split-screen**
against 4 AI. The whole game is one self-contained `index.html` — no
assets, no network, fully offline.

## How to play

Play the hosted demo at
<https://lhgsjm.github.io/showfloor-sprint/>, or open `index.html` in any
modern browser (double-click works; `file://` is fine).

You have **90 seconds**. Whoever has covered the most ground when the clock
hits zero wins — laps, position and best lap are tracked live.

Pick a mode on the title screen: click **1 PLAYER** / **2 PLAYERS**, press
`1` / `2`, or press any other key / tap for 1 player. On the results screen,
`R` rematches in the same mode and `1` / `2` switch mode.

| Input | Action |
|---|---|
| `W A S D` / arrow keys (1P) | Drive |
| `Space` / `Shift` (hold while steering) | Drift — release after a long drift for a mini-boost |
| **2P Player 1** | `W A S D` drive, `Space` / `Shift` drift (left screen) |
| **2P Player 2** | Arrow keys drive, `.` (or `/`) drift (right screen) |
| `P` / `Esc` | Pause |
| `R` | Restart / rematch (same mode) |
| `M` | Mute |
| Gamepad | Left stick steers, triggers drive/brake, bumpers drift, Start pauses (2P: one pad per player) |
| Touch | On-screen buttons appear automatically (1P) |

Tips: cyan chevron pads are boost pads. The pale runoff apron and the expo
carpet are slow — stay on the asphalt. Barriers bounce.

## Status

- **v0.1 playable core (2026-12-27):** attract mode, countdown start,
  6-kart field (you + 5 AI), 90-second timer, lap/position tracking,
  boost pads, drifting, results screen, local top-5 leaderboard
  (`localStorage`), pause/restart, synth sound effects, responsive canvas.
- **v0.2 split-screen (2026-12-27):** 2-player same-screen mode — vertical
  split, one camera per player, P1 `WASD`+`Space` vs P2 arrows+`.`, 4 AI
  rivals, shared 90-second timer/countdown, per-side position/lap/speed
  HUD, results showing both players' finishing positions. 1P, attract
  mode, pause/restart/mute, touch and gamepad unchanged.
- **v0.2.1 submission pack (2026-12-28):** visual QA at four viewport sizes
  (1920×1080 / 1280×720 / 800×600 / mobile portrait) — fixed split-screen
  popups being sliced by the divider, P1 speedometer hidden under the mute
  button, mobile title layout, and position popups now read "2ND!" instead
  of "P2!". Added `tests/race.test.cjs` (28 headless assertions simulating
  full 1P/2P races), full MIT `LICENSE`, and a standalone demo build
  (`demo/`). `?demo&autopilot` lets the AI drive the player karts
  (judge/video demo).
- **Junie iteration (2026-12-28):** first authenticated Junie session
  (Junie CLI, headless) added the results-screen confetti celebration +
  champion highlight in `index.html`; Junie ran the suite itself and yx
  re-ran it after the merge — 28/28 pass. Full log in `AI_SHOWCASE.md`.
- **Final-10-seconds cue (2026-12-29):** "FINAL 10 SECONDS!" popup + tick
  each whole second, implemented directly by yx/Muse — Junie was
  attempted twice for this task, authenticated both times, but could not
  reach the model service and made no changes. 28/28 tests pass.

## Development

Built as a single dependency-free HTML file (canvas 2D, original code-drawn
art, blue/white expo palette, no third-party logos or assets).

JetBrains tooling: Junie CLI was used for one real iteration on
2026-12-28 (results-screen confetti + champion highlight, `index.html`
only, 28/28 tests). Junie was attempted twice on 2026-12-29; both attempts authenticated
but could not reach the model service and changed nothing; that round's
final-10-seconds cue was implemented directly by yx/Muse. The v0.1 core
and v0.2 split-screen mode predate Junie use and do not claim it. Full
session log in `AI_SHOWCASE.md`.

## License

MIT — see `LICENSE`.
