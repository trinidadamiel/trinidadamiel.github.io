# Aim Trinidad: Growth & GTM Portfolio

Single-page static portfolio hosted on GitHub Pages at `https://trinidadamiel.github.io`.

## What is inside

- `index.html`: Single-column portfolio covering Live Builds (Alltus County Account Briefs and GTM Engine external links), Selected Work (Kameleoon, Muck Rack, Vanta, Jobber), Connect pills, and an in-page detail sheet (`<dialog>`).
- `styles.css`: Deep Pine (`#111915`) and Persimmon (`#DF7B4A`) dark palette with Newsreader and DM Sans typography.
- `app.js`: Small ES module handling the morphing detail sheet (View Transitions with WAAPI FLIP fallback), magnetic Connect pills, and one-click email copy.
- `assets/favicon.svg` and `assets/share.jpg`: Site icon and 1200x630 Open Graph preview image.
- `DESIGN.md`: Documented tokens, typography scale, spacing rhythm, components, and motion rules.
- `.nojekyll`: Serves static HTML, CSS, and JS directly on GitHub Pages with no build step.

## Local preview

Run a local static server from the repository root:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
