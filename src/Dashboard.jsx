import React from 'react';
import { useEffect, useState } from 'react';
import WeatherForecast from './WeatherWidget.jsx';
import { CChartLine, CChartBar } from '@coreui/react-chartjs';

function Dashboard() {
  const [soilData, setSoilData] = useState({
    labels: [],
    datasets: []
  });

  const [pitchRollData, setPitchRollData] = useState({
    labels: [],
    datasets: []
  });
  
  const [rainfallSizeData, setRainfallSize] = useState({
    labels: [],
    datasets: []
  });

  const [loading, setLoading] = useState(true);

  var [averageMm, setAverageMm] = useState(0);
  var [averageMoisture, setAverageMoisture] = useState(0);

  useEffect(() => {
    fetch('http://localhost:5000/api/getMonitoringData')
      .then((res) => res.json())
      .then((data) => {
        const sortedData = [...data].reverse();

        const labels = sortedData.map((doc) => {
          const date = new Date(doc.dateTime);
          return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        });

        const soilPercentageData = sortedData.map((doc) => doc.soilMoisture?.percentage || 0);
        const pitchData = sortedData.map((doc) => doc.mpu?.pitch || 0);
        const rollData = sortedData.map((doc) => doc.mpu?.roll || 0);
        const rainfallSizeData = sortedData.map((doc) => doc.tippingBucket?.rainSize || 0);

        //bar chart
        setSoilData({
          labels: labels,
          datasets: [
            {
              label: 'Soil Moisture (%)',
              backgroundColor: '#2eb85c',
              data: soilPercentageData,
              fill: true,
            },
          ],
        });

        //multiple line chart
        setPitchRollData({
          labels: labels,
          datasets: [
            {
              label: 'Pitch (°)',
              backgroundColor: 'rgba(220, 220, 220, 0.2)',
              borderColor: '#FF467A',
              pointBackgroundColor: '#FF467A',
              pointBorderColor: '#FF467A',
              data: pitchData,
              fill: true,
            },
            {
              label: 'Roll (°)',
              backgroundColor: 'rgba(151, 187, 205, 0.2)',
              borderColor: '#FFD51E',
              pointBackgroundColor: '#FFD51E',
              pointBorderColor: '#FFD51E',
              data: rollData,
              fill: true,
            }
          ],
        });

        setRainfallSize({
          labels: labels,
          datasets: [
            {
              label: 'Rainfall size (mm)',
              backgroundColor: 'rgba(220, 220, 220, 0.2)',
              borderColor: '#F29191',
              pointBackgroundColor: '#F29191',
              pointBorderColor: '#F29191',
              data: rainfallSizeData,
              fill: true
            }
          ],
        });

        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading charts:', err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetch('http://localhost:5000/api/getMonitoringData')
      .then((res) => res.json())
      .then((data) => {
        const getData = [...data].reverse();

        const moistureValues = getData.map((doc) => doc.soilMoisture?.percentage || 0);
        const mmValues = getData.map((doc) => doc.tippingBucket?.rainSize || 0);

        // 2. Compute averages using .reduce() if data isn't empty
        const totalElements = getData.length;
        
        const avgMoisture = totalElements > 0 
          ? moistureValues.reduce((sum, val) => sum + val, 0) / totalElements 
          : 0;

        const avgMm = totalElements > 0 
          ? mmValues.reduce((sum, val) => sum + val, 0) / totalElements 
          : 0;

        // 3. Save them to your React state variables
        setAverageMoisture(avgMoisture);
        setAverageMm(avgMm);

        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading average data:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading chart data...</p>;
  return (

    <div className="container-fluid p-4">

        <WeatherForecast />

        <br></br>

        <div className="col-12 col-sm-12 col-md-12 col-lg-12 d-flex justify-content-between gap-1">
          <div className="col-12 col-sm-6 col-md-6 col-lg-6">
            <div className="card mh-100 p-3 shadow-sm sg-card">
              <h5>Average soil moisture</h5>
                <h1>{ averageMoisture } %</h1>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-6 col-lg-6">
            <div className="card mh-100 p-3 shadow-sm sg-card">
              <h5>Average rainfall size</h5>
                <h1>{ averageMm.toFixed(2) } mm</h1>
            </div>
          </div>
        </div>

        <br></br>

        <div className="col-12 col-sm-12 col-md-12 col-lg-12">
          <div className="card mh-100 p-3 shadow-sm sg-card">
            <h4>Soil Moisture</h4>
            <CChartBar
              data={soilData}
              options={{
                responsive: true,
                plugins: {
                  legend: { display: true, position: 'top' }
                },
                elements: {
                  bar: {
                    borderRadius: 8,
                    borderSkipped: false,
                  },
                },
                scales: {
                  x: { grid: { display: false } },
                  y: { 
                    beginAtZero: true,
                    title: {
                      display: true,
                      text: 'Moisture (%)',
                    },
                  },
                },
              }}
            />
          </div>
        </div>

        <br></br>

        <div className="col-12 col-sm-12 col-md-12 col-lg-12">
          <div className="card mh-100 p-3 shadow-sm sg-card">
            <h4>Pitch and Roll</h4>
            <CChartLine
              data={pitchRollData}
              options={{
                responsive: true,
                plugins: {
                  legend: { 
                    display: true, 
                    position: 'top' 
                  },
                },
                scales: {
                  x: { grid: { display: false } },
                  y: { 
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Degrees (°)',
                      }
                  },
                },
              }}
            />
          </div>
        </div>

        <br></br>
        
        <div className="col-12 col-sm-12 col-md-12 col-lg-12">
          <div className="card mh-100 p-3 shadow-sm sg-card">
            <h4>Rainfall Level</h4>
            <CChartLine
              data={rainfallSizeData}
              options={{
                responsive: true,
                plugins: {
                  legend: { display: true, position: 'top' },
                },
                elements: {
                  bar: {
                    borderRadius: 8,
                    borderSkipped: false,
                  },
                },
                scales: {
                  x: { grid: { display: false } },
                  y: { 
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Size (mm)',
                      }
                  },
                },
              }}
            />
          </div>
        </div>


    </div>
  );
}

export default Dashboard;