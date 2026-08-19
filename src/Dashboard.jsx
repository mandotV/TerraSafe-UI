import React from 'react';
import WeatherForecast from './WeatherWidget.jsx';
import { CChartLine, CChartDoughnut } from '@coreui/react-chartjs';


const soilMoistureData = {
  labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
  datasets: [
    {
      label: '10cm Depth (%)',
      backgroundColor: 'rgba(51, 153, 255, 0.2)',
      borderColor: '#3399ff',
      pointBackgroundColor: '#3399ff',
      data: [42, 40, 38, 65, 58, 52],
      fill: true,
    },
    {
      label: '30cm Depth (%)',
      backgroundColor: 'rgba(46, 184, 92, 0.2)',
      borderColor: '#2eb85c',
      pointBackgroundColor: '#2eb85c',
      data: [55, 54, 53, 58, 62, 60],
      fill: true,
    },
  ],
};

const tiltAngleData = {
  labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
  datasets: [
    {
      label: 'X-Axis (°)',
      borderColor: '#e55353',
      pointBackgroundColor: '#e55353',
      data: [0.1, 0.2, 0.1, 0.5, 0.4, 0.4],
    },
    {
      label: 'Y-Axis (°)',
      borderColor: '#f9b115',
      pointBackgroundColor: '#f9b115',
      data: [0.2, 0.2, 0.3, 0.8, 0.7, 0.6],
    },
  ],
};

// Overall Status Data
const overallStatusData = {
  labels: ['Normal', 'Warning', 'Critical'],
  datasets: [
    {
      backgroundColor: ['#2eb85c', '#f9b115', '#e55353'],
      data: [85, 10, 5],
    },
  ],
};

function Dashboard() {
  return (
    // <div className="d-flex flex-column align-item-center">
    //   <div className="d-flex flex-row col-md-12">
    //     <div className="col-md-6 d-flex flex-column">
    //       <h2>Weather Forecast</h2>
    //       <div className="row my-4">
    //         <div className="col-md-8">
    //           <WeatherForecast />
    //         </div>
    //       </div>
    //     </div>

    //     <div className="col-md-6">
    //       <h2>Soil Moisture Status</h2>
    //       <div className="row my-4">
    //         <div className="col-md-8">
              
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    //   <div className="d-flex flex-row col-md-12">
    //     <div className="col-md-6 d-flex flex-column">
    //       <h2>Tilt Angle</h2>
    //       <div className="row my-4">
    //         <div className="col-md-8">
              
    //         </div>
    //       </div>
    //     </div>

    //     <div className="col-md-6">
    //       <h2>Overall Status</h2>
    //       <div className="row my-4">
    //         <div className="col-md-8">
              
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>

    <div className="container-fluid p-4">
      {/* <div className="row g-3"> */}
      
        {/* <div className="col-md-12 col-lg-12">
          <div className="card h-100 p-3 shadow-sm sg-sidebar">
            <h2 className="h4 mb-3">Balamban Weather Forecast</h2>
            
          </div>
        </div> */}

        <WeatherForecast />

        {/* Soil Moisture Status */}
        {/* <div className="col-12 col-md-6">
          <div className="card mh-100 p-3 shadow-sm sg-sidebar">
            <h2 className="h4 mb-3">Soil Moisture Status</h2>
            <div style={{ height: '250px' }}>
              <CChartLine 
                data={soilMoistureData} 
                options={{ maintainAspectRatio: false, responsive: true }} 
              />
            </div>
          </div>
        </div> */}

        {/* Tilt Angle */}
        {/* <div className="col-12 col-md-6">
          <div className="card h-100 p-3 shadow-sm sg-sidebar">
            <h2 className="h4 mb-3">Tilt Angle</h2>
            <div style={{ height: '250px' }}>
              <CChartLine 
                data={tiltAngleData} 
                options={{ maintainAspectRatio: false }} 
              />
            </div>
          </div>
        </div> */}

        {/* Overall Status */}
        {/* <div className="col-12 col-md-6">
          <div className="card h-100 p-3 shadow-sm sg-sidebar">
            <h2 className="h4 mb-3">Overall Slope Stability Risk</h2>
            <div style={{ height: '250px' }} className="d-flex justify-content-center">
              <CChartDoughnut 
                data={overallStatusData} 
                options={{ maintainAspectRatio: false }} 
              />
            </div>
          </div>
        </div> */}

      {/* </div> */}
    </div>
  );
}

export default Dashboard;