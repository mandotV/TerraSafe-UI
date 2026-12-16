//for online
// import React, { useState, useEffect } from "react";
// import './Home.css';
// import './customCss.css';

// const WeatherWidget = () => {
//   const [forecast, setForecast] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

//   useEffect(() => {
//     fetch(
//       `https://api.openweathermap.org/data/2.5/forecast?q=Balamban,PH&units=metric&appid=${API_KEY}`,
//     )
//       .then((res) => {
//         if (!res.ok) throw new Error("Failed to fetch weather data");
//         return res.json();
//       })
//       .then((data) => {
//         // Take 1 snapshot per day at 10 AM
//         const daily = data.list.filter((item) =>
//           item.dt_txt.includes("03:00:00"),
//         );
//         setForecast(daily);
//         setLoading(false); // Update loading state once data arrives
//       })
//       .catch((err) => {
//         console.error(err);
//         setError(err.message);
//         setLoading(false);
//       });
//   }, []);

//   if (loading)
//     return <div className="p-3 text-center">Loading Balamban Weather...</div>;
//   if (error)
//     return (
//       <div className="p-3 text-danger text-center">
//         Unable to load forecast: {error}
//       </div>
//     );

//   return (
//     <div>
//       <h4 className="fw-bolder mb-3">Balamban Weekly Forecast</h4>
//       <div className="d-flex flex-wrap border rounded shadow-md sg-card justify-content-around cloud-background p-1">
//         {forecast.map((item) => (
//           <div key={item.dt} className="text-center">
//             <div className="fw-bold">
//               {new Date(item.dt * 1000).toLocaleDateString("en-US", {
//                 weekday: "short",
//               })}
//             </div>
//             <div
//               key={item.dt}
//               className="text-center p-3 rounded-circle hover-primary card glass-card d-flex flex-column align-items-center justify-content-center m-2 circular-card shadow"
//             >
//               <img
//                 src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@4x.png`}
//                 // src={weatherIcons[item.weather[0].icon]}
//                 alt={item.weather[0].description}
//                 width="65"
//               />
//             </div>
//             <div className="fs-5 fw-bolder">{Math.round(item.main.temp)}°C</div>
//             <small
//               className="text-capitalize d-block fw-bolder fs-6 text-outline"
              
//             >
//               {item.weather[0].description}
//             </small>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default WeatherWidget;


//for offline
import React, { useState, useEffect } from "react";
import './Home.css';
import './customCss.css';
import weather from './weather.json';
import icon01d from "./assets/openweatherIcons/01d.svg";
// import icon01n from "./assets/openweatherIcons/01n.svg";
// import icon02d from "./assets/openweatherIcons/02d.svg";
// import icon02n from "./assets/openweatherIcons/02n.svg";
// import icon03d from "./assets/openweatherIcons/03d.svg";
// import icon03n from "./assets/openweatherIcons/03n.svg";
// import icon04d from "./assets/openweatherIcons/04d.svg";
// import icon04n from "./assets/openweatherIcons/04n.svg";
// import icon09d from "./assets/openweatherIcons/09d.svg";
// import icon09n from "./assets/openweatherIcons/09n.svg";
// import icon10d from "./assets/openweatherIcons/10d.svg";
// import icon10n from "./assets/openweatherIcons/10n.svg";
// import icon11d from "./assets/openweatherIcons/11d.svg";
// import icon11n from "./assets/openweatherIcons/11n.svg";
// import icon13d from "./assets/openweatherIcons/13d.svg";
// import icon13n from "./assets/openweatherIcons/13n.svg";
// import icon50d from "./assets/openweatherIcons/50d.svg";
// import icon50n from "./assets/openweatherIcons/50n.svg";

const weatherIconMap = {
  "01d": icon01d,
  // "01n": icon01n,
  // "02d": icon02d,
  // "02n": icon02n,
  // "03d": icon03d,
  // "03n": icon03n,
  // "04d": icon04d,
  // "04n": icon04n,
  // "09d": icon09d,
  // "09n": icon09n,
  // "10d": icon10d,
  // "10n": icon10n,
  // "11d": icon11d,
  // "11n": icon11n,
  // "13d": icon13d,
  // "13n": icon13n,
  // "50d": icon50d,
  // "50n": icon50n,
};

const WeatherWidget = () => {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch the offline JSON file directly from LittleFS
    // fetch("/weather.json")
    fetch(weather)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load local weather file");
        return res.json();
      })
      .then((data) => {
        // Extract 1 snapshot per day at 03:00:00 UTC
        const daily = data.list.filter((item) =>
          item.dt_txt.includes("03:00:00")
        );
        setForecast(daily);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-3 text-center">Loading Balamban Weather...</div>;
  if (error) return <div className="p-3 text-danger text-center">Unable to load forecast: {error}</div>;

  return (
    <div>
      <h4 className="fw-bolder mb-3">Balamban Weekly Forecast (Offline)</h4>
      <div className="d-flex flex-wrap border rounded shadow-md sg-card justify-content-around cloud-background p-1">
        {forecast.map((item) => {
          const iconCode = item.weather[0].icon;
          const localIconSrc = weatherIconMap[iconCode] || weatherIconMap["01d"]; // Fallback to clear sky day if code isn't found

          return (
            <div key={item.dt} className="text-center">
              <div className="fw-bold">
                {new Date(item.dt * 1000).toLocaleDateString("en-US", {
                  weekday: "short",
                })}
              </div>
              <div className="text-center p-3 rounded-circle hover-primary card glass-card d-flex flex-column align-items-center justify-content-center m-2 circular-card shadow">
                <img
                  src={localIconSrc}
                  alt={item.weather[0].description}
                  width="65"
                />
              </div>
              <div className="fs-5 fw-bolder">{Math.round(item.main.temp)}°C</div>
              <small className="text-capitalize d-block fw-bolder fs-6 text-outline">
                {item.weather[0].description}
              </small>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeatherWidget;
