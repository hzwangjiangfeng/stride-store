# Stride Store

A sportswear storefront built with Next.js App Router, TypeScript and Tailwind CSS.

## Run locally

With Node.js 24 and npm installed, run the following from the repository root.

```sh
cd frontend
npm ci
npm run dev
```

Open [the shoe collection](http://localhost:3000/products). The root URL redirects to this page.

## Product listing

The server component requests `GET /api/products` from the origin in `API_BASE_URL` on each page request.

- `npm run dev` preloads MSW in Node.js and serves 12 colorways without a backend. Edit `frontend/mocks/server.mts` and restart the dev server to update the data.
- To use a running backend during development, run `API_BASE_URL=http://localhost:4000 npm exec -- next dev` from `frontend`. Replace the example origin with your backend address.

Each card shows a locally stored product image, name, category, colorway and price. Prices are stored in hundredths of a yuan. The grid displays two columns below 768px, three from 768px and four from 1024px.

## Checks

Run these commands in `frontend`.

```sh
npm run format:check
npm run lint
npm run typecheck
npm run build
```

After building, run `npm run start:mock` to preview the catalog with MSW. This requires the development dependencies.

For a real deployment, set `API_BASE_URL` to the backend origin without a trailing slash and run `npm start`. The production server does not load MSW.
