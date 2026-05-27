export interface WeatherInfo {
  description: string;
  descriptionUz: string;
  emoji: string;
  bgGradient: string;
  bgGradientNight: string;
  textColor: string;
}

export function getWeatherInfo(code: number, isDay: number = 1): WeatherInfo {
  const day = isDay === 1;

  const weatherMap: Record<number, WeatherInfo> = {
    0: {
      description: "Clear Sky",
      descriptionUz: "Ochiq osmon",
      emoji: day ? "☀️" : "🌙",
      bgGradient: "from-amber-400 via-orange-300 to-sky-400",
      bgGradientNight: "from-indigo-900 via-blue-900 to-slate-800",
      textColor: "text-white",
    },
    1: {
      description: "Mainly Clear",
      descriptionUz: "Asosan ochiq",
      emoji: day ? "🌤️" : "🌙",
      bgGradient: "from-sky-400 via-blue-400 to-cyan-300",
      bgGradientNight: "from-indigo-900 via-blue-800 to-slate-700",
      textColor: "text-white",
    },
    2: {
      description: "Partly Cloudy",
      descriptionUz: "Qisman bulutli",
      emoji: "⛅",
      bgGradient: "from-sky-500 via-slate-400 to-gray-300",
      bgGradientNight: "from-slate-800 via-gray-700 to-slate-600",
      textColor: "text-white",
    },
    3: {
      description: "Overcast",
      descriptionUz: "Bulutli",
      emoji: "☁️",
      bgGradient: "from-gray-500 via-slate-400 to-gray-400",
      bgGradientNight: "from-gray-800 via-slate-700 to-gray-600",
      textColor: "text-white",
    },
    45: {
      description: "Foggy",
      descriptionUz: "Tumanlı",
      emoji: "🌫️",
      bgGradient: "from-gray-400 via-slate-300 to-gray-200",
      bgGradientNight: "from-gray-700 via-slate-600 to-gray-500",
      textColor: "text-white",
    },
    48: {
      description: "Icy Fog",
      descriptionUz: "Muzli tuman",
      emoji: "🌫️",
      bgGradient: "from-slate-400 via-blue-200 to-gray-200",
      bgGradientNight: "from-slate-700 via-blue-800 to-gray-600",
      textColor: "text-white",
    },
    51: {
      description: "Light Drizzle",
      descriptionUz: "Yengil shivir yomg'ir",
      emoji: "🌦️",
      bgGradient: "from-blue-500 via-slate-400 to-cyan-400",
      bgGradientNight: "from-blue-800 via-slate-700 to-cyan-700",
      textColor: "text-white",
    },
    53: {
      description: "Drizzle",
      descriptionUz: "Shivir yomg'ir",
      emoji: "🌦️",
      bgGradient: "from-blue-600 via-slate-500 to-cyan-500",
      bgGradientNight: "from-blue-900 via-slate-700 to-cyan-800",
      textColor: "text-white",
    },
    55: {
      description: "Heavy Drizzle",
      descriptionUz: "Kuchli shivir yomg'ir",
      emoji: "🌧️",
      bgGradient: "from-blue-700 via-slate-600 to-gray-500",
      bgGradientNight: "from-blue-900 via-slate-800 to-gray-700",
      textColor: "text-white",
    },
    61: {
      description: "Light Rain",
      descriptionUz: "Yengil yomg'ir",
      emoji: "🌧️",
      bgGradient: "from-blue-600 via-sky-500 to-slate-500",
      bgGradientNight: "from-blue-900 via-sky-800 to-slate-700",
      textColor: "text-white",
    },
    63: {
      description: "Rain",
      descriptionUz: "Yomg'ir",
      emoji: "🌧️",
      bgGradient: "from-blue-700 via-sky-600 to-slate-600",
      bgGradientNight: "from-blue-900 via-sky-900 to-slate-800",
      textColor: "text-white",
    },
    65: {
      description: "Heavy Rain",
      descriptionUz: "Kuchli yomg'ir",
      emoji: "⛈️",
      bgGradient: "from-slate-700 via-blue-700 to-gray-600",
      bgGradientNight: "from-slate-900 via-blue-900 to-gray-800",
      textColor: "text-white",
    },
    71: {
      description: "Light Snow",
      descriptionUz: "Yengil qor",
      emoji: "🌨️",
      bgGradient: "from-slate-300 via-blue-200 to-white",
      bgGradientNight: "from-slate-600 via-blue-700 to-slate-500",
      textColor: "text-white",
    },
    73: {
      description: "Snow",
      descriptionUz: "Qor",
      emoji: "❄️",
      bgGradient: "from-blue-200 via-slate-200 to-white",
      bgGradientNight: "from-blue-700 via-slate-600 to-slate-500",
      textColor: "text-gray-800",
    },
    75: {
      description: "Heavy Snow",
      descriptionUz: "Kuchli qor",
      emoji: "❄️",
      bgGradient: "from-white via-blue-100 to-slate-200",
      bgGradientNight: "from-slate-700 via-blue-600 to-slate-500",
      textColor: "text-gray-800",
    },
    77: {
      description: "Snow Grains",
      descriptionUz: "Don qor",
      emoji: "🌨️",
      bgGradient: "from-slate-300 via-blue-200 to-slate-200",
      bgGradientNight: "from-slate-700 via-blue-700 to-slate-600",
      textColor: "text-gray-800",
    },
    80: {
      description: "Light Showers",
      descriptionUz: "Yengil jala",
      emoji: "🌦️",
      bgGradient: "from-sky-500 via-blue-500 to-slate-400",
      bgGradientNight: "from-sky-800 via-blue-800 to-slate-700",
      textColor: "text-white",
    },
    81: {
      description: "Showers",
      descriptionUz: "Jala",
      emoji: "🌧️",
      bgGradient: "from-sky-600 via-blue-600 to-slate-500",
      bgGradientNight: "from-sky-900 via-blue-900 to-slate-800",
      textColor: "text-white",
    },
    82: {
      description: "Heavy Showers",
      descriptionUz: "Kuchli jala",
      emoji: "⛈️",
      bgGradient: "from-slate-600 via-blue-700 to-gray-600",
      bgGradientNight: "from-slate-900 via-blue-900 to-gray-800",
      textColor: "text-white",
    },
    85: {
      description: "Snow Showers",
      descriptionUz: "Qorli jala",
      emoji: "🌨️",
      bgGradient: "from-slate-400 via-blue-300 to-white",
      bgGradientNight: "from-slate-700 via-blue-700 to-slate-600",
      textColor: "text-gray-800",
    },
    86: {
      description: "Heavy Snow Showers",
      descriptionUz: "Kuchli qorli jala",
      emoji: "❄️",
      bgGradient: "from-white via-slate-300 to-blue-200",
      bgGradientNight: "from-slate-800 via-blue-700 to-slate-600",
      textColor: "text-gray-800",
    },
    95: {
      description: "Thunderstorm",
      descriptionUz: "Momaqaldiroq",
      emoji: "⛈️",
      bgGradient: "from-gray-800 via-slate-700 to-gray-600",
      bgGradientNight: "from-gray-900 via-slate-900 to-gray-800",
      textColor: "text-white",
    },
    96: {
      description: "Thunderstorm with Hail",
      descriptionUz: "Do'lchali momaqaldiroq",
      emoji: "⛈️",
      bgGradient: "from-gray-900 via-slate-800 to-gray-700",
      bgGradientNight: "from-gray-900 via-slate-900 to-gray-800",
      textColor: "text-white",
    },
    99: {
      description: "Thunderstorm with Heavy Hail",
      descriptionUz: "Kuchli do'lchali momaqaldiroq",
      emoji: "⛈️",
      bgGradient: "from-gray-900 via-slate-900 to-gray-800",
      bgGradientNight: "from-gray-900 via-slate-900 to-black",
      textColor: "text-white",
    },
  };

  const defaultInfo: WeatherInfo = {
    description: "Unknown",
    descriptionUz: "Noma'lum",
    emoji: "🌡️",
    bgGradient: "from-sky-500 via-blue-400 to-cyan-400",
    bgGradientNight: "from-slate-800 via-gray-700 to-slate-600",
    textColor: "text-white",
  };

  const info = weatherMap[code] ?? defaultInfo;

  return {
    ...info,
    bgGradient: day ? info.bgGradient : info.bgGradientNight,
  };
}

export function getWindDirection(degrees: number): string {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(degrees / 45) % 8];
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export function formatDateUz(dateStr: string): string {
  const date = new Date(dateStr);
  const days = ["Yak", "Du", "Se", "Cho", "Pay", "Jum", "Sha"];
  const months = ["Yan", "Fev", "Mar", "Apr", "May", "Iyn", "Iyl", "Avg", "Sen", "Okt", "Noy", "Dek"];
  return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
}

export function getUVIndexLabel(uv: number): { label: string; color: string } {
  if (uv <= 2) return { label: "Low", color: "text-green-400" };
  if (uv <= 5) return { label: "Moderate", color: "text-yellow-400" };
  if (uv <= 7) return { label: "High", color: "text-orange-400" };
  if (uv <= 10) return { label: "Very High", color: "text-red-500" };
  return { label: "Extreme", color: "text-purple-500" };
}
