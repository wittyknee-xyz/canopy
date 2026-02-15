import { Routes, Route, Navigate } from 'react-router-dom'
import { SidebarProvider, useSidebar } from './SidebarContext'
import Sidebar from './components/Sidebar'
import Dashboard from './screens/Dashboard'
import DriftDetection from './screens/DriftDetection'
import Heatmap from './screens/Heatmap'

function Layout() {
  const { collapsed } = useSidebar()
  const sidebarWidth = collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-expanded)'

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main
        style={{
          marginLeft: sidebarWidth,
          width: `calc(100% - ${sidebarWidth})`,
          transition: `margin-left var(--transition-speed) ease, width var(--transition-speed) ease`,
          minHeight: '100vh',
          overflow: 'auto',
        }}
      >
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/drift" element={<DriftDetection />} />
          <Route path="/heatmap" element={<Heatmap />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <SidebarProvider>
      <Layout />
    </SidebarProvider>
  )
}
