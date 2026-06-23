import type { TemperatureUnit, WeatherTheme, ForecastItem, DailyForecast, ChartDataPoint } from "../types/weather";

export function celsiusToFahrenheit(c: number): number {
  return (c * 9) / 5 + 32;
}

export function formatTemp(temp: number, unit: TemperatureUnit): string {
  if (unit === "fahrenheit") {
    return `${Math.round(celsiusToFahrenheit(temp))}°F`;
  }
  return `${Math.round(temp)}°C`;
}

export function formatTempValue(temp: number, unit: TemperatureUnit): number {
  if (unit === "fahrenheit") {
    return Math.round(celsiusToFahrenheit(temp));
  }
  return Math.round(temp);
}

export function formatWindSpeed(mps: number, unit: TemperatureUnit): string {
  if (unit === "fahrenheit") {
    return `${Math.round(mps * 2.237)} mph`;
  }
  return `${Math.round(mps * 3.6)} km/h`;
}

export function formatPressure(hPa: number): string {
  return `${hPa} hPa`;
}

export function formatVisibility(meters: number): string {
  const km = meters / 1000;
  return `${km.toFixed(1)} km`;
}

export function formatTime(unixSeconds: number, timezoneOffsetSeconds: number): string {
  const date = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
  const hours = date.getUTCHours();
  const minutes = date.getUTCMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  const h12 = hours % 12 || 12;
  return `${h12}:${minutes} ${ampm}`;
}

export function formatDate(unixSeconds: number): string {
  const date = new Date(unixSeconds * 1000);
  return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export function getDayName(dtTxt: string): string {
  const date = new Date(dtTxt);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  if (date.toDateString() === today.toDateString()) return "Today";
  if (date.toDateString() === tomorrow.toDateString()) return "Tomorrow";
  return date.toLocaleDateString("en-US", { weekday: "long" });
}

export function getWeatherTheme(weatherMain: string): WeatherTheme {
  const main = weatherMain.toLowerCase();
  if (main === "clear") return "sunny";
  if (["clouds", "mist", "haze", "fog", "smoke", "dust", "sand", "ash", "squall", "tornado"].includes(main)) return "cloudy";
  if (["rain", "drizzle", "thunderstorm"].includes(main)) return "rainy";
  if (main === "snow") return "snowy";
  return "default";
}

export function groupForecastByDay(items: ForecastItem[]): DailyForecast[] {
  const grouped = new Map<string, ForecastItem[]>();

  for (const item of items) {
    const dateKey = item.dt_txt.split(" ")[0];
    if (!grouped.has(dateKey)) {
      grouped.set(dateKey, []);
    }
    grouped.get(dateKey)!.push(item);
  }

  const result: DailyForecast[] = [];
  for (const [date, dayItems] of grouped.entries()) {
    const temps = dayItems.map((i) => i.main.temp);
    const midday = dayItems.find((i) => i.dt_txt.includes("12:00")) || dayItems[Math.floor(dayItems.length / 2)];

    result.push({
      date,
      dayName: getDayName(midday.dt_txt),
      icon: midday.weather[0].icon,
      description: midday.weather[0].description,
      tempMax: Math.max(...temps),
      tempMin: Math.min(...temps),
      humidity: midday.main.humidity,
      windSpeed: midday.wind.speed,
      pop: Math.max(...dayItems.map((i) => i.pop)) * 100,
    });
  }

  return result.slice(0, 5);
}

export function buildChartData(items: ForecastItem[], unit: TemperatureUnit): ChartDataPoint[] {
  return items.slice(0, 16).map((item) => {
    const date = new Date(item.dt * 1000);
    const timeStr = date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
    const dateStr = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    return {
      time: timeStr,
      date: dateStr,
      temp: formatTempValue(item.main.temp, unit),
      humidity: item.main.humidity,
      windSpeed: unit === "fahrenheit" ? Math.round(item.wind.speed * 2.237) : Math.round(item.wind.speed * 3.6),
    };
  });
}

export function getHumidityLabel(humidity: number): string {
  if (humidity < 30) return "Dry";
  if (humidity < 60) return "Comfortable";
  if (humidity < 80) return "Humid";
  return "Very Humid";
}

export function getUvIndexLabel(uvi: number): string {
  if (uvi <= 2) return "Low";
  if (uvi <= 5) return "Moderate";
  if (uvi <= 7) return "High";
  if (uvi <= 10) return "Very High";
  return "Extreme";
}
