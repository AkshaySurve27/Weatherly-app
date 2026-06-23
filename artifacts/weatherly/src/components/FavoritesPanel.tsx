import { Heart, X } from "lucide-react";
import type { FavoriteCity } from "../hooks/useWeather";

interface FavoritesPanelProps {
  favorites: FavoriteCity[];
  onSelect: (name: string) => void;
  onRemove: (id: number) => void;
}

export function FavoritesPanel({ favorites, onSelect, onRemove }: FavoritesPanelProps) {
  if (favorites.length === 0) return null;

  return (
    <div className="glass-card rounded-3xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Heart size={16} className="text-red-400 fill-red-400" />
        <h2 className="text-white font-bold text-base">Favorite Cities</h2>
      </div>
      <div className="flex flex-wrap gap-2">
        {favorites.map((city) => (
          <div
            key={city.id}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/15 border border-white/20 group hover:bg-white/20 transition-all"
          >
            <button
              data-testid={`button-favorite-${city.id}`}
              onClick={() => onSelect(city.name)}
              className="text-white text-sm font-medium"
            >
              {city.name}, {city.country}
            </button>
            <button
              data-testid={`button-remove-favorite-${city.id}`}
              onClick={() => onRemove(city.id)}
              className="text-white/30 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
