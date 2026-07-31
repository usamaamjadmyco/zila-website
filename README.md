# ZILA — زلہ

E-commerce website for **Zila**, a Pakistani women's clothing brand. Built with
Next.js (App Router) + TypeScript, MongoDB, and Cloudflare R2 (or AWS S3) for
image storage.

## Features

**Storefront**
- Editorial homepage: hero, category tiles, featured edit, new arrivals, brand story
- Product listing with category filters
- Product detail with multi-image gallery, fabric/details, size selection
- **Made-to-Measure customization** — customers can submit custom measurements
  (bust / waist / hip / length) and special instructions on any product
- Cart (persisted locally) → guest checkout → **Cash on Delivery** order
- Order confirmation page with order number (`ZILA-1001`, …)
- Free shipping above Rs. 7,500 (configurable in `src/lib/utils.ts`)

**Admin panel** (`/admin`)
- Signed-cookie authentication (single admin via env vars)
- Dashboard: orders, pending, revenue, products, customers
- Orders: status filters, detail view with customization measurements, status updates
- Products: full CRUD with multi-image upload to **Cloudflare R2 / AWS S3** (presigned URLs)
- Categories: create/delete
- Customers: auto-built from orders (order count, total spent)

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run seed                 # seed categories + 12 sample products
npm run dev
```

- Storefront: http://localhost:3000
- Admin: http://localhost:3000/admin — credentials from `ADMIN_EMAIL` / `ADMIN_PASSWORD`

### MongoDB

Any MongoDB works (`MONGODB_URI`). For local development:

```bash
docker run -d --name zila-mongo -p 27017:27017 --restart unless-stopped mongo:7
```

### Image storage — Cloudflare R2 (recommended) or AWS S3 (optional in development)

Product images upload from the admin panel directly to S3-compatible storage
via presigned URLs. Cloudflare R2 is preferred (10 GB free storage, zero egress
fees); AWS S3 works as a fallback. Env vars for both are in `.env.example` —
when R2 vars are set, R2 wins.

R2 setup (Cloudflare dashboard):

1. Create a bucket (e.g. `zila-products`) and give it a public URL —
   Settings → *Public Development URL* (`pub-….r2.dev`, rate-limited, fine for
   dev) or a custom domain for production → `R2_PUBLIC_URL`
2. Create an API token with **Object Read & Write** scoped to the bucket →
   `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY`; the account ID shown on the R2
   overview page is `R2_ACCOUNT_ID`
3. Add a CORS policy on the bucket (Settings → CORS) so browsers can `PUT` via
   the presigned URLs — list **every origin the admin panel runs on**, or
   uploads will fail with a CORS error:

```json
[
  {
    "AllowedOrigins": ["http://localhost:3000", "https://your-app.vercel.app"],
    "AllowedMethods": ["PUT"],
    "AllowedHeaders": ["Content-Type"],
    "MaxAgeSeconds": 3600
  }
]
```

When deploying, add the same `R2_*` variables to the hosting environment
(e.g. Vercel → Project Settings → Environment Variables).

Without R2/S3 configured, the admin panel still works — paste image URLs directly.
Seed data uses local sample photography (free Unsplash images) in
`public/products/` (`zila-*.jpg`), with branded SVG placeholders as fallbacks.

## Project structure

```
src/
  app/(store)/        storefront routes (home, products, cart, checkout, …)
  app/admin/          admin panel (login + protected (panel) group)
  app/api/admin/      presigned S3 upload endpoint
  actions/            server actions (checkout, admin CRUD, auth)
  components/         store/ and admin/ UI components
  lib/                db connection, queries, auth, s3, validators, types
  models/             Mongoose models (Product, Category, Order, Customer, Counter)
  proxy.ts            route protection for /admin (Next 16 proxy)
scripts/              seed + placeholder generators
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run seed` | Upsert demo categories & products |
| `npm run lint` | ESLint |
