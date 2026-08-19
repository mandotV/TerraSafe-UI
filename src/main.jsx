import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import 'bootstrap/dist/css/bootstrap.min.css'
import '@coreui/coreui/dist/css/coreui.min.css'
import './index.css'

import Dashboard from './Dashboard.jsx'
import SidebarNav from './Sidebar.jsx'
import HeaderPage from './Header.jsx'
import FooterPage from './Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="container-fluid p-0">
      <div className="row g-0 min-vh-100">
        <div className="col-md-4 col-lg-3">
          <SidebarNav />
        </div>
        <div className="col-md-8 col-lg-9 d-flex flex-column">
          <HeaderPage />
          <main className="flex-grow-1 p-3">
            <Dashboard />
          </main>
        </div>
        
      </div>
      <footer className="mt-auto">
        <FooterPage />
      </footer>
    </div>
  </StrictMode>
)
