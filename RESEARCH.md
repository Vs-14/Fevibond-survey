# Everyday Fixes · Jamshedpur pilot

## What we can borrow

I reviewed public questionnaires and data definitions. These are analogues for survey design. None estimates adhesive preferences in Jamshedpur or establishes that animation increases completion.

| Published example | What the source shows | Decision for this survey |
|---|---|---|
| [FiveThirtyEight and SurveyMonkey, Flying Etiquette](https://github.com/fivethirtyeight/data/tree/master/flying-etiquette-survey) | The questionnaire asks about travel frequency and the respondent's own reclining behaviour. It then varies concrete details like the number of seats and armrests. | Keep reported past use separate from hypothetical choices. Specify the material and the exact damage. Show no tool or successful repair. |
| [FiveThirtyEight, Candy Power Ranking](https://github.com/fivethirtyeight/data/tree/master/candy-power-ranking) | The data define win percentage over 269,000 matchups. A small decision can produce a measurable preference. | Borrow the quick tap, keep the ability to decline a repair. A forced duel between brands would hide the cobbler and inflate product demand. Matchups are not unique participants. |
| [Devographics, State of JS 2023](https://github.com/Devographics/surveys/blob/main/state_of_js/js2023/questions.yml) | Its tool questions distinguish never heard of, heard of, used and willingness to reuse. | Report awareness, trial, current use and next consideration separately. A respondent may know a brand and still delegate repair. |

## Fevibond report plan · v6

Separate completed consumer and retailer records by role. Keep partial records for attrition checks. Never combine earlier versions with this wave. Report the numerator, eligible base, missing answers and uncertainty for each result. Keep raw spellings alongside coded brands. Multi-select percentages can sum above 100%.

| Decision | Evidence and base | What to test next if the pattern holds |
|---|---|---|
| Who knows the brand but has never tried it? | R01/R02 unaided and F01 aided among consumers. F02, F06 and F09 among aware respondents as routed. Separate discovery from purchase. | If awareness is high and application knowledge low, trial a material-specific demo. |
| Where is Fevibond already useful? | L01–05 link last category job, materials, brand, reason and outcome among recent users. Compare F03 associations with F10 reported jobs among triers. F11–12 cover last Fevibond use. | Identify common jobs with low Fevibond use, then validate product suitability before proposing claims. |
| What drives loss after trial? | Compare F04 repeat frequency, F05 satisfaction, F13 problems and F14 reasons for lapse. Compare current and lapsed triers separately. | If pack drying recurs, investigate storage and resealing in interviews. |
| What happens at the counter? | B02–08 among recent purchasers. Cross-tab stationery and hardware with first-choice availability, advice, suggested and bought brands. Match B06 to B03 for reported substitutions. F15–17 capture separate brand-specific experiences. | Distinguish distribution gaps from recommendation gaps. Check T02–09 before proposing stocking or training pilots. |
| Which offer deserves a pilot? | P04 measures shortlist inclusion. Use the sole selection or P05 for top priority. Compare X01–04 by awareness, F07 purchase and F02 trial. | Compare sample, demonstration, price and pack interest among non-buyers. Stated interest cannot forecast sales. |
| Do the stories feel relevant? | Compare S1–3 choices, reasons, E01 enjoyment, replays and partial exits by occasion. | Investigate mismatches with L01–05. Brand questions precede stories, so these choices are prompted. |

## Pilot and fieldwork

- Recruit Jamshedpur residents and students across campus, neighbourhoods and stationery shops at varied times. Track recruitment site and time separately. Use D00 and D03 to identify overlapping groups. Report visiting respondents separately. Keep broad awareness and recent category-user bases distinct.
- Interview stationery retailers via the separate link. Treat their demand estimates as supplementary, never as sales records or additional consumers. Do not infer a particular shop influenced a particular respondent.
- Use a neutral URL and invitation. Review consent and guardian arrangements before including minors. Confirm retention, access and deletion of partial records. Avoid customer names. Check comprehension in the languages used for fieldwork.
- Time both short and long paths on phones. Check lastQuestion, ms_json and abandonment before claiming a duration. If fatigue is high, shorten repeated general purchase items first. Confirm queued submissions survive a restart, reconnect and land once per ID.
- Predefine a primary decision, target precision and meaningful subgroup bases before scaling. Show small cells as counts and avoid citywide extrapolation from intercept sampling. Validate any promising recommendation in a separate field pilot.
