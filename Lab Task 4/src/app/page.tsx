import { products } from "@/data/products";

export default function Home() {
  const totalProducts = products.length;
  const activeProducts = products.filter((product) => product.isActive).length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);

  return (
    <main style={{ maxWidth: "72rem", margin: "0 auto", padding: "var(--space-lg)" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "var(--space-sm)" }}>
        Product Inventory Dashboard
      </h1>
      <p style={{ color: "var(--muted-color)", marginBottom: "var(--space-lg)" }}>
        Track catalog items, active availability, and total stock from one place.
      </p>
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "var(--space-md)",
        }}
      >
        <div
          style={{
            border: "1px solid var(--card-border)",
            borderRadius: "var(--card-radius)",
            padding: "var(--space-md)",
            boxShadow: "var(--card-shadow)",
          }}
        >
          <p style={{ color: "var(--muted-color)", fontSize: "var(--font-size-sm)" }}>
            Total Products
          </p>
          <p style={{ fontSize: "1.75rem", fontWeight: 700 }}>{totalProducts}</p>
        </div>
        <div
          style={{
            border: "1px solid var(--card-border)",
            borderRadius: "var(--card-radius)",
            padding: "var(--space-md)",
            boxShadow: "var(--card-shadow)",
          }}
        >
          <p style={{ color: "var(--muted-color)", fontSize: "var(--font-size-sm)" }}>
            Active Products
          </p>
          <p style={{ fontSize: "1.75rem", fontWeight: 700 }}>{activeProducts}</p>
        </div>
        <div
          style={{
            border: "1px solid var(--card-border)",
            borderRadius: "var(--card-radius)",
            padding: "var(--space-md)",
            boxShadow: "var(--card-shadow)",
          }}
        >
          <p style={{ color: "var(--muted-color)", fontSize: "var(--font-size-sm)" }}>
            Total Stock
          </p>
          <p style={{ fontSize: "1.75rem", fontWeight: 700 }}>{totalStock}</p>
        </div>
      </section>
    </main>
  );
}
