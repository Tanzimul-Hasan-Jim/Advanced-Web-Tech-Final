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
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-slate-100">Edit Product</h1>
        <Link href={id ? `/products/${id}` : "/products"} className="text-sm font-semibold text-brand transition-colors hover:text-brand-dark hover:underline">
          Back to details
        </Link>
      </div>

      {loading && <p className="text-zinc-600 dark:text-slate-300">Loading...</p>}
      {!loading && !initialValues && errors.length > 0 && (
        <div role="alert" className="rounded-md border border-red-400 bg-red-50 p-3 text-sm text-red-800 dark:border-red-700 dark:bg-red-950/50 dark:text-red-200">
          {errors.join(" ")}
        </div>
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
