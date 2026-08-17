/**
 * Open-Meteo, server side, no key required.
 *
 * One live source in the demo and one frozen source (the film catalogue) is a
 * deliberate split. The live one proves the thing is real. The frozen one
 * means a dead conference network costs you a slide, not the section.
 */

export type WeatherDay = {
  /** "Mon", "Tue". Already localised, so the component never formats a date. */
  day: string;
  code: number;
  condition: string;
  high: number;
  low: number;
};

export type WeatherReport = {
  place: string;
  country: string;
  tempC: number;
  feelsLike: number;
  condition: string;
  code: number;
  humidity: number;
  windKph: number;
  high: number;
  low: number;
  /** 24 hourly readings from now, for the sparkline. */
  hourly: number[];
  days: WeatherDay[];
  /** True when this came off the network rather than out of the fallback. */
  live: boolean;
};

/**
 * WMO codes, collapsed to the handful of words a card can actually show.
 * Open-Meteo returns 28 distinct codes; a weather card that renders 28
 * different strings is a spreadsheet, not a card.
 */
const CONDITIONS: Record<number, string> = {
  0: "Clear",
  1: "Mostly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  56: "Freezing drizzle",
  57: "Freezing drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  66: "Freezing rain",
  67: "Freezing rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Showers",
  81: "Showers",
  82: "Heavy showers",
  85: "Snow showers",
  86: "Snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm",
  99: "Thunderstorm",
};

export function conditionFor(code: number): string {
  return CONDITIONS[code] ?? "Unsettled";
}

/** Coarse buckets the icon and the card tint both key off. */
export type Sky = "clear" | "cloud" | "rain" | "snow" | "storm" | "fog";

export function skyFor(code: number): Sky {
  if (code === 0 || code === 1) return "clear";
  if (code === 45 || code === 48) return "fog";
  if (code >= 95) return "storm";
  if (code >= 71 && code <= 77) return "snow";
  if (code === 85 || code === 86) return "snow";
  if (code >= 51) return "rain";
  return "cloud";
}

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function dayName(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return DAY_NAMES[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
}

type GeoHit = { name: string; country: string; latitude: number; longitude: number };

async function geocode(place: string, signal: AbortSignal): Promise<GeoHit | null> {
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.searchParams.set("name", place);
  url.searchParams.set("count", "1");
  url.searchParams.set("language", "en");
  url.searchParams.set("format", "json");

  const response = await fetch(url, { signal });
  if (!response.ok) return null;
  const body = (await response.json()) as { results?: GeoHit[] };
  return body.results?.[0] ?? null;
}

type ForecastBody = {
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    weather_code: number;
    wind_speed_10m: number;
  };
  hourly: { temperature_2m: number[] };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
};

/**
 * One budget for both round trips: geocode, then forecast.
 *
 * Six seconds, not four. Four was chosen against a projector and turned out
 * to be a number the first cold request loses to, which meant the very first
 * weather card of the talk was the one that said "offline sample". The
 * fallback is there for a dead network, not for a slow handshake.
 */
const TIMEOUT_MS = 6000;

export async function getWeather(place: string): Promise<WeatherReport> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const hit = await geocode(place, controller.signal);
    if (!hit) return fallbackWeather(place);

    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.searchParams.set("latitude", String(hit.latitude));
    url.searchParams.set("longitude", String(hit.longitude));
    url.searchParams.set(
      "current",
      "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m",
    );
    url.searchParams.set("hourly", "temperature_2m");
    url.searchParams.set(
      "daily",
      "weather_code,temperature_2m_max,temperature_2m_min",
    );
    url.searchParams.set("timezone", "auto");
    url.searchParams.set("forecast_days", "7");

    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) return fallbackWeather(place);
    const body = (await response.json()) as ForecastBody;

    return {
      place: hit.name,
      country: hit.country,
      tempC: Math.round(body.current.temperature_2m),
      feelsLike: Math.round(body.current.apparent_temperature),
      condition: conditionFor(body.current.weather_code),
      code: body.current.weather_code,
      humidity: Math.round(body.current.relative_humidity_2m),
      windKph: Math.round(body.current.wind_speed_10m),
      high: Math.round(body.daily.temperature_2m_max[0]),
      low: Math.round(body.daily.temperature_2m_min[0]),
      hourly: body.hourly.temperature_2m.slice(0, 24).map(Math.round),
      days: body.daily.time.map((iso, i) => ({
        day: dayName(iso),
        code: body.daily.weather_code[i],
        condition: conditionFor(body.daily.weather_code[i]),
        high: Math.round(body.daily.temperature_2m_max[i]),
        low: Math.round(body.daily.temperature_2m_min[i]),
      })),
      live: true,
    };
  } catch {
    return fallbackWeather(place);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Kigali in the long rains, near enough. Shaped exactly like the live payload
 * so nothing downstream has to know which one it got, apart from the badge
 * that says so.
 */
export function fallbackWeather(place: string): WeatherReport {
  const days: WeatherDay[] = [
    { day: "Mon", code: 80, condition: "Showers", high: 26, low: 16 },
    { day: "Tue", code: 3, condition: "Overcast", high: 25, low: 16 },
    { day: "Wed", code: 61, condition: "Light rain", high: 24, low: 15 },
    { day: "Thu", code: 2, condition: "Partly cloudy", high: 27, low: 16 },
    { day: "Fri", code: 1, condition: "Mostly clear", high: 28, low: 17 },
    { day: "Sat", code: 95, condition: "Thunderstorm", high: 25, low: 16 },
    { day: "Sun", code: 2, condition: "Partly cloudy", high: 26, low: 16 },
  ];

  return {
    place: place.trim() || "Kigali",
    country: "Rwanda",
    tempC: 23,
    feelsLike: 24,
    condition: "Showers",
    code: 80,
    humidity: 74,
    windKph: 11,
    high: 26,
    low: 16,
    hourly: [
      18, 18, 17, 17, 17, 18, 19, 21, 23, 24, 25, 26, 26, 25, 24, 23, 22, 21,
      21, 20, 20, 19, 19, 18,
    ],
    days,
    live: false,
  };
}
