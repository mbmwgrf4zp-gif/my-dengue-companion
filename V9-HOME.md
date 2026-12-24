# v9 Home (approved by the owner, 24 Dec 2026)

Owner's decisions: remove everything below Start assessment; shrink Start assessment to "Not sure? Guide me"; one "Bleeding or other problems" link (renamed so major bleeding is not hidden); fewer buttons and words. Colours and the vessel stay.

| | v8 | v9 |
|---|---|---|
| Things to tap (phone) | 34 | 14 |
| Words | 141 | 51 |
| Length | 2.3 screens | 1 screen |

- Shock pathways: Treat shock, then the type. Two taps, no scrolling.
- Bleeding, organ dysfunction, further fluid: Bleeding or other problems.
- Warning signs: Critical. Recovery assessment: Recovery.
- Calculators, reviews, Guided assessment, ICU assessment: Tools. CPG: More.
- Set weight appears on Home once a weight exists. Every shock dose page still asks for it first.
- Labels shortened: "Don't miss the turn"; "Risk: leakage and shock"; "Risk: too much fluid".
- `home-check.cjs` used to require all eight pathways on Home. It now requires each to be reachable from it. `dist/journey.js` changed for the labels and the Other problems page. Both fingerprints were updated.
