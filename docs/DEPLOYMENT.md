# Independent deployment guide

## Mandatory safeguard
Existing site: https://rovm.netlify.app/ and repository rmartin20xx/richard-oliver-martin-portfolio. Do not alter either. New target: rmartin20xx/rom-motion-portfolio and a NEW Netlify project named rovm-motion if available.

## GitHub
The new repository and main branch exist. Extract the V5 ZIP and upload the contents INSIDE rom-motion-final to this repository's root. Do not upload the ZIP alone or nest the project root. Keep the existing documentation or reconcile it with the package. Update publication status after verifying all files.

Alternatively clone this new repository, copy the extracted contents into the clone, then:
```sh
git remote -v
git add .
git commit -m "Release ROM Motion Portfolio V5.0"
git push origin main
```
Use your own configured credentials. Do not force push or push to the original portfolio. Confirm index.html, README, docs, CSS, JS, tests and résumé are in the new repository.

## Netlify
1. Open https://app.netlify.com/ and select Add new project / Import an existing project.
2. Select GitHub and the NEW rom-motion-portfolio repository only.
3. Branch main; no build command; publish directory ".". The package netlify.toml sets static publishing and security headers.
4. Select a unique site name, suggested rovm-motion. Never change the existing rovm project.
5. Verify home, résumé, gallery, all 12 project briefs, project demos, mobile layout, portrait and motion fallback. Confirm the original site remains unchanged.

Alternative: https://app.netlify.com/drop can create a NEW manual deployment from the extracted folder. Never drop a build on the original site's deploy page.

## Release and rollback
Tag v5.0.0 only after live validation. Restore a known good deployment or revert a commit in the NEW project only. Preserve historical packages. Documentation is published separately; source upload and live deployment are still pending.
