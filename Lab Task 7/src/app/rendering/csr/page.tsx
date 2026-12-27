"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, extractArray, getApiErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

export default function CsrRenderingPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadProducts() {
      try {
        const res = await api.get("/products");
        if (active) {
          setProducts(extractArray<Product>(res.data));
          setFetchedAt(new Date().toLocaleString());
        }
      } catch (err) {
        if (active) {
          setError(getApiErrorMessages(err).join(" "));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-brand">CSR — Client-Side Rendering</h1>
        <Link href="/rendering" className="text-sm font-semibold text-brand hover:underline">
          Back to Rendering
        </Link>
      </div>
      <p className="mb-6 text-sm text-zinc-600 dark:text-slate-300">
        Data loads in the browser after hydration. View Source does not contain product names, and the Network tab shows the request coming from the browser.
      </p>

      {fetchedAt && (
        <div className="mb-6 rounded-xl border border-zinc-200 bg-white p-4 text-sm shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <p className="font-semibold text-brand">Fetched in Browser (CSR)</p>
          <p className="mt-1 text-zinc-600 dark:text-slate-300">
            Browser fetch time: <span className="font-mono">{fetchedAt}</span>
          </p>
        </div>
      )}

      {loading && <p className="text-zinc-600 dark:text-slate-300">Loading...</p>}

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-md border border-red-400 bg-red-50 p-3 text-sm text-red-800 dark:border-red-700 dark:bg-red-950/50 dark:text-red-200"
        >
          {error}
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="text-zinc-600 dark:text-slate-300">No products found.</p>
      )}

      {!loading && !error && products.length > 0 && (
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
