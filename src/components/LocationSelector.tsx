"use client";

import { useState } from "react";
import { uzbekistanRegions } from "@/data/uzbekistan";
import { Region, District, Town } from "@/types/weather";

interface LocationSelectorProps {
  onLocationSelect: (town: Town, regionName: string, districtName: string) => void;
  isLoading: boolean;
}

export default function LocationSelector({ onLocationSelect, isLoading }: LocationSelectorProps) {
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);
  const [selectedTown, setSelectedTown] = useState<Town | null>(null);

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const region = uzbekistanRegions.find((r) => r.name === e.target.value) || null;
    setSelectedRegion(region);
    setSelectedDistrict(null);
    setSelectedTown(null);
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const district = selectedRegion?.districts.find((d) => d.name === e.target.value) || null;
    setSelectedDistrict(district);
    setSelectedTown(null);
  };

  const handleTownChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const town = selectedDistrict?.towns.find((t) => t.name === e.target.value) || null;
    setSelectedTown(town);
  };

  const handleSearch = () => {
    if (selectedTown && selectedRegion && selectedDistrict) {
      onLocationSelect(selectedTown, selectedRegion.nameUz, selectedDistrict.nameUz);
    } else if (selectedRegion && !selectedDistrict) {
      onLocationSelect(selectedRegion.capital, selectedRegion.nameUz, selectedRegion.nameUz);
    }
  };

  const selectClass =
    "w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40 transition-all appearance-none cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 shadow-2xl">
        <h2 className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-4 flex items-center gap-2">
          <span>📍</span> Select Location / Joylashuvni tanlang
        </h2>

        <div className="grid grid-cols-1 gap-3">
          {/* Region */}
          <div className="relative">
            <label className="text-white/60 text-xs mb-1.5 block font-medium">
              🗺️ Region (Viloyat)
            </label>
            <div className="relative">
              <select
                className={selectClass}
                value={selectedRegion?.name || ""}
                onChange={handleRegionChange}
              >
                <option value="" className="bg-slate-800 text-white">
                  — Select Region —
                </option>
                {uzbekistanRegions.map((region) => (
                  <option key={region.name} value={region.name} className="bg-slate-800 text-white">
                    {region.nameUz} ({region.name})
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-white/60">
                ▾
              </div>
            </div>
          </div>

          {/* District */}
          <div className="relative">
            <label className="text-white/60 text-xs mb-1.5 block font-medium">
              🏘️ District (Tuman)
            </label>
            <div className="relative">
              <select
                className={selectClass}
                value={selectedDistrict?.name || ""}
                onChange={handleDistrictChange}
                disabled={!selectedRegion}
              >
                <option value="" className="bg-slate-800 text-white">
                  {selectedRegion ? "— Select District —" : "— Select Region First —"}
                </option>
                {selectedRegion?.districts.map((district) => (
                  <option key={district.name} value={district.name} className="bg-slate-800 text-white">
                    {district.nameUz} ({district.name})
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-white/60">
                ▾
              </div>
            </div>
          </div>

          {/* Town */}
          <div className="relative">
            <label className="text-white/60 text-xs mb-1.5 block font-medium">
              🏙️ Town / City (Shahar / Qishloq)
            </label>
            <div className="relative">
              <select
                className={selectClass}
                value={selectedTown?.name || ""}
                onChange={handleTownChange}
                disabled={!selectedDistrict}
              >
                <option value="" className="bg-slate-800 text-white">
                  {selectedDistrict ? "— Select Town —" : "— Select District First —"}
                </option>
                {selectedDistrict?.towns.map((town) => (
                  <option key={town.name} value={town.name} className="bg-slate-800 text-white">
                    {town.nameUz} ({town.name})
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-white/60">
                ▾
              </div>
            </div>
          </div>
        </div>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          disabled={!selectedRegion || isLoading}
          className="mt-4 w-full py-3.5 rounded-xl font-bold text-white bg-white/20 hover:bg-white/30 active:bg-white/40 border border-white/30 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm tracking-wide"
        >
          {isLoading ? (
            <>
              <span className="animate-spin text-lg">⟳</span>
              Loading Weather...
            </>
          ) : (
            <>
              <span className="text-lg">🔍</span>
              Get Weather / Ob-havoni ko'rish
            </>
          )}
        </button>

        {/* Quick shortcuts */}
        <div className="mt-4">
          <p className="text-white/40 text-xs mb-2 uppercase tracking-wider">Quick Search / Tez qidiruv</p>
          <div className="flex flex-wrap gap-2">
            {[
              { name: "Tashkent", nameUz: "Toshkent", lat: 41.2995, lon: 69.2401 },
              { name: "Samarkand", nameUz: "Samarqand", lat: 39.6542, lon: 66.9597 },
              { name: "Bukhara", nameUz: "Buxoro", lat: 39.7748, lon: 64.4278 },
              { name: "Namangan", nameUz: "Namangan", lat: 41.0011, lon: 71.6728 },
              { name: "Andijan", nameUz: "Andijon", lat: 40.7829, lon: 72.3442 },
              { name: "Termez", nameUz: "Termiz", lat: 37.2244, lon: 67.2783 },
              { name: "Nukus", nameUz: "Nukus", lat: 42.4619, lon: 59.6166 },
              { name: "Fergana", nameUz: "Farg'ona", lat: 40.3842, lon: 71.7843 },
            ].map((city) => (
              <button
                key={city.name}
                onClick={() => onLocationSelect(city, city.nameUz, city.nameUz)}
                disabled={isLoading}
                className="px-3 py-1.5 rounded-lg text-xs bg-white/10 hover:bg-white/20 text-white/80 hover:text-white border border-white/10 hover:border-white/30 transition-all duration-150 disabled:opacity-40"
              >
                {city.nameUz}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
