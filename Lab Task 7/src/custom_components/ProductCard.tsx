import Link from "next/link";
import Button from "@/custom_components/Button";
import type { Product } from "@/types/product";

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
    <article
      className={`flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-800 ${
        product.isActive ? "" : "opacity-65"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-slate-100">
          {product.name}
        </h2>
        <span className="text-xs font-medium text-zinc-500 dark:text-slate-400">
          {product.category}
        </span>
      </div>
      <p className="text-sm text-zinc-600 dark:text-slate-300">
        {product.description ?? "No description"}
      </p>
      <div className="flex items-center justify-between text-sm font-semibold text-zinc-900 dark:text-slate-100">
        <span>${Number(product.price).toFixed(2)}</span>
        <span>Stock: {product.stock}</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            product.isActive
              ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300"
              : "bg-zinc-200 text-zinc-700 dark:bg-slate-700 dark:text-slate-300"
          }`}
        >
          {product.isActive ? "Active" : "Inactive"}
        </span>
        {product.stock < 10 && (
          <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-900/40 dark:text-red-300">
            Low stock
          </span>
        )}
      </div>
      <Link
        href={`/products/${product.id}`}
        className="mt-1 text-sm font-semibold text-brand transition-colors hover:text-brand-dark hover:underline"
      >
        View details
      </Link>
      {(onToggleActive || onDelete) && (
        <div className="mt-2 flex flex-wrap gap-2">
          {onToggleActive && (
            <Button
              variant="secondary"
              onClick={() => onToggleActive(product.id)}
            >
              Toggle Active
            </Button>
          )}
          {onDelete && (
            <Button
              variant="danger"
              onClick={() => onDelete(product.id)}
            >
              Delete
            </Button>
          )}
        </div>
      )}
    </article>
  );
}
