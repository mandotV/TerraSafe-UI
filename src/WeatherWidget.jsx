import React, { useState, useEffect } from 'react';

const WeatherWidget = () => {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = '4910a5cdfa5651f6b6d17d452189b483';

  useEffect(() => {
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=Balamban,PH&units=metric&appid=${API_KEY}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch weather data');
        return res.json();
      })
      .then(data => {
        // Take 1 snapshot per day at 10 AM
        const daily = data.list.filter(item => item.dt_txt.includes('03:00:00'));
        setForecast(daily);
        setLoading(false); // Update loading state once data arrives
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-3 text-center">Loading Balamban Weather...</div>;
  if (error) return <div className="p-3 text-danger text-center">Unable to load forecast: {error}</div>;

  return (
    <div>
      <h5>Balamban Forecast</h5>
      <div className="d-flex flex-wrap border rounded shadow-md justify-content-between">
        {forecast.map((item) => (
          <div key={item.dt} className="text-center p-2 rounded flex-grow-1 m-1 hover-primary">
            <div className="fw-bold">
              {new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
            </div>
            <div>
              <img
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@4x.png`}
                // src={weatherIcons[item.weather[0].icon]}
                alt={item.weather[0].description}
                width="65"
              />
            </div>
            <div className="fs-5">{Math.round(item.main.temp)}°C</div>
            <small className="text-muted text-capitalize d-block">{item.weather[0].description}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherWidget;