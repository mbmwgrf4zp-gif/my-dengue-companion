# v4.2 weight before fluid (owner decisions, 23 Dec 2026)

| Situation | Behaviour |
|---|---|
| Shock, any page with a dose | Weight step first. "Treat now, skip weight" shows mL/kg in one tap. The skip covers that page only. |
| B2, not in shock | The regimen rate stays hidden until a fluid weight is valid. Estimates accepted. Copied handover follows the same rule. |
| Weight without height | No volume. Above BMI 27.5 the IBW coefficient is also needed. |
| Estimated weight | Default until "Weight and height were measured" is ticked. Editing weight or height clears the tick. Shown beside result volumes, quota, urine, blood and drug calculations, the weight button and the handover. |

Protected file changed: `dist/questions.js` (`regimen`, `fluidDoseDisplay44`, `fluidWeightFields44`, `fluidWeightEdit44`, `copyResult44`; new `estimated44`, `measuredEdit44`). The weight step itself is in `dist/workspace.js`.
No formula, dose, cap, threshold or pathway changed. Of 802 compared states, only the B2 dose pages without a weight differ, apart from the new labels.
Limits: a weight typed directly into the PRBC box or as a drug override is not tracked separately. Guideline text and stage choices still name the B2 rates.
Status: awaiting owner sign-off. The questions.js fingerprint is deliberately not updated.
