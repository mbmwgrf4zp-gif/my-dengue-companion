# MY Dengue Companion development rules

## Scope and governance
- Owner: ICU doctor; this is an adult clinical preview based on Malaysian CPG Management of Dengue in Adults, 4th ed. (2026). All clinical content is subject to independent owner review before release.
- This assignment is solely a UI/UX redesign. Use a separate local `claude-redesign` branch. Do not push, deploy, merge or change a public live site. No hosting project ID, Git remote or credentials should be created or requested.
- Read START_HERE.md and CLAUDE_PROMPT.md in the parent directory. Audit the current flow first. Keep every workflow and safety guard accessible in the redesign.

## Protected files and content
- Clinical algorithms, inputs, thresholds, units, risk classification, branching, dose and infusion calculations, fluid context, denominator selection/caps, transfusion logic and medication content are fixed. Protected files are explicitly fingerprinted in clinical-baseline.sha256.json. Do not alter that file or the checker to hide a change.
- The clinical scripts include some UI rendering. Prefer a CSS/layout wrapper approach rather than editing them. If presentation-only edits in mixed files are unavoidable, record every changed function, provide a narrowly scoped diff, demonstrate clinical equivalence and request owner approval. An integrity failure is not a passing test. Do not silently rewrite clinical rules or CPG summaries.
- Preserve the original PDF, attribution, all source badges and links, source page numbering and learning content. Distinguish illustrative charts from measured patient data. Do not add a new clinical recommendation or remove a clinical warning.
- Clinical safety must win over visual minimalism. Keep a specific, actionable next step with the appropriate context, calculated amount and unit when the existing code supports it. Never replace the result with generic prose or another unnecessary tap. Do not remove guard/uncertainty states, caveats, reassessment prompts or weight context.
- Preserve original clinical regression tests unmodified. Add new UX tests separately. Run all checks and report failures, limitations and device coverage, never claim clinical certification.
- Use fictitious test cases only, with no personal identifiers. Retain session-local behaviour; do not add data persistence, analytics or external transfers. One exception, approved by the owner on 24 Dec 2026: lesson progress only, in the browser entry `dengue-learn`. A second exception, approved by the owner on 25 Dec 2026: weight, height, sex, pregnancy setting and measured or estimated, in `dengue-patient`, for 24 hours from entry, cleared by New patient, and used only after the doctor confirms it is the same patient. No other patient data. A third exception, approved by the owner on 25 Dec 2026: one note that the first-use guide has been seen, in `dengue-guide`, with nothing about any patient. No new dependencies without explicit owner review.

## Interface design
- Red-family palette, not Apple Health; clear distinction between brand red and emergency status. Keep original app identity. Use accessible contrast, large enough tap targets, predictable keyboard/focus behaviour, reduced motion and non-colour-only alerts.
- Desktop is a clinical workstation, not a stretched phone. Mobile is focussed and efficient; keep an obvious assessment start/resume, direct pathways, tools, Meds, Learn, CPG and review/monitoring actions. A correct path must not require an extra tap.
- Avoid redundant boxes, filler text and excessive menus. Prefer purposeful grouping, directly visible actions and readable figures. Keep the trajectory and the complete Learn content.
- Preserve all IDs/event hookups used by the existing application and tests unless a deliberate presentation-only change is documented and tested. Test long labels, zoom, heights, widths and scrolling. Do not assume desktop-only breakpoints work on a phone.

## Build and verification
- Static HTML/CSS/JS; no package installation. Start a local HTTP server serving dist (see START_HERE.md).
- Baseline: node run-checks.cjs. After changing any deployed asset: node build-offline.cjs; node run-checks.cjs. This regenerates the offline shell hash and script references. Never hand-edit generated sw.js instead of changing the generator.
- Test online first, then offline/reopen, update from an earlier shell, app resume and new patient reset (only synthetic cases). Keep cached CPG handling and don't force an in-progress older client to update. The only exception, approved by the owner on 26 Dec 2026: the user taps Update now in More and agrees to the restart.
- Manually exercise the eight home clinical pathways, weight selector, initial questionnaire, review and next-action screen, HCT change, fluid context/B2, blood, medications, HLH, rounds, Learn search/filter, practice, trajectory and CPG. Test narrow mobile, tablet, laptop, standard desktop and wide desktop. Record actual viewport/device and untested conditions.
- Return complete source plus a patch, annotated summary, exact test log, desktop/mobile screenshots, and any clinical change proposals separately. No production deployment until the owner gives separate approval. Standing approval, 26 Dec 2026: an update that passes every check and is not expected to break anything may be released without asking. Changes to a dose, threshold or clinical advice are still put to the owner first.

- Cik Aedes, owner's decision of 26 Dec 2026: she writes no dose of her own, but shows the Meds text for a drug the user names, worked out for the weight shown (`directdose.js`). Alarms still come first. Dexamethasone stays guarded. Her button is in every page header.
