"use client";

import { FormEvent, useState } from "react";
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

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginTop: "var(--space-lg)",
        border: "1px solid var(--card-border)",
        borderRadius: "var(--card-radius)",
        padding: "var(--space-md)",
        display: "grid",
        gap: "0.75rem",
      }}
    >
      <h2 style={{ fontSize: "1.125rem", fontWeight: 700, margin: 0 }}>
        Update Price &amp; Stock
      </h2>
      {errors.length > 0 && (
        <ul style={{ color: "#dc2626", margin: 0, paddingLeft: "1.25rem" }}>
          {errors.map((message, index) => (
            <li key={`${message}-${index}`}>{message}</li>
          ))}
        </ul>
      )}
      <div>
        <label htmlFor="patch-price" style={{ display: "block", fontWeight: 600, marginBottom: "0.25rem" }}>
          Price
        </label>
        <input
          id="patch-price"
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ width: "100%", padding: "0.5rem", border: "1px solid var(--card-border)", borderRadius: "0.375rem" }}
        />
      </div>
      <div>
        <label htmlFor="patch-stock" style={{ display: "block", fontWeight: 600, marginBottom: "0.25rem" }}>
          Stock
        </label>
        <input
          id="patch-stock"
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          style={{ width: "100%", padding: "0.5rem", border: "1px solid var(--card-border)", borderRadius: "0.375rem" }}
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        style={{
          padding: "0.5rem 1rem",
          backgroundColor: "var(--primary-color)",
          color: "#ffffff",
          border: "none",
          borderRadius: "0.375rem",
          cursor: submitting ? "not-allowed" : "pointer",
          justifySelf: "start",
        }}
      >
        {submitting ? "Updating..." : "Update"}
      </button>
    </form>
  );
}
