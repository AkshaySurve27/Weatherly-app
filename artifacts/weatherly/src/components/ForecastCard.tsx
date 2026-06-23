import { Droplets, Wind } from "lucide-react";
import type { DailyForecast, TemperatureUnit } from "../types/weather";
import { formatTemp } from "../utils/weather";
import { getWeatherIconUrl } from "../services/weatherApi";

interface ForecastCardProps {
  forecast: DailyForecast;
  unit: TemperatureUnit;
  index: number;
}

export function ForecastCard({ forecast, unit, index }: ForecastCardProps) {
  const isToday = forecast.dayName === "Today";
  const windSpeed = unit === "fahrenheit"
    ? `${Math.round(forecast.windSpeed * 2.237)} mph`
    : `${Math.round(forecast.windSpeed * 3.6)} km/h`;

  return (
    <article
      data-testid={`card-forecast-${index}`}
      aria-label={`${forecast.dayName}: ${forecast.description}, high ${formatTemp(forecast.tempMax, unit)}, low ${formatTemp(forecast.tempMin, unit)}`}
      className={`
        flex flex-col items-center gap-2.5 p-4 rounded-2xl border
        transition-all duration-200 cursor-default animate-slide-up
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40
        ${isToday
          ? "bg-white/22 border-white/35 shadow-lg ring-1 ring-white/10"
          : "bg-white/8 border-white/12 hover:bg-white/14 hover:border-white/20 hover:-translate-y-0.5"
        }
      `}
      style={{ animationDelay: `${index * 70}ms` }}
    >
      {/* Day label */}
      <p className={`text-xs font-bold uppercase tracking-widest ${isToday ? "text-white" : "text-white/55"}`}>
        {forecast.dayName === "Tomorrow" ? "Tmrw" : forecast.dayName.slice(0, 3)}
      </p>

      {/* Weather icon */}
      <img
        src={getWeatherIconUrl(forecast.icon, "2x")}
        alt={forecast.description}
        width={48}
        height={48}
        className="w-12 h-12 drop-shadow-md"
      />

      {/* Condition */}
      <p className="text-white/65 text-xs text-center capitalize leading-snug line-clamp-2 min-h-[2rem]">
        {forecast.description}
      </p>

      {/* Temps */}
      <div className="flex flex-col items-center gap-0.5">
        <p className="text-white font-bold text-base leading-none">{formatTemp(forecast.tempMax, unit)}</p>
        <p className="text-white/40 font-medium text-xs leading-none">{formatTemp(forecast.tempMin, unit)}</p>
      </div>

      {/* Details row */}
      <div className="w-full border-t border-white/10 pt-2.5 space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-white/45 text-xs">
            <Droplets size={9} className="text-blue-300" aria-hidden="true" />
            {Math.round(forecast.humidity)}%
          </span>
          <span className="flex items-center gap-1 text-white/45 text-xs">
            <Wind size={9} className="text-green-300" aria-hidden="true" />
            {windSpeed}
          </span>
        </div>
        {forecast.pop > 5 && (
          <div className="flex items-center gap-1">
            <div
              className="h-1 rounded-full bg-white/10 flex-1 overflow-hidden"
              role="progressbar"
              aria-valuenow={Math.round(forecast.pop)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${Math.round(forecast.pop)}% rain chance`}
            >
              <div
                className="h-full rounded-full bg-blue-400/60 transition-all"
                style={{ width: `${forecast.pop}%` }}
              />
            </div>
            <span className="text-blue-300/80 text-xs flex-shrink-0">{Math.round(forecast.pop)}%</span>
          </div>
        )}
      </div>
    </article>
  );
}
