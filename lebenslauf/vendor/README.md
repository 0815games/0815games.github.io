# Vendored PDF.js

This static, no-build application bundles only the PDF.js browser core and worker needed to extract selectable text from local PDFs.

- Package: `pdfjs-dist` 5.4.296
- License: Apache-2.0 (`LICENSE-PDFJS.txt`)
- Source: https://github.com/mozilla/pdf.js

The PDF and worker files are the upstream minified ESM distribution. They run locally in the browser; no resume file is sent to PDF.js, a CDN, or a server.