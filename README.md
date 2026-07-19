# ZILA — زلہ

E-commerce website for **Zila**, a Pakistani women's clothing brand. Built with
Next.js (App Router) + TypeScript, MongoDB, and AWS S3.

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
- Products: full CRUD with multi-image upload to **AWS S3** (presigned URLs)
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

### AWS S3 (optional in development)

Set `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `S3_BUCKET_NAME`
to enable image uploads from the admin panel. The bucket needs:
1. Public read access for the `products/` prefix (or CloudFront in front)
2. A CORS rule allowing `PUT` from your site origin

Without S3 configured, the admin panel still works — paste image URLs directly.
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
