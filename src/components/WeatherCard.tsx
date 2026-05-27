"use client";

import { WeatherData } from "@/types/weather";
import { getWeatherInfo, getWindDirection, getUVIndexLabel } from "@/lib/weatherUtils";

interface WeatherCardProps {
  weather: WeatherData;
  locationName: string;
  locationNameUz: string;
}

export default function WeatherCard({ weather, locationName, locationNameUz }: WeatherCardProps) {
  const { current } = weather;
  const info = getWeatherInfo(current.weather_code, current.is_day);
  const uvInfo = getUVIndexLabel(current.uv_index ?? 0);

  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Tashkent",
  });
  const dateStr = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Tashkent",
  });

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/20">
        {/* Header */}
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-white/60 text-sm">📍</span>
                <span className="text-white font-bold text-xl">{locationNameUz}</span>
                <span className="text-white/50 text-sm">/ {locationName}</span>
              </div>
              <p className="text-white/60 text-sm">{dateStr}</p>
              <p className="text-white/40 text-xs mt-0.5">{timeStr} (Tashkent time)</p>
            </div>
            <div className="text-right">
              <div className="text-6xl leading-none">{info.emoji}</div>
            </div>
          </div>
        </div>

        {/* Main temp */}
        <div className="px-6 py-2">
          <div className="flex items-end gap-4">
            <div>
              <span className="text-8xl font-thin text-white leading-none">
                {Math.round(current.temperature_2m)}
              </span>
              <span className="text-4xl font-thin text-white/80">°C</span>
            </div>
            <div className="pb-3">
              <p className="text-white font-semibold text-xl">{info.description}</p>
              <p className="text-white/60 text-sm">{info.descriptionUz}</p>
              <p className="text-white/50 text-sm mt-1">
                Feels like {Math.round(current.apparent_temperature)}°C
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mx-6 border-t border-white/10 my-3" />

        {/* Detail Grid */}
        <div className="px-6 pb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard
            icon="💧"
            label="Humidity"
            labelUz="Namlik"
            value={`${current.relative_humidity_2m}%`}
          />
          <StatCard
            icon="🌬️"
            label="Wind"
            labelUz="Shamol"
            value={`${Math.round(current.wind_speed_10m)} km/h`}
            sub={getWindDirection(current.wind_direction_10m ?? 0)}
          />
          <StatCard
            icon="🔵"
            label="Pressure"
            labelUz="Bosim"
            value={`${Math.round(current.surface_pressure)} hPa`}
          />
          <StatCard
            icon="🌞"
            label="UV Index"
            labelUz="UV indeks"
            value={`${current.uv_index?.toFixed(1) ?? "—"}`}
            sub={uvInfo.label}
            subColor={uvInfo.color}
          />
          <StatCard
            icon="🌧️"
            label="Precipitation"
            labelUz="Yog'ingarchilik"
            value={`${current.precipitation ?? 0} mm`}
          />
          <StatCard
            icon="👁️"
            label="Visibility"
            labelUz="Ko'rinish"
            value={
              current.visibility != null
                ? current.visibility >= 1000
                  ? `${(current.visibility / 1000).toFixed(1)} km`
                  : `${current.visibility} m`
                : "—"
            }
          />
          <StatCard
            icon={current.is_day ? "☀️" : "🌙"}
            label="Time of Day"
            labelUz="Kun vaqti"
            value={current.is_day ? "Daytime" : "Nighttime"}
          />
          <StatCard
            icon="🌡️"
            label="Feels Like"
            labelUz="His etiladi"
            value={`${Math.round(current.apparent_temperature)}°C`}
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  labelUz,
  value,
  sub,
  subColor = "text-white/50",
}: {
  icon: string;
  label: string;
  labelUz: string;
  value: string;
  sub?: string;
  subColor?: string;
}) {
  return (
    <div className="bg-white/10 rounded-xl p-3 border border-white/10 hover:bg-white/15 transition-colors">
      <div className="flex items-center gap-1.5 mb-1">
        <span className="text-base">{icon}</span>
        <span className="text-white/50 text-xs">{label}</span>
      </div>
      <p className="text-white font-semibold text-lg leading-tight">{value}</p>
      {sub && <p className={`text-xs mt-0.5 font-medium ${subColor}`}>{sub}</p>}
      <p className="text-white/30 text-xs mt-0.5">{labelUz}</p>
    </div>
  );
}
