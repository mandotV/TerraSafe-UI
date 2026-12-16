import React, { useState, useEffect } from "react";
import "./customCss.css";

export default function SensorDashboard() {
  const [sensorData, setSensorData] = useState({
    // rainMessage: "Loading...",
    // soilMoisture: 0,
    // pitch: 0,
    // roll: 0,
    // rainfall: 0
    // vibration: 0
    rainMessage: "heavy rain",
    soilMoisture: 1001,
    pitch: 12,
    roll: 30,
    rainfall: 15,
    vibration: 0.21,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/realtime-data");
        if (response.ok) {
          const data = await response.json();
          setSensorData(data);
          // setSensorData({
          //   rainMessage: "Light Rain",
          //   soilMoisture: 50,
          //   pitch: 12,
          //   roll: 30,
          //   rainfall: 15
          // })
        }
      } catch (error) {
        console.error("Error fetching sensor data:", error);
      }
    };

    // Fetch immediately on mount
    fetchData();

    // Poll the API every 2 seconds
    const interval = setInterval(fetchData, 2000);

    return () => clearInterval(interval);
  }, []);

  // Define configuration for each weather state
  const weatherConfig = {
    "dry": {
      bg: "rgba(46, 203, 92, 0.18)",
      border: "rgba(46, 203, 92, 0.7)",
      icon: "bi-shield-check",
      color: "#2ecb5c",
      label: "SAFE",
    },
    "misty": {
      bg: "rgba(135, 206, 235, 0.18)", // Sky blue
      border: "rgba(135, 206, 235, 0.7)",
      icon: "bi-cloud-fog2",
      color: "#87ceeb",
      label: "MISTY",
    },
    "light rain": {
      bg: "rgba(255, 165, 0, 0.18)", // Orange
      border: "rgba(255, 165, 0, 0.7)",
      icon: "bi-cloud-drizzle",
      color: "#ffa500",
      label: "SEVERE",
    },
    "heavy rain": {
      bg: "rgba(255, 0, 144, 0.18)", // Magenta / Red-pink
      border: "rgba(255, 0, 144, 0.7)",
      icon: "bi-cloud-lightning-rain",
      color: "#ff0090",
      label: "CRITICAL",
    },
    "Loading...": {
      bg: "rgba(246, 247, 246, 0.18)",
      border: "rgba(170, 170, 170, 0.7)",
      color: "#e5ffed",
      label: "NO DATA",
    },
  };

  // Fall back to 'dry' if an invalid state is passed
  const currentConfig = weatherConfig[sensorData.rainMessage];

  const getSoilMoistureStatus = (value) => {
    if (value >= 50) {
      return { text: "Critical", color: "bg-danger" };
    }
    if (value >= 30) {
      return { text: "Severe", color: "bg-warning text-dark" };
    }
    if (value >= 10) {
      return { text: "Moderate", color: "bg-info text-dark" };
    }
    return { text: "Normal", color: "bg-success" };
  };

  const status = getSoilMoistureStatus(sensorData.soilMoisture);

  const getRainStatusFullMessage = (value) => {
    if (value === "dry") {
      return { text: "Surroundings is very dry" };
    }
    if (value === "misty") {
      return { text: "Misty surroundings is observed" };
    }
    if (value === "light rain") {
      return { text: "Experiencing light Rain in the area" };
    }
    if (value === "heavy rain") {
      return { text: "Heavy rain is happening in the area" };
    }
    return { text: value };
  };

  const fullMessage = getRainStatusFullMessage(sensorData.rainMessage);

  return (
    <div className="container-fluid p-4">
      <div className="col-12 col-sm-12 col-md-12 col-lg-12 d-flex flex-column justify-content-between gap-2">
        <div className="row g-3 align-items-stretch">
          {/* Soil Moisture Card */}
          <div className="col-12 col-sm-6 col-md-6 col-lg-6 d-flex">
            <div
              className="card w-100 p-3 shadow-sm sg-card border-0"
              style={{ borderRadius: "20px" }}
            >
              <div className="card-body p-4 d-flex flex-column justify-content-between">
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                  <div className="d-flex align-items-center">
                    <div className="d-flex align-items-center justify-content-center me-3 soil-card">
                      <i
                        className="bi bi-droplet-fill"
                        style={{ fontSize: "28px" }}
                      />
                    </div>

                    <div>
                      <p className="text-muted mb-1">Soil Moisture</p>
                      <h2 className="fw-bold text-dark mb-0">
                        {sensorData.soilMoisture.toFixed(1)}
                        <span className="fs-5 text-muted">%</span>
                      </h2>
                    </div>
                  </div>

                  <span
                    className={`badge ${status.color} rounded-pill align-self-start align-self-sm-center`}
                  >
                    {status.text}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div
                    className="progress"
                    style={{
                      height: "10px",
                      borderRadius: "10px",
                    }}
                  >
                    <div
                      className={`progress-bar ${status.color}`}
                      role="progressbar"
                      aria-valuenow={sensorData.soilMoisture}
                      aria-valuemin="0"
                      aria-valuemax="100"
                      style={{
                        width: `${sensorData.soilMoisture}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slope Orientation Card */}
          <div className="col-12 col-sm-6 col-md-6 col-lg-6 d-flex">
            <div
              className="card w-100 p-3 shadow-sm sg-card border-0"
              style={{ borderRadius: "20px" }}
            >
              <div className="card-body p-4 d-flex flex-column justify-content-between">
                <div className="d-flex align-items-center mb-3">
                  <div className="d-flex align-items-center justify-content-center me-3 mpu-card">
                    <i
                      className="bi bi-compass-fill"
                      style={{ fontSize: "28px" }}
                    />
                  </div>

                  <div>
                    <p className="text-muted mb-1">Slope Orientation</p>
                  </div>
                </div>

                <div className="row g-2 mt-auto">
                  {/* Pitch */}
                  <div className="col-6">
                    <div className="p-2 rounded text-center text-sm-start">
                      <div className="text-muted small">Pitch</div>
                      <div className="fw-bold fs-4 text-truncate text-dark">
                        {sensorData.pitch.toFixed(2)}°
                      </div>
                    </div>
                  </div>

                  {/* Roll */}
                  <div className="col-6">
                    <div className="p-2 rounded text-center text-sm-start">
                      <div className="text-muted small">Roll</div>
                      <div className="fw-bold fs-4 text-truncate text-dark">
                        {sensorData.roll.toFixed(2)}°
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="card border-0 shadow-lg overflow-hidden h-100 sg-card-dark"
          style={{
            minHeight: "620px",
            borderRadius: "20px",
            background: "#123c35",
          }}
        >
          {/* Hill Background */}
          <div className="position-relative h-100 background-asset">
            {/* Dark Overlay */}
            <div
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(0,40,35,0.25), rgba(0,30,25,0.85))",
              }}
            />

            {/* Content */}
            <div className="position-relative d-flex flex-column justify-content-between h-100 p-4 text-white">
              {/* Top */}
              <div>
                <span
                  className="badge rounded-pill px-3 py-2 mb-3"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  LIVE MONITORING
                </span>

                <h2 className="fw-bold mb-1 text-light">
                  Environmental Condition
                </h2>

                {/* <p className="mb-0 opacity-75">
                    TerraSafe Environmental Monitoring
                  </p> */}
              </div>

              {/* Center Status */}
              <div className="text-center">
                <div
                  className="mx-auto my-5 d-flex align-items-center justify-content-center text-center"
                  style={{
                    width: "150px",
                    height: "150px",
                    borderRadius: "50%",
                    background: currentConfig.bg,
                    border: `4px solid ${currentConfig.border}`,
                    backdropFilter: "blur(10px)",
                    color: currentConfig.color,
                    transition: "all 0.3s ease-in-out",
                  }}
                >
                  <div>
                    <i
                      className={`bi ${currentConfig.icon}`}
                      style={{ fontSize: "55px" }}
                    />
                    <div className="fw-bold mt-2">{currentConfig.label}</div>
                  </div>
                </div>

                <h3 className="fw-bold mt-4 my-5">{fullMessage.text}</h3>
                {/* <p className="opacity-75">Current environmental condition</p> */}
              </div>

              <div className="d-flex justify-content-center w-100">
                <div
                  className="p-3 rounded-4 col-lg-4"
                  style={{
                    background: "rgba(0,0,0,0.35)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div className="row text-center">
                    {/* <div className="col-3">
                      <div className="small opacity-75">Soil</div>

                      <div className="fw-bold fs-5">
                        {sensorData.soilMoisture.toFixed(1)}%
                      </div>
                    </div> */}
                    <div className="col-lg-6">
                      <div className="small opacity-75">Rainfall</div>
                      <div className="fw-bold fs-5">
                        {sensorData.rainfall.toFixed(2)} mm
                      </div>
                    </div>

                    <div className="col-lg-6">
                      <div className="small opacity-75">Vibration</div>
                      <div className="fw-bold fs-5">
                        {sensorData.vibration.toFixed(2)} g
                      </div>
                    </div>

                    {/* <div className="col-3">
                      <div className="small opacity-75">Pitch</div>

                      <div className="fw-bold fs-5">
                        {sensorData.soilMoisture.toFixed(1)}%
                      </div>
                    </div>

                    <div className="col-3">
                      <div className="small opacity-75">Roll</div>

                      <div className="fw-bold fs-5">
                        {sensorData.soilMoisture.toFixed(1)}%
                      </div>
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
