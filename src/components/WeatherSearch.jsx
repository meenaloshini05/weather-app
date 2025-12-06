import React from "react";

export default function WeatherSearch({ query, setQuery, onSubmit, loading }) {
  return (
    <form className="row g-2 justify-content-center" onSubmit={onSubmit}>
      <div className="col-12 col-md-8">
        <input
          className="form-control form-control-lg"
          type="text"
          placeholder="Type city (e.g., Chennai, Mumbai, London)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="City name"
        />
      </div>
      <div className="col-12 col-md-2 d-grid">
        <button className="btn btn-primary btn-lg" type="submit" disabled={loading}>
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
              Loading...
            </>
          ) : (
            "Get Weather"
          )}
        </button>
      </div>
    </form>
  );
}
