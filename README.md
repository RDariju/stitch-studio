# Stitch Studio

A storefront concept for fashion design students in Sri Lanka, built with Next.js.

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy with GitLab Pages

The included GitLab CI pipeline builds a static export and publishes it to GitLab Pages whenever the default branch is updated. Create a GitLab project, push this repository, then check **Deploy > Pages** after the pipeline succeeds to find the public site URL.

The production build is exported to `out/`. The Pages URL path is detected in CI so project pages can load their assets correctly.

## Deploy with GitHub Pages

The GitHub Actions workflow builds and deploys the static export whenever `main` is updated. Create a public GitHub repository named `stitch-studio`, push this repository, then set **Settings > Pages > Build and deployment > Source** to **GitHub Actions**. The workflow publishes the site at `https://rdariju.github.io/stitch-studio/`.
