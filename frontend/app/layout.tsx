import React, { useState, useEffect, ReactNode, useCallback } from "react";
import { Link } from "../lib/router";
import SpotifyWidget from "../components/SpotifyWidget";

type Theme = "light" | "dark";

const SunIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-[18px] h-[18px]"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
  </svg>
);

const MoonIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-[18px] h-[18px]"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
  </svg>
);

const getInitialTheme = (): Theme => {
  if (typeof window === "undefined") return "light";
  const stored = window.localStorage.getItem("theme") as Theme | null;
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const navLink =
  "inline-flex items-center h-11 px-3 rounded-full text-[14px] transition-colors";

export default function Layout({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme());

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    window.localStorage?.setItem("theme", theme);
    window.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }));
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <div className="min-h-screen bg-canvas text-ink transition-colors duration-500">
      <main className="max-w-3xl mx-auto px-6 pt-12 pb-16 md:pt-24">
        <nav
          className="flex items-center justify-end gap-1 -mr-3 mb-12 md:mb-16"
          aria-label="Main"
        >
          <Link href="/" className={navLink}>
            Home
          </Link>
          <Link href="/music" className={navLink}>
            Music
          </Link>
          <button
            type="button"
            aria-label={`Switch to ${nextTheme} mode`}
            onClick={toggleTheme}
            className="w-11 h-11 inline-flex items-center justify-center rounded-full text-ink-2 hover:text-ink hover:bg-surface transition-colors"
            title={`Switch to ${nextTheme} mode`}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </nav>

        <header className="mb-16">
          <h1 className="text-[32px] leading-tight font-semibold tracking-tight text-ink">
            Jason Wu
          </h1>
          <p className="mt-1 text-[17px] text-ink-2">
            CS @ Queen&rsquo;s University
          </p>
          <div className="mt-6">
            <SpotifyWidget variant="minimal" />
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}
