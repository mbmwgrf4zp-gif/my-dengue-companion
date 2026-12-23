# For owner review

Item 1 was resolved in v4.1. Item 4 was resolved in v4.1 for decompensated shock only. See `CLINICAL-CHANGE-v4.1.md`. Items 2 and 3 are unchanged.

1. **Neutral readings look like warnings.** `vitals44()` in `questions.js` puts every pulse pressure, shock index and urine value in a `.note`, so normal values also get the amber caution style. Separating normal from abnormal would need thresholds in a protected file.
2. **Outdated wording.** The urine calculator says "Select the urine denominator in the floating header" (`app.js`). There has been no floating header since v3; the control is the weight button at the top.
3. **"Other problem" has no confirmation.** The button in `findings()` calls `restart()` directly and clears the assessment. v3.2 hid it with CSS and v4 still does. "Start new assessment" on Home asks first.
4. **The dose follows a long paragraph.** For untreated shock, the investigations list comes before the volume. I kept the order because some regimens have conditions in that paragraph. You may want the text split into "before giving" and "in parallel".
