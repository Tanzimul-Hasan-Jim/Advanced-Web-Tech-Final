"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import Button from "@/custom_components/Button";
import PriceStockForm from "@/custom_components/PriceStockForm";
import { api, extractItem, getApiErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProduct = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/products/${encodeURIComponent(id)}`);
      setProduct(extractItem<Product>(res.data));
    } catch (err) {
      setProduct(null);
      setError(getApiErrorMessages(err).join(" ") || "Product not found");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (!id) return;
    let active = true;
    async function init() {
      try {
        const res = await api.get(`/products/${encodeURIComponent(id)}`);
        if (active) {
          setProduct(extractItem<Product>(res.data));
        }
      } catch (err) {
        if (active) {
          setProduct(null);
          setError(getApiErrorMessages(err).join(" ") || "Product not found");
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
  }, [id]);

  async function handleToggleActive() {
    if (!product) return;
    setError(null);
    try {
      await api.patch(`/products/${product.id}/toggle-active`);
      setProduct({ ...product, isActive: !product.isActive });
    } catch (err) {
      setError(getApiErrorMessages(err).join(" "));
    }
  }

  if (loading) {
    return (
      <main style={{ maxWidth: "48rem", margin: "0 auto", padding: "var(--space-lg)" }}>
        <p>Loading...</p>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main style={{ maxWidth: "48rem", margin: "0 auto", padding: "var(--space-lg)" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.75rem" }}>
          Product not found
        </h1>
        <div
          role="alert"
          className="mb-4 rounded-md border border-red-400 bg-red-50 p-3 text-sm text-red-800 dark:border-red-700 dark:bg-red-950/50 dark:text-red-200"
        >
          {error || "Product not found"}
        </div>
        <Link href="/products" style={{ color: "var(--primary-color)", fontWeight: 600 }}>
          Back to products
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-slate-100">
        {product.name}
      </h1>
      <div className="grid gap-2 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <p><strong>ID:</strong> {product.id}</p>
        <p><strong>Name:</strong> {product.name}</p>
        <p><strong>Description:</strong> {product.description ?? "No description"}</p>
        <p><strong>Price:</strong> ${Number(product.price).toFixed(2)}</p>
        <p><strong>Stock:</strong> {product.stock}</p>
        <p><strong>Category:</strong> {product.category}</p>
        <p>
          <strong>Status:</strong>{" "}
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              product.isActive
                ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300"
                : "bg-zinc-200 text-zinc-700 dark:bg-slate-700 dark:text-slate-300"
            }`}
          >
            {product.isActive ? "Active" : "Inactive"}
          </span>
        </p>
        <p><strong>Created At:</strong> {new Date(product.createdAt).toLocaleString()}</p>
        <p><strong>Updated At:</strong> {new Date(product.updatedAt).toLocaleString()}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Button variant="secondary" onClick={handleToggleActive}>
            Toggle Active
          </Button>
          <Link
            href={`/products/${product.id}/edit`}
            className="inline-flex items-center rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Edit
          </Link>
        </div>
      </div>
      <PriceStockForm
        key={`${product.id}-${product.price}-${product.stock}`}
        productId={product.id}
        currentPrice={product.price}
        currentStock={product.stock}
        onUpdated={loadProduct}
      />
      <div className="mt-6">
        <Link href="/products" className="text-sm font-semibold text-brand transition-colors hover:text-brand-dark hover:underline">
          Back to products
        </Link>
      </div>
    </main>
  );
}
