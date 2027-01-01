import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import ReactGA from 'react-ga4'

const gaMeasurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()

if (typeof window !== 'undefined' && import.meta.env.PROD && gaMeasurementId) {
  ReactGA.initialize(gaMeasurementId)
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
