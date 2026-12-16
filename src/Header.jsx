import React from 'react';
import './customCss.css';
import { useEffect, useState } from 'react';
import {
  cilBell,
  cilPhone,
} from '@coreui/icons';
import CIcon from '@coreui/icons-react';

function Header() {

  var [notificationList, setNotificationList] = useState([]);
  var [loading, setLoading] = useState(true);

  useEffect(() => {
   fetch('http://localhost:5000/api/getNotifications')
      .then((res) => res.json())
      .then((data) => {
        setNotificationList(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading dashboard data:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="sg-header d-flex align-items-center justify-content-between p-4">
      <div className="d-flex align-items-center gap-3">
        
        <h1 className="sg-brand-title m-0 d-flex flex-row" style={{ fontSize: '2rem' }}>
          <div style={{ color: '#5E3122'}}>Terra</div><div style={{color: '#1D4533'}}>Safe</div>
        </h1>
      </div>

      {/* Emergency + tagline */}
      <div className="text-end sg-header-actions">

        <div className="sg-action-buttons">

          {/* Notification Bell */}
          <div className="sg-action-wrapper">
            <button className="sg-icon-button notification-button">
              <CIcon icon={cilBell} size="lg" />

              {/* Notification badge */}
              <span className="sg-notification-badge"> { notificationList.length }</span>
            </button>

            <div className="sg-hover-panel sg-notification-panel">
              <h6>
                Notifications
              </h6>

              {notificationList.map((notif, index) => (
                <div className="sg-notification-item" key={notif._id}>
                  <strong>
                    { notif.title }
                  </strong>
                  <small>{notif.message}</small>
                </div>
              ))}

              {/* <div className="sg-notification-item">
                <strong>Soil Moisture Alert</strong>
                <small>High soil moisture detected.</small>
              </div>

              <div className="sg-notification-item">
                <strong>Heavy Rainfall</strong>
                <small>Rainfall level is increasing.</small>
              </div>

              <div className="sg-notification-item">
                <strong>Ground Movement</strong>
                <small>Abnormal tilt detected.</small>
              </div> */}
            </div>
          </div>

          {/* Emergency Button */}
          <div className="sg-action-wrapper">
            <button className="sg-icon-button emergency-button">
              <CIcon icon={cilPhone} size="lg" />
            </button>

            <div className="sg-hover-panel sg-emergency-panel">
              <h6>
                Emergency Contacts
              </h6>

              <p>
                If dangerous conditions are detected,
                contact the emergency response team.
              </p>

              <div className="d-flex flex-column gap-2 fw-bold">
                <div className="text-danger font-weight-bolder">
                  <CIcon icon={cilPhone} className="me-2" />
                  MDRRM - 0970-778-3333
                </div>

                <div className="text-danger font-weight-bolder">
                  <CIcon icon={cilPhone} className="me-2" />
                  BFP - 0970-778-6288
                </div>

                <div className="text-danger font-weight-bolder">
                  <CIcon icon={cilPhone} className="me-2" />
                  CPH - 333-2273, 260-0543, 260-5762
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="sg-tagline small mt-1">
          "Detect the danger, Sound the warning, Save Life"
        </div>

      </div>
    </div>
  );
}

export default Header;