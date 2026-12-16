import React from 'react';
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CContainer,
  CRow,
  CBadge,
} from '@coreui/react';

import './AboutCss.css';

function About() {
  return (
    <CContainer fluid className="about-container p-4 p-md-5">
      {/* Hero Header Section */}
      <CCard className="mb-5 border-0 shadow-lg about-card overflow-hidden">
        <CCardBody className="p-4 p-md-5 text-center text-md-start">
          
          <CRow className="align-items-center">
            <CCol lg={8}>
              {/* <span className="badge bg-primary-subtle text-primary fw-semibold px-3 py-2 mb-3 rounded-pill">
                Research Prototype
              </span> */}
              <h1 className="display-4 fw-bold mb-2 mt-0 about-title">About TerraSafe</h1>
              <p className="text-success-emphasis fs-4 mb-4 fw-medium">
                Landslide Monitoring &amp; Early Warning System
              </p>
              <p className="lead text-secondary mb-4">
                <strong>TerraSafe</strong> is a student-developed research prototype focused on improving
                landslide monitoring through low-cost sensors, wireless communication, and real-time data collection.
              </p>
              
              {/* Quick Stat Badges */}
              <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-md-start">
                <span className="metric-pill pill-soil">
                  🌱 <strong>Soil Moisture</strong>
                </span>
                <span className="metric-pill pill-rain">
                  🌧️ <strong>Rainfall</strong>
                </span>
                <span className="metric-pill pill-tilt">
                  📐 <strong>Ground Tilt</strong>
                </span>
              </div>
            </CCol>
          </CRow>
        </CCardBody>
        
      </CCard>

      {/* Purpose & What We Monitor */}
      <CRow className="g-4 mb-5">
        <CCol lg={6}>
          <CCard className="h-100 border-0 shadow-sm glass-panel">
            <CCardBody className="p-4">
              {/* <div className="section-icon mb-3">🎯</div> */}
              <h3 className="fw-bold mb-3">Our Purpose</h3>
              <p className="text-secondary fs-6 my-5">
                Landslides can pose serious risks to communities, roads, and 
                infrastructure, particularly in areas exposed to heavy rainfall and unstable slopes.
              </p>
              
              <p className="text-secondary fs-6 mb-0">
                <strong>TerraSafe</strong> was developed to explore how accessible technology can be used 
                to create a practical, low-cost, and responsive landslide early warning approach.
              </p>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol lg={6}>
          <CCard className="h-100 border-0 shadow-sm glass-panel">
            <CCardBody className="p-4">
              <h3 className="fw-bold mb-4">What We Monitor</h3>
              
              <div className="monitor-item mb-3 p-3 rounded-3">
                <div className="d-flex align-items-center gap-2 mb-1">
                  <CBadge color="success" className="px-2 py-1">🌱 Soil Moisture</CBadge>
                </div>
                <p className="small text-dark mb-0">
                  Monitors soil moisture levels, which may increase significantly during prolonged or heavy rainfall.
                </p>
              </div>

              <div className="monitor-item mb-3 p-3 rounded-3">
                <div className="d-flex align-items-center gap-2 mb-1">
                  <CBadge color="primary" className="px-2 py-1">🌧️ Rainfall</CBadge>
                </div>
                <p className="small text-dark mb-0">
                  Detects rainfall events to observe how precipitation correlates with changes in soil saturation.
                </p>
              </div>

              <div className="monitor-item p-3 rounded-3">
                <div className="d-flex align-items-center gap-2 mb-1">
                  <CBadge color="warning" className="px-2 py-1 text-dark">📐 Ground Tilt</CBadge>
                </div>
                <p className="small text-dark mb-0">
                  Monitors changes in ground orientation that may indicate structural movement of the monitored slope.
                </p>
              </div>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* How it Works / System Workflow */}
      <CCard className="border-0 shadow-sm mb-5 glass-panel">
        <CCardBody className="p-4 p-md-5">
          <div className="text-center max-width-md mx-auto mb-4">
            <h3 className="fw-bold mb-2">How TerraSafe Works</h3>
            <p className="text-secondary">
              Distributed sensors continuously collect environmental and movement metrics, transmitting live updates
              straight to your monitoring dashboard.
            </p>
          </div>

          {/* Flow Steps Diagram */}
          <div className="workflow-steps d-flex flex-wrap justify-content-center align-items-center gap-3 my-4">
            <div className="step-card">📡 Sensors</div>
            <div className="step-arrow">→</div>
            <div className="step-card">📶 Transmission</div>
            <div className="step-arrow">→</div>
            <div className="step-card">🖥️ Station</div>
            <div className="step-arrow">→</div>
            <div className="step-card">🗄️ Database</div>
            <div className="step-arrow">→</div>
            <div className="step-card bg-success text-light">📊 Dashboard</div>
          </div>
        </CCardBody>
      </CCard>

      {/* Key Features Grid */}
      <div className="mb-5">
        <h3 className="fw-bold mb-4 text-center">Key Features</h3>
        <CRow className="g-3">
          {[
            { icon: "⚡", title: "Real-time Monitoring", desc: "Live streaming data from slope deployments." },
            { icon: "🌱", title: "Soil Moisture Metrics", desc: "Track saturation thresholds in real-time." },
            { icon: "🌧️", title: "Rainfall Detection", desc: "Correlate precipitation rates against stability." },
            { icon: "📐", title: "Pitch & Roll Tracking", desc: "Detect millimeter-level angular tilt changes." },
            { icon: "📈", title: "Data Visualization", desc: "Interactive graphs and historical trend charts." },
            { icon: "💾", title: "Local Data Storage", desc: "Fault-tolerant logging for offline operation." },
          ].map((feature, idx) => (
            <CCol md={6} lg={4} key={idx}>
              <div className="feature-card h-100 p-3 rounded-3 shadow-sm">
                <div className="fs-3 mb-2">{feature.icon}</div>
                <h5 className="fw-bold fs-6 mb-1">{feature.title}</h5>
                <p className="small text-secondary mb-0">{feature.desc}</p>
              </div>
            </CCol>
          ))}
        </CRow>
      </div>

      {/* Goals & Disclaimer */}
      <CCard className="border-0 shadow-sm goal-card overflow-hidden">
        <CCardBody className="p-4 p-md-5">
          <h3 className="fw-bold mb-3">Our Goal</h3>
          <p className="lead fs-6 mb-4">
            The goal of <strong>TerraSafe</strong> is to provide an accessible and practical monitoring 
            solution that helps communities better understand changing environmental conditions in landslide-prone areas.
          </p>
          
          <div className="disclaimer-box p-3 rounded-3">
            <p className="small mb-0 text-secondary">
              <strong>Disclaimer:</strong> TerraSafe is intended as a decision-support tool. 
              Sensor readings should always be evaluated alongside physical site observations and guidance from qualified disaster management authorities before making safety-critical decisions.
            </p>
          </div>
        </CCardBody>
      </CCard>
    </CContainer>
  );
}

export default About;