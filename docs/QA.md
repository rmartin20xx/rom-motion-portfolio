# QA report — V5.0 local candidate

Prior local tests used Chromium headless with offline external requests and embedded CSS/JS because the sandbox blocked HTTP/file navigation. Distribution files remain separate. JavaScript syntax checked with Node.js.

| Test | Result |
|---|---|
| Desktop 1440 × 900 | Pass |
| Tablet 768 × 1024 | Pass |
| Smartphone 390 × 844 | Pass |
| No horizontal overflow on home/résumé | Pass |
| 12 project cards | Pass |
| Games filter / Snake search / empty result | Pass |
| Akuma has no public demo link | Pass |
| Project dialog / Escape close | Pass |
| Gallery next / Home key | Pass |
| Pause/resume | Pass |
| OS reduced motion | Pass |
| Canvas fallback | Pass |
| Résumé heading/print button | Pass |

## Remaining gates
- GPU WebGL initialization not verified; local browser used Canvas.
- External screenshots, portrait and demo URLs were blocked and remain unverified.
- Validate actual separate CSS/JS routing in the deployed site.
- Actual print pagination and physical touch-device behavior not verified.
- Independent Netlify deployment and deployed routing validation pending.
- Smoke tests do not constitute full accessibility certification, penetration testing or Lighthouse audit.

These results describe the local V5 package, not a published website.

## V5.1 migration verification
- Seven screenshot blobs, the résumé portrait and hotel favicon copied with matching original blob SHA values.
- Seven demo entry points and their identified CSS/JS dependencies migrated, including the hotel bundle and PSE Netlify function.
- Main page and résumé use local portrait paths. Project catalogue resolves local assets and relative demos against the current site. Classic portfolio links removed.
- V5.0 local test results above do not constitute a fresh V5.1 browser test. Run the smoke tests and check all seven demos, especially the hotel bundle and PSE sync, on the new deployment. External project demos remain external. No live test or Netlify deployment is claimed for this migration.
