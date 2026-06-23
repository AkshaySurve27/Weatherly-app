import { Droplets, Wind, Gauge, Eye, Sunrise, Sunset, Thermometer, Heart } from "lucide-react";
import type { CurrentWeather, TemperatureUnit } from "../types/weather";
import { formatTemp, formatWindSpeed, formatPressure, formatVisibility, formatTime, getHumidityLabel } from "../utils/weather";
import { getWeatherIconUrl } from "../services/weatherApi";
import { ShareButton } from "./ShareButton";

interface CurrentWeatherCardProps {
  weather: CurrentWeather;
  unit: TemperatureUnit;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function CurrentWeatherCard({ weather, unit, isFavorite, onToggleFavorite }: CurrentWeatherCardProps) {
  const condition = weather.weather[0];
  const tz = weather.timezone;
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <section
      aria-label={`Current weather for ${weather.name}`}
      className="glass-card rounded-3xl p-6 md:p-8 relative overflow-hidden animate-slide-up"
    >
      {/* Subtle inner glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-3xl" aria-hidden="true" />

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 relative z-10">
        {/* Left — main info */}
        <div className="flex-1 min-w-0">
          {/* City header */}
          <div className="flex items-start justify-between gap-3 mb-5">
            <div className="min-w-0">
              <h1
                data-testid="text-city-name"
                className="text-3xl md:text-4xl font-black text-white leading-tight truncate"
              >
                {weather.name}
              </h1>
              <p className="text-white/60 text-sm font-medium mt-1">
                {weather.sys.country} &nbsp;·&nbsp; {today}
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <ShareButton
                cityName={weather.name}
                country={weather.sys.country}
                temperature={formatTemp(weather.main.temp, unit)}
                condition={condition.description}
              />
              <button
                data-testid="button-toggle-favorite"
                onClick={onToggleFavorite}
                aria-label={isFavorite ? `Remove ${weather.name} from favorites` : `Add ${weather.name} to favorites`}
                aria-pressed={isFavorite}
                className="flex-shrink-0 p-2.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-90 transition-all border border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <Heart
                  size={18}
                  className={`transition-all ${isFavorite ? "text-red-400 fill-red-400 scale-110" : "text-white/50"}`}
                />
              </button>
            </div>
          </div>

          {/* Temperature + icon */}
          <div className="flex items-center gap-4 mb-4">
            <img
              src={getWeatherIconUrl(condition.icon, "4x")}
              alt={condition.description}
              width={80}
              height={80}
              className="w-20 h-20 drop-shadow-lg flex-shrink-0"
            />
            <div>
              <p
                data-testid="text-temperature"
                className="text-6xl md:text-7xl font-black text-white tracking-tighter leading-none"
                aria-label={formatTemp(weather.main.temp, unit)}
              >
                {formatTemp(weather.main.temp, unit)}
              </p>
              <p
                data-testid="text-condition"
                className="text-white/80 text-base font-semibold capitalize mt-2"
              >
                {condition.description}
              </p>
            </div>
          </div>

          {/* Feels like + range */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="flex items-center gap-1.5 text-white/60 text-sm">
              <Thermometer size={13} className="text-white/40" aria-hidden="true" />
              Feels like <span className="text-white/90 font-semibold ml-1">{formatTemp(weather.main.feels_like, unit)}</span>
            </span>
            <span className="text-white/30 hidden sm:inline" aria-hidden="true">·</span>
            <span className="text-white/60 text-sm">
              H <span className="text-white/90 font-semibold">{formatTemp(weather.main.temp_max, unit)}</span>
              <span className="mx-1.5 text-white/30" aria-hidden="true">/</span>
              L <span className="text-white/90 font-semibold">{formatTemp(weather.main.temp_min, unit)}</span>
            </span>
          </div>
        </div>

        {/* Right — stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-2.5 md:min-w-[280px]" role="list" aria-label="Weather details">
          <StatCard
            icon={<Droplets size={15} className="text-blue-300" aria-hidden="true" />}
            label="Humidity"
            value={`${weather.main.humidity}%`}
            sub={getHumidityLabel(weather.main.humidity)}
          />
          <StatCard
            icon={<Wind size={15} className="text-green-300" aria-hidden="true" />}
            label="Wind"
            value={formatWindSpeed(weather.wind.speed, unit)}
          />
          <StatCard
            icon={<Gauge size={15} className="text-purple-300" aria-hidden="true" />}
            label="Pressure"
            value={formatPressure(weather.main.pressure)}
          />
          <StatCard
            icon={<Eye size={15} className="text-yellow-300" aria-hidden="true" />}
            label="Visibility"
            value={formatVisibility(weather.visibility)}
          />
          <StatCard
            icon={<Sunrise size={15} className="text-orange-300" aria-hidden="true" />}
            label="Sunrise"
            value={formatTime(weather.sys.sunrise, tz)}
          />
          <StatCard
            icon={<Sunset size={15} className="text-pink-300" aria-hidden="true" />}
            label="Sunset"
            value={formatTime(weather.sys.sunset, tz)}
          />
        </div>
      </div>
    </section>
  );
}

function StatCard({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub?: string }) {
  return (
    <div
      role="listitem"
      className="flex flex-col gap-1.5 p-3 rounded-2xl bg-white/8 hover:bg-white/12 border border-white/10 transition-colors"
    >
      <div className="flex items-center gap-1.5">
        {icon}
        <span className="text-white/45 text-xs font-semibold uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-white font-bold text-sm leading-none">{value}</p>
      {sub && <p className="text-white/40 text-xs">{sub}</p>}
    </div>
  );
}
