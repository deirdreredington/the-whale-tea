# The Bouquet Studio

Pick your flowers. Create your masterpiece.

An original interactive floral atelier with 20 flower species/groups, 103 cultivated flower color variations, three greenery options and eight illustrated vases. All original SVG assets are included locally. No paid service, external font, tracking, backend or API key is needed.

## Create a bouquet

Choose a bloom in the searchable garden, select one of its natural palette options, and click to add it. Duplicate flowers freely. Drag to move; use the editor for size, rotation, color, duplication, front/back layers and removal. Arrow keys move a selected flower (Shift for bigger steps). Undo/redo, reset, vase selection and Surprise Me all modify the actual arrangement. At most 100 stems and 100 undo actions are retained.

Lower stems are drawn toward the vase and masked behind its front surface. Illustrations are artistic interpretations, not botanical identification diagrams. Color options represent cultivated forms; the flower cards distinguish them from the named botanical reference.

Save my bouquet downloads an original 1800 × 1700 PNG and adds a copy to the session gallery. Give it a name first. Saved designs can be reopened or downloaded again. The gallery keeps the latest 12 saved bouquets in memory and clears on refresh/close; downloaded PNGs remain yours.

## Local development

Any static server works. For example, run `python3 -m http.server 4173 --bind 127.0.0.1` in this folder, then visit http://127.0.0.1:4173/. Use HTTP rather than opening index.html as a file, because the app uses JavaScript modules.

Node.js 24 is used only to regenerate artwork and run tests:

```sh
node --test tests/*.test.mjs
node scripts.mjs
```

The static production website is copied into dist/. No dependencies need installing. All site URLs are relative and work under the repository's GitHub Pages subpath.

## Add flowers and vases

- flowers.js: species, palette, variants, vase choices, original SVG flower-head functions.
- art.js: stem curves, vase back/front geometry, self-contained arrangement SVG and export.
- model.js: pure arrangement edits, bounds, random composition and undo/redo.
- facts.js: verified botanical references with direct source URLs. Null/unverified fields are omitted from cards.
- app.js: UI, pointer/keyboard interaction, library filters, PNG export and session gallery.
- style.css and index.html: responsive boutique presentation and semantic controls.

Add a species and palette to flowers.js, its renderer to flowerHead(), and a verified facts record to facts.js. Run scripts.mjs to generate its SVG variations. Add vases to the data and front/back geometry in art.js.

## Botanical sources and visual credits

All illustrations are original SVG artwork created for this project. No third-party stock photographs or copyrighted image assets are used.

Individual flower cards and the Credits dialog link to verified Royal Horticultural Society profiles. Facts are paraphrased. Unverified symbolism, native ranges and flowering details are deliberately omitted. Garden flowering periods follow the source's UK/temperate Northern Hemisphere or protected growing conditions and are not promises of florist availability. Named cultivars have no wild native range. Moth orchid and lily palette options include cultivated forms beyond the specific white reference species described in their cards.

The Missouri Botanical Garden Plant Finder was investigated as requested, but source retrieval was unavailable during research; no unverified claims from search snippets were adopted. The app credits the RHS pages actually used and offers the requested botanical search references.

## Tests and deployment

14 Node tests cover collection/variation counts, local SVG/source coverage, multiple instances, invalid colors, dragging bounds, rotation/size edits, layer order, removal, undo/redo, redo invalidation, random composition, export escaping, vase geometry and relative assets. SVG assets are also parsed as XML during local QA. Browser testing separately checks the actual UI, PNG output, touch-friendly layout and console errors.

The GitHub Actions Pages workflow runs tests, builds the static directory, enables/configures Pages, and publishes dist/. Target repository: https://github.com/deirdreredington/Flower-Bouquet . The expected Pages address is https://deirdreredington.github.io/Flower-Bouquet/ ; a successful workflow and a live browser check are required before claiming deployment is verified.
