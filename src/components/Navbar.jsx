import { useEffect, useState } from "react";
import { PROFILE } from "../data/portfolioData";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "./Icons";

const NAV_LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
];

function getSystemPrefersDark() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getInitialThemeState() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") {
      return { mode: saved, isSystem: false };
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return { mode: getSystemPrefersDark() ? "dark" : "light", isSystem: true };
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeState, setThemeState] = useState(getInitialThemeState);

  const isDark = themeState.mode === "dark";

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", isDark ? "#111110" : "#F8F7F4");
    }
  }, [isDark]);

  useEffect(() => {
    if (!themeState.isSystem || !window.matchMedia) return undefined;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event) => {
      setThemeState({
        mode: event.matches ? "dark" : "light",
        isSystem: true,
      });
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, [themeState.isSystem]);

  const toggleTheme = () => {
    const nextMode = isDark ? "light" : "dark";
    try {
      localStorage.setItem("theme", nextMode);
    } catch {
      // Ignore storage access errors
    }
    setThemeState({ mode: nextMode, isSystem: false });
  };

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b border-stone-250">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10 h-[72px] flex items-center justify-between">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-ink font-bold text-[17px] tracking-tight hover:text-ink no-underline"
        >
          <span
            className="w-2.5 h-2.5 rounded-full bg-accent shrink-0"
            aria-hidden="true"
          />
          <span>{PROFILE.handle}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-muted hover:text-ink transition-colors no-underline"
            >
              {item.label}
            </a>
          ))}

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDark}
              title={
                themeState.isSystem
                  ? `Following system theme (${themeState.mode})`
                  : `Theme: ${themeState.mode}`
              }
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-250 bg-surface text-ink-muted hover:text-ink hover:border-stone-350 transition-colors"
            >
              {isDark ? (
                <SunIcon className="w-4 h-4" />
              ) : (
                <MoonIcon className="w-4 h-4" />
              )}
            </button>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-accent-solid hover:bg-accent-hover text-white text-sm font-semibold transition-colors no-underline"
            >
              Contact
            </a>
          </div>
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-250 bg-surface text-ink-muted hover:text-ink hover:border-stone-350 transition-colors"
          >
            {isDark ? (
              <SunIcon className="w-4 h-4" />
            ) : (
              <MoonIcon className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-250 bg-surface text-ink hover:border-stone-350 transition-colors"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-stone-250 bg-paper px-6 py-4 flex flex-col gap-2"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="py-2.5 px-2 text-sm font-medium text-ink-muted hover:text-ink rounded-lg hover:bg-stone-150 transition-colors no-underline"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleLinkClick}
            className="mt-2 inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-accent-solid hover:bg-accent-hover text-white text-sm font-semibold transition-colors no-underline"
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
