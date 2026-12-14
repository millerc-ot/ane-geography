# OT Geography — Part 1

Interactive lesson and quiz for **Old Testament Literature** at Cedarville University: the Fertile Crescent, the major nations and capitals, and the seas and rivers.

Students open it in a browser. Nothing is collected. Progress and best scores stay in `localStorage` on that device.

## Edit the lesson

All wording, places, coordinates, polygons, biblical names, and dates live in [`src/data/content.js`](src/data/content.js). The comment at the top explains how to add a place or a later unit (Israel’s regions, tribal territories, the Mediterranean world).

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes a static site to `dist/`. Asset URLs are relative, so the same build opens at a domain root or under `/ane-geography/`. `npm run verify` checks that every quiz place is present and sits on its polygon.

## GitHub Pages

The home for this lesson is a public repo `ane-geography` on the `millerc-ot` account, served at `https://millerc-ot.github.io/ane-geography/`. `.github/workflows/pages.yml` builds `dist/` and deploys it to GitHub Pages on every push to `main`. In the repo settings, Pages should use GitHub Actions as the source.

## Map

The base map is Web Mercator, 25°E–56°E, 39.6°N–24.92757°N. Phones load the 1080p image; screens 1200px and wider load the 4K image. Then & now fades in modern borders (labeled on wider screens).

Base map data: NASA Blue Marble, SRTM / AWS Terrain, HydroSHEDS, Natural Earth.
