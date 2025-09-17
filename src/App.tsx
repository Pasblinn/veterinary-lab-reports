import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import LaudoList from './pages/LaudoList'
import LaudoForm from './pages/LaudoForm'
import PatientList from './pages/PatientList'
import CalendarPage from './pages/CalendarPage'
import Settings from './pages/Settings'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/laudos" element={<LaudoList />} />
        <Route path="/laudos/new" element={<LaudoForm />} />
        <Route path="/laudos/edit/:id" element={<LaudoForm />} />
        <Route path="/patients" element={<PatientList />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Layout>
  )
}

export default App