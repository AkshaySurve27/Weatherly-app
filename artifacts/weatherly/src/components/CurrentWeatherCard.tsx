import { Droplets, Wind, Gauge, Eye, Sunrise, Sunset, Thermometer, Heart, HeartOff } from "lucide-react";
import type { CurrentWeather, TemperatureUnit } from "../types/weather";
import { formatTemp, formatWindSpeed, formatPressure, formatVisibility, formatTime } from "../utils/weather";
import { getWeatherIconUrl } from "../services/weatherApi";

interface CurrentWeatherCardProps {
  weather: CurrentWeather;
  unit: TemperatureUnit;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function CurrentWeatherCard({ weather, unit, isFavorite, onToggleFavorite }: CurrentWeatherCardProps) {
  const condition = weather.weather[0];
  const tz = weather.timezone;

  return (
    <div className="glass-card rounded-3xl p-6 md:p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none rounded-3xl" />

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 relative z-10">
        {/* Left — main info */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h1 data-testid="text-city-name" className="text-3xl md:text-4xl font-bold text-white leading-tight">
                {weather.name}
              </h1>
              <p className="text-white/70 text-sm font-medium mt-0.5">{weather.sys.country} • {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</p>
            </div>
            <button
              data-testid="button-toggle-favorite"
              onClick={onToggleFavorite}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all border border-white/20"
              title={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              {isFavorite ? (
                <Heart size={18} className="text-red-400 fill-red-400" />
              ) : (
                <HeartOff size={18} className="text-white/60" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <img
              src={getWeatherIconUrl(condition.icon, "4x")}
              alt={condition.description}
              className="w-20 h-20 drop-shadow-lg"
            />
            <div>
              <p data-testid="text-temperature" className="text-6xl md:text-7xl font-black text-white tracking-tighter">
                {formatTemp(weather.main.temp, unit)}
              </p>
              <p data-testid="text-condition" className="text-white/80 text-base font-medium capitalize mt-1">
                {condition.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-3">
            <Thermometer size={14} className="text-white/50" />
            <span className="text-white/60 text-sm">
              Feels like <span className="text-white/90 font-semibold">{formatTemp(weather.main.feels_like, unit)}</span>
              <span className="mx-2">·</span>
              H: <span className="text-white/90 font-semibold">{formatTemp(weather.main.temp_max, unit)}</span>
              <span className="mx-2">·</span>
              L: <span className="text-white/90 font-semibold">{formatTemp(weather.main.temp_min, unit)}</span>
            </span>
          </div>
        </div>

        {/* Right — stats grid */}
        <div className="grid grid-cols-2 gap-3 md:min-w-[260px]">
          <StatCard icon={<Droplets size={16} className="text-blue-300" />} label="Humidity" value={`${weather.main.humidity}%`} />
          <StatCard icon={<Wind size={16} className="text-green-300" />} label="Wind" value={formatWindSpeed(weather.wind.speed, unit)} />
          <StatCard icon={<Gauge size={16} className="text-purple-300" />} label="Pressure" value={formatPressure(weather.main.pressure)} />
          <StatCard icon={<Eye size={16} className="text-yellow-300" />} label="Visibility" value={formatVisibility(weather.visibility)} />
          <StatCard icon={<Sunrise size={16} className="text-orange-300" />} label="Sunrise" value={formatTime(weather.sys.sunrise, tz)} />
          <StatCard icon={<Sunset size={16} className="text-pink-300" />} label="Sunset" value={formatTime(weather.sys.sunset, tz)} />
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 p-3 rounded-2xl bg-white/10 dark:bg-black/20 border border-white/15">
      <div className="flex items-center gap-1.5">
        {icon}
        <span className="text-white/50 text-xs font-medium uppercase tracking-wide">{label}</span>
      </div>
      <p className="text-white font-bold text-sm">{value}</p>
    </div>
  );
}
