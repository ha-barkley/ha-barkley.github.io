# ha-barkley.github.io

The website for [Barkley](https://github.com/SeriesOfTubez/ha-barkley), a security scanner for Home Assistant Marketplace integrations and cards. It has Barkley's docs, the Home Assistant Security Controls (HASC) with walk-throughs for developers, a report on the Marketplace in 2026, and the `disclosure.yaml` spec.

## Running it locally

Hugo runs from its official container image, pinned by version and digest, so nothing is installed on your machine. You need Docker.

```sh
tools/hugo.sh serve   # live preview at http://localhost:1313/
tools/hugo.sh build   # build the site into public/
```

The walk-throughs' show-and-hide rules are generated from `data/journeys/` when the stylesheet is built. The live preview doesn't rebuild them when you only edit those files, so restart it (or run a build) after adding a question or a `when`.

## How it's put together

- No theme and no JavaScript framework. The layouts are in `layouts/`, the one stylesheet is `assets/css/site.css`, and there are three small scripts in `assets/js/` (the screenshot viewer, the security pages' checkboxes, walk-throughs and side panel, and the "Copy as Markdown" button).
- Every page carries a Content-Security-Policy that allows only this site's own files, with no inline scripts or styles. `connect-src 'self'` lets the search box (`assets/js/search.js`) fetch the search index, which Hugo builds from the pages (`layouts/_partials/search/index.html`) and the script checks against its SRI hash. The one outside exception is GoatCounter, which counts page views. Production builds load its `count.js` (a pinned, unmodified copy in `assets/js/vendor/`), and `connect-src` lets it send each view to the address in `params.goatcounter` in `hugo.toml`. The `google….html` file in `static/` verifies the site for Google Search Console, so leave it in place.
- Fonts (Geist and Geist Mono) are served from `static/fonts/`, with their license.
- `content/docs/` is generated from `docs/` in Barkley's repository by `tools/import_docs.py`. Edit the docs there, not these files.
- Every page also has a Markdown copy (`index.md` beside its `index.html`), made from the page's HTML by Hugo's `transform.HTMLToMarkdown` in `layouts/_partials/md/`. `/llms.txt` lists them, and `/security/hasc.json` is the HASC catalog as data, with its version in `hugo.toml` (`params.hasc`). Each chart shortcode adds a plain table for the Markdown copy in a `<template class="md-only">`.
- The checklist, the catalog, the walk-throughs, the Markdown copies and `hasc.json` all read the controls through one partial, `layouts/_partials/hasc/controls.html`.
- The Marketplace report reads its numbers from `data/marketplace2026.json`, exported from the 2026 sweep by `tools/export_stats.py`. That file holds aggregates only.

## Publishing

Merging to main doesn't change the live site. A release tag on main does:

```sh
git tag -s v2026.11.27 -m "Site 2026-11-27" && git push origin v2026.11.27
```

The Publish workflow (`.github/workflows/publish.yml`) then:

1. refuses the tag if its commit isn't on main,
2. checks the report's numbers and builds the site in the same pinned Hugo container as `tools/hugo.sh`,
3. attests the build and records it as a GitHub release, with the built site attached,
4. deploys that same build to GitHub Pages.

To check a published build, download its `site-<tag>.tar` from the release and run `gh attestation verify site-<tag>.tar --repo ha-barkley/ha-barkley.github.io`.

## License

The text is under CC BY 4.0 and the code under MIT ([LICENSE](LICENSE)). The disclosure.yaml spec is under CC0 1.0, and Barkley's docs, the fonts and the GoatCounter script keep their own licenses. The Barkley name and logo aren't licensed for reuse. [LICENSE-content.md](LICENSE-content.md) says which folders are under which.
