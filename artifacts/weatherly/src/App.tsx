import { useMemo } from "react";
import { useWeather } from "./hooks/useWeather";
import { useTheme } from "./hooks/useTheme";
import { SearchBar } from "./components/SearchBar";
import { CurrentWeatherCard } from "./components/CurrentWeatherCard";
import { ForecastCard } from "./components/ForecastCard";
import { WeatherCharts } from "./components/WeatherCharts";
import { FavoritesPanel } from "./components/FavoritesPanel";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { ErrorMessage } from "./components/ErrorMessage";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { UnitToggle } from "./components/UnitToggle";
import { ThemeToggle } from "./components/ThemeToggle";
import { groupForecastByDay, buildChartData, getWeatherTheme } from "./utils/weather";
import type { FavoriteCity } from "./hooks/useWeather";

const THEME_GRADIENTS: Record<string, string> = {
  sunny: "from-amber-400 via-orange-400 to-yellow-500",
  cloudy: "from-slate-500 via-gray-500 to-slate-600",
  rainy: "from-blue-600 via-indigo-600 to-blue-800",
  snowy: "from-blue-200 via-slate-300 to-blue-400",
  default: "from-indigo-500 via-purple-600 to-blue-700",
};

const THEME_BG_DARK: Record<string, string> = {
  sunny: "from-amber-900 via-orange-900 to-yellow-950",
  cloudy: "from-slate-900 via-gray-900 to-slate-950",
  rainy: "from-blue-950 via-indigo-950 to-slate-950",
  snowy: "from-slate-900 via-blue-950 to-slate-950",
  default: "from-indigo-950 via-purple-950 to-slate-950",
};

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    current,
    forecast,
    loading,
    error,
    unit,
    searchHistory,
    favorites,
    searchByCity,
    detectLocation,
    toggleUnit,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    clearHistory,
    setError,
  } = useWeather();

  const weatherTheme = current ? getWeatherTheme(current.weather[0].main) : "default";
  const gradient = theme === "dark" ? THEME_BG_DARK[weatherTheme] : THEME_GRADIENTS[weatherTheme];

  const dailyForecasts = useMemo(
    () => (forecast ? groupForecastByDay(forecast.list) : []),
    [forecast]
  );

  const chartData = useMemo(
    () => (forecast ? buildChartData(forecast.list, unit) : []),
    [forecast, unit]
  );

  const favoriteCity: FavoriteCity | null = current
    ? { id: current.id, name: current.name, country: current.sys.country }
    : null;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${gradient} transition-all duration-700`}>
      {/* Animated background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/5 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-white/5 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/3 blur-3xl" />
      </div>

      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/10 border-b border-white/10">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-4">
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-2xl">🌤️</span>
              <span className="font-black text-white text-xl tracking-tight hidden sm:block">Weatherly</span>
            </div>
            <div className="flex-1">
              <SearchBar
                onSearch={searchByCity}
                onDetectLocation={detectLocation}
                searchHistory={searchHistory}
                onClearHistory={clearHistory}
                loading={loading}
              />
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <UnitToggle unit={unit} onToggle={toggleUnit} />
              <ThemeToggle theme={theme} onToggle={toggleTheme} />
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-6xl mx-auto px-4 py-6 space-y-5">
          {/* Error */}
          {error && (
            <ErrorMessage message={error} onDismiss={() => setError(null)} />
          )}

          {/* Loading */}
          {loading && <LoadingSpinner />}

          {/* Welcome screen */}
          {!loading && !current && !error && (
            <WelcomeScreen onDetectLocation={detectLocation} />
          )}

          {/* Favorites bar (always visible when present) */}
          {favorites.length > 0 && (
            <FavoritesPanel
              favorites={favorites}
              onSelect={searchByCity}
              onRemove={removeFavorite}
            />
          )}

          {/* Weather content */}
          {!loading && current && (
            <>
              {/* Current weather */}
              <CurrentWeatherCard
                weather={current}
                unit={unit}
                isFavorite={favoriteCity ? isFavorite(favoriteCity.id) : false}
                onToggleFavorite={() => favoriteCity && toggleFavorite(favoriteCity)}
              />

              {/* 5-day forecast */}
              {dailyForecasts.length > 0 && (
                <div>
                  <h2 className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-3 px-1">
                    5-Day Forecast
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {dailyForecasts.map((day, i) => (
                      <ForecastCard key={day.date} forecast={day} unit={unit} index={i} />
                    ))}
                  </div>
                </div>
              )}

              {/* Analytics charts */}
              {chartData.length > 0 && (
                <WeatherCharts data={chartData} unit={unit} />
              )}
            </>
          )}
        </main>

        {/* Footer */}
        <footer className="max-w-6xl mx-auto px-4 py-6 text-center">
          <p className="text-white/30 text-xs">
            Powered by <span className="text-white/50 font-medium">OpenWeatherMap</span> · Data updates every 10 minutes
          </p>
        </footer>
      </div>
    </div>
  );
}
