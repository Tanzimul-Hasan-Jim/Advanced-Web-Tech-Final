import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

type ProductDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { id } = await params;
  const product = products.find((item) => String(item.id) === id);

  if (!product) {
    notFound();
  }

  return (
    <main style={{ maxWidth: "48rem", margin: "0 auto", padding: "var(--space-lg)" }}>
      <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: "var(--space-md)" }}>
        {product.name}
      </h1>
      <div
        style={{
          border: "1px solid var(--card-border)",
          borderRadius: "var(--card-radius)",
          padding: "var(--space-lg)",
          boxShadow: "var(--card-shadow)",
          display: "grid",
          gap: "var(--space-sm)",
        }}
      >
        <p><strong>ID:</strong> {product.id}</p>
        <p><strong>Name:</strong> {product.name}</p>
        <p><strong>Description:</strong> {product.description ?? "No description"}</p>
        <p><strong>Price:</strong> ${Number(product.price).toFixed(2)}</p>
        <p><strong>Stock:</strong> {product.stock}</p>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Status:</strong> {product.isActive ? "Active" : "Inactive"}</p>
        <p><strong>Created At:</strong> {new Date(product.createdAt).toLocaleString()}</p>
        <p><strong>Updated At:</strong> {new Date(product.updatedAt).toLocaleString()}</p>
      </div>
      <div style={{ marginTop: "var(--space-lg)" }}>
        <Link href="/products" style={{ color: "var(--primary-color)", fontWeight: 600 }}>
          Back to products
        </Link>
      </div>
    </main>
  );
}
