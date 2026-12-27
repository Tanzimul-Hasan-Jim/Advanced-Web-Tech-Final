"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "@/custom_components/ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/rendering", label: "Rendering" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-zinc-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <nav className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="text-lg font-bold text-brand transition-colors hover:text-brand-dark"
          >
            Product Inventory
          </Link>

          <div className="flex items-center gap-2 sm:hidden">
            <ThemeToggle />
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>

          <ul className="hidden items-center gap-6 sm:flex">
            {links.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`pb-1 text-sm font-medium transition-colors hover:text-brand ${
                      isActive
                        ? "border-b-2 border-brand text-brand"
                        : "text-zinc-700 dark:text-slate-200"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </div>

        {menuOpen && (
          <ul className="mt-4 flex flex-col gap-3 border-t border-zinc-200 pt-3 sm:hidden dark:border-slate-700">
            {links.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-md px-2 py-1 text-sm font-medium transition-colors hover:bg-zinc-100 hover:text-brand dark:hover:bg-slate-800 ${
                      isActive ? "text-brand" : "text-zinc-700 dark:text-slate-200"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </nav>
    </header>
  );
}
