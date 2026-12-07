# Nokia Noise Arena — deployment

The public/index.html file is a standalone local demo when opened from disk. Hosted mode uses the included Netlify Function and Netlify Blobs site-scoped storage. No Supabase or API keys are required. The app is an unofficial classroom brand concept.

## Deploy from Windows
1. Install Node.js 22 LTS from nodejs.org, extract the ZIP, and open PowerShell in the extracted folder (where package.json is).
2. Run `npm install`.
3. Run `npx netlify-cli login` and authorize your Netlify account in the browser.
4. Run `npx netlify-cli deploy --build --prod`. When prompted, create a new site or link an existing one. Use the resulting production HTTPS URL. Alternatively import this entire folder as a Git repository into Netlify, with its included netlify.toml configuration. Do not use static drag-and-drop hosting: it will omit the backend.
5. Use a fresh room code for testing, e.g. `/?room=test-01`. Submit from two phones and confirm both appear in Live Rankings. Check your Netlify usage allowance before the event.
6. Use a different fresh room code for the real event, e.g. `/?room=nokia-class-01`. Create a QR code from this URL using the browser. Project the same URL with `&view=live` appended, or click Live Rankings in the nav.

## Behavior and limitations
Three equal-weight answers (0–4 each); server independently computes score out of 100. Competition ranking shares ranks on ties. All entries are displayed; podium shows first three entries (ties ordered by submission time). Rankings poll every four seconds; actual latency depends on network. Each record is stored separately to avoid lost simultaneous submissions. This is a lightweight public classroom activity, not a secured competition. Names/aliases, score and the three answer bands are publicly readable by room URL/API, and room codes are filters, not authentication. No login, rate limiting or robust duplicate prevention. Do not collect sensitive information. Remove entries after the event via Netlify Blobs dashboard/CLI. Local demo results never sync to the live site. No deployment, actual dependency install, browser or multi-device load test has been performed here; syntax checks only. 