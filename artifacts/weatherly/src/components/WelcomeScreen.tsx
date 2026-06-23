import { MapPin, Search, BarChart3, Heart, Thermometer, Globe } from "lucide-react";

interface WelcomeScreenProps {
  onDetectLocation: () => void;
}

const FEATURES = [
  { icon: <Globe size={16} className="text-blue-300" />, label: "Any city worldwide" },
  { icon: <BarChart3 size={16} className="text-purple-300" />, label: "48-hour analytics" },
  { icon: <Heart size={16} className="text-red-300" />, label: "Favourite cities" },
  { icon: <Thermometer size={16} className="text-orange-300" />, label: "°C / °F toggle" },
];

export function WelcomeScreen({ onDetectLocation }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-8 text-center animate-fade-in">
      {/* Icon cluster */}
      <div className="relative mt-4">
        <div className="w-28 h-28 rounded-3xl bg-white/10 flex items-center justify-center border border-white/20 shadow-2xl backdrop-blur-sm">
          <span className="text-5xl" role="img" aria-label="Weather">🌤️</span>
        </div>
        <div
          className="absolute -bottom-3 -right-3 w-10 h-10 rounded-2xl bg-blue-400/30 flex items-center justify-center border border-blue-300/30 backdrop-blur-sm shadow-lg animate-float"
          aria-hidden="true"
        >
          <span className="text-xl">🌧️</span>
        </div>
        <div
          className="absolute -top-3 -left-3 w-10 h-10 rounded-2xl bg-amber-400/30 flex items-center justify-center border border-amber-300/30 backdrop-blur-sm shadow-lg animate-float"
          style={{ animationDelay: "0.5s" }}
          aria-hidden="true"
        >
          <span className="text-xl">❄️</span>
        </div>
      </div>

      {/* Headline */}
      <div className="space-y-3 max-w-md">
        <h2 className="text-3xl font-black text-white tracking-tight">
          Your weather, beautifully
        </h2>
        <p className="text-white/60 text-sm leading-relaxed">
          Real-time conditions, 5-day forecasts, and analytics for any city in the world. Search above or let us detect your location.
        </p>
      </div>

      {/* Feature pills */}
      <div className="flex flex-wrap justify-center gap-2">
        {FEATURES.map((f) => (
          <div
            key={f.label}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm"
          >
            {f.icon}
            <span className="text-white/70 text-xs font-medium">{f.label}</span>
          </div>
        ))}
      </div>

      {/* CTA buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          data-testid="button-welcome-detect-location"
          onClick={onDetectLocation}
          className="group flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-white text-gray-900 font-semibold text-sm hover:bg-white/90 active:scale-95 transition-all shadow-xl hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          aria-label="Detect my location automatically"
        >
          <MapPin size={16} className="group-hover:animate-bounce" />
          Use My Location
        </button>
        <div
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-white/10 border border-white/20 text-white/60 text-sm"
          aria-hidden="true"
        >
          <Search size={16} />
          Or search a city above
        </div>
      </div>

      {/* Popular cities hint */}
      <p className="text-white/30 text-xs">
        Try: London, Tokyo, New York, Sydney, Paris
      </p>
    </div>
  );
}
