# Publish with GitHub Pages

Repository: https://github.com/vishal19880507-ui/facility-management-toolkit

## Upload without Git commands
1. Extract the release ZIP. Open the extracted folder; upload its **contents**, not the ZIP itself or a nested folder.
2. In your GitHub repository, choose **Add file > Upload files** (or the upload link on an empty repository).
3. Drag the release files and folders into the upload area. Verify that index.html, styles.css, core.js, app.js, sw.js, README.md, LICENSE, CONTRIBUTING.md, SECURITY.md, docs/ and tests/ appear at repository root. If the web uploader omits the hidden .nojekyll file, create a blank file named .nojekyll at root using Add file > Create new file (or use Git).
4. Commit the changes to the main branch. Suggested message: Release facility management toolkit v1.0.0.
5. In repository Settings > Pages, set Source to Deploy from a branch, choose main and /(root), then Save.
6. Wait for the deployment to complete. The expected address is https://vishal19880507-ui.github.io/facility-management-toolkit/ . Open the actual URL from the Pages settings and test it in desktop and mobile browsers.
7. Optional: Create a GitHub release tagged v1.0.0 with a short changelog and attach the ZIP.

## Alternative: Git CLI (empty repository)
From inside the extracted folder, after installing Git:
```sh
git init -b main
git add .
git commit -m "Release facility management toolkit v1.0.0"
git remote add origin https://github.com/vishal19880507-ui/facility-management-toolkit.git
git push -u origin main
```
Authenticate using GitHub's supported sign-in method; never store tokens in files. If the repository already contains commits, clone it first and copy the release files into that clone; review changes before committing. Do not force-push.

Official reference: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

The application source and fictional demo code are public. Real records are saved only in the user's browser when using the app; do not commit personal data, backup files or credentials. GitHub Pages provides static hosting, not a private business database. The live URL above is expected, not verified as deployed. A new project does not guarantee approval for any OpenAI program.
