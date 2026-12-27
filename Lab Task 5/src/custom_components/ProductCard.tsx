import Link from "next/link";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
  onToggleActive?: (id: number) => void;
  onDelete?: (id: number) => void;
};

export default function ProductCard({
  product,
  onToggleActive,
  onDelete,
}: ProductCardProps) {
  return (
    <article className={styles.card}>
      <h2 className={styles.title}>{product.name}</h2>
      <p className={styles.category}>{product.category}</p>
      <p className={styles.description}>
        {product.description ?? "No description"}
      </p>
      <div className={styles.meta}>
        <span>${Number(product.price).toFixed(2)}</span>
        <span>Stock: {product.stock}</span>
      </div>
      <span
        className={`${styles.status} ${product.isActive ? styles.active : styles.inactive}`}
      >
        {product.isActive ? "Active" : "Inactive"}
      </span>
      <Link href={`/products/${product.id}`} className={styles.link}>
        View details
      </Link>
      {(onToggleActive || onDelete) && (
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.25rem" }}>
          {onToggleActive && (
            <button
              type="button"
              onClick={() => onToggleActive(product.id)}
              style={{
                padding: "0.375rem 0.75rem",
                border: "1px solid var(--card-border)",
                borderRadius: "0.375rem",
                backgroundColor: "transparent",
                cursor: "pointer",
                fontSize: "var(--font-size-sm)",
              }}
            >
              Toggle Active
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(product.id)}
              style={{
                padding: "0.375rem 0.75rem",
                border: "1px solid #dc2626",
                borderRadius: "0.375rem",
                backgroundColor: "transparent",
                color: "#dc2626",
                cursor: "pointer",
                fontSize: "var(--font-size-sm)",
              }}
            >
              Delete
            </button>
          )}
        </div>
      )}
    </article>
  );
}
