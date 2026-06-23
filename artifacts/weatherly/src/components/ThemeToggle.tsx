import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  theme: "light" | "dark";
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      data-testid="button-toggle-theme"
      onClick={onToggle}
      className="p-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 transition-all"
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {theme === "light" ? (
        <Moon size={16} className="text-white" />
      ) : (
        <Sun size={16} className="text-yellow-300" />
      )}
    </button>
  );
}
