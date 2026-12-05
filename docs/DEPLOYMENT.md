# Independent deployment guide

## Mandatory safeguard
Existing site: https://rovm.netlify.app/ and repository rmartin20xx/richard-oliver-martin-portfolio. Do not alter either. New target: rmartin20xx/rom-motion-portfolio and a NEW Netlify project named rovm-motion if available.

## GitHub
The new repository and main branch contain the V5 website source and documentation. Verify the root index.html, README, docs, CSS, JS, tests and résumé before creating a new Netlify project. No manual ZIP upload is necessary.

## Netlify
1. Open https://app.netlify.com/ and select Add new project / Import an existing project.
2. Select GitHub and the NEW rom-motion-portfolio repository only.
3. Branch main; no build command; publish directory ".". The package netlify.toml sets static publishing and security headers.
4. Select a unique site name, suggested rovm-motion. Never change the existing rovm project.
5. Verify home, résumé, gallery, all 12 project briefs, project demos, mobile layout, portrait and motion fallback. Confirm the original site remains unchanged.

Alternative: https://app.netlify.com/drop can create a NEW manual deployment from the extracted folder. Never drop a build on the original site's deploy page.

## Release and rollback
Tag v5.0.0 only after live validation. Restore a known good deployment or revert a commit in the NEW project only. Preserve historical packages. Source and documentation are published; independent Netlify deployment and live validation remain pending.

## V5.1 deployment
Use only the existing independent `rovm-motion` project connected to this repository. A new commit to main should trigger deployment if continuous deployment is enabled. Verify the deployed commit, local asset URLs, all copied demo routes, and the optional `/.netlify/functions/pse-history` endpoint. Never deploy this build to the Classic project.
