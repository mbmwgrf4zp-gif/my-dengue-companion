# v4.0 redesign (branch `claude-redesign`)

Baseline: unmodified v3.2 handover, committed on `main`. Presentation only. All 23 protected files match their baseline hashes; the baseline file and existing tests are untouched. Not deployed.

## Problems found in v3.2
1. Desktop showed phone-width cards floating on photographs. Navigation disappeared inside every tool, question and result.
2. Home asked the user to press "Start assessment" beside a photo, then listed pathways that are themselves the first question.
3. The weight-based volume, the most actionable line on a result, was set in ordinary body text.
4. Red meant brand, selection, "Unknown" and urgency at once. The disabled Continue button was blue.
5. Tools were one long list of 30+ similar tiles. Learn, medications and guideline were modal boxes over the page.
6. Starting an assessment could switch a workstation browser to full screen.
7. Nine stylesheets overrode each other, with an additional inline block.

## Decisions
| Area | Change |
|---|---|
| Home | "What are you managing?" Shock pathways first, then the rest, using the questionnaire's own labels and algorithm numbers. Calculators are one tap from home on a phone. |
| Result | Regimen and calculated volume in one burgundy block. Every condition that preceded it still precedes it, in the same order. |
| Colour | Crimson is brand and action. Amber and yellow with a sign are warnings. Grey is unanswered. Source badge colours kept. |
| Desktop, 1024 px and up | Permanent rail with every tool. Medications, Learn, reviews, guideline and trajectory open beside it, not over it. |
| Desktop, 1280 px and up | "This patient" pane: weights in use, answers so far, entered readings. It only reads existing session values. |
| Medications | Alphabetical index of all 46 entries beside the card. Keeps the under-18 guard. |
| Guideline | Section links open the PDF page beside the index if the browser can show PDFs; otherwise they open as before. |
| Learn | Lessons, visual guides, case questions and trajectory as separate views; list and reader side by side on desktop. |
| Trajectory | Drawn as a ward chart with phase bands. Labelled "Not this patient's data". Pause and reduced motion kept. |
| Keyboard | Arrows move between answers, Enter confirms, Escape closes a pane, / opens search. Number keys were rejected: a mistyped reading could change the pathway. |
| HCT conflict | A link beside the HCT inputs says treatment is hidden and jumps to the warning. |
| Full screen | Automatic full screen is disabled at 1024 px and wider. |

## Files
New: `dist/app.css` (the only stylesheet), `dist/workspace.js`, `ux/ux-check.cjs`.
Changed: `dist/index.html`, `dist/shell.js`, `dist/v3.js`, `dist/sky.js`. Generated: `dist/sw.js`.
Removed: `bedside.css`, `brand.css`, `desktop.css`, `footer.css`, `meds.css`, `photos.css`, `shell.css`, `sky.css`, `v3.css`.

## Limits
- Tested in Chromium only, with emulated sizes. Not tested on a physical phone, in Safari or Firefox, with a screen reader, or with a real on-screen keyboard.
- 200% zoom was tested as the equivalent viewport (683 x 384), not with the browser's zoom control.
- The PDF pane was checked in Chromium. Other browsers may differ.
- No clinician has used it. This is not clinical validation.
