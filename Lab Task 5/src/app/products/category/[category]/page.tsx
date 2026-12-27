"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ProductCard from "@/custom_components/ProductCard";
import { api, extractArray, getApiErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

export default function CategoryProductsPage() {
  const params = useParams<{ category: string }>();
  const rawCategory = params?.category ?? "";
  const category = decodeURIComponent(rawCategory);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!category) return;
    let active = true;
    async function loadCategory() {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get(`/products/category/${encodeURIComponent(category)}`);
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
    loadCategory();
    return () => {
      active = false;
    };
  }, [category]);

  return (
    <main style={{ maxWidth: "72rem", margin: "0 auto", padding: "var(--space-lg)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-lg)" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 700 }}>
          Category: {category}
        </h1>
        <Link href="/products" style={{ color: "var(--primary-color)", fontWeight: 600 }}>
          Back to products
        </Link>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "#dc2626", marginBottom: "1rem" }}>{error}</p>}
      {!loading && !error && products.length === 0 && (
        <p>No products found in this category.</p>
      )}

      {!loading && !error && products.length > 0 && (
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "var(--space-md)",
          }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}
    </main>
  );
}
