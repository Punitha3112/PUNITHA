# Punitha V — Gamified Portfolio Resume

Interactive gamified portfolio resume built with React, TypeScript, Vite, and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

The static bundle is generated in `dist/`.

## Deploying to GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml` and uses relative asset paths (`base: './'` in `vite.config.ts`) so it works on both user sites (`https://<username>.github.io/`) and project sites (`https://<username>.github.io/<repo-name>/`).

1. Push this project to a GitHub repository (`main` or `master` branch).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow will automatically build and publish your site on every push.
