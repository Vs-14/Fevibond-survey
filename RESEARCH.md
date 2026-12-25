# Everyday Fixes · Jamshedpur pilot

## What we can borrow

I reviewed public questionnaires and data definitions. These are analogues for survey design. None estimates adhesive preferences in Jamshedpur or establishes that animation increases completion.

| Published example | What the source shows | Decision for this survey |
|---|---|---|
| [FiveThirtyEight and SurveyMonkey, Flying Etiquette](https://github.com/fivethirtyeight/data/tree/master/flying-etiquette-survey) | The questionnaire asks about travel frequency and the respondent's own reclining behaviour. It then varies concrete details like the number of seats and armrests. | Keep reported past use separate from hypothetical choices. Specify the material and the exact damage. Show no tool or successful repair. |
| [FiveThirtyEight, Candy Power Ranking](https://github.com/fivethirtyeight/data/tree/master/candy-power-ranking) | The data define win percentage over 269,000 matchups. A small decision can produce a measurable preference. | Borrow the quick tap, keep the ability to decline a repair. A forced duel between brands would hide the cobbler and inflate product demand. Matchups are not unique participants. |
| [Devographics, State of JS 2023](https://github.com/Devographics/surveys/blob/main/state_of_js/js2023/questions.yml) | Its tool questions distinguish never heard of, heard of, used and willingness to reuse. | Report awareness, trial, current use and next consideration separately. A respondent may know a brand and still delegate repair. |

## What changed and why

- The same welcome and chapter progress appear in both arms. Respondents can replay a story, answer immediately or use reduced motion. No speed bonus, correct answer, popularity count or brand reward. These could change the choice being measured.
- R01/R02 precede all brand lists. F01 and the Fevibond module now precede the stories, as in the brief. This protects baseline awareness and consideration but can raise Fevibond salience in later choices, especially among aware respondents. F08 cannot measure an animation effect in this order. Do not pool v4 and v5.
- S1 asks about a loose sole, S2 paper on cardboard, S3 peeling rexine. All offer the same five brands. S1 and S3 add professional help, replacement and leaving it alone. S2 adds tape and staples or pins. All allow another product and uncertainty. The options measure associations, not technical suitability.
- Ask why immediately after a choice, except for uncertainty. The initial five slots always contain brands. Before locking the instrument, test whether people read past them. If they overlook alternatives, randomise the brand and alternative blocks in both arms and record the order.
- K01 is branded. Someone reporting use after missing F01 is a possible recognition mismatch. Verify with a follow-up about their last use before calling them an unaware user. Missing pack data cannot establish non-use.

## Pilot before recruitment

1. Test with a small mix of students, tradespeople, household buyers and people who delegate repairs. Ask each to describe the damage and choices in their own words. Check local meanings of rexine, sole and adhesive. Prepare and independently review Hindi wording if needed. Avoid interviewer hints.
2. Use a neutral invitation and URL. Agree on consent, guardian arrangements for minors, retention, access and deletion of partial data before collection. Use a fresh response on shared devices. Test airplane mode, retry and one row per participant in a separate Sheet.
3. Time both routes on participants' phones. Treat 5–8 minutes as a target. Check for skipped text, repeated requests for help and whether respondents saw all options. If long, remove low-value items before speeding up the scenes.
4. Choose the primary endpoint before launch. Suggested measure is completion among participants reaching S1 by assigned arm, including reduced-motion users. Also report all starts, losses before S1, and the last displayed question for partial records. Allow time for outstanding retries.
5. Compare completion as a percentage-point difference with a confidence interval. Show E01 distributions and missingness, median scenario times including playback, replay counts, uncertainty and choice shares by story. Treat three decisions from one person as related. Do not interpret longer time alone as enjoyment. The test estimates the combined effect of animation and tiles. To isolate motion later, compare identical tiles with static versus animated art.
6. Use pilot completion and the smallest worthwhile improvement to size the main study. Balance recruitment across locations and time slots. Report intercept results as a sample, without claiming citywide market share.
