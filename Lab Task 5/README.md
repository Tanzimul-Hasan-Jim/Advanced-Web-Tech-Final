# Lab Task 5 — Product Inventory Dashboard (API with Axios)

Corresponds to **PDF Lab 02: API with Axios** from the Practical Next.js lab series.

## Environment Setup
Copy `.env.example` to `.env.local`:
```bash
NEXT_PUBLIC_API_URL=http://localhost:4000
```
Make sure your NestJS backend is running on port `4000` with CORS enabled for `http://localhost:3000` (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`).

## Backend Endpoints Used
- `GET /products` — List all products (sorted newest first on the client)
- `GET /products/:id` — Get a single product (displays backend 404 message if missing)
- `GET /products/search?name=...` — Search products by name (note: the PDF mentions `keyword=`, while the real backend uses `name=`)
- `GET /products/category/:category` — Filter products by category (URL-decoded)
- `POST /products` — Create a new product (skips empty optional fields)
- `PATCH /products/:id` — Partial update of `price` and `stock`
- `PATCH /products/:id/toggle-active` — Toggle `isActive` (note: the PDF mentions `/toggle`, while the real backend uses `/toggle-active`)
- `PUT /products/:id` — Full replace of editable fields (never sends `id`, `createdAt`, or `updatedAt`)
- `DELETE /products/:id` — Delete a product after user confirmation

## Run Instructions
```bash
npm install
npm run dev
```

## Build & Lint
```bash
npm run lint
npm run build
```
