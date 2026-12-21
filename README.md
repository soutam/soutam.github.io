# Resume portfolio

Static site (Astro) generated from one file: `src/data/resume.json`.

## Run locally
    npm install
    npm run dev        # http://localhost:4321

## Update content
Edit `src/data/resume.json`, then:

    npm run validate   # optional: catch typos
    git add -A && git commit -m "Update resume" && git push

GitHub Actions rebuilds and publishes the site in about a minute.

## Where things live
| What                        | Where                                  |
|-----------------------------|----------------------------------------|
| All resume content          | `src/data/resume.json`                 |
| Project filter buttons, noindex switch | top of `src/pages/index.astro` |
| Colors, fonts, spacing      | `src/styles/global.css` (`:root` vars) |
| Deploy pipeline             | `.github/workflows/deploy.yml`         |
