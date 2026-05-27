"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { uzbekistanRegions } from "@/data/uzbekistan";
import { Town } from "@/types/weather";

interface SearchResult {
  town: Town;
  regionName: string;
  districtName: string;
  path: string;
}

interface SearchBarProps {
  onSelect: (town: Town, regionName: string, districtName: string) => void;
  isLoading: boolean;
}

export default function SearchBar({ onSelect, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Build flat search index once
  const searchIndex = useRef<SearchResult[]>([]);
  useEffect(() => {
    const idx: SearchResult[] = [];
    for (const region of uzbekistanRegions) {
      for (const district of region.districts) {
        for (const town of district.towns) {
          idx.push({
            town,
            regionName: region.nameUz,
            districtName: district.nameUz,
            path: `${region.nameUz} › ${district.nameUz} › ${town.nameUz}`,
          });
        }
      }
    }
    searchIndex.current = idx;
  }, []);

  const handleSearch = useCallback((q: string) => {
    setQuery(q);
    if (q.trim().length < 2) { setResults([]); setOpen(false); return; }
    const lower = q.toLowerCase();
    const found = searchIndex.current
      .filter(
        (r) =>
          r.town.name.toLowerCase().includes(lower) ||
          r.town.nameUz.toLowerCase().includes(lower) ||
          r.regionName.toLowerCase().includes(lower) ||
          r.districtName.toLowerCase().includes(lower)
      )
      .slice(0, 8);
    setResults(found);
    setOpen(true);
  }, []);

  const handleSelect = (r: SearchResult) => {
    setQuery(r.town.nameUz);
    setOpen(false);
    onSelect(r.town, r.regionName, r.districtName);
  };

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 text-lg">🔍</span>
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => query.length >= 2 && setOpen(true)}
          placeholder="Search any city or town... / Shahar yoki qishloq qidirish..."
          disabled={isLoading}
          className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40 transition-all text-sm disabled:opacity-50"
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setResults([]); setOpen(false); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 text-lg transition-colors"
          >
            ✕
          </button>
        )}
      </div>

      {/* Dropdown */}
      {open && results.length > 0 && (
        <div className="absolute top-full mt-2 left-0 right-0 z-50 bg-slate-800/95 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
          {results.map((r, i) => (
            <button
              key={`${r.town.lat}-${r.town.lon}-${i}`}
              onClick={() => handleSelect(r)}
              className="w-full text-left px-4 py-3 hover:bg-white/10 transition-colors border-b border-white/5 last:border-0 flex items-center gap-3"
            >
              <span className="text-xl">📍</span>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm truncate">
                  {r.town.nameUz}
                  <span className="text-white/40 font-normal ml-1 text-xs">({r.town.name})</span>
                </p>
                <p className="text-white/40 text-xs truncate">{r.path}</p>
              </div>
              <span className="text-white/30 text-xs shrink-0">
                {r.town.lat.toFixed(1)}°N
              </span>
            </button>
          ))}
        </div>
      )}

      {open && query.length >= 2 && results.length === 0 && (
        <div className="absolute top-full mt-2 left-0 right-0 z-50 bg-slate-800/95 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl px-4 py-6 text-center">
          <p className="text-white/50 text-sm">No results for &quot;{query}&quot;</p>
          <p className="text-white/30 text-xs mt-1">Natija topilmadi</p>
        </div>
      )}
    </div>
  );
}
