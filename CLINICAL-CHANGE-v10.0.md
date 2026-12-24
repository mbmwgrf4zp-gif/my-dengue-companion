# v10.0 Weight first: for sign-off

Status: approved by the owner, 24 Dec 2026. No protected clinical file changed. All values pass through the weight handlers approved in v4.2 and v4.3; `dist/gate.js` calculates nothing.

Owner's decisions: the app opens on a weight screen; no way past without a weight for a patient; asks weight and height, more only if needed; shown on opening and for each new patient; a drip bag that fills as you type.

What it does
- Weight is compulsory. One-tap estimates (45, 50, 60, 70, 80, 90 kg) keep it fast. **The list of estimates is ours, not the CPG's.**
- Height is asked, with estimates (150 to 180 cm). It can be left out; a dose page then asks for it and keeps "Treat now, skip weight".
- Male or female appears only when BMI is above 27.5 (adjusted weight).
- Pregnancy: the type of weight must be chosen, as in v4.3.
- Everything is Estimated until "were measured" is ticked.
- Treat shock is on the screen and works as soon as a weight is in.
- Below 35 kg or above 150 kg it asks for a second look: "18 kg is unusual for an adult. Check it before you continue." **Limits ours.**
- Weight and height swapped, or height in metres, is stopped.
- The bag's level is decoration. It is not a volume and shows no mL.

"No patient, just looking" opens the app with no weight and clears anything half-typed, so nobody has to invent a number to read a lesson or check a drug. Dose pages still ask for a weight before giving a volume.
