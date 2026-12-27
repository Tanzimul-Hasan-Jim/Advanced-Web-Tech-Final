"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header style={{ borderBottom: "1px solid var(--card-border)", padding: "var(--space-md)" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: "72rem", margin: "0 auto" }}>
        <Link href="/" style={{ fontWeight: 700, fontSize: "var(--font-size-lg)", color: "var(--primary-color)", textDecoration: "none" }}>
          Product Inventory
        </Link>
        <ul style={{ display: "flex", gap: "var(--space-md)", listStyle: "none", margin: 0, padding: 0 }}>
          {links.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  style={{
                    textDecoration: "none",
                    fontWeight: isActive ? 700 : 400,
                    color: isActive ? "var(--primary-color)" : "var(--foreground)",
                    borderBottom: isActive ? "2px solid var(--primary-color)" : "none",
                    paddingBottom: "2px",
                  }}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
