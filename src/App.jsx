import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SidebarNav from './Sidebar.jsx';
import HeaderPage from './Header.jsx';
import FooterPage from './Footer.jsx';

import Home from './Home';
import Dashboard from './Dashboard';
import About from './About';
import Realtime from './Realtime';
import Team from './Team';
import './Home.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

function App() {
  return (
    <BrowserRouter>
      {/* Outer Flex Container */}
      <div className="d-flex min-vh-100 slopeguard-home position-relative overflow-hidden">
        
        {/* Left Sidebar Shell: Lets the sidebar shrink or expand naturally */}
        <div className="flex-shrink-0">
          <SidebarNav />
        </div>
        
        {/* Right Shell: Stretches to fill remaining screen space */}
        <div className="flex-grow-1 d-flex flex-column min-width-0">
          <HeaderPage />
          
          <main className="flex-grow-1 p-0">
            <Routes>
              <Route path="/" element={<Navigate to="/home" replace />} /> 
              <Route path="/home" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/about" element={<About />} />
              <Route path="/realtime" element={<Realtime />} />
              <Route path="/teams" element={<Team />} />
            </Routes>
          </main>

          <footer className="mt-auto">
            <FooterPage />
          </footer>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;