# Everyday Fixes: Fevibond study (v4)

## Setup
1. Replace `app.js`. Keep your `index.html` and `styles.css`.
2. Paste `Code.gs` into Apps Script, set the Sheet ID, deploy as a new web app version (access: Anyone).
3. Put the web app URL in `CONFIG.SHEETS_ENDPOINT`.
4. Add `assets/products/fevibond.jpg`, or the pack question (K01) is skipped.
5. Test on a phone and confirm the screen says "submitted" and a row appears in `Data_v4`.

## Measures and terms
| Measure | Source | Definition / base |
|---|---|---|
| Top-of-mind awareness | R01 | Fevibond named first, unaided; all respondents |
| Unaided (spontaneous) awareness | R01 + R02 | Named without prompting; all respondents |
| Aided awareness | F01 | Selected from list; measured after scenarios showed brand names |
| Brand used most often | U04 | Category users |
| Stated choice by usage occasion | S1–S3 | Not actual purchase |
| Application association | F03 | Aided-aware |
| Trial (ever used) | F02 | Aided-aware |
| Past-12-month (current) / lapsed user | F02 | Aided-aware |
| Repeat usage (2+ times in 12 months) | F04 | Current users |
| Ever purchased | F07 | Aided-aware |
| Consideration (top two boxes) | F08 | Aided-aware |
| Pack recognition | K01 | Branded pack, so not proof of unaided knowledge |

Code R01, R02 and U04 by hand, merging spellings (Favibond, फेविबॉन्ड).

## A/B test
Only S1–S3 differ: A is a text list, B is a picture with tap tiles. Compare choices (S1–S3), reasons, `ms_json` time and drop-off (`lastQuestion` where `status` is partial). Questions after the scenarios may carry over the effect.
