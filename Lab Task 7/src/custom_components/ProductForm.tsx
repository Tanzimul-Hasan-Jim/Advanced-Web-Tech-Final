"use client";

import { FormEvent, useState } from "react";
import Button from "@/custom_components/Button";
import type { ProductPayload } from "@/types/product";

export type ProductFormValues = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  isActive: boolean;
};

type ProductFormProps = {
  initialValues?: ProductFormValues;
  submitLabel?: string;
  onSubmit: (payload: ProductPayload) => Promise<void>;
  errors?: string[];
  submitting?: boolean;
};

const defaultValues: ProductFormValues = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  isActive: true,
};

export default function ProductForm({
  initialValues = defaultValues,
  submitLabel = "Save Product",
  onSubmit,
  errors = [],
  submitting = false,
}: ProductFormProps) {
  const [name, setName] = useState(initialValues.name);
  const [description, setDescription] = useState(initialValues.description);
  const [price, setPrice] = useState(initialValues.price);
  const [stock, setStock] = useState(initialValues.stock);
  const [category, setCategory] = useState(initialValues.category);
  const [isActive, setIsActive] = useState(initialValues.isActive);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const payload: ProductPayload = {
      name: name.trim(),
      price: Number(price),
      category: category.trim(),
      isActive,
    };

    if (description.trim() !== "") {
      payload.description = description.trim();
    }

    if (stock.trim() !== "") {
      payload.stock = Number(stock);
    }

    await onSubmit(payload);
  }

  const hasError = (field: string) =>
    errors.some((message) => message.toLowerCase().includes(field));

  const baseInputClass =
    "w-full rounded-md border bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:outline-none focus:ring-2 dark:bg-slate-800 dark:text-slate-100";
  const getInputClass = (field: string) =>
    hasError(field)
      ? `${baseInputClass} border-red-500 focus:border-red-500 focus:ring-red-300 dark:border-red-500`
      : `${baseInputClass} border-zinc-300 focus:border-brand focus:ring-brand/30 dark:border-slate-600`;

  return (
    <form onSubmit={handleSubmit} className="grid max-w-xl gap-4">
      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-md border border-red-400 bg-red-50 p-3 text-sm text-red-800 dark:border-red-700 dark:bg-red-950/50 dark:text-red-200"
        >
          <ul className="list-disc pl-5">
            {errors.map((message, index) => (
              <li key={`${message}-${index}`}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <label htmlFor="product-name" className="mb-1 block text-sm font-semibold text-zinc-800 dark:text-slate-200">
          Name
        </label>
        <input
          id="product-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={getInputClass("name")}
        />
      </div>

      <div>
        <label htmlFor="product-description" className="mb-1 block text-sm font-semibold text-zinc-800 dark:text-slate-200">
          Description (optional)
        </label>
        <textarea
          id="product-description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={getInputClass("description")}
        />
      </div>

      <div>
        <label htmlFor="product-price" className="mb-1 block text-sm font-semibold text-zinc-800 dark:text-slate-200">
          Price
        </label>
        <input
          id="product-price"
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className={getInputClass("price")}
        />
      </div>

      <div>
        <label htmlFor="product-stock" className="mb-1 block text-sm font-semibold text-zinc-800 dark:text-slate-200">
          Stock (optional)
        </label>
        <input
          id="product-stock"
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className={getInputClass("stock")}
        />
      </div>

      <div>
        <label htmlFor="product-category" className="mb-1 block text-sm font-semibold text-zinc-800 dark:text-slate-200">
          Category
        </label>
        <input
          id="product-category"
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={getInputClass("category")}
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          id="product-active"
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
          className="h-4 w-4 rounded border-zinc-300 text-brand focus:ring-brand/40"
        />
        <label htmlFor="product-active" className="text-sm font-medium text-zinc-800 dark:text-slate-200">
          Active
        </label>
      </div>

      <Button type="submit" variant="primary" disabled={submitting}>
        {submitting ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
