import { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import LoginPage from './login/LoginPage'
import ErrorBoundary from './dashboard/components/ErrorBoundary'

// Only the login page loads up front. The other screens load when they are opened.
const DashboardApp = lazy(() => import('./dashboard'))
const Register = lazy(() => import('./login/Register'))
const ForgotPassword = lazy(() => import('./login/ForgotPassword'))
const LegalPage = lazy(() => import('./login/LegalPage'))

// Placeholder session flag. Replace with real authentication once a backend exists.
// "Remember me" keeps it in localStorage; otherwise it lasts for the browser session.
const authKey = 'sakyix.signedIn'

function isSignedIn() {
  try { return sessionStorage.getItem(authKey) === '1' || localStorage.getItem(authKey) === '1' } catch { return true }
}

function setSignedIn(value: boolean, remember = false) {
  try {
    sessionStorage.removeItem(authKey)
    localStorage.removeItem(authKey)
    if (value) (remember ? localStorage : sessionStorage).setItem(authKey, '1')
  } catch { /* Storage unavailable: the guard falls back to allowing access. */ }
}

const Loading = () => <div className="grid min-h-svh place-items-center bg-page text-sm text-muted" role="status">Loading…</div>

function AppRoutes() {
  const navigate = useNavigate()
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<LoginPage onSignIn={(remember) => { setSignedIn(true, remember); navigate('/app') }} />} />
        <Route path="/register" element={<Register onRegistered={() => { setSignedIn(true); window.location.assign(import.meta.env.BASE_URL + 'app') }} />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/terms" element={<LegalPage kind="terms" />} />
        <Route path="/privacy" element={<LegalPage kind="privacy" />} />
        <Route
          path="/*"
          element={isSignedIn()
            ? <DashboardApp onLogout={() => { setSignedIn(false); navigate('/') }} />
            : <Navigate to="/" replace />}
        />
      </Routes>
    </Suspense>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppRoutes />
      </BrowserRouter>
    </ErrorBoundary>
  )
}
