"use client";

import { FormEvent, useState } from "react";
import Button from "@/custom_components/Button";
import { api, getApiErrorMessages } from "@/lib/api";

type PriceStockFormProps = {
  productId: number;
  currentPrice: number | string;
  currentStock: number;
  onUpdated: () => Promise<void>;
};

export default function PriceStockForm({
  productId,
  currentPrice,
  currentStock,
  onUpdated,
}: PriceStockFormProps) {
  const [price, setPrice] = useState(String(currentPrice));
  const [stock, setStock] = useState(String(currentStock));
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors([]);
    setSubmitting(true);
    try {
      await api.patch(`/products/${productId}`, {
        price: Number(price),
        stock: Number(stock),
      });
      await onUpdated();
    } catch (err) {
      setErrors(getApiErrorMessages(err));
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100";

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 grid gap-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800"
    >
      <h2 className="text-lg font-bold text-zinc-900 dark:text-slate-100">
        Update Price &amp; Stock
      </h2>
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
        <label htmlFor="patch-price" className="mb-1 block text-sm font-semibold text-zinc-800 dark:text-slate-200">
          Price
        </label>
        <input
          id="patch-price"
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="patch-stock" className="mb-1 block text-sm font-semibold text-zinc-800 dark:text-slate-200">
          Stock
        </label>
        <input
          id="patch-stock"
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? "Updating..." : "Update"}
        </Button>
      </div>
    </form>
  );
}
