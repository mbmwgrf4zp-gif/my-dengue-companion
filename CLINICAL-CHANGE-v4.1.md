# v4.1 display changes to a protected file (owner decisions, 23 Dec 2026)

File: `dist/questions.js`. Functions: `vitals44()`, the result renderer for `dInitial`, and the `baseline` text constant (same wording, split in two).

| Reading | Warning style | Plain style | Source |
|---|---|---|---|
| Urine | below 0.5 mL/kg/h, labelled low | 0.5 and above | CPG PDF pp. 53, 66 |
| Pulse pressure | below 20 mmHg | 20 and above | CPG PDF p. 21 |
| Shock index | pulse rate above SBP | 1 and below | CPG observation chart, PDF p. 135 |

Untreated decompensated shock: the bolus comes first; the bloods follow under "Send before the bolus if this causes no delay". Copied handover text is unchanged.
No dose, calculation, branch or medication content changed. Across 802 compared states, only these notes and the `dInitial` page differ from v4.0.
Status: awaiting owner sign-off. `clinical-baseline.sha256.json` is deliberately not updated, so the publishing check fails until then.
