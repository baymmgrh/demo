import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import DemoDashboard from './pages/DemoDashboard'

function App() {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/demo" element={<DemoDashboard />} />
        </Routes>
    )
}

export default App
