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

## Product details

Select a card or open [Stride Aero Flow](http://localhost:3000/products/aero-flow) directly. Each colorway has its own URL. The Shoes breadcrumb returns to the collection.

### Interview notes

- **What happens on a direct visit?** The App Router matches `/products/[id]`. The server page awaits `params` and calls `getProduct(id)`. It can render the full page without any prior visit to the list.
- **Why use a link for the entire card?** A single link makes the card one keyboard stop and supports browser history and opening in a new tab. No click handler or local state is needed.
- **Why use two response types?** The list needs only the fields on `Product`. The detail endpoint returns `ProductDetail`, which adds a description. Both endpoints read from the same mock records.
- **Who decides what a 404 means?** The HTTP helper preserves the status on `HttpError`. Only the single-product query maps a 404 to `null`. The page calls `notFound()` for that result. Server and network errors propagate so an outage cannot appear as a missing product.

To check the distinction, open [a missing product](http://localhost:3000/products/non-existent) and follow **Back to shoes**. A backend failure should instead show the framework error page.

## Checks

Run these commands in `frontend`.

```sh
npm run format:check
npm run lint
npm run typecheck
npm run build
```

After building, run `npm run start:mock` to preview the catalog with MSW. This requires the development dependencies.

## Vercel deployment

Vercel builds the Next.js app from `frontend`. Pushes to `main` update the production site. Pushes to other branches create preview deployments.

Set `DEMO_MODE=true` in Production and Preview to load the MSW catalog when the Next.js server starts. To use a real backend, remove `DEMO_MODE`, set `API_BASE_URL` to the backend origin without a trailing slash, and redeploy.
