import type { TemperatureUnit } from "../types/weather";

interface UnitToggleProps {
  unit: TemperatureUnit;
  onToggle: () => void;
}

export function UnitToggle({ unit, onToggle }: UnitToggleProps) {
  return (
    <button
      data-testid="button-toggle-unit"
      onClick={onToggle}
      className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 transition-all"
      title="Toggle temperature unit"
    >
      <span className={`text-sm font-bold transition-all ${unit === "celsius" ? "text-white" : "text-white/40"}`}>°C</span>
      <span className="text-white/30 text-xs mx-0.5">/</span>
      <span className={`text-sm font-bold transition-all ${unit === "fahrenheit" ? "text-white" : "text-white/40"}`}>°F</span>
    </button>
  );
}
