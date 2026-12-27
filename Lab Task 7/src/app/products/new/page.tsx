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
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-slate-100">Add Product</h1>
        <Link href="/products" className="text-sm font-semibold text-brand transition-colors hover:text-brand-dark hover:underline">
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
