# Test report, v4.0 redesign

Environment: Node v22.24.0, Playwright with Chromium, Linux. Synthetic data only. Run on the exact files in this package.

## node build-offline.cjs
```
Generated shell b31e14e2fa4f7942 48 assets; PDF 17861161 bytes
```
## node run-checks.cjs (exit 0)
```

> node verify-clinical-baseline.cjs
Protected baseline matches: 23 files (clinical source, guideline and existing tests).

> node --check dist/app.js

> node --check dist/bedside.js

> node --check dist/blood.js

> node --check dist/footer.js

> node --check dist/guides.js

> node --check dist/icu.js

> node --check dist/learn-content.js

> node --check dist/meds.js

> node --check dist/offline.js

> node --check dist/questions.js

> node --check dist/quick.js

> node --check dist/review.js

> node --check dist/round.js

> node --check dist/shell.js

> node --check dist/sky.js

> node --check dist/sources.js

> node --check dist/sw.js

> node --check dist/v3.js

> node --check dist/walk.js

> node --check dist/workspace.js

> node home-check.cjs
Home: eight one-tap pathways; all three session states; CPG, monitoring and five persistent navigation entries verified.

> node learn-check.cjs
19 lessons, 59 teaching sections, 19 cases; all references and assets verified.

> node offline-check.cjs
Offline manifest, hashes, install assets, missing-PDF fallback, full PDF and range reads passed (48 assets)

> node clinical-safety44-check.cjs
P0/P1 targeted checks passed, including 64 numeric boundary cases and stage/measurement/guard checks

> node med-check.cjs
46 medication cards and organ states, five pump round trips, limits and invalid inputs passed

> node review-check.cjs
14 tools, four schedules and 24 cases passed

> node round-check.cjs
1620 summaries, all scenarios, fluid choices, trajectory and return navigation passed

> node safety-check.cjs
Weights 80
HCT 434
Fluid contexts, HCT units, TG, BP and discharge checks passed

> node bedside-check.cjs
Concrete-result & deterioration checks passed
45 oral bInitial bReview bStep cInitial cMonitor cBetter cContinue occult cPending noBase mixed uncertain cColloid dInitial dMonitor dBetter dContinue dPending bIncrease bLow uncertainSigns major bloodReview cardiac neuro liver urine hlh metabolic muscle infection resp fluidReview variation challenge eeot plr indication overload recovering reviewRecovery febrile critical phaseUnknown {
  '0': 26013,
  '1': 5654,
  '2': 2636,
  '3': 375,
  '4': 137,
  '5': 500,
  '6': 47,
  '7': 11,
  '8': 34326
} 69699
Blood checks passed
58 23
All integrity, syntax and nine regression checks passed.
```
## node ux/ux-check.cjs <original dist> (exit 0)
```
PASS layout 320x640, 38 screens 
PASS layout 360x740, 38 screens 
PASS layout 390x844, 38 screens 
PASS layout 683x384, 38 screens 
PASS layout 768x1024, 38 screens 
PASS layout 1024x768, 38 screens 
PASS layout 1366x768, 38 screens 
PASS layout 1920x1080, 38 screens 
PASS workstation rail: every entry opens one pane and keeps the rail live · 18 entries, both directions
PASS keyboard: skip link, arrows, Enter, Escape, search shortcut, focus return 
PASS mobile bedside path: weight, dose, calculator, resume, reassess, new patient 
PASS patient pane mirrors entered values and never keeps them after reload · Adjusted 72.4 kg
PASS HCT conflict hides treatment and links back to the warning 
PASS paediatric guard holds in the medication index 
PASS Learn: 19 lessons, search, filters, cases, 21 guides, return from guide 
PASS trajectory: labelled illustrative, pauses, and starts paused with reduced motion 
PASS no request leaves the app during a full session 
PASS clinical text identical to the original build · 802 states, 36 result pages, 46 medication cards
PASS PWA: installs, works offline, waits politely when updating from the original · 1 shell cache kept
PASS no script errors anywhere 
All UX checks passed
```
Each layout check covers 38 screens: horizontal overflow, text contrast (WCAG AA), minimum text size and, below 1024 px, touch targets of at least 38 px and control names. A deliberately weakened grey was confirmed to fail the contrast check.

The clinical comparison runs the original and new builds through the same answers and three patient set-ups and compares the full text of every question, result, reference, calculator form and medication card. It reached 36 distinct result pages by random and systematic paths, not every possible answer combination.

Failures during development, now fixed: rail overwritten by the protected tool navigation; start-up error; 2 px overflow at 320 px; page released late after Escape.
