import { useState, useCallback } from "react";
import { Share2, Check, Copy } from "lucide-react";

interface ShareButtonProps {
  cityName: string;
  country: string;
  temperature: string;
  condition: string;
}

export function ShareButton({ cityName, country, temperature, condition }: ShareButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "shared">("idle");

  const buildUrl = useCallback(() => {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("city", cityName);
    return url.toString();
  }, [cityName]);

  const handleShare = useCallback(async () => {
    const shareUrl = buildUrl();
    const shareText = `${cityName}, ${country} — ${temperature}, ${condition}`;

    // Try native Web Share API (works great on mobile)
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Weather in ${cityName} — Weatherly.com`,
          text: shareText,
          url: shareUrl,
        });
        setStatus("shared");
        setTimeout(() => setStatus("idle"), 2000);
        return;
      } catch {
        // User cancelled or share failed — fall through to clipboard
      }
    }

    // Clipboard fallback (desktop)
    try {
      await navigator.clipboard.writeText(shareUrl);
      setStatus("copied");
      setTimeout(() => setStatus("idle"), 2200);
    } catch {
      // Last resort: prompt with the URL
      window.prompt("Copy this link to share:", shareUrl);
    }
  }, [buildUrl, cityName, country, temperature, condition]);

  const label =
    status === "copied" ? "Link copied!" :
    status === "shared" ? "Shared!" :
    "Share";

  return (
    <button
      data-testid="button-share-weather"
      onClick={handleShare}
      aria-label={`Share weather for ${cityName}`}
      className={`
        flex-shrink-0 flex items-center gap-1.5 px-3 py-2.5 rounded-xl border transition-all
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40
        ${status !== "idle"
          ? "bg-green-500/25 border-green-400/40 text-green-300"
          : "bg-white/10 hover:bg-white/20 active:scale-90 border-white/20 text-white/70 hover:text-white"
        }
      `}
    >
      {status !== "idle" ? (
        <Check size={15} className="flex-shrink-0" />
      ) : (
        <Share2 size={15} className="flex-shrink-0" />
      )}
      <span className="text-xs font-semibold hidden sm:inline whitespace-nowrap">
        {label}
      </span>
    </button>
  );
}

export function CopyLinkToast({ visible }: { visible: boolean }) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className={`
        fixed bottom-6 left-1/2 -translate-x-1/2 z-50
        flex items-center gap-2 px-4 py-2.5 rounded-2xl
        bg-gray-900/95 border border-white/15 backdrop-blur-xl shadow-2xl
        text-white text-sm font-semibold
        transition-all duration-300
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"}
      `}
    >
      <Copy size={14} className="text-green-400" />
      Link copied to clipboard!
    </div>
  );
}
