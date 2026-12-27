"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ProductForm, { type ProductFormValues } from "@/custom_components/ProductForm";
import { api, extractItem, getApiErrorMessages } from "@/lib/api";
import type { Product, ProductPayload } from "@/types/product";

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params?.id;

  const [initialValues, setInitialValues] = useState<ProductFormValues | null>(null);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;
    let active = true;
    async function loadProduct() {
      setLoading(true);
      setErrors([]);
      try {
        const res = await api.get(`/products/${encodeURIComponent(id)}`);
        const product = extractItem<Product>(res.data);
        if (active) {
          setInitialValues({
            name: product.name,
            description: product.description ?? "",
            price: String(product.price),
            stock: String(product.stock),
            category: product.category,
            isActive: product.isActive,
          });
        }
      } catch (err) {
        if (active) {
          setErrors(getApiErrorMessages(err));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    loadProduct();
    return () => {
      active = false;
    };
  }, [id]);

  async function handleUpdate(payload: ProductPayload) {
    if (!id) return;
    setErrors([]);
    setSubmitting(true);
    try {
      const fullReplaceBody: ProductPayload = {
        name: payload.name,
        description: payload.description ?? null,
        price: payload.price,
        stock: payload.stock ?? 0,
        category: payload.category,
        isActive: payload.isActive ?? true,
      };
      await api.put(`/products/${encodeURIComponent(id)}`, fullReplaceBody);
      router.push(`/products/${encodeURIComponent(id)}`);
    } catch (err) {
      setErrors(getApiErrorMessages(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main style={{ maxWidth: "48rem", margin: "0 auto", padding: "var(--space-lg)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-lg)" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 700 }}>Edit Product</h1>
        <Link href={id ? `/products/${id}` : "/products"} style={{ color: "var(--primary-color)", fontWeight: 600 }}>
          Back to details
        </Link>
      </div>

      {loading && <p>Loading...</p>}
      {!loading && !initialValues && errors.length > 0 && (
        <p style={{ color: "#dc2626" }}>{errors.join(" ")}</p>
      )}
      {!loading && initialValues && (
        <ProductForm
          initialValues={initialValues}
          submitLabel="Update Product"
          onSubmit={handleUpdate}
          errors={errors}
          submitting={submitting}
        />
      )}
    </main>
  );
}
