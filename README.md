# wonyoung.so

Personal website, built with React and Vite and hosted on GitHub Pages.

## Develop

Requires the Node version in `.nvmrc` (`nvm install` picks it up).

```sh
npm ci
npm start          # dev server at http://localhost:3000
npm test           # renders every page and project
npm run build      # production build in build/
npm run preview    # serve that build locally
```

## Deploy

Push to `master`. GitHub Actions tests, builds and publishes the site
(`.github/workflows/deploy.yml`). Pull requests are tested and built only.

One-time setup: in the repository's **Settings → Pages**, set **Source** to
**GitHub Actions**, and keep the custom domain set to `wonyoung.so`.
