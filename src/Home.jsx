import React from 'react';
import {
  CButton,
  CCarousel,
  CCarouselItem,
  CContainer,
  CRow,
  CCol,
} from '@coreui/react';

import { cilArrowRight, cilCloudy, cilSpeedometer, cilPlant } from '@coreui/icons';
import CIcon from '@coreui/icons-react';

import './Home.css';
import './customCss.css';

function Home() {
  return (
    <div className="terrasafe-home">

      {/* Hero Background */}
      <section className="hero-section">

        {/* Dark overlay */}
        <div className="hero-overlay"></div>
        <CContainer className="hero-content">
          <CRow className="align-items-center min-vh-100">

            {/* Left Content */}
            <CCol lg={7} md={8}>

              {/* <div className="hero-badge">
                IoT-BASED MONITORING SYSTEM
              </div> */}

              <h1 className="hero-title" style={{}}>
                Protecting Communities.
                <br />
                <span>Monitoring Slopes.</span>
              </h1>

              <p className="hero-description">
                TerraSafe is an IoT-based landslide monitoring system
                designed to continuously monitor environmental and ground
                conditions that may indicate potential slope instability.
              </p>

              <div className="hero-buttons">

                <CButton
                  color="success"
                  className="me-3 hero-button"
                  href="/dashboard"
                >
                  View Dashboard
                  <CIcon
                    icon={cilArrowRight}
                    className="ms-2"
                  />
                </CButton>

                <CButton
                  color="light"
                  variant="outline"
                  className="hero-button-outline"
                  href="/about"
                >
                  Learn More
                </CButton>

              </div>

            </CCol>

          </CRow>

        </CContainer>

      </section>


      {/* Monitoring Features */}
      <section className="features-section">

        <CContainer>

          <div className="section-heading">
            <span>WHAT WE MONITOR</span>

            <h2>
              Understanding the Environment
            </h2>

            <p>
              TerraSafe continuously collects sensor data to help users
              understand changing environmental and ground conditions.
            </p>
          </div>


          <CRow className="g-4">

            {/* Soil Moisture */}
            <CCol md={4}>

              <div className="feature-card soil-moisture-image text-white shadow-lg">

                <div className="feature-icon">
                  <CIcon icon={cilPlant} />
                </div>

                <h4>Soil Moisture</h4>

                <p className="text-white">
                  Monitor soil moisture levels and observe changes that
                  may occur during prolonged or heavy rainfall.
                </p>

              </div>

            </CCol>


            {/* Rainfall */}
            <CCol md={4}>

              <div className="feature-card rain-fall-image text-white shadow-lg">

                <div className="feature-icon">
                  <CIcon icon={cilCloudy} />
                </div>

                <h4>Rainfall</h4>

                <p className="text-white">
                  Track rainfall measurements using a tipping-bucket
                  rain gauge and monitor rainfall trends over time.
                </p>

              </div>

            </CCol>


            {/* Ground Movement */}
            <CCol md={4}>

              <div className="feature-card ground-tilt-image text-white shadow-lg">

                <div className="feature-icon">
                  <CIcon icon={cilSpeedometer} />
                </div>

                <h4>Ground Tilt</h4>

                <p className="text-white">
                  Monitor pitch and roll measurements to observe
                  changes in the orientation or movement of the
                  monitored area.
                </p>

              </div>

            </CCol>

          </CRow>

        </CContainer>

      </section>


      {/* System Carousel */}
      <section className="system-section">

        <CContainer>

          <div className="section-heading light">

            <span>HOW TERRASAFE WORKS</span>

            <h2>
              From Sensors to Insights
            </h2>

          </div>

          <CCarousel
            controls
            indicators
            transition="slide"
            interval={2000}
          >
            <CCarouselItem>

              <div className="carousel-content">
                <h3>
                  Environmental Monitoring
                </h3>
                <p>
                  Sensors installed in the monitoring area continuously
                  collect information such as soil moisture, rainfall,
                  and ground tilt.
                </p>
                <div className="system-flow">
                  Sensors
                  <span>→</span>
                  Environmental Data
                </div>
              </div>

            </CCarouselItem>

            <CCarouselItem>

              <div className="carousel-content">
                <h3>
                  Wireless Data Transmission
                </h3>

                <p>
                  Sensor readings are transmitted from the field
                  monitoring device to the monitoring station using
                  wireless communication.
                </p>

                <div className="system-flow">
                  ESP32
                  <span>→</span>
                  LoRa
                  <span>→</span>
                  Monitoring Station
                </div>

              </div>

            </CCarouselItem>

            <CCarouselItem>

              <div className="carousel-content">

                <h3>
                  Data Storage
                </h3>

                <p>
                  The monitoring station receives and stores sensor
                  measurements in the local database for monitoring
                  and historical analysis.
                </p>

                <div className="system-flow">
                  Monitoring Station
                  <span>→</span>
                  Database
                </div>

              </div>

            </CCarouselItem>

            <CCarouselItem>

              <div className="carousel-content">

                <h3>
                  Real-Time Dashboard
                </h3>

                <p>
                  The TerraSafe dashboard transforms sensor readings
                  into visual charts and information that users can
                  easily understand.
                </p>

                <div className="system-flow">
                  Database
                  <span>→</span>
                  Dashboard
                  <span>→</span>
                  Users
                </div>

              </div>

            </CCarouselItem>

          </CCarousel>

        </CContainer>

      </section>

    </div>
  );
}

export default Home;