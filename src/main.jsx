// src/main.jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import 'bootstrap/dist/css/bootstrap.min.css'
import '@coreui/coreui/dist/css/coreui.min.css'
import './index.css'

import App from './App.jsx' // Import the App container

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
