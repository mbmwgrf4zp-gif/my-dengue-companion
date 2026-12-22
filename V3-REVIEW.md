# MY Dengue Companion v3.0.1 development preview

Clinical baseline: v0.44, commit 764a9574f4c7f427ee8017d178b88ee8064e549c.
Original design branch: v3. The owner approved merging the design into main on 22 Dec 2026.

## Scope
- Ruby, burgundy, rose and coral visual system with solid surfaces and tactile controls.
- Original locally bundled artwork and a learning-only mosquito character.
- Prioritised assessment, tools, bedside review and CPG access; retained animated disease trajectory and its full-screen explorer.
- Separate visual learning hub linking to existing source-backed guides, with return navigation.
- Kept core questions, clinical formulas, clinical safety guards, drug and blood calculations, CPG PDF and patient-session storage unchanged.
- Updated PWA asset hashes and service worker cache manifest.

## Verification
All seven baseline regression suites passed after changes: bedside, clinical safety 44, medication, offline, review, round, and safety. Browser walkthrough verified the home, questionnaire, major bleeding result, fluid calculator, learning hub, visual guide and guide return. Verified final cached shell/asset version after closing the old client.
The redesign remains an adult ICU clinical preview, not independent clinical validation or sign-off. Target device testing on physical phones remains needed.

## v3.0.1 colour refinement
The primary brand palette is red, with burgundy navigation, rose tactile controls, warm cream reading surfaces, and a muted plum learning accent. Explicit amber clinical warnings remain distinct from brand colour. The trajectory series retain their existing distinct colours.
