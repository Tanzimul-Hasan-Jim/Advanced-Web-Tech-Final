# Lab Task 7 — Product Inventory Dashboard (CSR, SSR and SSG)

Corresponds to **PDF Lab 04: CSR, SSR and SSG** from the Practical Next.js lab series.

## Important Testing Note
Always test rendering behavior with a **production build** (not `npm run dev`), because development mode makes every page behave like SSR:
1. Start the NestJS backend on port `4000` (required before building SSG so it can fetch products at build time).
2. Run:
```bash
npm install
npm run lint
npm run build
npm start
```

## Production Build Route Symbols
Verified with `npm run build`:

| Route | Symbol | Mode |
| --- | --- | --- |
| `/rendering` | `○` | Static |
| `/rendering/csr` | `○` | Static shell (data fetched in browser via Axios) |
| `/rendering/ssg` | `○` | Static (prerendered at build time with `force-static`) |
| `/rendering/ssr` | `ƒ` | Dynamic (rendered on every request with `force-dynamic`) |

## CSR vs SSR vs SSG Findings
- **CSR (`/rendering/csr`)**:
  - Data loads in the **browser** via Axios on mount.
  - **View Source** does not contain product names (only the initial shell / loading state).
  - DevTools Network tab shows the `/products` request sent by the browser.
  - Weakest SEO and slowest content paint for users on slow connections.
- **SSR (`/rendering/ssr`)**:
  - Data loads on the **server** on every request (`export const dynamic = "force-dynamic"`).
  - **View Source** contains all product names.
  - The `RenderInfo` timestamp updates on every page refresh.
  - Strong SEO, waits for the server API call before sending HTML.
- **SSG (`/rendering/ssg`)**:
  - Data loads on the **server at build time** (`export const dynamic = "force-static"`).
  - **View Source** contains all product names.
  - The `RenderInfo` timestamp stays fixed until the next build.
  - Strong SEO and fastest first paint because cached static HTML is served.
  - If the backend is offline during `npm run build`, the `try/catch` renders a clear build-time error alert instead of crashing silently.
