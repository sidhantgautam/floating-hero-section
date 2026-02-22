"use client";
import "../app/globals.css";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    root.classList.toggle("dark");

    const darkNow = root.classList.contains("dark");
    setIsDark(darkNow);

    localStorage.setItem("theme", darkNow ? "dark" : "light");
  };

  return (
    <button
      onClick={toggleTheme}
      className="
        fixed top-4 right-4
        flex items-center gap-2
        px-4 py-2
        rounded-full
        bg-slate-900 text-white
        dark:bg-white dark:text-slate-900
        shadow-lg
        hover:scale-105
        transition-all duration-300
      "
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
      <span className="text-sm font-medium">
        {isDark ? "Light Mode" : "Dark Mode"}
      </span>
    </button>
  );
}