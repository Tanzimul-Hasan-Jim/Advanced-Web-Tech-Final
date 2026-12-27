# Lab Task 6 — Product Inventory Dashboard (Tailwind CSS)

Corresponds to **PDF Lab 03: Tailwind CSS** from the Practical Next.js lab series.

## Highlights
- Tailwind CSS v4 with custom `brand` and `brand-dark` colors in `src/app/globals.css`
- Reusable `Button` component (`primary`, `secondary`, `danger`)
- Colored status pills (green Active / gray Inactive) and red `Low stock` pill when `stock < 10`
- Inactive products rendered at lower opacity
- Responsive 1 / 2 / 3 column product grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`)
- Mobile navigation menu button that closes on link click
- 6 pulsing skeleton cards during product loading
- Class-based dark mode with `ThemeToggle` persisted in `localStorage` and `suppressHydrationWarning` on `<html>`

## Screenshots Note
Capture and attach screenshots for:
- Mobile (375px) — light and dark mode
- Tablet (768px) — light and dark mode
- Desktop (1280px) — light and dark mode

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
