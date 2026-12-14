# Orcky-Courses

Open Python and Git courses with code examples, quizzes, and an in-browser Python runner. No account or progress database is required. The Python runner needs an internet connection to load Pyodide.

## Publish to GitHub Pages

1. Push this checkout to `main`.
2. In the repository, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Under **Actions**, run **Deploy Orcky-Courses to GitHub Pages** on `main` if a deployment has not already run.
4. Open the link shown in Pages settings. For this project, the default address is `https://siddhartha-are.github.io/Orcky-cources/`.

The workflow publishes only `dist/`. It requires no application secrets, repository variables, or external database. GitHub Pages serves the training material publicly.

## Test locally

Run `node scripts/check.mjs` for static checks. To preview, run `python3 -m http.server 8000 --directory dist` and open `http://localhost:8000/`.
