# Developer guide

## Architecture
The main page uses classic deferred scripts in dependency order. projects-data.js defines the catalogue and local demo base URL. project-index.js defines safe DOM helpers and the reveal observer. page-motion.js manages global motion state; gallery.js, story.js and project-dialog.js provide the UI. The WebGL renderer attempts GPU initialization; Canvas falls back if the webgl-ready class is absent. The portrait helper runs independently. The résumé loads its own layout and minimal scripts.

CSS cascade: base.css → motion.css → immersive.css → premium.css. The résumé loads base and résumé CSS. Keep theme tokens in base.css and avoid duplicate overrides. Static CSS and JS remain external to HTML.

## Adding a project
Edit js/projects-data.js. Each record uses:
```js
[title, category, artLabel, description, demoURL, screenshotFilename, accentColor]
```
Categories: Systems, Web, Games. Use null for an unavailable demo or screenshot. Project Akuma intentionally has no public demo. Relative demo paths resolve against this site's own base URL. Screenshots resolve under the local assets directory. Update project count, index denominator and featured indexes if the catalogue changes.

## Résumé
Edit resume/index.html and css/resume.css. Preserve verified dates, name and contact details. Do not invent credentials or experience. The page has a print stylesheet and browser print action. A local ROM monogram is shown if the local portrait is unavailable.

## Motion and accessibility
- motion-paused on the root disables decorative motion; OS reduced-motion preference overrides manual controls.
- WebGL and Canvas suspend animation offscreen, when the document is hidden or motion is paused.
- Native scrolling is retained; gallery supports touch and arrow keys, Home and End.
- Dialog uses native showModal(), Escape and focus restoration.
- Images are lazy-loaded; fallback art remains on errors.

## Workflow
1. Edit only this repository; use a feature branch.
2. Run node --check on each JS file and python tests/smoke.py with Playwright and Chromium. Override CHROMIUM_PATH if needed.
3. Validate actual deployed routing, WebGL and fallback, links, screenshots, résumé and responsiveness.
4. Update CHANGELOG.md and QA.md before releasing.
5. Never commit .env, access tokens or unapproved personal information.

The Motion shell uses no third-party JavaScript libraries; the copied hotel demo includes its compiled React runtime. Fonts use the system stack. The design is original and inspired by motion-oriented portfolios, not a clone of an Awwwards site.

This guide describes the V5 source published in this independent repository.

## V5.1 independent demos
The copied demos are in apps/ and games/. Preserve their respective code organization and dependencies. The hotel bundle is the original compiled React distribution with its return navigation adapted; it is not editable React source. The PSE Signal Lab uses netlify/functions/pse-history.mjs for optional EODHD sync and CSV/demo mode without an API key. Do not commit API keys. All portfolio images now load locally.
