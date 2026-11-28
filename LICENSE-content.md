# Licenses

This repository holds the website at https://ha-barkley.github.io. Its parts are under different licenses.

## Text: CC BY 4.0

The site's text, images and data are under the [Creative Commons Attribution 4.0 International license](https://creativecommons.org/licenses/by/4.0/) ([legal code](https://creativecommons.org/licenses/by/4.0/legalcode)). That covers the home page, HASC (the security controls, walk-throughs, checklist and `/security/hasc.json`), the Home Assistant Marketplace in 2026 report and its data, and the screenshots. You can copy, change and republish them for any purpose, commercial or not, as long as you give credit and link to the license.

To give credit, name "HASC" or the page's title, link to the page on https://ha-barkley.github.io, and say if you changed it. For example: "Based on HASC-CI-4 from https://ha-barkley.github.io/security/, changed to fit our project."

In this repository that means `content/` (except the two folders below), `data/` and `assets/images/` (except `assets/images/docs/` and the logo).

## Code: MIT

The code that builds the site is under the [MIT license](LICENSE). That covers `layouts/`, `assets/css/`, `assets/js/` (except the GoatCounter script below), `tools/`, `.github/` and `hugo.toml`.

## Exceptions

- **The Barkley name and logo** (`assets/images/logo.png`, which the site also uses as its icon) aren't covered by either license. All rights are reserved, so please don't use them for your own project or in a way that suggests it's Barkley.
- **The disclosure.yaml spec** (`content/disclosure/` and `static/disclosure/`, including the schema and the example file) is dedicated to the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). You don't need to give credit.
- **Barkley's docs** (`content/docs/` and `assets/images/docs/`) are imported from [Barkley's repository](https://github.com/SeriesOfTubez/ha-barkley) and are under its MIT license.
- **The Geist and Geist Mono fonts** (`static/fonts/`) are under the SIL Open Font License 1.1, in `static/fonts/LICENSE-OFL.txt`.
- **GoatCounter's script** (`assets/js/vendor/goatcounter-count.js`) is under the ISC license, as its first lines say.
