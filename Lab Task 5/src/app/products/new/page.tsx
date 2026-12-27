"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ProductForm from "@/custom_components/ProductForm";
import { api, getApiErrorMessages } from "@/lib/api";
import type { ProductPayload } from "@/types/product";

export default function NewProductPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  async function handleCreate(payload: ProductPayload) {
    setErrors([]);
    setSubmitting(true);
    try {
      await api.post("/products", payload);
      router.push("/products");
    } catch (err) {
      setErrors(getApiErrorMessages(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main style={{ maxWidth: "48rem", margin: "0 auto", padding: "var(--space-lg)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-lg)" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 700 }}>Add Product</h1>
        <Link href="/products" style={{ color: "var(--primary-color)", fontWeight: 600 }}>
          Back to products
        </Link>
      </div>
      <ProductForm
        submitLabel="Create Product"
        onSubmit={handleCreate}
        errors={errors}
        submitting={submitting}
      />
    </main>
  );
}
