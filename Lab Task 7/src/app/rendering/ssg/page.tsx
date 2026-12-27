import Link from "next/link";
import RenderInfo from "@/custom_components/RenderInfo";
import { api, extractArray, getApiErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

export const dynamic = "force-static";

export default async function SsgRenderingPage() {
  let products: Product[] = [];
  let error: string | null = null;

  try {
    const res = await api.get("/products");
    products = extractArray<Product>(res.data);
  } catch (err) {
    error = getApiErrorMessages(err).join(" ");
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-brand">SSG — Static Site Generation</h1>
        <Link href="/rendering" className="text-sm font-semibold text-brand hover:underline">
          Back to Rendering
        </Link>
      </div>
      <p className="mb-6 text-sm text-zinc-600 dark:text-slate-300">
        Data is fetched once during production build and cached as static HTML. Refreshing keeps the same build timestamp.
      </p>

      <RenderInfo label="Generated at Build Time (SSG)" />

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-md border border-red-400 bg-red-50 p-3 text-sm text-red-800 dark:border-red-700 dark:bg-red-950/50 dark:text-red-200"
        >
          Build-time fetch failed: {error}. Ensure the NestJS backend is running on port 4000 before running <code>npm run build</code>.
        </div>
      )}

      {!error && products.length === 0 && (
        <p className="text-zinc-600 dark:text-slate-300">No products found.</p>
      )}

      {!error && products.length > 0 && (
        <ul className="space-y-2 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          {products.map((product) => (
            <li key={product.id} className="text-zinc-900 dark:text-slate-100">
              {product.name}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
