# Tool catalog implementation

Each line tracks one catalog item. A route indicates local implementation, not production release. Checkpoint 1 covers 33 of 141 catalog entries in 27 routes. pnpm test, lint and build passed. scripts/check-portfolio.mjs verified 137 pages and 21 assets. scripts/check-tool-pages.cjs exercised every example and reset on the production build at 375px in Chromium with reduced motion and keyboard controls. Extra checks covered a regex worker timeout, QR PNG round trip, SVG download and simulated permission denial. Physical camera and cross-browser tests remain.

Checkpoint 2 covers 56 catalog items across 50 routes. Production build, TypeScript, independent PDF parser checks and media unit tests passed. Verified 162 pages and 21 assets, 50 mobile examples and 23 downloads. Browser file fixtures covered invalid inputs, recovery, transparency, keyboard reordering, cancellation and request interception. Remaining media checks include signed/encrypted inputs, EXIF rotation and cross-browser coverage.

Checkpoint 3 covers 76 catalog items across 70 routes. Production build, test suite, 183 pages, 21 assets and 70 browser examples passed. Directory search was added after this build and checked in development at 375px with keyboard clearing and TypeScript. Run the full build and updated browser check again in the next batch.

Checkpoint 4 pushed to main at b3c5fad. 86 catalog items across 79 routes, 12 per page. Finance and loan export added. Production build, lint, tests, 200 pages and 21 assets passed. Browser checks verified 79 examples, category coverage, keyboard pagination, cross-page search and history. Next batch includes web, SEO and printable business tools.

Checkpoint 5 covers 106 items across 97 routes. Production build, lint, tests, 223 pages, 21 assets, 97 browser examples, invoice storage lifecycle, PDF print output and offline preview checks passed.

Checkpoint 6 pushed at 32415c4. 122 catalog items across 113 tool routes. Build, lint, tests, 241 pages, 21 assets and 113 examples passed after the Markdown decoder fix. Studio browser checks covered CSV chunking, ER validation, JavaScript output and timeout, HTML preview, countdown controls and speech API initiation. Physical speech playback, cross-browser and security review remain.

Checkpoint 7 covers 128 items across 119 tool routes. Six local security tools include certificate inspection, JWT verification, HMAC generation, password strength, checksums and keypair generation. The pixel processing helpers are not yet connected to a tool page.

## JSON and data

- [x] P0 JSON formatter/validator → /tools/json-formatter/
- [x] P0 JSON to CSV → /tools/json-to-csv/
- [x] P0 CSV to JSON → /tools/csv-to-json/
- [x] P0 JSON minifier → /tools/json-formatter/
- [x] P1 JSON diff → /tools/csv-viewer/
- [x] P1 JSON to YAML → /tools/tsv-converter/
- [x] P1 YAML to JSON → /tools/json-diff/
- [x] P1 XML formatter → /tools/json-schema/
- [x] P1 XML to JSON → /tools/json-to-yaml/
- [x] P1 CSV viewer → /tools/yaml-to-json/
- [x] P1 TSV converter → /tools/xml-formatter/
- [x] P2 JSON Schema generator → /tools/xml-to-json/
- [x] P2 SQL to JSON → /tools/sql-to-json/
- [x] P2 large dataset explorer → /tools/dataset-explorer/

## Encoding

- [x] P0 Base64 encode/decode → /tools/base64/
- [x] P0 URL encode/decode → /tools/url-encoder/
- [x] P0 UUID generator → /tools/uuid-generator/
- [x] P1 JWT decoder (not signature verification) → /tools/jwt-decoder/
- [x] P1 HTML entity encoder → /tools/html-entities/
- [x] P1 hex converter → /tools/hex-converter/
- [x] P1 Unicode converter → /tools/unicode-converter/
- [x] P1 URL parser → /tools/url-parser/
- [x] P1 query string builder → /tools/query-builder/
- [x] P2 certificate inspector → /tools/certificate-inspector/
- [x] P2 local JWT signature verifier → /tools/jwt-verifier/

## Coding

- [x] P0 Regex tester → /tools/regex-tester/
- [x] P0 text diff → /tools/text-diff/
- [x] P0 timestamp converter → /tools/timestamp-converter/
- [x] P0 cron expression explainer → /tools/cron-explainer/
- [x] P1 SQL formatter → /tools/sql-formatter/
- [x] P1 HTML formatter → /tools/html-formatter/
- [x] P1 CSS minifier → /tools/css-minifier/
- [x] P1 JS formatter → /tools/js-formatter/
- [x] P1 Markdown preview → /tools/markdown-preview/
- [x] P1 color converter → /tools/color-converter/
- [x] P1 CSS gradient generator → /tools/gradient-generator/
- [x] P1 box shadow generator → /tools/shadow-generator/
- [x] P1 HTTP status reference → /tools/http-status/
- [x] P1 .gitignore generator → /tools/gitignore-generator/
- [x] P2 OpenAPI viewer → /tools/openapi-viewer/
- [x] P2 mock JSON generator → /tools/mock-json/
- [x] P2 code playground with isolated sandbox → /tools/code-playground/
- [x] P2 ER diagram editor → /tools/er-diagram/

## Security

- [x] P0 SHA-256 hash generator → /tools/sha-hash/
- [x] P0 secure password generator → /tools/password-generator/
- [x] P1 SHA-512 → /tools/sha-hash/
- [x] P1 HMAC generator → /tools/hmac-generator/
- [x] P1 password strength estimator → /tools/password-strength/
- [x] P1 checksum verifier → /tools/checksum-verifier/
- [x] P2 local keypair generation with clear export warnings → /tools/keypair-generator/

## PDF

- [x] P0 Merge PDF → /tools/merge-pdf/
- [x] P0 split PDF → /tools/split-pdf/
- [x] P0 reorder PDF pages → /tools/reorder-pdf/
- [x] P0 rotate PDF → /tools/rotate-pdf/
- [x] P0 images to PDF → /tools/images-to-pdf/
- [x] P1 PDF to images → /tools/pdf-to-images/
- [x] P1 extract pages → /tools/extract-pdf-pages/
- [x] P1 delete pages → /tools/delete-pdf-pages/
- [x] P1 add page numbers → /tools/number-pdf/
- [x] P1 watermark PDF → /tools/watermark-pdf/
- [x] P1 basic PDF annotation/editor → /tools/annotate-pdf/
- [x] P2 PDF compression with quality options → /tools/compress-pdf/
- [ ] P2 OCR PDF
- [ ] P2 PDF to Word
- [ ] P2 Word to PDF
- [ ] P2 genuine redaction
- [ ] P2 digital signature workflows

## Images

- [x] P0 Resize image → /tools/resize-image/
- [x] P0 compress image → /tools/compress-image/
- [x] P0 PNG/JPEG/WebP converter → /tools/image-converter/
- [x] P0 crop image → /tools/crop-image/
- [x] P1 favicon generator → /tools/favicon-generator/
- [x] P1 image to Base64 → /tools/image-to-base64/
- [x] P1 remove EXIF → /tools/remove-exif/
- [x] P1 color picker → /tools/image-color-picker/
- [x] P1 aspect ratio calculator → /tools/aspect-ratio/
- [x] P1 collage maker → /tools/collage-maker/
- [x] P1 image watermark → /tools/image-watermark/
- [ ] P2 SVG sanitizer
- [ ] P2 background removal
- [x] P2 batch image processing → /tools/batch-images/
- [ ] P2 HEIC conversion

## Text

- [x] P0 Word counter → /tools/word-counter/
- [x] P0 character counter → /tools/word-counter/
- [x] P0 case converter → /tools/case-converter/
- [x] P0 remove duplicate lines → /tools/duplicate-lines/
- [x] P0 whitespace cleaner → /tools/whitespace-cleaner/
- [x] P1 text sorter → /tools/text-sorter/
- [x] P1 slug generator → /tools/slug-generator/
- [x] P1 line counter → /tools/word-counter/
- [x] P1 find and replace → /tools/find-replace/
- [x] P1 lorem ipsum → /tools/lorem-ipsum/
- [x] P1 reading time → /tools/word-counter/
- [x] P1 text to speech where supported → /tools/text-to-speech/
- [ ] P2 offline transcription
- [ ] P2 document comparison

## Everyday

- [x] P0 QR code generator → /tools/qr-generator/
- [x] P0 age calculator → /tools/age-calculator/
- [x] P0 date difference → /tools/date-difference/
- [x] P0 percentage calculator → /tools/percentage-calculator/
- [x] P0 unit converter → /tools/unit-converter/
- [x] P1 time zone converter → /tools/time-zone-converter/
- [x] P1 countdown → /tools/countdown/
- [x] P1 tip calculator → /tools/bill-splitter/
- [x] P1 discount calculator → /tools/discount-calculator/
- [x] P1 bill splitter → /tools/bill-splitter/
- [x] P1 random picker → /tools/random-picker/
- [x] P1 checklist printable → /tools/printable-checklist/
- [x] P1 calendar generator → /tools/calendar-generator/
- [ ] P2 offline document scanner
- [x] P2 QR scanner with explicit camera permission → /tools/qr-scanner/

## India finance

- [x] P0 GST calculator → /tools/gst-calculator/
- [x] P0 EMI calculator → /tools/emi-calculator/
- [x] P1 SIP projection → /tools/sip-calculator/
- [x] P1 FD calculator → /tools/fd-calculator/
- [x] P1 RD calculator → /tools/rd-calculator/
- [x] P1 salary breakup estimator → /tools/salary-breakup/
- [x] P1 simple/compound interest → /tools/interest-calculator/
- [x] P1 inflation calculator → /tools/inflation-calculator/
- [x] P2 tax estimator with verified tax year and rules → /tools/income-tax/
- [x] P2 loan amortization export → /tools/emi-calculator/

## Web and SEO

- [x] P0 Meta tag preview → /tools/meta-preview/
- [x] P0 robots.txt generator → /tools/robots-generator/
- [x] P0 UTM builder → /tools/utm-builder/
- [x] P1 sitemap generator from supplied URLs → /tools/sitemap-generator/
- [x] P1 Open Graph preview → /tools/open-graph/
- [x] P1 canonical checker for supplied HTML → /tools/canonical-checker/
- [x] P1 JSON-LD generator → /tools/json-ld-generator/
- [x] P1 redirect rule generator → /tools/redirect-generator/
- [ ] P2 public URL audit with SSRF protection
- [ ] P2 website performance audit with quota limits

## Business and productivity

- [x] P0 Invoice template generator → /tools/invoice-generator/
- [x] P0 printable notes → /tools/printable-notes/
- [x] P1 quotation generator → /tools/quotation-generator/
- [x] P1 timesheet calculator → /tools/timesheet/
- [x] P1 work hours calculator → /tools/timesheet/
- [x] P1 CSV expense tracker → /tools/expense-tracker/
- [x] P1 meeting agenda template → /tools/meeting-agenda/
- [x] P2 local-first invoice manager → /tools/invoice-generator/
- [x] P2 resume builder → /tools/resume-builder/
- [x] P2 document template editor → /tools/document-template/
