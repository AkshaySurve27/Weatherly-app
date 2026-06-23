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
  ReferenceLine,
} from "recharts";
import type { ChartDataPoint, TemperatureUnit } from "../types/weather";

interface WeatherChartsProps {
  data: ChartDataPoint[];
  unit: TemperatureUnit;
}

type ChartTab = "temperature" | "humidity" | "wind";

const TABS: { key: ChartTab; label: string; emoji: string; color: string }[] = [
  { key: "temperature", label: "Temperature", emoji: "🌡️", color: "#f97316" },
  { key: "humidity", label: "Humidity", emoji: "💧", color: "#38bdf8" },
  { key: "wind", label: "Wind", emoji: "💨", color: "#a78bfa" },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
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

  const tabInfo = TABS.find((t) => t.key === tab)!;

  return (
    <div className="bg-gray-950/95 backdrop-blur border border-white/15 rounded-xl px-3 py-2.5 shadow-xl pointer-events-none">
      <p className="text-white/40 text-xs mb-1">{label}</p>
      <p className="font-bold text-sm" style={{ color: tabInfo.color }}>{display}</p>
    </div>
  );
}

export function WeatherCharts({ data, unit }: WeatherChartsProps) {
  const [activeTab, setActiveTab] = useState<ChartTab>("temperature");

  const tabInfo = TABS.find((t) => t.key === activeTab)!;

  const formatted = data.map((d) => ({
    ...d,
    display: d.time,
  }));

  // Compute avg for reference line
  const values = formatted.map((d) =>
    activeTab === "temperature" ? d.temp : activeTab === "humidity" ? d.humidity : d.windSpeed
  );
  const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length);

  return (
    <section aria-label="Weather analytics charts" className="glass-card rounded-3xl p-5 md:p-6 animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-5 gap-3">
        <div>
          <h2 className="text-white font-bold text-base">Analytics</h2>
          <p className="text-white/40 text-xs mt-0.5">Next 48 hours · 3-hour intervals</p>
        </div>
        <div
          role="tablist"
          aria-label="Select chart type"
          className="flex gap-1 p-1 rounded-xl bg-white/8 border border-white/10"
        >
          {TABS.map((tab) => (
            <button
              key={tab.key}
              role="tab"
              aria-selected={activeTab === tab.key}
              data-testid={`button-chart-tab-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                activeTab === tab.key
                  ? "bg-white/90 text-gray-900 shadow-sm"
                  : "text-white/55 hover:text-white"
              }`}
            >
              <span aria-hidden="true" className="mr-1">{tab.emoji}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div
        className="h-52 md:h-60"
        data-testid="chart-weather-analytics"
        role="img"
        aria-label={`${tabInfo.label} chart for next 48 hours`}
      >
        <ResponsiveContainer width="100%" height="100%">
          {activeTab === "humidity" ? (
            <BarChart data={formatted} margin={{ top: 8, right: 4, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis
                dataKey="display"
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10, fontFamily: "Inter" }}
                axisLine={false}
                tickLine={false}
                interval={3}
              />
              <YAxis
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10, fontFamily: "Inter" }}
                axisLine={false}
                tickLine={false}
                domain={[0, 100]}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip content={<CustomTooltip tab={activeTab} unit={unit} />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
              <ReferenceLine y={avg} stroke="rgba(255,255,255,0.2)" strokeDasharray="4 4" label={{ value: `avg ${avg}%`, fill: "rgba(255,255,255,0.3)", fontSize: 10 }} />
              <Bar dataKey="humidity" fill={tabInfo.color} radius={[4, 4, 0, 0]} maxBarSize={20} opacity={0.85} />
            </BarChart>
          ) : (
            <AreaChart data={formatted} margin={{ top: 8, right: 4, left: -24, bottom: 0 }}>
              <defs>
                <linearGradient id={`grad-${activeTab}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={tabInfo.color} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={tabInfo.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis
                dataKey="display"
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10, fontFamily: "Inter" }}
                axisLine={false}
                tickLine={false}
                interval={3}
              />
              <YAxis
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10, fontFamily: "Inter" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => activeTab === "temperature" ? `${v}°` : `${v}`}
              />
              <Tooltip content={<CustomTooltip tab={activeTab} unit={unit} />} cursor={{ stroke: "rgba(255,255,255,0.15)", strokeWidth: 1 }} />
              <ReferenceLine
                y={avg}
                stroke="rgba(255,255,255,0.15)"
                strokeDasharray="4 4"
              />
              <Area
                type="monotone"
                dataKey={activeTab === "temperature" ? "temp" : "windSpeed"}
                stroke={tabInfo.color}
                fill={`url(#grad-${activeTab})`}
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 4, fill: tabInfo.color, stroke: "white", strokeWidth: 2 }}
                isAnimationActive={true}
                animationDuration={600}
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </section>
  );
}
