import { Cloud, MapPin, Search } from "lucide-react";

interface WelcomeScreenProps {
  onDetectLocation: () => void;
}

export function WelcomeScreen({ onDetectLocation }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-6 text-center">
      <div className="relative">
        <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center border border-white/20 shadow-2xl">
          <Cloud size={40} className="text-white/80" />
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-yellow-400/80 flex items-center justify-center shadow-lg">
          <span className="text-base">☀️</span>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Welcome to Weatherly</h2>
        <p className="text-white/60 text-sm max-w-sm leading-relaxed">
          Get real-time weather data, 5-day forecasts, and beautiful analytics for any city in the world.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-2">
        <button
          data-testid="button-welcome-detect-location"
          onClick={onDetectLocation}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/90 text-gray-800 font-semibold text-sm hover:bg-white transition-all shadow-lg hover:shadow-xl hover:scale-105"
        >
          <MapPin size={16} />
          Use My Location
        </button>
        <div className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/10 border border-white/20 text-white/70 text-sm">
          <Search size={16} />
          Or search a city above
        </div>
      </div>
    </div>
  );
}
