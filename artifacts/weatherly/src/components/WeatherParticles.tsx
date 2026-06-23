import { useMemo } from "react";
import type { WeatherTheme } from "../types/weather";

interface WeatherParticlesProps {
  theme: WeatherTheme;
}

export function WeatherParticles({ theme }: WeatherParticlesProps) {
  const particles = useMemo(() => {
    if (theme === "rainy") {
      return Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        height: `${8 + Math.random() * 12}px`,
        duration: `${0.6 + Math.random() * 0.6}s`,
        delay: `${Math.random() * 2}s`,
        opacity: 0.3 + Math.random() * 0.4,
      }));
    }
    if (theme === "snowy") {
      return Array.from({ length: 25 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: `${3 + Math.random() * 5}px`,
        duration: `${4 + Math.random() * 5}s`,
        delay: `${Math.random() * 6}s`,
        opacity: 0.4 + Math.random() * 0.5,
      }));
    }
    if (theme === "sunny") {
      return Array.from({ length: 3 }, (_, i) => ({
        id: i,
        size: `${300 + i * 200}px`,
        top: `${-10 + i * 20}%`,
        left: `${60 + i * 10}%`,
        duration: `${8 + i * 3}s`,
        delay: `${i * 2}s`,
      }));
    }
    return [];
  }, [theme]);

  if (theme === "rainy") {
    return (
      <div className="weather-particles" aria-hidden="true">
        {particles.map((p) => (
          <div
            key={p.id}
            className="rain-particle"
            style={{
              left: p.left,
              height: p.height,
              animationDuration: p.duration,
              animationDelay: p.delay,
              opacity: p.opacity,
              top: "-20px",
            }}
          />
        ))}
      </div>
    );
  }

  if (theme === "snowy") {
    return (
      <div className="weather-particles" aria-hidden="true">
        {particles.map((p) => (
          <div
            key={p.id}
            className="snow-particle"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
              opacity: p.opacity,
              top: "-10px",
            }}
          />
        ))}
      </div>
    );
  }

  if (theme === "sunny") {
    return (
      <div className="weather-particles" aria-hidden="true">
        {particles.map((p) => (
          <div
            key={p.id}
            className="sun-ray"
            style={{
              width: p.size,
              height: p.size,
              top: p.top,
              left: p.left,
              animationDuration: p.duration,
              animationDelay: p.delay,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </div>
    );
  }

  return null;
}
