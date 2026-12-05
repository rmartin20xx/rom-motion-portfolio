# ROM Motion Portfolio — V5.0 Final Candidate

An independent, Awwwards-inspired portfolio for Richard Oliver Martin, IT specialist and systems analyst. The original `rovm.netlify.app` site and repository remain separate.

## Features of the prepared V5 package
- Cinematic introduction, CSS 3D graphics, native WebGL particle sculpture and Canvas 2D fallback.
- Scroll-linked storytelling, keyboard-accessible featured carousel, 12 searchable projects and modal project briefs.
- Dedicated responsive résumé with print / PDF action.
- Pause control, reduced-motion preference, touch and keyboard support.
- Static HTML, CSS and JavaScript, with comments and separate files by responsibility.

## Publication status
This repository has been created and project documentation is being published. The complete V5 website source is still in the prepared ZIP package and must be uploaded before deployment. Do not deploy this documentation-only state. Local smoke tests were completed on the prepared package; live verification remains pending.

## Expected project structure
```text
index.html
resume/index.html
css/
  base.css
  motion.css
  immersive.css
  premium.css
  resume.css
js/
  projects-data.js
  project-index.js
  page-motion.js
  gallery.js
  webgl.js
  story.js
  project-dialog.js
  canvas-fallback.js
  enhancements.js
  resume.js
assets/README.md
docs/
  DEVELOPER.md
  DEPLOYMENT.md
  QA.md
tests/smoke.py
CHANGELOG.md
netlify.toml
.gitignore
```

## Local setup (after full source upload)
Open index.html in a modern browser or serve the root with `python -m http.server 8000`. The résumé is at resume/index.html. Some screenshots, demos and the portrait reference the existing public portfolio.

## Documentation
- [Developer guide](docs/DEVELOPER.md)
- [Deployment guide](docs/DEPLOYMENT.md)
- [QA report](docs/QA.md)
- [Changelog](CHANGELOG.md)

## Deployment isolation — mandatory
Use this repository only and create a NEW Netlify project, proposed name `rovm-motion` (availability unverified). Do not update, rename, unlink or replace the existing `richard-oliver-martin-portfolio` repository or `rovm` site. No Awwwards award or affiliation is claimed.
