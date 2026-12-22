# LocalKit

[**Open LocalKit**](https://harshil734.github.io/privacy-first-toolkit/) · [How privacy works](https://harshil734.github.io/privacy-first-toolkit/#privacy) · [Browser tests](tests/browser.py)

Twelve everyday tools for documents, images and text. I built LocalKit so a person who needs to compress a PDF or remove a photo’s location data can do it without sending that file to a conversion service.

[![LocalKit showing PDF, image and utility tools](overview.png)](https://harshil734.github.io/privacy-first-toolkit/)

## Try it offline

1. Open the [live demo](https://harshil734.github.io/privacy-first-toolkit/) in a current browser. Wait for **Ready offline** at the bottom of the page.
2. Disconnect from the network and reload the page.
3. Open **Remove metadata**, select a sample JPEG and download a fresh PNG. Check that the output has no original camera or GPS tags. Anything visible in the photograph is still visible.
4. Try **Split PDF** with a three-page sample. Enter `3, 1-2` to move the last page to the front.

Use **/** to focus search, **Esc** to close a tool and the star to save a favorite on this device.

## Tools and tradeoffs

| Task | How it works |
| --- | --- |
| Compress PDF | Optimize the file structure to preserve text, or flatten pages at 120 or 85 dpi. Flattening removes selectable text, links and form behavior. Some files grow, so compare sizes and keep the original. |
| Merge, split or rotate PDFs | Reorder files, select page ranges or rotate specific pages. Work on unsigned, unlocked copies. Editing can invalidate signatures. |
| Images to PDF | Combine up to 30 images in a chosen order, with one image per page. |
| Compress, resize or convert images | Adjust JPEG quality, set a proportional width, or convert among PNG, JPEG and WebP. JPEG uses a white background for transparent pixels. |
| Remove metadata | Rebuild a PNG from decoded pixels. This does not redact visible information. |
| Generate passwords | Choose 12–64 characters and the character classes to include. The generator uses Web Crypto randomness and rejection sampling. |
| Create a QR code | Encode text or a URL as a downloadable PNG. Anyone scanning the code can read its contents. |
| CSV to JSON | Convert UTF-8 CSV with unique column names. Values stay strings so IDs such as `007` retain leading zeros. |

The input limit is 50 MB per operation, or 5 MB for CSV. PDF flattening is limited to 100 pages. Large images and complex documents may exceed a device’s memory. Review outputs before replacing original files.

## Data flow

- **Input** — The browser reads selected files through the File API. The app has no upload endpoint, account system, analytics scripts or remote conversion API.
- **Processing** — JavaScript, PDF.js, pdf-lib, Canvas, Papa Parse and the QR encoder run locally. Libraries and the Inter font ship with the site.
- **Output** — Generated files use temporary object URLs revoked when the tool closes or a result changes. Downloads and copied text remain under your control.
- **Storage** — Local storage holds theme and favorite IDs. A service worker caches an explicit list of app assets. The app does not save user documents or generated passwords in that cache.
- **Limits** — GitHub Pages serves the site and can receive ordinary request metadata. External links visit GitHub. Browser extensions, the clipboard and the device itself are outside the app’s control. This project has not undergone an independent security audit.

## Development

The static site lives in [docs](docs). Serve that folder over localhost or HTTPS. Opening the HTML directly from disk will not reliably load modules and the service worker.

To rebuild, use Node.js 22.13+ or a recent Node.js 24+ installation with npm.

```sh
npm ci --ignore-scripts --omit=optional
npm test
npm run build
python -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Edit [src](src) and commit the refreshed [docs](docs) alongside it. The [build script](build.mjs) copies static dependencies and hashes the asset list to version the offline cache.

## Verification

The [unit tests](tests/core.test.js) cover range validation, character rules, image size bounds and CSV mapping. The [Chromium suite](tests/browser.py) generates its own fixtures. It reads back exported PDFs, checks image dimensions and metadata, decodes a Unicode QR code and verifies that observed HTTP requests are same-site GETs without query parameters.

```sh
python -m pip install playwright Pillow pypdf zxing-cpp
python -m playwright install chromium
python tests/browser.py
python tests/browser.py https://harshil734.github.io/privacy-first-toolkit/
```

The first browser run intercepts requests from the local build. The second loads the deployed app, disables network access and runs the tools after reloading offline.

Built by [Harshil Shah](https://github.com/harshil734). [Library notices](docs/lib/NOTICE.txt) · [Additional notices](THIRD_PARTY.txt) · [Inter font license](docs/assets/OFL.txt)
