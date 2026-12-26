# Fevibond · English field pilot (v7)

- [Consumer preview](https://vs-14.github.io/Fevibond-survey/) keeps choices in memory only. Run `python tests/opening.py` for this route.
- [Previous full consumer pilot](https://vs-14.github.io/Fevibond-survey/?preview=full)
- [Store interview](https://vs-14.github.io/Fevibond-survey/?role=retailer)
- [Interactive guide](https://vs-14.github.io/Fevibond-survey/paths.html)
- [Research plan and evidence](RESEARCH.md) and [field checklist](PILOT.md)

This is a prototype. Hindi and field tracking are deferred. Answers stay in the browser with the endpoint blank. New response replaces the current preview. Use a neutral URL before measuring recall. Do not share the guide with participants before interviewing.

## Development

Run `python -m http.server 8080` from the repository root. Serve the static files together. There is no bundler. `survey.js` defines all questions, conditional rules and grouped fields. The survey randomises story order once per response. The guide fixes order to make comparisons repeatable. No A/B groups.

After changing survey.js, art.js or guide/template.html run `python guide/build.py` to refresh the portable paths.html. Run `node tests/rules.js`, then `python tests/mobile.py` and `python tests/paths.py` with the server running, Python Playwright and Chromium at /usr/bin/chromium.

Keep v7 separate from v6. The same IDs can have changed meanings. The existing Apps Script is dormant with its placeholder ID and an empty client endpoint. Data collection needs separate review, a restricted-access data store, consent procedures, retry tests and a deployment decision.

## Engagement games

The five-second shoe and photo activities are for engagement only. Keep strokes, coverage, completion, skips and game results out of research records and backend submissions. The preview draws each trail temporarily and discards it on leaving the activity. Each activity is offered at most once per run.
