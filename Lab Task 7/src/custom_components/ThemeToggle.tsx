"use client";

import { useEffect, useState } from "react";
import Button from "@/custom_components/Button";

const STORAGE_KEY = "product-dashboard-theme";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const isDark =
      localStorage.getItem(STORAGE_KEY) === "dark" ||
      document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", isDark);
    const frame = requestAnimationFrame(() => setDark(isDark));
    return () => cancelAnimationFrame(frame);
  }, []);

  function toggleTheme() {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
  }

  return (
    <Button
      variant="secondary"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="px-3 py-1.5 text-xs"
    >
      {dark ? "Light" : "Dark"}
    </Button>
  );
}
