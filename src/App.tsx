import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { Layout } from './components/layout/Layout'
import { Navbar } from './components/layout/Navbar'
import { Dashboard } from './pages/Dashboard'
import { Activities } from './pages/Activities'
import { Calendar } from './pages/Calendar'
import { Subjects } from './pages/Subjects'
import { Progress } from './pages/Progress'
import { Admin } from './pages/Admin'

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Navbar userName="Estudante CPG" userRole="Estudante" />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/atividades" element={<Activities />} />
            <Route path="/calendario" element={<Calendar />} />
            <Route path="/disciplinas" element={<Subjects />} />
            <Route path="/progresso" element={<Progress />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  )
}
