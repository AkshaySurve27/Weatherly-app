# Weatherly 🌤️

A premium weather dashboard that shows real-time conditions, 5-day forecasts, and analytics charts for any city in the world.

## Run & Operate

- `pnpm --filter @workspace/weatherly run dev` — run the Weatherly frontend (port varies, set by workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- Required env: `VITE_OPENWEATHER_API_KEY` — OpenWeatherMap API key (prefixed with VITE_ for Vite client exposure)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 18 + Vite + Tailwind CSS v4 + Recharts + Lucide React
- API: Express 5 (api-server artifact)
- DB: PostgreSQL + Drizzle ORM (not used by Weatherly, available for future features)
- Build: esbuild (CJS bundle for api-server)

## Where things live

- `artifacts/weatherly/src/` — all frontend source
  - `components/` — UI components (SearchBar, CurrentWeatherCard, ForecastCard, WeatherCharts, etc.)
  - `hooks/` — useWeather.ts (all weather state + localStorage), useTheme.ts
  - `services/weatherApi.ts` — OpenWeatherMap API calls
  - `types/weather.ts` — all TypeScript types
  - `utils/weather.ts` — formatting helpers, grouping, chart data builders
- `artifacts/weatherly/.env.example` — documents required env vars
- `artifacts/weatherly/README.md` — project README

## Architecture decisions

- All weather data is fetched client-side directly from OpenWeatherMap (no backend proxy needed).
- Search history and favourite cities are persisted to localStorage — no database required.
- Dynamic gradient background derived from current weather condition (sunny/cloudy/rainy/snowy).
- Glassmorphism cards use `backdrop-filter: blur(20px)` with rgba backgrounds for depth.
- Temperature and wind speed are stored in metric (Celsius, m/s) and converted on render for °F/mph.

## Product

- Search any city worldwide for live weather
- Auto-detect location via browser geolocation
- View current temp, feels-like, humidity, wind, pressure, visibility, sunrise/sunset
- 5-day daily forecast with high/low temps, conditions, rain probability
- 48-hour analytics charts: temperature trend (area), humidity (bar), wind speed (area)
- Save favourite cities and maintain a searchable history
- Toggle °C/°F and dark/light theme — both persisted to localStorage
- Background theme changes dynamically: sunny=amber, cloudy=slate, rainy=blue, snowy=light-blue

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- `VITE_OPENWEATHER_API_KEY` must be prefixed with `VITE_` for Vite to expose it in the browser bundle.
- OpenWeather free tier API keys can take up to 2 hours to activate after sign-up.
- The forecast endpoint returns 3-hour intervals (40 entries = ~5 days); grouping into daily forecasts takes the midday (12:00) entry as representative.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
