# Weatherly 🌤️

A premium weather dashboard built with React, TypeScript, Vite, Tailwind CSS, and Recharts.

## Features

- **Live Weather Data** — Real-time conditions via OpenWeatherMap API
- **5-Day Forecast** — Daily high/low, conditions, humidity, wind
- **Weather Analytics** — 48-hour temperature, humidity & wind charts (Recharts)
- **Geolocation** — Auto-detect your location
- **Search History** — Persisted to localStorage, quick re-search
- **Favourite Cities** — Save cities for one-click access
- **°C / °F Toggle** — Instant unit conversion
- **Dark / Light Theme** — Persisted preference
- **Dynamic Backgrounds** — Changes per weather condition (sunny, cloudy, rainy, snowy)
- **Glassmorphism UI** — Frosted-glass cards with smooth animations
- **Fully Responsive** — Works on mobile, tablet, desktop

## Project Structure

```
src/
├── components/       # UI components
│   ├── SearchBar.tsx
│   ├── CurrentWeatherCard.tsx
│   ├── ForecastCard.tsx
│   ├── WeatherCharts.tsx
│   ├── FavoritesPanel.tsx
│   ├── UnitToggle.tsx
│   ├── ThemeToggle.tsx
│   ├── LoadingSpinner.tsx
│   ├── ErrorMessage.tsx
│   └── WelcomeScreen.tsx
├── hooks/            # Custom React hooks
│   ├── useWeather.ts
│   └── useTheme.ts
├── services/         # API layer
│   └── weatherApi.ts
├── types/            # TypeScript types
│   └── weather.ts
└── utils/            # Helper functions
    └── weather.ts
```

## Environment Variables

Copy `.env.example` to `.env` and fill in your key:

```bash
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

Get a free key at [openweathermap.org](https://openweathermap.org/api).

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — fast dev server & build
- **Tailwind CSS v4** — utility-first styling
- **Recharts** — responsive charts
- **Lucide React** — icons
- **OpenWeatherMap API** — weather data
