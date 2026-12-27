"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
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
        <p style={{ color: "#dc2626", marginBottom: "1rem" }}>
          {error || "Product not found"}
        </p>
        <Link href="/products" style={{ color: "var(--primary-color)", fontWeight: 600 }}>
          Back to products
        </Link>
      </main>
    );
  }

  return (
    <main style={{ maxWidth: "48rem", margin: "0 auto", padding: "var(--space-lg)" }}>
      <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: "var(--space-md)" }}>
        {product.name}
      </h1>
      <div
        style={{
          border: "1px solid var(--card-border)",
          borderRadius: "var(--card-radius)",
          padding: "var(--space-lg)",
          boxShadow: "var(--card-shadow)",
          display: "grid",
          gap: "var(--space-sm)",
        }}
      >
        <p><strong>ID:</strong> {product.id}</p>
        <p><strong>Name:</strong> {product.name}</p>
        <p><strong>Description:</strong> {product.description ?? "No description"}</p>
        <p><strong>Price:</strong> ${Number(product.price).toFixed(2)}</p>
        <p><strong>Stock:</strong> {product.stock}</p>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Status:</strong> {product.isActive ? "Active" : "Inactive"}</p>
        <p><strong>Created At:</strong> {new Date(product.createdAt).toLocaleString()}</p>
        <p><strong>Updated At:</strong> {new Date(product.updatedAt).toLocaleString()}</p>
        <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.75rem", alignItems: "center" }}>
          <button
            type="button"
            onClick={handleToggleActive}
            style={{
              padding: "0.375rem 0.75rem",
              border: "1px solid var(--card-border)",
              borderRadius: "0.375rem",
              backgroundColor: "transparent",
              cursor: "pointer",
            }}
          >
            Toggle Active
          </button>
          <Link
            href={`/products/${product.id}/edit`}
            style={{
              padding: "0.375rem 0.75rem",
              backgroundColor: "var(--primary-color)",
              color: "#ffffff",
              borderRadius: "0.375rem",
              textDecoration: "none",
              fontWeight: 600,
            }}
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
      <div style={{ marginTop: "var(--space-lg)" }}>
        <Link href="/products" style={{ color: "var(--primary-color)", fontWeight: 600 }}>
          Back to products
        </Link>
      </div>
    </main>
  );
}
