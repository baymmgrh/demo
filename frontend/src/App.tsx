import { Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import DemoDashboard from './pages/DemoDashboard'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const isLoggedIn = localStorage.getItem('demo_logged_in') === 'true'
    return isLoggedIn ? <>{children}</> : <Navigate to="/login" replace />
}

function App() {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/demo" element={<ProtectedRoute><DemoDashboard /></ProtectedRoute>} />
        </Routes>
    )
}

export default App
