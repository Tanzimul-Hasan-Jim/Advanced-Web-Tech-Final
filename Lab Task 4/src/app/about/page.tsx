export default function AboutPage() {
  return (
    <main style={{ maxWidth: "48rem", margin: "0 auto", padding: "var(--space-lg)" }}>
      <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: "var(--space-md)" }}>
        About This Project
      </h1>
      <p style={{ marginBottom: "var(--space-md)", lineHeight: 1.6 }}>
        The Product Inventory Dashboard is a Next.js App Router application built
        for the Advance Webtech Practical Next.js lab series. It demonstrates
        reusable components, TypeScript types, CSS variables, CSS Modules, and
        file-based dynamic routing.
      </p>
      <div
        style={{
          border: "1px solid var(--card-border)",
          borderRadius: "var(--card-radius)",
          padding: "var(--space-md)",
          boxShadow: "var(--card-shadow)",
        }}
      >
        <p>
          <strong>Name:</strong> Mohtasim Evne Helal Talha
        </p>
        <p style={{ marginTop: "var(--space-sm)" }}>
          <strong>Student ID:</strong> 23-54919-3
        </p>
      </div>
    </main>
  );
}
