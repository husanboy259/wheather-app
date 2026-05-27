"use client";

import { WeatherData } from "@/types/weather";
import { getWeatherInfo, formatDate } from "@/lib/weatherUtils";

interface ForecastCardProps {
  weather: WeatherData;
}

export default function ForecastCard({ weather }: ForecastCardProps) {
  const { daily } = weather;
  const isDay = weather.current.is_day;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10">
          <h3 className="text-white/80 text-sm font-semibold uppercase tracking-widest flex items-center gap-2">
            <span>📅</span> 7-Day Forecast / 7 kunlik ob-havo
          </h3>
        </div>

        <div className="divide-y divide-white/10">
          {daily.time.map((date, i) => {
            const info = getWeatherInfo(daily.weather_code[i], isDay);
            const isToday = i === 0;

            return (
              <div
                key={date}
                className={`flex items-center justify-between px-6 py-3.5 hover:bg-white/5 transition-colors ${
                  isToday ? "bg-white/5" : ""
                }`}
              >
                {/* Date */}
                <div className="w-28">
                  <p className={`font-semibold text-sm ${isToday ? "text-white" : "text-white/80"}`}>
                    {isToday ? "Today" : formatDate(date)}
                  </p>
                  {isToday && <p className="text-white/50 text-xs">Bugun</p>}
                </div>

                {/* Icon + condition */}
                <div className="flex items-center gap-2 flex-1 px-4">
                  <span className="text-2xl">{info.emoji}</span>
                  <span className="text-white/60 text-xs hidden sm:block truncate max-w-[100px]">
                    {info.description}
                  </span>
                </div>

                {/* Precipitation */}
                <div className="w-16 text-center">
                  {(daily.precipitation_sum[i] ?? 0) > 0 ? (
                    <span className="text-blue-300 text-xs font-medium">
                      💧 {daily.precipitation_sum[i].toFixed(1)}mm
                    </span>
                  ) : (
                    <span className="text-white/20 text-xs">—</span>
                  )}
                </div>

                {/* Wind */}
                <div className="w-16 text-center">
                  <span className="text-white/50 text-xs">
                    🌬️ {Math.round(daily.wind_speed_10m_max[i])}
                  </span>
                </div>

                {/* Temps */}
                <div className="flex items-center gap-2 text-right">
                  <span className="text-blue-300 font-medium text-sm w-10 text-right">
                    {Math.round(daily.temperature_2m_min[i])}°
                  </span>
                  <div className="w-12 h-1.5 rounded-full bg-white/10 hidden sm:block">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-400 to-orange-400"
                      style={{
                        marginLeft: `${Math.max(0, ((daily.temperature_2m_min[i] + 10) / 60) * 100)}%`,
                        width: `${Math.max(5, ((daily.temperature_2m_max[i] - daily.temperature_2m_min[i]) / 60) * 100)}%`,
                      }}
                    />
                  </div>
                  <span className="text-orange-300 font-bold text-sm w-10">
                    {Math.round(daily.temperature_2m_max[i])}°
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
