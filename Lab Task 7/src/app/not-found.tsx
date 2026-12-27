import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12 text-center sm:px-6">
      <h1 className="mb-3 text-3xl font-bold text-zinc-900 dark:text-slate-100">
        404 - Page Not Found
      </h1>
      <p className="mb-6 text-zinc-600 dark:text-slate-300">
        The requested resource could not be found.
      </p>
      <Link
        href="/"
        className="inline-flex rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        Return Home
      </Link>
    </main>
  );
}
