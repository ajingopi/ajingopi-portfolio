import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import ReactGA from 'react-ga4'

if (typeof window !== 'undefined') {
  ReactGA.initialize('G-5PZDJ16PYV')
  ReactGA.send({ hitType: 'pageview', page: window.location.pathname })
}

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element was not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
