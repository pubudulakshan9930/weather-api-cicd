import { useState } from "react";
import type { FormEvent } from "react";
import { X, Clock } from "lucide-react";

import type { WeatherResponse } from "./types/weather";
import { getWeatherByCity } from "./services/weatherService";
import { getWeatherErrorMessage } from "./utils/errorHandler";

function getWeatherCondition(code: number) {
  if (code === 0) return { label: "Clear sky", icon: "☀️" };
  if ([1, 2, 3].includes(code)) return { label: "Partly cloudy", icon: "⛅" };
  if ([45, 48].includes(code)) return { label: "Foggy", icon: "🌫️" };
  if ([51, 53, 55, 56, 57].includes(code)) {
    return { label: "Drizzle", icon: "🌦️" };
  }
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return { label: "Rainy", icon: "🌧️" };
  }
  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { label: "Snowy", icon: "❄️" };
  }
  if ([95, 96, 99].includes(code)) {
    return { label: "Thunderstorm", icon: "⛈️" };
  }

  return { label: "Unknown conditions", icon: "🌡️" };
}

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchWeather = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setWeather(null);

      const weatherData = await getWeatherByCity(city.trim());

      setWeather(weatherData);
    } catch (err) {
      setError(getWeatherErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const condition = weather
    ? getWeatherCondition(weather.weather.weather_code)
    : null;

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <div className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <span className="text-3xl text-amber-400">☀</span>
          <span>
            Weather<span className="text-sky-400">Now</span>
          </span>
        </div>

        <p className="hidden text-sm text-slate-400 sm:block">
          Your daily weather companion
        </p>
      </header>

      {/* Dashboard */}
      <section className="mx-auto mt-16 max-w-5xl">
        {/* Welcome */}
        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-sky-400">
            Weather at a glance
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Weather Dashboard
          </h1>

          <p className="mt-3 text-slate-400">
            Discover the weather conditions around the world.
          </p>
        </div>

        {/* Search */}
        <form
          onSubmit={searchWeather}
          className="mx-auto flex max-w-2xl flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-3 shadow-xl shadow-black/20 sm:flex-row"
        >
          <div className="relative min-w-0 flex-1">
            <input
              type="text"
              placeholder="Search for a city..."
              value={city}
              onChange={(event) => setCity(event.target.value)}
              className="w-full rounded-xl bg-slate-800 px-5 py-4 pr-12 text-white outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-sky-500"
            />

            {city && (
              <button
                type="button"
                onClick={() => setCity("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white"
                aria-label="Clear search"
              >
                <X size={20} />
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-sky-500 px-8 py-4 font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {/* Loading */}
        {loading && (
          <div className="mt-10 flex flex-col items-center gap-4 text-slate-400">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-sky-400" />
            <p>Getting weather information...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mx-auto mt-8 max-w-2xl rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-center text-red-300">
            ⚠ {error}
          </div>
        )}

        {/* Weather result */}
        {weather && condition && (
          <div className="mt-12">
            {/* Main weather card */}
            <section className="overflow-hidden rounded-3xl border border-slate-700/70 bg-gradient-to-br from-slate-800 to-slate-900 p-7 shadow-2xl shadow-black/30 sm:p-10">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-sky-400">
                    CURRENT WEATHER
                  </p>

                  <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                    {weather.location.city}
                    {weather.location.country
                      ? `, ${weather.location.country}`
                      : ""}
                  </h2>
                </div>

                <span className="text-3xl">📍</span>
              </div>

              <div className="mt-10 flex items-center justify-between">
                <div>
                  <h3 className="text-6xl font-bold tracking-tight sm:text-8xl">
                    {Math.round(weather.weather.temperature)}
                    <span className="text-3xl text-slate-400 sm:text-5xl">
                      {weather.weather.temperature_unit}
                    </span>
                  </h3>

                  <p className="mt-4 text-lg text-slate-300">
                    {condition.label}
                  </p>
                </div>

                <span className="text-7xl sm:text-9xl">{condition.icon}</span>
              </div>

              <div className="mt-10 flex flex-wrap gap-6 border-t border-slate-700 pt-6 text-sm text-slate-400">
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-sky-400" />
                  Updated at{" "}
                  <span className="font-semibold text-white">
                    {new Date(weather.weather.time).toLocaleString()}
                  </span>
                </p>
              </div>
            </section>

            {/* Weather metrics */}
            <section className="mt-10">
              <h3 className="mb-5 text-xl font-bold">Weather Details</h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <MetricCard
                  icon="🌡️"
                  label="Feels Like"
                  value={`${weather.weather.feels_like}${weather.weather.temperature_unit}`}
                />

                <MetricCard
                  icon="💧"
                  label="Humidity"
                  value={`${weather.weather.humidity}%`}
                />

                <MetricCard
                  icon="💨"
                  label="Wind Speed"
                  value={`${weather.weather.wind_speed} km/h`}
                />

                <MetricCard
                  icon="🌧️"
                  label="Precipitation"
                  value={`${weather.weather.precipitation} mm`}
                />
              </div>
            </section>
          </div>
        )}

        {/* Empty state */}
        {!weather && !loading && !error && (
          <div className="mt-16 text-center">
            <span className="text-6xl">🌤️</span>

            <h3 className="mt-5 text-xl font-semibold">Explore the weather</h3>

            <p className="mt-2 text-slate-400">
              Enter a city name above to see its current weather.
            </p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="mx-auto mt-20 max-w-6xl border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        WeatherNow · Powered by Open-Meteo
      </footer>
    </main>
  );
}

interface MetricCardProps {
  icon: string;
  label: string;
  value: string;
}

function MetricCard({ icon, label, value }: MetricCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-sky-500/50">
      <span className="text-3xl">{icon}</span>

      <p className="mt-5 text-sm text-slate-400">{label}</p>

      <h4 className="mt-2 text-2xl font-bold">{value}</h4>
    </div>
  );
}

export default App;
