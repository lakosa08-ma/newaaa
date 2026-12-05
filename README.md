# Subaxis

Affordable hosted access to open-weight AI models through one simple storefront preview.

## Run locally

```sh
cd subaxis
npm ci
npm run dev
```

## GitHub Pages

The project source is in `subaxis/`. The workflow in `.github/workflows/deploy.yml` builds it and deploys it to GitHub Pages on every push to `main`.

Expected site address: <https://subaxis.runs-on.dev/>

The site uses `subaxis.runs-on.dev` as its custom domain and is served over HTTPS.

The first workflow run configures Pages to use GitHub Actions. Open the repository's **Actions** tab to see deployment status.

## Preview limitations

This is a frontend preview. Live model inference, authentication, billing, and checkout are not connected to production services.
