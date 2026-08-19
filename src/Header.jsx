import React from 'react';
import './customCss.css';

function Header() {
  return (
    // <div className="d-flex flex-row align-items-center border-bottom pb-1">
    //     <div className="rounded-md shadow-md col-md-7 col-lg-8 border-end">
    //         <h1 className="text-dark">Slope Guard</h1>
    //     </div>
    //     <div className="rounded-md shadow-md d-flex flex-column col-md-5 col-lg-4">
    //         <span className="text-dark">Contact Emergency: +6390313222</span>
    //         <hr />
    //         <span className="text-dark">"Detect the danger, Sound the warning, Saave a Life"</span>
    //     </div>
    // </div>

    <div className="sg-header d-flex align-items-center justify-content-between p-4">
      <div className="d-flex align-items-center gap-3">
        
        <h1 className="sg-brand-title m-0" style={{ fontSize: '2rem' }}>
          Slope Guard
        </h1>
      </div>

      {/* Emergency + tagline */}
      <div className="text-end">
        <div className="sg-emergency">
          Contact Emergency: <span>+6390313222</span>
        </div>
        <div className="sg-tagline small mt-1">
          "Detect the danger, Sound the warning, Save a Life"
        </div>
      </div>
    </div>
  );
}

export default Header;