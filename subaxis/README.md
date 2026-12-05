# Subaxis storefront

A responsive React + Vite storefront preview for Subaxis, focused on affordable access to open-weight AI models. It includes a model catalog, model details, pricing, demo cart, documentation, dashboard preview, theme switcher, and animated background.

## Run locally

```sh
npm ci
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

Vite writes the production site to `dist/`.

## Deploy with GitHub Pages

The repository-level workflow at `../.github/workflows/deploy.yml` builds this folder and publishes it from the `main` branch. Check the repository's **Actions** tab for deployment status.

## Preview limitations

This is a front-end preview. Model inference, account authentication, live billing, checkout, and contact submissions are not connected to production services.
