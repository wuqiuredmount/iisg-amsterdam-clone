# IISG Amsterdam — Website Clone & Marx–Engels Archive

A complete static clone of the English website of the **International Institute of Social History (IISG)**, Amsterdam,
combined with a browsable edition of the **Marx–Engels Archive (ARCH00860)**.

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

## Source, attribution and rights

- Website content and catalogue data: **International Institute of Social History (Amsterdam)**,
  captured from `iisg.amsterdam` and `access.iisg.amsterdam` (IIIF Presentation API) in December 2026.
- Scans: *Collection International Institute of Social History (Amsterdam)*. Rights in the original documents
  and in the scans remain with the IISH and the respective rights holders.
- This repository is an independent preservation and research copy. It is not affiliated with or endorsed by the
  IISH. Please cite the IISH when using the material. Rights holders who wish material to be corrected or removed
  can open an issue in this repository.

## Technical notes

- The site is a static mirror: internal links were rewritten to relative paths; the search forms in the clone
  point to the live IISG website.
- All images referenced by the site are served from this repository; large originals that used to be linked
  online were fetched and downscaled to a maximum of 2000 px.
- The archive browser reads the WebP page images from the `scans` branch through
  `raw.githubusercontent.com`, and links the original ZIPs from Releases.
- No backend is required. Page images are lazy-loaded; the viewer supports keyboard navigation
  (← / →, Home / End, + / −, F for full screen).
