const GEO_ENDPOINT = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_ENDPOINT = "https://api.open-meteo.com/v1/forecast";

export async function searchCity(city) {
  const url = `${GEO_ENDPOINT}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Geocoding request failed");
  const json = await res.json();
  if (!json.results || json.results.length === 0) return null;

  const top = json.results[0];
  return {
    name: top.name,
    country: top.country,
    latitude: top.latitude,
    longitude: top.longitude,
  };
}

export async function getCurrentWeather(latitude, longitude) {
  const url = `${WEATHER_ENDPOINT}?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Weather request failed");
  const json = await res.json();

  // current_weather shape: { temperature, windspeed, winddirection, weathercode, time }
  return json.current_weather;
}
