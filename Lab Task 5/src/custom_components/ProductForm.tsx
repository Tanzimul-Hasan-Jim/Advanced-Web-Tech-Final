"use client";

import { FormEvent, useState } from "react";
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

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem", maxWidth: "36rem" }}>
      {errors.length > 0 && (
        <div style={{ border: "1px solid #dc2626", backgroundColor: "#fef2f2", color: "#991b1b", padding: "0.75rem", borderRadius: "0.375rem" }}>
          <ul style={{ margin: 0, paddingLeft: "1.25rem" }}>
            {errors.map((message, index) => (
              <li key={`${message}-${index}`}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <label htmlFor="product-name" style={{ display: "block", fontWeight: 600, marginBottom: "0.25rem" }}>
          Name
        </label>
        <input
          id="product-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: "0.5rem", border: "1px solid var(--card-border)", borderRadius: "0.375rem" }}
        />
      </div>

      <div>
        <label htmlFor="product-description" style={{ display: "block", fontWeight: 600, marginBottom: "0.25rem" }}>
          Description (optional)
        </label>
        <textarea
          id="product-description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: "100%", padding: "0.5rem", border: "1px solid var(--card-border)", borderRadius: "0.375rem" }}
        />
      </div>

      <div>
        <label htmlFor="product-price" style={{ display: "block", fontWeight: 600, marginBottom: "0.25rem" }}>
          Price
        </label>
        <input
          id="product-price"
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ width: "100%", padding: "0.5rem", border: "1px solid var(--card-border)", borderRadius: "0.375rem" }}
        />
      </div>

      <div>
        <label htmlFor="product-stock" style={{ display: "block", fontWeight: 600, marginBottom: "0.25rem" }}>
          Stock (optional)
        </label>
        <input
          id="product-stock"
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          style={{ width: "100%", padding: "0.5rem", border: "1px solid var(--card-border)", borderRadius: "0.375rem" }}
        />
      </div>

      <div>
        <label htmlFor="product-category" style={{ display: "block", fontWeight: 600, marginBottom: "0.25rem" }}>
          Category
        </label>
        <input
          id="product-category"
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ width: "100%", padding: "0.5rem", border: "1px solid var(--card-border)", borderRadius: "0.375rem" }}
        />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <input
          id="product-active"
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
        />
        <label htmlFor="product-active">Active</label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        style={{
          padding: "0.625rem 1.25rem",
          backgroundColor: "var(--primary-color)",
          color: "#ffffff",
          border: "none",
          borderRadius: "0.375rem",
          cursor: submitting ? "not-allowed" : "pointer",
          opacity: submitting ? 0.6 : 1,
        }}
      >
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
