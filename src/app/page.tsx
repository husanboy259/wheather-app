"use client";

import { useState, useCallback } from "react";
import Header from "@/components/Header";
import LocationSelector from "@/components/LocationSelector";
import SearchBar from "@/components/SearchBar";
import WeatherCard from "@/components/WeatherCard";
import HourlyForecast from "@/components/HourlyForecast";
import ForecastCard from "@/components/ForecastCard";
import { fetchWeather } from "@/lib/weatherApi";
import { getWeatherInfo } from "@/lib/weatherUtils";
import { WeatherData, Town } from "@/types/weather";

interface SelectedLocation {
  town: Town;
  regionName: string;
  districtName: string;
}

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<SelectedLocation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"dropdown" | "search">("search");

  const handleLocationSelect = useCallback(
    async (town: Town, regionName: string, districtName: string) => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchWeather(town.lat, town.lon);
        setWeather(data);
        setSelectedLocation({ town, regionName, districtName });
      } catch (err) {
        setError("Failed to fetch weather. Please check your internet connection.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const handleRefresh = useCallback(async () => {
    if (!selectedLocation) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(
        selectedLocation.town.lat,
        selectedLocation.town.lon
      );
      setWeather(data);
    } catch (err) {
      setError("Failed to refresh. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedLocation]);

  const bgClass = weather
    ? `bg-gradient-to-br ${getWeatherInfo(weather.current.weather_code, weather.current.is_day).bgGradient}`
    : "bg-gradient-to-br from-slate-900 via-blue-950 to-slate-800";

  return (
    <main className={`min-h-screen w-full transition-all duration-1000 ${bgClass} weather-bg`}>
      {/* Decorative background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 rounded-full bg-white/3 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 pb-16">
        {/* Header */}
        <Header />

        {/* Tab switcher */}
        <div className="mt-6 flex gap-2 bg-white/10 backdrop-blur-sm rounded-2xl p-1.5 border border-white/15 max-w-2xl mx-auto">
          <button
            onClick={() => setActiveTab("search")}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
              activeTab === "search"
                ? "bg-white/20 text-white shadow"
                : "text-white/50 hover:text-white/70"
            }`}
          >
            🔍 Quick Search
          </button>
          <button
            onClick={() => setActiveTab("dropdown")}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
              activeTab === "dropdown"
                ? "bg-white/20 text-white shadow"
                : "text-white/50 hover:text-white/70"
            }`}
          >
            🗺️ Browse by Region
          </button>
        </div>

        {/* Search or Dropdown */}
        <div className="mt-3">
          {activeTab === "search" ? (
            <SearchBar onSelect={handleLocationSelect} isLoading={isLoading} />
          ) : (
            <LocationSelector onLocationSelect={handleLocationSelect} isLoading={isLoading} />
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="mt-4">
            <div className="bg-red-500/20 border border-red-400/30 rounded-2xl px-5 py-4 text-red-200 flex items-start gap-3">
              <span className="text-xl mt-0.5">⚠️</span>
              <div className="flex-1">
                <p className="font-semibold text-sm">Error</p>
                <p className="text-xs mt-1 opacity-80">{error}</p>
              </div>
              <button onClick={() => setError(null)} className="text-red-300/60 hover:text-red-200 text-lg">✕</button>
            </div>
          </div>
        )}

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="mt-5 space-y-4 animate-pulse">
            <div className="rounded-2xl bg-white/10 border border-white/20 p-6">
              <div className="flex justify-between mb-6">
                <div className="space-y-2">
                  <div className="h-5 w-40 bg-white/20 rounded-lg" />
                  <div className="h-4 w-56 bg-white/10 rounded-lg" />
                </div>
                <div className="h-14 w-14 bg-white/20 rounded-full" />
              </div>
              <div className="flex items-end gap-4 mb-6">
                <div className="h-20 w-28 bg-white/20 rounded-xl" />
                <div className="space-y-2 pb-1">
                  <div className="h-5 w-28 bg-white/20 rounded-lg" />
                  <div className="h-4 w-20 bg-white/10 rounded-lg" />
                </div>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="h-20 bg-white/10 rounded-xl" />
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/20 p-4">
              <div className="h-5 w-48 bg-white/20 rounded-lg mb-4" />
              <div className="flex gap-3 overflow-hidden">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-28 w-16 bg-white/10 rounded-xl flex-shrink-0" />
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/20 p-4">
              <div className="h-5 w-40 bg-white/20 rounded-lg mb-4" />
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex gap-4 py-3 border-b border-white/5">
                  <div className="h-4 w-24 bg-white/10 rounded" />
                  <div className="h-8 w-8 bg-white/10 rounded-full" />
                  <div className="flex-1 h-4 bg-white/10 rounded" />
                  <div className="h-4 w-20 bg-white/10 rounded" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Weather Results */}
        {weather && selectedLocation && !isLoading && (
          <div className="mt-5 space-y-4 fade-in-up">
            {/* Location breadcrumb + refresh */}
            <div className="flex items-center justify-between px-1">
              <p className="text-white/50 text-xs truncate">
                📍 {selectedLocation.regionName} › {selectedLocation.districtName} › {selectedLocation.town.nameUz}
              </p>
              <button
                onClick={handleRefresh}
                className="text-white/40 hover:text-white text-xs flex items-center gap-1 transition-colors ml-2 shrink-0"
              >
                <span className="text-base">↻</span> Refresh
              </button>
            </div>

            <WeatherCard
              weather={weather}
              locationName={selectedLocation.town.name}
              locationNameUz={selectedLocation.town.nameUz}
            />

            <HourlyForecast weather={weather} />

            <ForecastCard weather={weather} />

            {/* Attribution */}
            <p className="text-center text-white/25 text-xs pb-2">
              Powered by{" "}
              <a
                href="https://open-meteo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white/50 transition-colors"
              >
                Open-Meteo
              </a>
              {" "}· Free & no API key required · Lat {weather.latitude.toFixed(2)}° Lon {weather.longitude.toFixed(2)}°
            </p>
          </div>
        )}

        {/* Welcome / empty state */}
        {!weather && !isLoading && !error && (
          <div className="mt-10 text-center fade-in-up">
            <div className="text-6xl mb-4 pulse-slow">🌍</div>
            <h2 className="text-white/60 text-lg font-medium">
              Search a city to see real-time weather
            </h2>
            <p className="text-white/30 text-sm mt-1">
              Shahar yoki qishloqni qidiring va ob-havoni ko&apos;ring
            </p>

            {/* Quick cities */}
            <div className="mt-6 flex flex-wrap justify-center gap-2 max-w-md mx-auto">
              {[
                { name: "Toshkent", nameUz: "Toshkent", lat: 41.2995, lon: 69.2401 },
                { name: "Samarqand", nameUz: "Samarqand", lat: 39.6542, lon: 66.9597 },
                { name: "Buxoro", nameUz: "Buxoro", lat: 39.7748, lon: 64.4278 },
                { name: "Namangan", nameUz: "Namangan", lat: 41.0011, lon: 71.6728 },
                { name: "Andijon", nameUz: "Andijon", lat: 40.7829, lon: 72.3442 },
                { name: "Farg'ona", nameUz: "Farg'ona", lat: 40.3842, lon: 71.7843 },
                { name: "Termiz", nameUz: "Termiz", lat: 37.2244, lon: 67.2783 },
                { name: "Nukus", nameUz: "Nukus", lat: 42.4619, lon: 59.6166 },
                { name: "Qarshi", nameUz: "Qarshi", lat: 38.8664, lon: 65.7921 },
                { name: "Urganch", nameUz: "Urganch", lat: 41.5522, lon: 60.6367 },
              ].map((city) => (
                <button
                  key={city.name}
                  onClick={() => handleLocationSelect(city, city.nameUz, city.nameUz)}
                  className="px-4 py-2 rounded-xl text-sm bg-white/10 hover:bg-white/20 text-white/70 hover:text-white border border-white/10 hover:border-white/30 transition-all"
                >
                  {city.nameUz}
                </button>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-3 max-w-xs mx-auto">
              {[
                { emoji: "🗺️", label: "14 Regions", sub: "Viloyat" },
                { emoji: "🏘️", label: "180+ Districts", sub: "Tuman" },
                { emoji: "🏙️", label: "600+ Towns", sub: "Shahar/Qishloq" },
              ].map((item) => (
                <div key={item.label} className="bg-white/10 rounded-xl p-3 border border-white/10 text-center">
                  <div className="text-2xl mb-1">{item.emoji}</div>
                  <p className="text-white/70 text-xs font-bold">{item.label}</p>
                  <p className="text-white/30 text-xs">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
