"use client";

import { useSyncExternalStore } from "react";

type Theme = "dark" | "light";
const DEFAULT_THEME: Theme = "dark";

function readTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be unavailable (private mode); the choice still applies to this page.
  }
}

const Moon = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
    <path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

const Sun = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
    <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
    <path d="M8 1v1.6M8 13.4V15M1 8h1.6M13.4 8H15M3 3l1.1 1.1M11.9 11.9 13 13M3 13l1.1-1.1M11.9 4.1 13 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export function ThemePicker() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME);
  return (
    <div className="theme-picker" role="group" aria-label="Color theme">
      <button type="button" aria-pressed={theme === "dark"} onClick={() => applyTheme("dark")}>
        <Moon />
        <span>Dark</span>
      </button>
      <button type="button" aria-pressed={theme === "light"} onClick={() => applyTheme("light")}>
        <Sun />
        <span>Light</span>
      </button>
    </div>
  );
}
