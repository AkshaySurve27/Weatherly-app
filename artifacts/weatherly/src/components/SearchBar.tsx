import { useState, useRef, useEffect, useCallback } from "react";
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
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filteredHistory = query
    ? searchHistory.filter((c) => c.toLowerCase().startsWith(query.toLowerCase()))
    : searchHistory;

  const hasDropdown = showDropdown && filteredHistory.length > 0;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
        setActiveIndex(-1);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Reset active index when filtered list changes
  useEffect(() => { setActiveIndex(-1); }, [filteredHistory.length]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const val = activeIndex >= 0 ? filteredHistory[activeIndex] : query.trim();
    if (val) {
      setQuery(val);
      onSearch(val);
      setShowDropdown(false);
      setActiveIndex(-1);
      inputRef.current?.blur();
    }
  }, [activeIndex, filteredHistory, query, onSearch]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!hasDropdown) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filteredHistory.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === "Escape") {
      setShowDropdown(false);
      setActiveIndex(-1);
    }
  }, [hasDropdown, filteredHistory.length]);

  function handleHistorySelect(city: string) {
    setQuery(city);
    onSearch(city);
    setShowDropdown(false);
    setActiveIndex(-1);
  }

  const listId = "search-history-list";

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} role="search" aria-label="Search for a city">
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/18 dark:bg-black/20 backdrop-blur-md border border-white/25 dark:border-white/10 shadow-lg transition-all focus-within:bg-white/25 dark:focus-within:bg-black/30 focus-within:shadow-xl focus-within:border-white/40">
          <Search size={17} className="text-white/60 flex-shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            id="city-search"
            data-testid="input-search-city"
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setShowDropdown(true); }}
            onFocus={() => setShowDropdown(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search for a city..."
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            role="combobox"
            aria-expanded={hasDropdown}
            aria-controls={listId}
            aria-activedescendant={activeIndex >= 0 ? `history-item-${activeIndex}` : undefined}
            aria-autocomplete="list"
            className="flex-1 bg-transparent text-white placeholder-white/45 outline-none text-sm font-medium min-w-0"
          />

          {query && (
            <button
              type="button"
              onClick={() => { setQuery(""); setActiveIndex(-1); inputRef.current?.focus(); }}
              aria-label="Clear search"
              className="text-white/45 hover:text-white transition-colors flex-shrink-0 p-0.5"
            >
              <X size={15} />
            </button>
          )}

          <button
            type="button"
            data-testid="button-detect-location"
            onClick={() => { onDetectLocation(); setShowDropdown(false); }}
            disabled={loading}
            aria-label="Use my current location"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 text-white text-xs font-semibold transition-all disabled:opacity-40 border border-white/15 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <MapPin size={13} aria-hidden="true" />
            <span className="hidden sm:inline">My Location</span>
          </button>

          <button
            type="submit"
            data-testid="button-search-submit"
            disabled={!query.trim() || loading}
            aria-label="Search"
            className="px-4 py-1.5 rounded-xl bg-white/85 hover:bg-white active:scale-95 text-gray-800 text-xs font-bold transition-all disabled:opacity-35 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            Search
          </button>
        </div>
      </form>

      {/* Dropdown */}
      {hasDropdown && (
        <div
          id={listId}
          ref={listRef}
          role="listbox"
          aria-label="Recent searches"
          className="absolute top-full mt-2 w-full rounded-2xl bg-white/95 dark:bg-gray-900/98 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-2xl overflow-hidden z-50 animate-slide-up"
        >
          <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100/80 dark:border-white/8">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
              Recent
            </span>
            <button
              onClick={() => { onClearHistory(); setShowDropdown(false); }}
              className="flex items-center gap-1 text-xs text-red-400 hover:text-red-500 transition-colors py-0.5"
              aria-label="Clear all recent searches"
            >
              <Trash2 size={11} aria-hidden="true" />
              Clear all
            </button>
          </div>
          {filteredHistory.map((city, i) => (
            <button
              key={city}
              id={`history-item-${i}`}
              role="option"
              aria-selected={i === activeIndex}
              data-testid={`button-history-${city}`}
              onClick={() => handleHistorySelect(city)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 transition-colors text-left focus-visible:outline-none
                ${i === activeIndex
                  ? "bg-gray-100 dark:bg-white/8"
                  : "hover:bg-gray-50 dark:hover:bg-white/4"
                }`}
            >
              <Clock size={13} className="text-gray-350 dark:text-gray-500 flex-shrink-0" aria-hidden="true" />
              <span className="text-sm text-gray-700 dark:text-gray-200 font-medium">{city}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
