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
      setLoading(true);
      setError(null);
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
    <main style={{ maxWidth: "72rem", margin: "0 auto", padding: "var(--space-lg)" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "var(--space-sm)" }}>
        Product Inventory Dashboard
      </h1>
      <p style={{ color: "var(--muted-color)", marginBottom: "var(--space-lg)" }}>
        Track catalog items, active availability, and total stock from one place.
      </p>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "#dc2626", marginBottom: "1rem" }}>{error}</p>}

      {!loading && !error && (
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "var(--space-md)",
          }}
        >
          <div
            style={{
              border: "1px solid var(--card-border)",
              borderRadius: "var(--card-radius)",
              padding: "var(--space-md)",
              boxShadow: "var(--card-shadow)",
            }}
          >
            <p style={{ color: "var(--muted-color)", fontSize: "var(--font-size-sm)" }}>
              Total Products
            </p>
            <p style={{ fontSize: "1.75rem", fontWeight: 700 }}>{totalProducts}</p>
          </div>
          <div
            style={{
              border: "1px solid var(--card-border)",
              borderRadius: "var(--card-radius)",
              padding: "var(--space-md)",
              boxShadow: "var(--card-shadow)",
            }}
          >
            <p style={{ color: "var(--muted-color)", fontSize: "var(--font-size-sm)" }}>
              Active Products
            </p>
            <p style={{ fontSize: "1.75rem", fontWeight: 700 }}>{activeProducts}</p>
          </div>
          <div
            style={{
              border: "1px solid var(--card-border)",
              borderRadius: "var(--card-radius)",
              padding: "var(--space-md)",
              boxShadow: "var(--card-shadow)",
            }}
          >
            <p style={{ color: "var(--muted-color)", fontSize: "var(--font-size-sm)" }}>
              Total Stock
            </p>
            <p style={{ fontSize: "1.75rem", fontWeight: 700 }}>{totalStock}</p>
          </div>
        </section>
      )}
    </main>
  );
}
