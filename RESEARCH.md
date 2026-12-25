# Fevibond · Decision and reporting plan

## What is established

The supplied Pidilite live-project brief asks where consumers discover and use the brand, what drives purchase, and why alternatives win. It identifies a gap outside established hardware and repair use. The agreed scope is Fevibond only. The brief supplies objectives, not historical conversion rates or an approved questionnaire.

| Evidence reviewed | Implication and limit |
|---|---|
| [World Bank DIME, Development Research in Practice, ch. 4](https://github.com/worldbank/dime-data-handbook/blob/main/chapters/4-acquisition.Rmd) | Plan indicators first, pilot content and programmed routes separately, filter irrelevant answers and check consistency. Apply this in the tables below and the pilot protocol. |
| [FiveThirtyEight / SurveyMonkey flying survey](https://github.com/fivethirtyeight/data/tree/master/flying-etiquette-survey) | Prior behaviour and concrete situation questions can coexist. Keep actual use, actual shopping and hypothetical substitution distinct. An analogy from another category. |
| [Devographics 2023 instrument](https://github.com/Devographics/surveys/blob/main/state_of_js/js2023/questions.yml) | Separate awareness, experience and future interest. No transfer of its population estimates to adhesive consumers. |
| [Independent analysis labelled IKEA customer satisfaction](https://github.com/PaolaDamore/IKEA_CustomerSatisfaction_Analysis/blob/main/IKEA_AnalysisR) | The analysis distinguishes store staff and access from product experience. Our retail and use modules likewise have different bases. This is third-party work, without verified corporate sponsorship. |
| [Public PidiliteSurvey repository](https://github.com/ShashwatBajpai12/PidiliteSurvey) | The dashboard offers language choices. No verifiable historical consumer questionnaire, sampling plan or results were found there. It was excluded as a methodological precedent. |

Direct requests to Pidilite and Henkel sites were blocked in this environment. No previous official Fevibond, Dendrite or Loctite questionnaire was authenticated. These are design recommendations. No competitor share, performance or local availability is assumed.

## Read the evidence in this order

1. **Experience before prompting.** D00/D01 give sample context. R01/R02 precede any brand list. U01 and L01–08 describe the most recent personal use in 12 months. B01 identifies whether the attempted purchase was for that job or another occasion. Never silently join unrelated purchases and uses.
2. **Aided exposure.** F01 is the first named list. Animated stories come next. Their order is shuffled, but everyone receives all three. Detailed Fevibond questions follow them. F03 associations and F08 consideration are post-exposure. Do not report them as spontaneous awareness or forecast sales from them.
3. **Separate outcomes.** Use, purchase, buying for someone else and recognising a brand are different. Never infer purchase from use. T questions belong to a different interview and denominator. The playful end title is derived from the top attribute only. Never treat it or the guide personas as a validated segmentation.

## Recommended report exhibits

Show numerator, eligible base, missing, unsure and location mix with every result. Use one completed response per person. Report partial participation separately when tracking is eventually enabled. Retain response text and coded variables separately.

| Exhibit and question | Construction | Decision and caveat |
|---|---|---|
| 1. Awareness and trial | Among eligible consumers, code R01 first mention, R01 or R02 any mention, F01 recognition, F02 past-year or older use. Cross-tab recognition × use including discordance. F04 2+ among past-year users with known frequency. | Low awareness alongside high reported reuse suggests a discovery pilot. Repeat users can be a selected group. F09 first exposure cannot measure advertising return. |
| 2. Last job matrix | Among U01 yes, rows L01 × L06, columns coded L03. Overlay L02 materials, L07 chooser, L08 alternatives, L04 deciding reason and L05 outcome. Report failed bonds separately from too soon and unknown. | Prioritise common tasks with a recurrent pain and a credible product fit. This is distribution of last jobs, not market volume. |
| 3. Lost sales | B01 attempts with B00 yes and B06 coded Fevibond. Cross availability B05 with B09 retained, bought another brand, other solution, left, unsure. For a planned purchase retained, B06 is the actual brand unless blank, then use B03. Code other outcomes from B03. Keep stockout and in-stock losses separate. | Stockouts plus external replacements suggest a distribution check. If the shopper later went elsewhere, the first store lost a transaction but the brand may not have lost a sale. |
| 4. Staff influence | For physical outlets B02, compare B07 self-reported advice, B08 suggested and actual product. Split B00 planned versus unplanned. Examine B10 driver separately. | Test seller education if advice repeatedly coincides with loss. Customers seeking advice differ from others, so avoid causal claims. |
| 5. Brand experience | For F19 yes, reuse L01, L02 and L04. Otherwise use F10–12 among triers. Cross F05 satisfaction with F04 frequency where relevant. Separate F14 no new need from active switching, then code X02 replacements. | A lapsed user without a new task needs a different intervention from someone who changed products. General glue frustration F13 must never be attributed to Fevibond alone. |
| 6. Story choices | For each S1–S3 report first methods among everyone shown the story, then product shares among glue choosers only. Include uncertainty and self-supplied products. S04 identifies the most recent familiar task and S05 its decision criterion. S1s/S2s/S3s measure hypothetical stockout reactions for the first listed product selected only. | Three decisions from the same person are correlated. Shelf lists vary, so compare within task. Earlier stories may prime later ones. No causal animation effect can be inferred. |
| 7. Product and pack opportunities | Compare X04 trial information, F06 barriers, F18 confidence and C01 needs by experience. P04 is a shortlist, P05 or the single P04 answer is the winner. Compare with L04 revealed by self-report. B04 is a price band and B11 a stated size. | Validate smaller packs or demonstrations in a field trial. Keep grams and ml separate. No exact unit price or price elasticity from these fields. |
| 8. Retail triangulation | T01 shop type, T02–06 availability, requests and stockouts. T07 and T11–15 reconstruct a recent customer encounter including advice T13, reason T08, outcome T14 and actual purchase T15. T09 is a general fallback. T10 asks what might support selling. | Compare testimony with shelf observations. A shopkeeper is one informant, never a count of individual customers. Do not link unrelated shop and consumer records. |

## Coding rules to freeze before analysis

- Keep original strings. Normalise spaces, spelling and transliteration. Look for Fevibond variants, but never silently merge Fevicol or Fevikwik. Mark ambiguous “Fevi” as unresolved. Have two people independently code a common initial set, reconcile disagreements and version the dictionary.
- Maintain separate fields for brand, variant, product type and confirmed local owner. Code Fevibond, other Pidilite product, external brand, unknown owner, loose or unlabelled glue, non-glue solution, delegation, no action. Verify local distribution and rights for each variant before classifying. “Another adhesive” is not automatically an external competitor.
- Preserve blanks, explicit none, unsure, not applicable and skipped by logic separately. Blank recall may mean refusal or no recall. Show the blank rate. Multi-select totals may exceed 100%.
- Flag reported Fevibond use without F01 recognition, unaided mention without recognition, recent brand use despite U01 no, and contradictory intended and bought names. Review rather than erasing the original answers. Check sampled shop mix and interviewer clustering before interpreting small differences.
- For every recommendation show the supporting observation, an alternative explanation, and the smallest follow-up that could distinguish them. Put both positive and negative findings in the deck.
