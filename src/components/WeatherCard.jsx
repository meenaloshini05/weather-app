import React from "react";

function codeToLabel(code) {
  // Open-Meteo weather codes (small friendly mapping)
  if (code === 0) return "Clear sky";
  if ([1, 2, 3].includes(code)) return "Partly cloudy";
  if ([45, 48].includes(code)) return "Foggy";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
  if ([61, 63, 65, 66, 67].includes(code)) return "Rain";
  if ([71, 73, 75, 77].includes(code)) return "Snow";
  if ([80, 81, 82].includes(code)) return "Showers";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return "Weather update";
}

export default function WeatherCard({ location, weather }) {
  return (
    <div className="card shadow-sm weather-card">
      <div className="card-body">
        <div className="d-flex flex-column flex-md-row justify-content-between gap-3 align-items-md-center">
          <div>
            <h2 className="h4 mb-1">
              {location.name} <span className="text-muted">({location.country})</span>
            </h2>
            <div className="text-muted small">{new Date(weather.time).toLocaleString()}</div>
          </div>
          <div className="text-end">
            <div className="display-6 mb-0">{weather.temperature}°C</div>
            <div className="text-muted small">{codeToLabel(weather.weathercode)}</div>
          </div>
        </div>

        <hr className="my-3" />

        <div className="row g-2">
          <div className="col-6 col-md-3">
            <div className="mini">
              <div className="mini-label">Wind</div>
              <div className="mini-value">{weather.windspeed} km/h</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="mini">
              <div className="mini-label">Direction</div>
              <div className="mini-value">{weather.winddirection}°</div>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <div className="mini">
              <div className="mini-label">Tip</div>
              <div className="mini-value">Search another city to compare quickly ✨</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
