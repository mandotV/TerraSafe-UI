import React, { useState } from 'react'
import {
  CSidebar,
  CSidebarBrand,
  CSidebarHeader,
  CSidebarToggler,
  CSidebarNav,
  CNavItem,
  CNavGroup,
  CNavTitle,
  CTooltip
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilChart, cilDevices, cilEqualizer, cilThumbUp, cilSpeech, cilCode, cilEnvelopeClosed  } from '@coreui/icons'
import './customCss.css'

const AppSidebar = () => {
  const [unfoldable, setUnfoldable] = useState(false)
  const [visible, setVisible] = useState(true)

  return (
    // <CSidebar narrow>
      <CSidebarNav compact className="sg-sidebar-nav border-end h-100">
        <CNavTitle></CNavTitle>
        {/* <CTooltip content="Dashboard" placement="right">
          <CNavItem href="/dashboard"> 
            <CIcon customClassName="nav-icon" icon={cilChart} />Dashboard
          </CNavItem>
        </CTooltip> */}
        <CNavItem href="/dashboard"> 
            <CIcon customClassName="nav-icon" icon={cilChart} />Dashboard
        </CNavItem>
        <CNavItem href="/about"> 
          <CIcon customClassName="nav-icon" icon={cilDevices} />About
        </CNavItem>
        <CNavItem href="/about"> 
          <CIcon customClassName="nav-icon" icon={cilEqualizer} />Information
        </CNavItem>
        <CNavItem href="/about"> 
          <CIcon customClassName="nav-icon" icon={cilThumbUp} />Feedback
        </CNavItem>
        <CNavItem href="/about"> 
          <CIcon customClassName="nav-icon" icon={cilSpeech} />Help
        </CNavItem>
        <CNavItem className="mt-auto" href="#">
          <CIcon customClassName="nav-icon" icon={cilCode} /> Slope Guard Team
        </CNavItem>
        <CNavItem href="#">
          <CIcon customClassName="nav-icon" icon={cilEnvelopeClosed} /> Email us
        </CNavItem>
      </CSidebarNav>
    // </CSidebar>
  )
}

export default AppSidebar