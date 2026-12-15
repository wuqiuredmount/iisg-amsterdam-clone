# IISG Amsterdam — Website Clone & Marx–Engels Archive

A complete static clone of the English website of the **International Institute of Social History (IISG)**, Amsterdam,
combined with a browsable edition of the **Marx–Engels Archive (ARCH00860)**.

This is an **independent, non-commercial research and preservation copy**, not affiliated with or endorsed by the IISH.
Website texts are reproduced under CC BY-NC 4.0; images and scans remain subject to third-party rights. See
[Rights, licence and takedown](#rights-licence-and-takedown).

- Live site: <https://wuqiuredmount.github.io/iisg-amsterdam-clone/>
- Archive browser: <https://wuqiuredmount.github.io/iisg-amsterdam-clone/archive/>
- Repository: <https://github.com/wuqiuredmount/iisg-amsterdam-clone>

## What is included

| Part | Contents |
| --- | --- |
| IISG website clone | 828 English pages (`/en`, `/news`, `/data`, `/hsn`, …) with 1,643 local assets (CSS, JS, images, fonts, PDFs) |
| Marx–Engels Archive browser | 2,656 inventory items, 17 series, 52,646 pages, full-text title search and series filters |
| Web reading edition | 52,646 page images (1200 px WebP) on the `scans` branch |
| Original scans | Per-item ZIP files with the original JPEG scans, attached to GitHub Releases (≈29.8 GB) |

## Viewing

- Online: open the GitHub Pages site above. No installation is required.
- Locally: clone the repository and serve the root folder over HTTP, for example:

```bash
git clone https://github.com/wuqiuredmount/iisg-amsterdam-clone.git
cd iisg-amsterdam-clone
python -m http.server 8080
# then open http://localhost:8080/
```

The archive browser fetches JSON metadata, so opening `index.html` directly from the file system (`file://`) will not work.

## Archive structure

- `archive/` — catalogue browser and page viewer (static HTML/CSS/JS).
- `archive/data/items.json` — all 2,656 inventory items (slug, German title, series, page counts, catalogue link).
- `archive/data/pages/<slug>.json` — page file names, page labels and pixel dimensions for each item.
- `archive/data/thumbs/<slug>.webp` — first-page thumbnail for each item.
- `scans` branch — the 1200 px WebP reading edition, one folder per inventory item at the branch root.
- Releases — one ZIP per inventory item containing the original JPEG scans (`001.jpg`, `002.jpg`, …) plus a
  `metadata.json` with title, series, attribution and the catalogue link.

Series: A, B, C, D, E, F, G, H, J, K, L, M, O, P, Q, R, S (17 series in total).

## Completeness and known gaps

- **52,646 scans** across **2,656 inventory items** are included in full.
- **N 79** (*The Labour Standard*, 1878–1881, 3 pages) could not be retrieved: the source archive returns HTTP 401
  for its images, so this single item is omitted.
- The clone covers the **English** site. Dutch (`/nl`) pages and links to external domains (e.g. `pure.knaw.nl`,
  `esshc.iisg.amsterdam`) remain online links.
- A few large documents (PDFs) and third-party embeds (Issuu, VPRO, Google Maps) remain links to the live sites.
- The EN / 中文 interface switch uses machine translation for navigation and body text; German titles of archival
  items are kept unchanged.

## Rights, licence and takedown

This repository is an **independent, non-commercial research and preservation copy**. It is **not affiliated with,
approved by or endorsed by the International Institute of Social History (IISH)**. No advertising, sales or paywalls.
See the full notice at <https://wuqiuredmount.github.io/iisg-amsterdam-clone/archive/rights.html>.

**Website texts — CC BY-NC 4.0.** Texts copied from `iisg.amsterdam` remain © the IISH and are reproduced under the
[Creative Commons Attribution-NonCommercial 4.0](https://creativecommons.org/licenses/by-nc/4.0/) licence, as stated on
the [IISH License page](https://iisg.amsterdam/en/license). Attribution to the IISH is given throughout, every page keeps
its original canonical URL and displays a source link, and the copy is non-commercial. Audiovisual material and
scholarly publications are excluded from the IISH CC licence and remain subject to copyright law.

**Metadata — CC0 1.0.** Catalogue descriptions published by the IISH are used under the
[CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) dedication.

**Images and scans — no licence granted.** Photographs, posters and the digitised Marx–Engels Archive scans are
collection materials. The IISH states in its [Use of collections](https://iisg.amsterdam/en/collections/use-collections)
notice that it usually does **not** hold the copyright and cannot grant or refuse permission. Reproductions are made
available for **research, teaching and private study**; publication or any other dissemination requires you to identify
and clear rights with the copyright holders. Nothing in this repository grants a licence to these materials or claims
ownership over them. The documents of the Marx–Engels Archive are historical papers that are generally in the public
domain, but digitisation/reproduction rights may exist in some jurisdictions.

**Required citation:** `[Name of collection], International Institute of Social History (Amsterdam)`, for example
`Marx-Engels Archive (ARCH00860), International Institute of Social History (Amsterdam)`.

**Takedown.** Rights holders, authors, the IISH or depicted persons who object to the inclusion of material can open an
issue at <https://github.com/wuqiuredmount/iisg-amsterdam-clone/issues> or contact the repository owner via GitHub. The
material will be removed or corrected promptly, without requiring a reason; if a whole collection is affected, the
corresponding pages and downloads will be disabled.

**Disclaimer.** The copy is provided “as is”, without warranties of accuracy, completeness or availability, and is not
legal advice. You are responsible for clearing rights before any publication or other reuse.

## Technical notes

- The site is a static mirror: internal links were rewritten to relative paths; the search forms in the clone
  point to the live IISG website.
- All images referenced by the site are served from this repository; large originals that used to be linked
  online were fetched and downscaled to a maximum of 2000 px.
- The archive browser reads the WebP page images from the `scans` branch through
  `raw.githubusercontent.com`, and links the original ZIPs from Releases.
- No backend is required. Page images are lazy-loaded; the viewer supports keyboard navigation
  (← / →, Home / End, + / −, F for full screen).
- The commercially licensed Apercu webfont of the original site is not redistributed; the copy uses a system font
  stack. Roboto Slab (Apache 2.0) and Font Awesome Free (SIL OFL 1.1 / MIT) are included under their own licences;
  see `THIRD_PARTY_LICENSES.md`.
