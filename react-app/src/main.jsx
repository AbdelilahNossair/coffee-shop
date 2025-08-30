import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'

// Import original CSS via Vite so asset URLs are resolved
import '../../assets/css/style.css'

// Enable scrolling like the original template after load
if (typeof document !== 'undefined') {
  document.body.classList.add('loaded')
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
