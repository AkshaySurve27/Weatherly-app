import { Droplets, Wind } from "lucide-react";
import type { DailyForecast, TemperatureUnit } from "../types/weather";
import { formatTemp, formatWindSpeed } from "../utils/weather";
import { getWeatherIconUrl } from "../services/weatherApi";

interface ForecastCardProps {
  forecast: DailyForecast;
  unit: TemperatureUnit;
  index: number;
}

export function ForecastCard({ forecast, unit, index }: ForecastCardProps) {
  const isToday = forecast.dayName === "Today";

  return (
    <div
      data-testid={`card-forecast-${index}`}
      className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all
        ${isToday
          ? "bg-white/25 dark:bg-white/15 border-white/40 shadow-lg scale-[1.02]"
          : "bg-white/10 dark:bg-black/20 border-white/15 hover:bg-white/15 hover:scale-[1.01]"
        }`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <p className={`text-xs font-bold uppercase tracking-wider ${isToday ? "text-white" : "text-white/60"}`}>
        {forecast.dayName === "Tomorrow" ? "Tomorrow" : forecast.dayName.slice(0, 3)}
      </p>
      <img
        src={getWeatherIconUrl(forecast.icon, "2x")}
        alt={forecast.description}
        className="w-12 h-12 drop-shadow-md"
      />
      <p className="text-white/70 text-xs text-center capitalize leading-tight">{forecast.description}</p>
      <div className="flex flex-col items-center gap-0.5 mt-1">
        <p className="text-white font-bold text-base">{formatTemp(forecast.tempMax, unit)}</p>
        <p className="text-white/50 font-medium text-xs">{formatTemp(forecast.tempMin, unit)}</p>
      </div>
      <div className="flex flex-col gap-1 w-full mt-1 border-t border-white/10 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Droplets size={10} className="text-blue-300" />
            <span className="text-white/50 text-xs">{Math.round(forecast.humidity)}%</span>
          </div>
          <div className="flex items-center gap-1">
            <Wind size={10} className="text-green-300" />
            <span className="text-white/50 text-xs">{unit === "fahrenheit" ? `${Math.round(forecast.windSpeed * 2.237)}mph` : `${Math.round(forecast.windSpeed * 3.6)}km/h`}</span>
          </div>
        </div>
        {forecast.pop > 0 && (
          <div className="flex items-center gap-1">
            <span className="text-blue-300 text-xs">💧</span>
            <span className="text-white/50 text-xs">{Math.round(forecast.pop)}% chance</span>
          </div>
        )}
      </div>
    </div>
  );
}
