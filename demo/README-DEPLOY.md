# Online demo — deploy pack (not yet pushed; repo account TBD)

Contents of this folder = GitHub Pages root:
- `index.html` — the whole game, single file, zero external references
  (verified: no http/src/href/@import in the file; runs from file:// offline)
- `og-image.png` — social preview (2P split-screen shot)
- `.nojekyll` — serve as-is

## Deploy (once repo account is decided, ~5 minutes)
1. Create public repo (suggested name: `showfloor-sprint`), push the project
   root (index.html, LICENSE, README.md, AI_SHOWCASE.md, tests/, screenshots/,
   .junie/). Keep incremental commits — do not squash.
2. Repo Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
   (If the repo root is the project root, this demo/ folder is not needed —
   root index.html is identical. demo/ exists so Pages can also be served
   from a subfolder-only repo if preferred.)
3. Wait for the Pages URL, open it in a clean browser, play one 1P and one
   2P race, check `?demo&players=2` deep link.
4. Paste the URL into submission/DEVPOST.md "Try it out" and README.md.

Offline fallback for judges/booth: submission/showfloor-sprint-offline.zip
(index.html + LICENSE + README) — unzip, double-click index.html.
