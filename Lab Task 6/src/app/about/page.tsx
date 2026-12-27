export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-slate-100">
        About This Project
      </h1>
      <p className="mb-6 leading-relaxed text-zinc-700 dark:text-slate-300">
        The Product Inventory Dashboard is a Next.js App Router application built
        for the Advance Webtech Practical Next.js lab series. It demonstrates
        reusable components, Axios API integration, responsive Tailwind CSS
        layouts, dark mode, and dynamic routing.
      </p>
      <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <p className="text-zinc-900 dark:text-slate-100">
          <strong>Name:</strong> Mohtasim Evne Helal Talha
        </p>
        <p className="mt-2 text-zinc-900 dark:text-slate-100">
          <strong>Student ID:</strong> 23-54919-3
        </p>
      </div>
    </main>
  );
}
