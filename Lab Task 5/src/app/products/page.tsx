"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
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
    <main style={{ maxWidth: "72rem", margin: "0 auto", padding: "var(--space-lg)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-md)" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 700 }}>
          Products
        </h1>
        <Link
          href="/products/new"
          style={{
            padding: "0.5rem 1rem",
            backgroundColor: "var(--primary-color)",
            color: "#ffffff",
            borderRadius: "0.375rem",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Add Product
        </Link>
      </div>

      <form
        onSubmit={handleSearch}
        style={{ display: "flex", gap: "0.5rem", marginBottom: "var(--space-lg)" }}
      >
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search products by name..."
          aria-label="Search products"
          style={{
            flex: 1,
            padding: "0.5rem 0.75rem",
            border: "1px solid var(--card-border)",
            borderRadius: "0.375rem",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "0.5rem 1rem",
            backgroundColor: "var(--primary-color)",
            color: "#ffffff",
            border: "none",
            borderRadius: "0.375rem",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </form>

      {categories.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "var(--space-lg)" }}>
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products/category/${encodeURIComponent(category)}`}
              style={{
                padding: "0.25rem 0.75rem",
                border: "1px solid var(--card-border)",
                borderRadius: "9999px",
                fontSize: "var(--font-size-sm)",
                color: "var(--primary-color)",
                textDecoration: "none",
              }}
            >
              {category}
            </Link>
          ))}
        </div>
      )}

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "#dc2626", marginBottom: "1rem" }}>{error}</p>}
      {!loading && !error && products.length === 0 && <p>No products yet</p>}

      {!loading && !error && products.length > 0 && (
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "var(--space-md)",
          }}
        >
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
