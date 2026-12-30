# Showfloor Sprint

*a 90-second booth kart GP*

A 90-second, booth-ready kart racer built for the Cloud9 x JetBrains
"Sky's The Limit" Hackathon (Category 3: Event Mini Game).

Designed for event booths: scan-and-play, an attract mode that races itself
until someone steps up, big UI readable from across the aisle, AI fill-in
rivals, a local leaderboard, and keyboard / gamepad / touch input. Play solo
against 5 AI, or grab a friend for **2-player same-screen split-screen**
against 4 AI. The whole game is one self-contained `index.html` — no
assets, no network, fully offline.

## How to play

Open `index.html` in any modern browser (double-click works; `file://` is
fine), or play the hosted demo (link TBD).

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
  fill-in, shared 90-second timer/countdown, per-side position/lap/speed
  HUD, results showing both players' finishing positions. 1P, attract
  mode, pause/restart/mute, touch and gamepad unchanged.
- **v0.2.1 submission pack (2026-12-28):** visual QA at four viewport sizes
  (1920×1080 / 1280×720 / 800×600 / mobile portrait; screenshots in
  `screenshots/`) — fixed split-screen popups being sliced by the divider,
  P1 speedometer hidden under the mute button, mobile title layout, and
  position popups now read "2ND!" instead of "P2!". Added
  `tests/race.test.cjs` (28 headless assertions simulating full 1P/2P
  races), full MIT `LICENSE`, Devpost copy draft
  (`submission/DEVPOST.md`), GitHub Pages deploy pack (`demo/`), offline
  zip, and recorded demo-video B-roll + script (`submission/video/`).
  `?demo&autopilot` lets the AI drive the player karts (judge/video demo).
- Planned next: public repo + hosted demo link, demo video upload, a first
  Junie iteration in a JetBrains IDE (small polish task queued in
  `AI_SHOWCASE.md`), final polish pass.

## Development

Built as a single dependency-free HTML file (canvas 2D, original code-drawn
art, blue/white expo palette, no third-party logos or assets).

JetBrains tooling: **TBD** — the plan is to do the remaining development and
polish in a JetBrains IDE (WebStorm) with Junie, and to document that
workflow honestly in `AI_SHOWCASE.md` once it has actually happened. The
v0.1 core and the v0.2 split-screen mode above predate that step (Junie is
installed but still blocked on account authentication) and do not claim it.

## License

MIT — see `LICENSE`.
