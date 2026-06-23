import { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";
import type { ChartDataPoint, TemperatureUnit } from "../types/weather";

interface WeatherChartsProps {
  data: ChartDataPoint[];
  unit: TemperatureUnit;
}

type ChartTab = "temperature" | "humidity" | "wind";

const TABS: { key: ChartTab; label: string; emoji: string }[] = [
  { key: "temperature", label: "Temperature", emoji: "🌡️" },
  { key: "humidity", label: "Humidity", emoji: "💧" },
  { key: "wind", label: "Wind Speed", emoji: "💨" },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string }>;
  label?: string;
  tab: ChartTab;
  unit: TemperatureUnit;
}

function CustomTooltip({ active, payload, label, tab, unit }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  const val = payload[0].value;
  let display = "";
  if (tab === "temperature") display = unit === "fahrenheit" ? `${val}°F` : `${val}°C`;
  else if (tab === "humidity") display = `${val}%`;
  else display = unit === "fahrenheit" ? `${val} mph` : `${val} km/h`;

  return (
    <div className="bg-gray-900/95 backdrop-blur border border-white/20 rounded-xl px-3 py-2 shadow-xl">
      <p className="text-white/50 text-xs mb-0.5">{label}</p>
      <p className="text-white font-bold text-sm">{display}</p>
    </div>
  );
}

export function WeatherCharts({ data, unit }: WeatherChartsProps) {
  const [activeTab, setActiveTab] = useState<ChartTab>("temperature");

  const colorMap: Record<ChartTab, { stroke: string; fill: string; bar: string }> = {
    temperature: { stroke: "#f97316", fill: "rgba(249,115,22,0.2)", bar: "#f97316" },
    humidity: { stroke: "#38bdf8", fill: "rgba(56,189,248,0.2)", bar: "#38bdf8" },
    wind: { stroke: "#a78bfa", fill: "rgba(167,139,250,0.2)", bar: "#a78bfa" },
  };

  const c = colorMap[activeTab];

  const formatted = data.map((d) => ({
    ...d,
    label: `${d.date} ${d.time}`,
    display: d.time,
  }));

  return (
    <div className="glass-card rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white font-bold text-lg">Analytics</h2>
        <div className="flex gap-1 p-1 rounded-xl bg-white/10 border border-white/15">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              data-testid={`button-chart-tab-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === tab.key
                  ? "bg-white/90 text-gray-800"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <span className="mr-1">{tab.emoji}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="h-52" data-testid="chart-weather-analytics">
        <ResponsiveContainer width="100%" height="100%">
          {activeTab === "humidity" ? (
            <BarChart data={formatted} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="display" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} axisLine={false} tickLine={false} interval={2} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip tab={activeTab} unit={unit} />} />
              <Bar dataKey="humidity" fill={c.bar} radius={[4, 4, 0, 0]} maxBarSize={24} />
            </BarChart>
          ) : (
            <AreaChart data={formatted} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id={`grad-${activeTab}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={c.stroke} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={c.stroke} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="display" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} axisLine={false} tickLine={false} interval={2} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip tab={activeTab} unit={unit} />} />
              <Area
                type="monotone"
                dataKey={activeTab === "temperature" ? "temp" : "windSpeed"}
                stroke={c.stroke}
                fill={`url(#grad-${activeTab})`}
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: c.stroke, stroke: "white", strokeWidth: 2 }}
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>

      <p className="text-white/30 text-xs mt-3 text-center">Showing next 48 hours · 3-hour intervals</p>
    </div>
  );
}
