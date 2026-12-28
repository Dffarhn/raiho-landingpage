"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

export default function ThemeToggle() {
  const { toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Ganti tema terang atau gelap"
      className="flex size-11 items-center justify-center rounded-[10px] transition-colors hover:bg-current/10"
    >
      <Moon size={18} strokeWidth={1.5} className="dark:hidden" aria-hidden />
      <Sun size={18} strokeWidth={1.5} className="hidden dark:block" aria-hidden />
    </button>
  );
}
