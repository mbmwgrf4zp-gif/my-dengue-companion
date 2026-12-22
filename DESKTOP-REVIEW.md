# Desktop workstation review, v3.2.0

This is a desktop-focused presentation branch. It does not change the clinical algorithms, dose calculations, safety guards or session storage.
- At 1024px and above, navigation moves to a left rail. Home uses a two-column workspace with assessment, illustrative trajectory, pathways and monitoring.
- Questions retain one question per screen; wider choices retain row-major answer order.
- Quick tools and results use more screen width where useful. The learning index uses a two-panel search/category and content layout; lessons pair reading with practice.
- Below the desktop breakpoint, existing mobile styles and learning content order are preserved; the new wrapper elements use display:contents.
- Desktop browser reviewed at 1363 x 936: home, assessment entry/close/resume, Quick Tools, HCT calculator, Learn index, lesson and quiz feedback/progress. Physical mobile device testing remains outstanding.

Do not merge or deploy to the public site without owner approval.

Preview cache follow-up: install now fetches the release assets fresh and rejects a stale HTML shell before activation; offline tests cover both coherent and mismatched shells. Active clinical sessions remain protected from forced activation.
