import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ActivityProjectManager from './activity-project-manager.tsx'
import ErrorBoundary from './modules/ErrorBoundary.jsx'
import ActivityHubAuth from './ActivityHubAuth'

const params = new URLSearchParams(window.location.search)
const showAuth = params.get('auth') === '1' || params.get('apm_auth') === '1'
const showAPM = params.get('apm') === '1'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      {showAuth ? (
        <ActivityHubAuth />
      ) : showAPM ? (
        <ActivityProjectManager />
      ) : (
        <App />
      )}
    </ErrorBoundary>
  </StrictMode>,
)
