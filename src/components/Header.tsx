"use client";

export default function Header() {
  return (
    <header className="text-center pt-8 pb-4 px-4">
      <div className="inline-flex items-center gap-3 mb-2">
        <span className="text-4xl">🌤️</span>
        <div className="text-left">
          <h1 className="text-3xl font-black text-white tracking-tight leading-none">
            Uzbekistan Weather
          </h1>
          <p className="text-white/60 text-sm font-medium tracking-widest uppercase mt-0.5">
            O'zbekiston Ob-Havo
          </p>
        </div>
      </div>
      <p className="text-white/40 text-xs mt-3 max-w-md mx-auto">
        Real-time weather for all regions, districts and towns of Uzbekistan · Powered by Open-Meteo
      </p>

      {/* UZ flag colors accent */}
      <div className="flex justify-center mt-4">
        <div className="flex rounded-full overflow-hidden h-1.5 w-32 shadow-lg">
          <div className="flex-1 bg-[#1EB3C0]" />
          <div className="flex-1 bg-white" />
          <div className="flex-1 bg-[#1EB24B]" />
        </div>
      </div>
    </header>
  );
}
