"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import Button from "@/custom_components/Button";
import ProductCard from "@/custom_components/ProductCard";
import { api, extractArray, getApiErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

function sortNewestFirst(items: Product[]): Product[] {
  return [...items].sort((a, b) => {
    const timeDiff = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    return Number.isNaN(timeDiff) ? b.id - a.id : timeDiff;
  });
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = useCallback(async (query?: string) => {
    setLoading(true);
    setError(null);
    try {
      const trimmed = query?.trim() ?? "";
      const res = trimmed
        ? await api.get("/products/search", { params: { name: trimmed } })
        : await api.get("/products");
      setProducts(sortNewestFirst(extractArray<Product>(res.data)));
    } catch (err) {
      setError(getApiErrorMessages(err).join(" "));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const res = await api.get("/products");
        if (active) {
          setProducts(sortNewestFirst(extractArray<Product>(res.data)));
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
    init();
    return () => {
      active = false;
    };
  }, []);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    loadProducts(searchTerm);
  }

  async function handleToggleActive(id: number) {
    setError(null);
    try {
      await api.patch(`/products/${id}/toggle-active`);
      setProducts((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, isActive: !item.isActive } : item
        )
      );
    } catch (err) {
      setError(getApiErrorMessages(err).join(" "));
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }
    setError(null);
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(getApiErrorMessages(err).join(" "));
    }
  }

  const categories = useMemo(
    () => Array.from(new Set(products.map((product) => product.category))).sort(),
    [products]
  );

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-slate-100">
          Products
        </h1>
        <Link
          href="/products/new"
          className="inline-flex items-center rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Add Product
        </Link>
      </div>

      <form onSubmit={handleSearch} className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label
            htmlFor="product-search"
            className="mb-1 block text-sm font-semibold text-zinc-800 dark:text-slate-200"
          >
            Search Products
          </label>
          <input
            id="product-search"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products by name..."
            className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>
        <Button type="submit" variant="primary">
          Search
        </Button>
      </form>

      {categories.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products/category/${encodeURIComponent(category)}`}
              className="rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-brand transition-colors hover:border-brand hover:bg-brand/10 dark:border-slate-600 dark:hover:bg-brand/20"
            >
              {category}
            </Link>
          ))}
        </div>
      )}

      {loading && (
        <section
          aria-label="Loading products"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-xl border border-zinc-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="mb-3 h-5 w-2/3 rounded bg-zinc-200 dark:bg-slate-700" />
              <div className="mb-2 h-4 w-full rounded bg-zinc-200 dark:bg-slate-700" />
              <div className="mb-4 h-4 w-4/5 rounded bg-zinc-200 dark:bg-slate-700" />
              <div className="flex justify-between">
                <div className="h-4 w-16 rounded bg-zinc-200 dark:bg-slate-700" />
                <div className="h-4 w-20 rounded bg-zinc-200 dark:bg-slate-700" />
              </div>
            </div>
          ))}
        </section>
      )}
      {error && (
        <div
          role="alert"
          className="mb-4 rounded-md border border-red-400 bg-red-50 p-3 text-sm text-red-800 dark:border-red-700 dark:bg-red-950/50 dark:text-red-200"
        >
          {error}
        </div>
      )}
      {!loading && !error && products.length === 0 && <p>No products yet</p>}

      {!loading && !error && products.length > 0 && (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onToggleActive={handleToggleActive}
              onDelete={handleDelete}
            />
          ))}
        </section>
      )}
    </main>
  );
}
