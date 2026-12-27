import Link from "next/link";

const strategies = [
  {
    href: "/rendering/csr",
    title: "CSR — Client-Side Rendering",
    description: "Fetches products in the browser after mount using Axios.",
  },
  {
    href: "/rendering/ssr",
    title: "SSR — Server-Side Rendering",
    description: "Fetches products on the server on every request with dynamic rendering.",
  },
  {
    href: "/rendering/ssg",
    title: "SSG — Static Site Generation",
    description: "Fetches products at build time and serves the cached static HTML.",
  },
];

export default function RenderingPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="mb-2 text-3xl font-bold text-brand">
        Rendering Strategies
      </h1>
      <p className="mb-8 text-zinc-600 dark:text-slate-300">
        Compare how the same product data is rendered with CSR, SSR, and SSG.
      </p>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {strategies.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-colors hover:border-brand dark:border-slate-700 dark:bg-slate-800 dark:hover:border-brand"
          >
            <h2 className="text-lg font-bold text-zinc-900 dark:text-slate-100">
              {item.title}
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-slate-300">
              {item.description}
            </p>
          </Link>
        ))}
      </section>

      <section className="mt-10 overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50 dark:border-slate-700 dark:bg-slate-900">
              <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-slate-100">Strategy</th>
              <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-slate-100">Where Data Loads</th>
              <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-slate-100">View Source</th>
              <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-slate-100">SEO</th>
              <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-slate-100">First Paint</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-slate-700">
            <tr>
              <td className="px-4 py-3 font-semibold text-brand">CSR</td>
              <td className="px-4 py-3 text-zinc-700 dark:text-slate-300">Browser (after mount)</td>
              <td className="px-4 py-3 text-zinc-700 dark:text-slate-300">No product names (shows Loading...)</td>
              <td className="px-4 py-3 text-zinc-700 dark:text-slate-300">Weak</td>
              <td className="px-4 py-3 text-zinc-700 dark:text-slate-300">Shell first, data later</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-brand">SSR</td>
              <td className="px-4 py-3 text-zinc-700 dark:text-slate-300">Server (every request)</td>
              <td className="px-4 py-3 text-zinc-700 dark:text-slate-300">Full product names present</td>
              <td className="px-4 py-3 text-zinc-700 dark:text-slate-300">Strong</td>
              <td className="px-4 py-3 text-zinc-700 dark:text-slate-300">Waits for server fetch</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-brand">SSG</td>
              <td className="px-4 py-3 text-zinc-700 dark:text-slate-300">Server (at build time)</td>
              <td className="px-4 py-3 text-zinc-700 dark:text-slate-300">Full product names present</td>
              <td className="px-4 py-3 text-zinc-700 dark:text-slate-300">Strong</td>
              <td className="px-4 py-3 text-zinc-700 dark:text-slate-300">Fastest (cached HTML)</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  );
}
