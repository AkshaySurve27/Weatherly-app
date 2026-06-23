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
    <nav aria-label="Favourite cities" className="glass-card rounded-3xl p-4 animate-slide-up">
      <div className="flex items-center gap-2 mb-3">
        <Heart size={14} className="text-red-400 fill-red-400" aria-hidden="true" />
        <h2 className="text-white font-bold text-sm">Favourites</h2>
        <span className="ml-1 text-white/30 text-xs">({favorites.length})</span>
      </div>
      <ul className="flex flex-wrap gap-2" role="list">
        {favorites.map((city) => (
          <li key={city.id} className="flex items-center gap-0 rounded-xl bg-white/12 border border-white/15 hover:bg-white/18 transition-all group overflow-hidden">
            <button
              data-testid={`button-favorite-${city.id}`}
              onClick={() => onSelect(city.name)}
              aria-label={`Load weather for ${city.name}, ${city.country}`}
              className="px-3 py-2 text-white text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/40"
            >
              {city.name}
              <span className="text-white/45 ml-1 text-xs">{city.country}</span>
            </button>
            <button
              data-testid={`button-remove-favorite-${city.id}`}
              onClick={() => onRemove(city.id)}
              aria-label={`Remove ${city.name} from favourites`}
              className="pr-2.5 pl-1 py-2 text-white/25 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none"
            >
              <X size={12} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
