import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  RefreshCw,
  Sun
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface WeatherData {
  temperature: number;
  humidity: number;
  condition: string;
  code: number;
  isLiveApi: boolean;
  updatedAt: string;
}

const FALLBACK_WEATHER: WeatherData = {
  temperature: 22,
  humidity: 78,
  condition: 'Parcialmente nublado',
  code: 2,
  isLiveApi: false,
  updatedAt: 'Local'
};

function mapWeatherCode(code: number): string {
  if (code === 0) return 'Despejado';
  if (code === 1 || code === 2) return 'Parcialmente nublado';
  if (code === 3) return 'Nublado';
  if (code === 45 || code === 48) return 'Neblina';
  if (code >= 51 && code <= 67) return 'Lluvia ligera';
  if (code >= 80 && code <= 82) return 'Chubascos';
  if (code >= 95) return 'Tormenta';
  return 'Parcialmente nublado';
}

function WeatherIcon({ code, className }: { code: number; className?: string }) {
  if (code === 0) {
    return <Sun className={className} aria-hidden="true" />;
  }
  if (code === 1 || code === 2) {
    return <CloudSun className={className} aria-hidden="true" />;
  }
  if (code === 3) {
    return <Cloud className={className} aria-hidden="true" />;
  }
  if (code === 45 || code === 48) {
    return <CloudFog className={className} aria-hidden="true" />;
  }
  if (code >= 95) {
    return <CloudLightning className={className} aria-hidden="true" />;
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return <CloudRain className={className} aria-hidden="true" />;
  }
  return <CloudSun className={className} aria-hidden="true" />;
}

export function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData>(FALLBACK_WEATHER);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const fetchSamanaWeather = useCallback(async () => {
    setLoading(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 4500);

    try {
      const response = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=5.4128&longitude=-74.9922&current=temperature_2m,relative_humidity_2m,weather_code&timezone=America%2FBogota',
        { signal: controller.signal }
      );
      if (!response.ok) {
        throw new Error('Weather request failed');
      }
      const data = (await response.json()) as {
        current?: {
          temperature_2m?: number;
          relative_humidity_2m?: number;
          weather_code?: number;
        };
      };

      const current = data.current;
      if (current && typeof current.temperature_2m === 'number') {
        const code = typeof current.weather_code === 'number' ? current.weather_code : 2;
        const now = new Date();
        const timeStr = now.toLocaleTimeString('es-CO', {
          hour: '2-digit',
          minute: '2-digit'
        });

        setWeather({
          temperature: Math.round(current.temperature_2m),
          humidity:
            typeof current.relative_humidity_2m === 'number'
              ? Math.round(current.relative_humidity_2m)
              : 76,
          condition: mapWeatherCode(code),
          code,
          isLiveApi: true,
          updatedAt: timeStr
        });
      }
    } catch {
      setWeather((prev) => ({
        ...prev,
        updatedAt: prev.isLiveApi ? prev.updatedAt : 'Local'
      }));
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchSamanaWeather();
  }, [fetchSamanaWeather]);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Clima actual en Samaná: ${weather.temperature} grados Celsius, ${weather.condition}`}
        className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs sm:text-sm text-[#3A4A43] dark:text-[#C5D7CE] hover:bg-[#EFF3F0] dark:hover:bg-[#112F24] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16654E] dark:focus-visible:outline-[#4CD4A8]"
      >
        <WeatherIcon
          code={weather.code}
          className="w-4 h-4 text-[#D97706] dark:text-[#FBBF24] shrink-0"
        />
        <span className="font-mono font-semibold tabular-nums text-[#111D18] dark:text-[#F3F8F5]">
          {weather.temperature}°C
        </span>
        <span
          aria-hidden="true"
          className="hidden 2xl:inline text-[#8FA199] dark:text-[#5B7A6D]"
        >
          ·
        </span>
        <span className="hidden 2xl:inline truncate max-w-[140px]">
          {weather.condition}
        </span>
      </button>

      {open && (
        <div
          role="region"
          aria-label="Detalles del clima en Samaná"
          className="absolute right-0 mt-2 w-64 rounded-xl bg-white dark:bg-[#0B221A] border border-[#E5E7E3] dark:border-[#204537] shadow-lg p-4 z-50 text-left"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#16654E] dark:text-[#4CD4A8]">
                Clima en Samaná
              </p>
              <p className="mt-0.5 text-xs text-[#576760] dark:text-[#96AEA3]">
                Caldas · 1.460 m s. n. m.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void fetchSamanaWeather()}
              disabled={loading}
              aria-label="Actualizar clima"
              title="Actualizar clima"
              className="w-7 h-7 rounded-md flex items-center justify-center text-[#4D5E56] dark:text-[#A8BEB3] hover:bg-[#EFF3F0] dark:hover:bg-[#13382B] transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="mt-3 pt-3 border-t border-[#EFF2EE] dark:border-[#18352A] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <WeatherIcon
                code={weather.code}
                className="w-7 h-7 text-[#D97706] dark:text-[#FBBF24]"
              />
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums text-[#111D18] dark:text-[#F3F8F5] leading-none">
                  {weather.temperature}°C
                </p>
                <p className="mt-1 text-xs text-[#4D5E56] dark:text-[#AFC3B9]">
                  {weather.condition}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-[#EFF2EE] dark:border-[#18352A] flex items-center justify-between text-[11px] text-[#576760] dark:text-[#96AEA3]">
            <span className="font-mono tabular-nums">
              Humedad: {weather.humidity}%
            </span>
            <span>
              {weather.isLiveApi
                ? `Act. ${weather.updatedAt}`
                : 'Referencia local'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
