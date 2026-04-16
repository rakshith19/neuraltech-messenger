"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "dashboard-theme";

export function DarkModeSettings() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(STORAGE_KEY);
    let on = false;
    if (stored === "dark") on = true;
    else if (stored === "light") on = false;
    else on = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(on);
    document.documentElement.classList.toggle("dark", on);
  }, []);

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    setDark(next);
  }

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-zinc-200/60 bg-white p-8 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.1)]">
      <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Dark mode</h1>
      <p className="mt-2 text-sm text-zinc-500">
        Toggle dark theme for this app. Your choice is saved in the browser.
      </p>
      <button
        type="button"
        onClick={toggle}
        disabled={!mounted}
        className="mt-6 rounded-2xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(15,23,42,0.35)] transition hover:bg-zinc-800 disabled:opacity-50"
      >
        {mounted ? (dark ? "Switch to light mode" : "Switch to dark mode") : "…"}
      </button>
    </div>
  );
}
