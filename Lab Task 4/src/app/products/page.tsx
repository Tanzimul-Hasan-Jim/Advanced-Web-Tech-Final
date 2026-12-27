import ProductCard from "@/custom_components/ProductCard";
import { products } from "@/data/products";

export default function ProductsPage() {
  return (
    <main style={{ maxWidth: "72rem", margin: "0 auto", padding: "var(--space-lg)" }}>
      <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: "var(--space-lg)" }}>
        Products
      </h1>
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "var(--space-md)",
        }}
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  );
}
