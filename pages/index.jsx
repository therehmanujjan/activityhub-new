import { StrictMode, useEffect, useState } from 'react'
import App from '../src/App.jsx'
import ActivityProjectManager from '../src/activity-project-manager.tsx'
import ErrorBoundary from '../src/modules/ErrorBoundary.jsx'
import ActivityHubAuth from '../src/ActivityHubAuth'

export default function Home() {
  const [showAuth, setShowAuth] = useState(false)
  const [showAPM, setShowAPM] = useState(false)

  useEffect(() => {
    // Client-side only: read URL parameters
    const params = new URLSearchParams(window.location.search)
    setShowAuth(params.get('auth') === '1' || params.get('apm_auth') === '1')
    setShowAPM(params.get('apm') === '1')
  }, [])

  return (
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
    </StrictMode>
  )
}