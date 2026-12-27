# Lab Task 4 — Product Inventory Dashboard (Components & Routing)

Corresponds to **PDF Lab 01: Components and Routing** from the Practical Next.js lab series.

## Tech Stack
- Next.js (App Router)
- TypeScript
- ESLint
- Tailwind CSS
- CSS Variables & CSS Modules (`ProductCard.module.css`)

## Routes
- `/` — Home page with inventory stats calculated from mock data (total, active, total stock)
- `/products` — Grid of `ProductCard` components
- `/products/[id]` — Dynamic product details page (`notFound()` for unknown IDs such as `/products/999`)
- `/about` — Project description and author details

## Run Instructions
```bash
npm install
npm run dev
```
Open http://localhost:3000 in your browser.

## Build & Lint
```bash
npm run lint
npm run build
```
