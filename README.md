# MY Dengue Companion

Adult ICU dengue reference and calculators based on the Malaysian CPG, Management of Dengue in Adults (4th ed., 2026). Version 1.0: check every result against the guideline. Static HTML, CSS and JavaScript with no dependencies. Weight, height, sex, pregnancy and high-risk conditions stay on the device for up to 24 hours; other patient values clear on reload.

## Run locally
    python3 -m http.server 4173 --directory dist

## Change something
1. Edit files in `dist/`. Read `AGENTS.md` first. Files listed in `clinical-baseline.sha256.json` are protected.
2. `node build-offline.cjs` to refresh the offline version.
3. `node run-checks.cjs`. For browser checks: `node ux/ux-check.cjs` (needs Playwright).

## Publish
In the repository, open Settings, then Pages, and set Source to "GitHub Actions". Every push to `main` then runs the checks and publishes `dist/` only if they pass.

## Folders
- `dist/` the site
- `ux/` browser checks
- `claude-site/` build for the Claude-hosted copy, which cannot use service workers, browser dialogs or the PDF viewer
- `V4-REDESIGN.md`, `TEST-REPORT.md`, `PROPOSED-CLINICAL-REVIEW.md` design notes, results and open clinical questions

Guideline © Malaysian Health Technology Assessment Section (MaHTAS), Ministry of Health Malaysia. Reproduced unchanged for clinical reference. No endorsement implied.
