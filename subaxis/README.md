# Subaxis storefront

A responsive React + Vite storefront preview for Subaxis, focused on affordable access to open-weight AI models. It includes a model catalog, model details, pricing, demo cart, documentation, dashboard preview, theme switcher, and animated background.

## Run locally

1. Install Node.js 22 LTS (and npm).
2. Open this folder in VS Code or a terminal.
3. Install dependencies:

   ```sh
   npm ci
   ```

4. Start the development server:

   ```sh
   npm run dev
   ```

5. Open the local URL printed by Vite, usually `http://localhost:5173/`.

## Build and preview

```sh
npm run build
npm run preview
```

Vite writes the production site to `dist/`.

## Deploy with GitHub Pages

The workflow at `.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages whenever you push to `main`.

1. Create a GitHub repository and upload or push the contents of this project to its `main` branch.
2. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the deployment source.
3. Push a commit to `main`. The **Deploy to GitHub Pages** workflow will publish the site.

If your default branch has a different name, update the workflow trigger in `.github/workflows/deploy.yml`.

## Preview limitations

This is a front-end preview. Model inference, account authentication, live billing, checkout, and contact submissions are not connected to production services.
