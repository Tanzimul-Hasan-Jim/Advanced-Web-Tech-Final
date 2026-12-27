"use client";

import { useEffect, useState } from "react";
import { api, extractArray, getApiErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadStats() {
      try {
        const res = await api.get("/products");
        if (active) {
          setProducts(extractArray<Product>(res.data));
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
    loadStats();
    return () => {
      active = false;
    };
  }, []);

  const totalProducts = products.length;
  const activeProducts = products.filter((product) => product.isActive).length;
  const totalStock = products.reduce((sum, product) => sum + Number(product.stock || 0), 0);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="mb-2 text-3xl font-bold text-brand">
        Product Inventory Dashboard
      </h1>
      <p className="mb-8 text-zinc-600 dark:text-slate-300">
        Track catalog items, active availability, and total stock from one place.
      </p>

      {loading && <p className="text-zinc-600 dark:text-slate-300">Loading...</p>}
      {error && (
        <div role="alert" className="mb-4 rounded-md border border-red-400 bg-red-50 p-3 text-sm text-red-800 dark:border-red-700 dark:bg-red-950/50 dark:text-red-200">
          {error}
        </div>
      )}

      {!loading && !error && (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <p className="text-sm text-zinc-500 dark:text-slate-400">Total Products</p>
            <p className="mt-1 text-3xl font-bold text-zinc-900 dark:text-slate-100">{totalProducts}</p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <p className="text-sm text-zinc-500 dark:text-slate-400">Active Products</p>
            <p className="mt-1 text-3xl font-bold text-zinc-900 dark:text-slate-100">{activeProducts}</p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <p className="text-sm text-zinc-500 dark:text-slate-400">Total Stock</p>
            <p className="mt-1 text-3xl font-bold text-zinc-900 dark:text-slate-100">{totalStock}</p>
          </div>
        </section>
      )}
    </main>
  );
}
