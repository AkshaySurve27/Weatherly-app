import { useState, useCallback } from "react";
import type { CurrentWeather, ForecastResponse, TemperatureUnit } from "../types/weather";
import {
  fetchCurrentWeatherByCity,
  fetchCurrentWeatherByCoords,
  fetchForecastByCity,
  fetchForecastByCoords,
} from "../services/weatherApi";

const HISTORY_KEY = "weatherly_search_history";
const FAVORITES_KEY = "weatherly_favorites";
const MAX_HISTORY = 8;

export interface FavoriteCity {
  id: number;
  name: string;
  country: string;
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export function useWeather() {
  const [current, setCurrent] = useState<CurrentWeather | null>(null);
  const [forecast, setForecast] = useState<ForecastResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<TemperatureUnit>("celsius");
  const [searchHistory, setSearchHistory] = useState<string[]>(() =>
    loadFromStorage<string[]>(HISTORY_KEY, [])
  );
  const [favorites, setFavorites] = useState<FavoriteCity[]>(() =>
    loadFromStorage<FavoriteCity[]>(FAVORITES_KEY, [])
  );

  const addToHistory = useCallback((city: string) => {
    setSearchHistory((prev) => {
      const cleaned = prev.filter((c) => c.toLowerCase() !== city.toLowerCase());
      const updated = [city, ...cleaned].slice(0, MAX_HISTORY);
      saveToStorage(HISTORY_KEY, updated);
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setSearchHistory([]);
    saveToStorage(HISTORY_KEY, []);
  }, []);

  const searchByCity = useCallback(async (city: string) => {
    setLoading(true);
    setError(null);
    try {
      const [weatherData, forecastData] = await Promise.all([
        fetchCurrentWeatherByCity(city),
        fetchForecastByCity(city),
      ]);
      setCurrent(weatherData);
      setForecast(forecastData);
      addToHistory(weatherData.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : "City not found. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [addToHistory]);

  const searchByCoords = useCallback(async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    try {
      const [weatherData, forecastData] = await Promise.all([
        fetchCurrentWeatherByCoords(lat, lon),
        fetchForecastByCoords(lat, lon),
      ]);
      setCurrent(weatherData);
      setForecast(forecastData);
      addToHistory(weatherData.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch weather for your location.");
    } finally {
      setLoading(false);
    }
  }, [addToHistory]);

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        searchByCoords(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        setLoading(false);
        setError("Location access denied. Please search for a city manually.");
      }
    );
  }, [searchByCoords]);

  const toggleUnit = useCallback(() => {
    setUnit((prev) => (prev === "celsius" ? "fahrenheit" : "celsius"));
  }, []);

  const isFavorite = useCallback(
    (id: number) => favorites.some((f) => f.id === id),
    [favorites]
  );

  const toggleFavorite = useCallback((city: FavoriteCity) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === city.id);
      const updated = exists
        ? prev.filter((f) => f.id !== city.id)
        : [...prev, city];
      saveToStorage(FAVORITES_KEY, updated);
      return updated;
    });
  }, []);

  const removeFavorite = useCallback((id: number) => {
    setFavorites((prev) => {
      const updated = prev.filter((f) => f.id !== id);
      saveToStorage(FAVORITES_KEY, updated);
      return updated;
    });
  }, []);

  return {
    current,
    forecast,
    loading,
    error,
    unit,
    searchHistory,
    favorites,
    searchByCity,
    searchByCoords,
    detectLocation,
    toggleUnit,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    clearHistory,
    setError,
  };
}
