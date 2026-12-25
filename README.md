# Everyday Fixes – Fevibond research prototype (v1)

Mobile-first, single-page research flow using plain HTML/CSS/JavaScript. Includes consent, age and occupation screening, adhesive usage, unaided recall, Fevibond awareness branches, locally balanced A/B assignment, traditional and scenario-style modules, common closing questions, local backup, and optional Google Sheets submission.

## Run locally
Open `index.html` in a browser. For best testing, serve the folder with any static HTTP server (for example `python -m http.server 8000`) and open the local address on a phone or use browser device emulation.

## Deploy frontend to GitHub Pages
1. Create a GitHub repository and upload `index.html`, `styles.css`, and `app.js` to its root.
2. In repository Settings → Pages, deploy from the main branch and root folder.
3. Open the published URL on a phone and test the complete flow.

## Connect Google Sheets
1. Create a Google Sheet.
2. Open Extensions → Apps Script and paste the contents of `Code.gs`.
3. Replace `PASTE_GOOGLE_SHEET_ID_HERE` with the spreadsheet ID from its URL.
4. Deploy → New deployment → Web app. Execute as your account; choose access appropriate to your fieldwork and institutional requirements.
5. Copy the web app URL and set `CONFIG.SHEETS_ENDPOINT` in `app.js` to that URL.
6. Redeploy the Apps Script web app after code changes if required, then test with a non-sensitive dummy response.

The frontend sends a `text/plain` POST to avoid a preflight request. With `no-cors`, the browser cannot read the Apps Script response; therefore the UI cannot verify that Sheets accepted the record. A local JSON backup is retained on the device. During fieldwork, verify rows in the Sheet regularly. Do not treat the on-screen submission message as server-confirmed delivery.

## Important research / fieldwork notes
- The age bands include respondents under 18. Confirm the applicable parent/guardian consent has been obtained before allowing a minor to participate. The checkbox is a fieldwork attestation, not a substitute for your consent process.
- Jamshedpur residency is assumed to have been verified by the field researcher; there is no location question.
- Unaided brand recall appears before Fevibond is named in the survey questions.
- A/B assignment is currently random 1:1 in the participant browser. Occupation strata are recorded for analysis, but allocation is not balanced within strata. For a larger controlled experiment, use a shared/server-side allocator or a pre-generated allocation list so one fieldworker/device does not skew the groups.
- The gamified arm currently uses static scenario cards and emoji placeholders, not animations. Replace these visual placeholders later without changing question IDs or research variables.
- The app currently retains completed response backups in the browser's local storage. Clear/export test data before real fieldwork and consider a shared-device privacy procedure.
- This is a functional first prototype; validate wording, translations, branch logic, data quality and consent process with the project team before collecting real responses.


## Recent research-flow changes
- The survey now starts directly with the age question; no separate welcome/consent page is shown.
- Gender is included as an optional demographic question, including “Prefer not to say”.
- Under-18 participants are asked to confirm that required parent/guardian consent has already been obtained. A “No” response stops the survey. The fieldwork team must still obtain and document consent through its approved process.
- The participant ID is generated internally and included in the backend payload, but is not displayed on the participant-facing page.
- A logo-recognition task follows unaided recall and Fevibond awareness questions. It is designed to test claimed recognition against a product-category association question.

### Logo assets required before fieldwork
Add approved, consistently cropped logo/brand-mark image files under `assets/logos/` using these exact filenames: `fevibond.png`, `fevicol.png`, `fevikwik.png`, `m-seal.png`, `dr-fixit.png`, `fevicryl.png`, `araldite.png`, `loctite.png`, and `anabond.png`. Keep brand names and packaging text out of the image wherever possible if the goal is symbol/mark recognition. The current cards show placeholders until the images are supplied. Ensure you have permission to use the marks for this research.

For a stronger recognition measure, keep the logo order randomised in a later iteration, include plausible non-Pidilite distractor brands, and compare (1) claimed recognition, (2) correct product-category association, and (3) confidence. Do not interpret a participant selecting a logo alone as proof of product knowledge.

## Version 3 changes: scenario-based product choice
- The survey now starts directly with the age-group question. There is no consent screen or guardian-consent question in the respondent flow; fieldwork consent arrangements are handled separately by the research team.
- Age groups remain available, including below 13 and 13–17.
- Removed the hidden-logo recognition exercise.
- Added three product-choice scenarios: footwear repair, paper/cardboard sticking, and a small household-item repair.
- In the conventional arm, respondents see a direct text choice list. In the visual/gamified arm, they see selectable product tiles with product-image slots. This preserves a comparable underlying construct across arms.
- Add neutral scenario photos under `assets/scenarios/` and approved product packshots under `assets/products/`. See the README files in those folders for exact filenames. If a packshot is missing, a labelled visual tile is shown instead.
- Product-choice answers are saved with both the displayed choice and a stable product ID for analysis.
