import { useMemo, useEffect, useRef } from "react";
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
import { WeatherParticles } from "./components/WeatherParticles";
import { groupForecastByDay, buildChartData, getWeatherTheme } from "./utils/weather";
import type { FavoriteCity } from "./hooks/useWeather";

const THEME_GRADIENTS: Record<string, string> = {
  sunny: "from-amber-400 via-orange-400 to-yellow-500",
  cloudy: "from-slate-500 via-gray-500 to-slate-600",
  rainy: "from-blue-600 via-indigo-600 to-blue-800",
  snowy: "from-sky-300 via-slate-300 to-blue-400",
  default: "from-indigo-500 via-purple-600 to-blue-700",
};

const THEME_BG_DARK: Record<string, string> = {
  sunny: "from-amber-900 via-orange-950 to-yellow-950",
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

  // ── URL param: auto-load city from ?city= on first render ──
  const didBootstrap = useRef(false);
  useEffect(() => {
    if (didBootstrap.current) return;
    didBootstrap.current = true;
    const params = new URLSearchParams(window.location.search);
    const cityParam = params.get("city");
    if (cityParam) {
      searchByCity(cityParam);
    }
  }, [searchByCity]);

  // ── URL param: keep ?city= in sync with loaded city ──
  useEffect(() => {
    if (!current) return;
    const url = new URL(window.location.href);
    url.searchParams.set("city", current.name);
    window.history.replaceState({}, "", url.toString());
  }, [current]);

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
    <div className={`min-h-screen bg-gradient-to-br ${gradient} transition-all duration-1000`}>
      {/* Background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-48 -right-48 w-[500px] h-[500px] rounded-full bg-white/4 blur-3xl animate-orb-drift" />
        <div className="absolute -bottom-48 -left-48 w-[500px] h-[500px] rounded-full bg-white/4 blur-3xl animate-orb-drift" style={{ animationDelay: "4s", animationDirection: "reverse" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-white/2 blur-3xl animate-orb-drift" style={{ animationDelay: "8s" }} />
      </div>

      {/* Weather-based visual effects */}
      <WeatherParticles theme={weatherTheme} />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* ── Header ── */}
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/10 border-b border-white/10 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center gap-3">
            {/* Logo */}
            <a
              href="/"
              aria-label="Weatherly home"
              className="flex items-center gap-2 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-lg"
            >
              <span className="text-2xl" role="img" aria-hidden="true">🌤️</span>
              <span className="font-black text-white text-xl tracking-tight hidden sm:block">Weatherly.com</span>
            </a>

            {/* Search */}
            <div className="flex-1 min-w-0">
              <SearchBar
                onSearch={searchByCity}
                onDetectLocation={detectLocation}
                searchHistory={searchHistory}
                onClearHistory={clearHistory}
                loading={loading}
              />
            </div>

            {/* Controls */}
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <UnitToggle unit={unit} onToggle={toggleUnit} />
              <ThemeToggle theme={theme} onToggle={toggleTheme} />
            </div>
          </div>
        </header>

        {/* ── Main content ── */}
        <main
          id="main-content"
          className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-4"
          aria-live="polite"
          aria-atomic="false"
        >
          {/* Error banner */}
          {error && (
            <ErrorMessage
              message={error}
              onDismiss={() => setError(null)}
            />
          )}

          {/* Loading skeleton */}
          {loading && <LoadingSpinner />}

          {/* Welcome empty state */}
          {!loading && !current && !error && (
            <WelcomeScreen onDetectLocation={detectLocation} />
          )}

          {/* Favourites bar — always shown when saved */}
          {!loading && favorites.length > 0 && (
            <FavoritesPanel
              favorites={favorites}
              onSelect={searchByCity}
              onRemove={removeFavorite}
            />
          )}

          {/* ── Weather data ── */}
          {!loading && current && (
            <>
              {/* Current conditions */}
              <CurrentWeatherCard
                weather={current}
                unit={unit}
                isFavorite={favoriteCity ? isFavorite(favoriteCity.id) : false}
                onToggleFavorite={() => favoriteCity && toggleFavorite(favoriteCity)}
              />

              {/* 5-day forecast */}
              {dailyForecasts.length > 0 && (
                <section aria-label="5-day forecast">
                  <h2 className="text-white/55 text-xs font-bold uppercase tracking-widest mb-3 px-0.5">
                    5-Day Forecast
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                    {dailyForecasts.map((day, i) => (
                      <ForecastCard key={day.date} forecast={day} unit={unit} index={i} />
                    ))}
                  </div>
                </section>
              )}

              {/* Analytics charts */}
              {chartData.length > 0 && (
                <WeatherCharts data={chartData} unit={unit} />
              )}
            </>
          )}
        </main>

        {/* ── Footer ── */}
        <footer className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-5 border-t border-white/8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-white/25 text-xs">
              Data by{" "}
              <a
                href="https://openweathermap.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/45 hover:text-white/70 transition-colors underline-offset-2 hover:underline"
              >
                OpenWeatherMap
              </a>
            </p>
            <p className="text-white/20 text-xs">
              Built with React · TypeScript · Tailwind CSS · Recharts
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
