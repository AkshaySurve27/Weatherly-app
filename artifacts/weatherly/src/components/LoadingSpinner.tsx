export function LoadingSpinner() {
  return (
    <div role="status" aria-label="Loading weather data" className="animate-fade-in space-y-4">
      {/* Main card skeleton */}
      <div className="glass-card rounded-3xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="flex-1 space-y-4">
            <div className="space-y-2">
              <div className="h-8 w-40 rounded-xl skeleton-pulse" />
              <div className="h-4 w-28 rounded-lg skeleton-pulse" style={{ animationDelay: "0.1s" }} />
            </div>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl skeleton-pulse" style={{ animationDelay: "0.2s" }} />
              <div className="space-y-2">
                <div className="h-14 w-32 rounded-xl skeleton-pulse" style={{ animationDelay: "0.15s" }} />
                <div className="h-4 w-24 rounded-lg skeleton-pulse" style={{ animationDelay: "0.25s" }} />
              </div>
            </div>
            <div className="h-4 w-64 rounded-lg skeleton-pulse" style={{ animationDelay: "0.3s" }} />
          </div>
          <div className="grid grid-cols-2 gap-3 md:min-w-[260px]">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-16 rounded-2xl skeleton-pulse"
                style={{ animationDelay: `${0.1 + i * 0.07}s` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Forecast skeleton */}
      <div className="space-y-3">
        <div className="h-3 w-24 rounded skeleton-pulse" style={{ animationDelay: "0.4s" }} />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="h-44 rounded-2xl skeleton-pulse"
              style={{ animationDelay: `${0.45 + i * 0.06}s` }}
            />
          ))}
        </div>
      </div>

      {/* Chart skeleton */}
      <div className="glass-card rounded-3xl p-6 space-y-4">
        <div className="flex justify-between items-center">
          <div className="h-5 w-24 rounded skeleton-pulse" />
          <div className="h-8 w-48 rounded-xl skeleton-pulse" style={{ animationDelay: "0.5s" }} />
        </div>
        <div className="h-52 rounded-2xl skeleton-pulse" style={{ animationDelay: "0.55s" }} />
      </div>

      <span className="sr-only">Loading weather data...</span>
    </div>
  );
}
