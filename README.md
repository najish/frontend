# Frontend

React 19 and Vite storefront frontend.

## Local development

```sh
npm install
npm run dev
```

Vite reads `VITE_API_URL` from `.env.development` for the local server. Set it to the backend API base URL, including `/api`.

## Environment builds

Environment files are provided for `development`, `uat`, `qa`, `stage`, and `prod`. Set the matching API URL in each file before building; the non-development URLs are examples and must be replaced with the actual environment endpoints.

```sh
npm run build          # prod mode, reads .env.prod
npm run build:uat
npm run build:qa
npm run build:stage
npm run build:prod
```

`npm run build` and `npm run build:prod` load `.env.prod` explicitly.

## Quality checks

```sh
npm test
npm run lint
npm run build
```

## GitHub Actions

`.github/workflows/frontend.yml` runs unit tests and ESLint for pushes and pull requests to `main` and `develop`, then builds and uploads artifacts for development, UAT, QA, stage, and prod. Add repository Actions variables named `VITE_API_URL_DEVELOPMENT`, `VITE_API_URL_UAT`, `VITE_API_URL_QA`, `VITE_API_URL_STAGE`, and `VITE_API_URL_PROD` to override the example URLs in the matching `.env.*` file. The workflow currently delivers build artifacts; the deployment step depends on the hosting platform.
