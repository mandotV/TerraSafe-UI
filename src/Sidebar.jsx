import React from 'react'
import { NavLink } from 'react-router-dom'
import { CSidebarNav, CNavItem, CNavLink } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilChart, cilSpeech, cilCode, cilDevices, cilHome } from '@coreui/icons'
import './customCss.css'

const AppSidebar = () => {
  return (
    <div className="sg-sidebar h-100 border-end">
      <CSidebarNav compact className="sg-sidebar-nav">
        <CNavItem> 
          <CNavLink as={NavLink} to="/home">
            <CIcon customClassName="nav-icon" icon={cilHome} />
            <span>Home</span>
          </CNavLink>
        </CNavItem>

        <CNavItem> 
          <CNavLink as={NavLink} to="/realtime">
            <CIcon customClassName="nav-icon" icon={cilDevices} />
            <span>Monitoring</span>
          </CNavLink>
        </CNavItem>
        
        <CNavItem> 
          <CNavLink as={NavLink} to="/dashboard">
            <CIcon customClassName="nav-icon" icon={cilChart} />
            <span>Dashboard</span>
          </CNavLink>
        </CNavItem>

        <CNavItem> 
          <CNavLink as={NavLink} to="/about">
            <CIcon customClassName="nav-icon" icon={cilSpeech} />
            <span>About</span>
          </CNavLink>
        </CNavItem>

        <CNavItem className="mt-auto">
          <CNavLink as={NavLink} to="/teams">
            <CIcon customClassName="nav-icon" icon={cilCode} /> 
            <span>TerraSafe Team</span>
          </CNavLink>
        </CNavItem>
      </CSidebarNav>
    </div>
  )
}

export default AppSidebar