"use client";

import { useRef } from "react";
import { WeatherData } from "@/types/weather";
import { getWeatherInfo } from "@/lib/weatherUtils";

interface HourlyForecastProps {
  weather: WeatherData;
}

export default function HourlyForecast({ weather }: HourlyForecastProps) {
  const { hourly } = weather;
  const scrollRef = useRef<HTMLDivElement>(null);

  // Find current hour index in Tashkent time
  const nowTashkent = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Tashkent" })
  );
  const currentHourStr =
    nowTashkent.getFullYear() +
    "-" +
    String(nowTashkent.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(nowTashkent.getDate()).padStart(2, "0") +
    "T" +
    String(nowTashkent.getHours()).padStart(2, "0") +
    ":00";

  const currentIdx = hourly.time.findIndex((t) => t === currentHourStr);
  const startIdx = Math.max(0, currentIdx === -1 ? 0 : currentIdx);

  // Show 24 hours from now
  const hours = hourly.time.slice(startIdx, startIdx + 24);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "left" ? -200 : 200, behavior: "smooth" });
  };

  const formatHour = (timeStr: string) => {
    const hour = parseInt(timeStr.split("T")[1].split(":")[0]);
    return hour === 0
      ? "12 AM"
      : hour < 12
      ? `${hour} AM`
      : hour === 12
      ? "12 PM"
      : `${hour - 12} PM`;
  };

  const isCurrentHour = (timeStr: string) => timeStr === currentHourStr;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <h3 className="text-white/80 text-sm font-semibold uppercase tracking-widest flex items-center gap-2">
            <span>⏱️</span> 24-Hour Forecast / Soatlik ob-havo
          </h3>
          <div className="flex gap-1">
            <button
              onClick={() => scroll("left")}
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white/60 hover:text-white flex items-center justify-center text-xs transition-all"
            >
              ◀
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white/60 hover:text-white flex items-center justify-center text-xs transition-all"
            >
              ▶
            </button>
          </div>
        </div>

        {/* Scrollable hour strip */}
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto px-4 py-4 scrollbar-hide"
          style={{ scrollbarWidth: "none" }}
        >
          {hours.map((time, i) => {
            const idx = startIdx + i;
            const info = getWeatherInfo(
              hourly.weather_code[idx],
              hourly.is_day[idx]
            );
            const isCurrent = isCurrentHour(time);
            const temp = Math.round(hourly.temperature_2m[idx]);
            const precip = hourly.precipitation_probability[idx] ?? 0;

            return (
              <div
                key={time}
                className={`flex-shrink-0 flex flex-col items-center gap-1.5 px-3 py-3 rounded-xl border transition-all min-w-[64px] ${
                  isCurrent
                    ? "bg-white/25 border-white/40 ring-1 ring-white/30"
                    : "bg-white/8 border-white/10 hover:bg-white/15"
                }`}
              >
                {/* Hour label */}
                <span
                  className={`text-xs font-semibold ${
                    isCurrent ? "text-white" : "text-white/60"
                  }`}
                >
                  {isCurrent ? "Now" : formatHour(time)}
                </span>

                {/* Weather icon */}
                <span className="text-2xl leading-none">{info.emoji}</span>

                {/* Temperature */}
                <span
                  className={`text-sm font-bold ${
                    isCurrent ? "text-white" : "text-white/80"
                  }`}
                >
                  {temp}°
                </span>

                {/* Rain probability */}
                {precip > 0 ? (
                  <span className="text-blue-300 text-xs font-medium">
                    💧{precip}%
                  </span>
                ) : (
                  <span className="text-white/20 text-xs">—</span>
                )}

                {/* Wind */}
                <span className="text-white/40 text-xs">
                  {Math.round(hourly.wind_speed_10m[idx])}
                  <span className="text-white/20"> km/h</span>
                </span>
              </div>
            );
          })}
        </div>

        {/* Sunrise / Sunset */}
        {weather.daily.sunrise?.[0] && (
          <div className="px-6 pb-4 flex items-center justify-center gap-8 border-t border-white/10 pt-3">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-xl">🌅</span>
              <div>
                <p className="text-white/40 text-xs">Sunrise / Quyosh chiqishi</p>
                <p className="text-white font-semibold">
                  {new Date(weather.daily.sunrise[0]).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false,
                    timeZone: "Asia/Tashkent",
                  })}
                </p>
              </div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="flex items-center gap-2 text-sm">
              <span className="text-xl">🌇</span>
              <div>
                <p className="text-white/40 text-xs">Sunset / Quyosh botishi</p>
                <p className="text-white font-semibold">
                  {new Date(weather.daily.sunset[0]).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false,
                    timeZone: "Asia/Tashkent",
                  })}
                </p>
              </div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="flex items-center gap-2 text-sm">
              <span className="text-xl">⏳</span>
              <div>
                <p className="text-white/40 text-xs">Daylight / Kun uzunligi</p>
                <p className="text-white font-semibold">
                  {(() => {
                    const rise = new Date(weather.daily.sunrise[0]).getTime();
                    const set = new Date(weather.daily.sunset[0]).getTime();
                    const mins = Math.round((set - rise) / 60000);
                    return `${Math.floor(mins / 60)}h ${mins % 60}m`;
                  })()}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
