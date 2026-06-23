import { AlertTriangle, WifiOff, MapPin, KeyRound, X, RotateCcw } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onDismiss: () => void;
  onRetry?: () => void;
}

function parseError(message: string): {
  icon: React.ReactNode;
  title: string;
  detail: string;
  hint?: string;
} {
  const m = message.toLowerCase();

  if (m.includes("invalid api key") || m.includes("401") || m.includes("unauthorized")) {
    return {
      icon: <KeyRound size={18} className="text-amber-300 flex-shrink-0 mt-0.5" />,
      title: "API Key Issue",
      detail: "Your OpenWeatherMap API key is invalid or not yet active.",
      hint: "New keys can take up to 2 hours to activate. Check your key at openweathermap.org/api_keys",
    };
  }

  if (m.includes("city not found") || m.includes("404") || m.includes("nothing to geocode")) {
    return {
      icon: <MapPin size={18} className="text-orange-300 flex-shrink-0 mt-0.5" />,
      title: "City Not Found",
      detail: `We couldn't find that city. Try adding the country code (e.g. "Paris, FR").`,
      hint: undefined,
    };
  }

  if (m.includes("location access denied") || m.includes("geolocation")) {
    return {
      icon: <MapPin size={18} className="text-yellow-300 flex-shrink-0 mt-0.5" />,
      title: "Location Denied",
      detail: "Browser location access was blocked. Search for your city manually.",
      hint: "You can allow location access in your browser's site settings.",
    };
  }

  if (
    m.includes("failed to fetch") ||
    m.includes("network") ||
    m.includes("timeout") ||
    m.includes("err_internet")
  ) {
    return {
      icon: <WifiOff size={18} className="text-red-300 flex-shrink-0 mt-0.5" />,
      title: "Network Error",
      detail: "Can't reach the weather service. Check your internet connection.",
      hint: undefined,
    };
  }

  return {
    icon: <AlertTriangle size={18} className="text-red-300 flex-shrink-0 mt-0.5" />,
    title: "Something went wrong",
    detail: message,
    hint: undefined,
  };
}

export function ErrorMessage({ message, onDismiss, onRetry }: ErrorMessageProps) {
  const { icon, title, detail, hint } = parseError(message);

  return (
    <div
      role="alert"
      aria-live="assertive"
      data-testid="error-message"
      className="animate-slide-up flex items-start gap-3 p-4 rounded-2xl bg-red-500/15 border border-red-400/25 backdrop-blur-sm"
    >
      {icon}
      <div className="flex-1 min-w-0">
        <p className="text-white font-semibold text-sm">{title}</p>
        <p className="text-white/70 text-xs mt-0.5 leading-relaxed">{detail}</p>
        {hint && (
          <p className="text-white/50 text-xs mt-1 italic">{hint}</p>
        )}
      </div>
      <div className="flex items-center gap-1 flex-shrink-0">
        {onRetry && (
          <button
            data-testid="button-retry"
            onClick={onRetry}
            className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all"
            title="Retry"
            aria-label="Retry"
          >
            <RotateCcw size={14} />
          </button>
        )}
        <button
          data-testid="button-dismiss-error"
          onClick={onDismiss}
          className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-all"
          title="Dismiss"
          aria-label="Dismiss error"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
