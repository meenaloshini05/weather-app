import { useState } from "react";
import WeatherSearch from "./components/WeatherSearch";
import WeatherCard from "./components/WeatherCard";
import { searchCity, getCurrentWeather } from "./services/weatherService";

export default function App() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);

  async function handleSearch(e) {
    e.preventDefault();
    setError("");
    setWeather(null);
    setLocation(null);

    const city = query.trim();
    if (!city) {
      setError("Please enter a city name.");
      return;
    }

    try {
      setLoading(true);

      // 1) City → lat/lon (Open-Meteo geocoding)
      const geo = await searchCity(city);
      if (!geo) {
        setError(`No results found for "${city}". Try a different spelling.`);
        return;
      }

      setLocation({ name: geo.name, country: geo.country });

      // 2) Lat/lon → current weather (Open-Meteo)
      const data = await getCurrentWeather(geo.latitude, geo.longitude);

      setWeather({
        temperature: data.temperature,
        windspeed: data.windspeed,
        winddirection: data.winddirection,
        time: data.time,
        weathercode: data.weathercode,
      });
    } catch (err) {
      setError("Something went wrong while fetching weather. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <div className="container py-4">
        <div className="text-center mb-4">
          <h1 className="app-title mb-4">Weather App</h1>
   
        </div>

        <WeatherSearch
          query={query}
          setQuery={setQuery}
          onSubmit={handleSearch}
          loading={loading}
        />

        {error && (
          <div className="alert alert-danger mt-3" role="alert">
            {error}
          </div>
        )}

        {location && weather && (
          <div className="mt-4">
            <WeatherCard location={location} weather={weather} />
          </div>
        )}
      </div>
    </div>
  );
}
