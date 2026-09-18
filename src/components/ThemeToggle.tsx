"use client";

import { useState } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeInitScript() {
  const script = `
    try {
      var t = localStorage.getItem('theme');
      if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    } catch (e) {}
  `;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

function detectInitialTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "dark";
  const current = document.documentElement.getAttribute("data-theme");
  if (current === "light" || current === "dark") return current;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function ThemeToggle({ label = "Cambia tema" }: { label?: string }) {
  const [theme, setTheme] = useState<"light" | "dark">(detectInitialTheme);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // localStorage non disponibile (modalità privata): il tema resta solo per questa sessione
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label={label}
      suppressHydrationWarning
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition hover:text-foreground"
    >
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
