import { useState, useRef, useEffect } from "react";
import { Search, MapPin, X, Clock, Trash2 } from "lucide-react";

interface SearchBarProps {
  onSearch: (city: string) => void;
  onDetectLocation: () => void;
  searchHistory: string[];
  onClearHistory: () => void;
  loading: boolean;
}

export function SearchBar({ onSearch, onDetectLocation, searchHistory, onClearHistory, loading }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowDropdown(false);
      inputRef.current?.blur();
    }
  }

  function handleHistorySelect(city: string) {
    setQuery(city);
    onSearch(city);
    setShowDropdown(false);
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-md border border-white/30 dark:border-white/10 shadow-lg transition-all focus-within:bg-white/30 dark:focus-within:bg-black/30 focus-within:shadow-xl">
          <Search size={18} className="text-white/70 flex-shrink-0" />
          <input
            ref={inputRef}
            data-testid="input-search-city"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowDropdown(true)}
            placeholder="Search for a city..."
            className="flex-1 bg-transparent text-white placeholder-white/50 outline-none text-sm font-medium"
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              onClick={() => { setQuery(""); inputRef.current?.focus(); }}
              className="text-white/50 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          )}
          <button
            type="button"
            data-testid="button-detect-location"
            onClick={() => { onDetectLocation(); setShowDropdown(false); }}
            disabled={loading}
            title="Use my location"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-medium transition-all disabled:opacity-50 border border-white/20"
          >
            <MapPin size={14} />
            <span className="hidden sm:inline">My Location</span>
          </button>
          <button
            type="submit"
            data-testid="button-search-submit"
            disabled={!query.trim() || loading}
            className="px-4 py-1.5 rounded-xl bg-white/90 dark:bg-white/10 hover:bg-white text-gray-800 dark:text-white text-xs font-semibold transition-all disabled:opacity-40 border border-white/30"
          >
            Search
          </button>
        </div>
      </form>

      {showDropdown && searchHistory.length > 0 && (
        <div className="absolute top-full mt-2 w-full rounded-2xl bg-white/90 dark:bg-gray-900/95 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-2xl overflow-hidden z-50">
          <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100 dark:border-white/10">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Recent Searches</span>
            <button
              onClick={onClearHistory}
              className="flex items-center gap-1 text-xs text-red-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={12} />
              Clear
            </button>
          </div>
          {searchHistory.map((city) => (
            <button
              key={city}
              data-testid={`button-history-${city}`}
              onClick={() => handleHistorySelect(city)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-left"
            >
              <Clock size={14} className="text-gray-400 flex-shrink-0" />
              <span className="text-sm text-gray-700 dark:text-gray-200">{city}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
