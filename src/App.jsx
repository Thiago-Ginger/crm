import React, { useEffect, useState } from 'react'
import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom'

import TopBar from './components/TopBar.jsx'
import Sidebar from './components/Sidebar.jsx'

import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Propostas from './pages/Propostas.jsx'
import Clientes from './pages/Clientes.jsx'
import Projetos from './pages/Projetos.jsx'

function RequireAuth({ authed }) {
  const location = useLocation()
  if (!authed) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return <Outlet />
}

function Layout({ onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  return (
    <div className="min-h-screen flex">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar onMenu={() => setSidebarOpen(true)} onLogout={onLogout} />
        <main className="p-4 md:p-6 space-y-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default function App() {
  const [authed, setAuthed] = useState(!!localStorage.getItem('token'))
  const location = useLocation()

  useEffect(() => {
    // Close sidebar on route change (mobile UX)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  const handleLogin = () => {
    localStorage.setItem('token', 'demo-token')
    setAuthed(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setAuthed(false)
  }

  return (
    <Routes>
      <Route path="/login" element={<Login onLogin={handleLogin} />} />
      <Route element={<RequireAuth authed={authed} />}> 
        <Route element={<Layout onLogout={handleLogout} />}> 
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/propostas" element={<Propostas />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/projetos" element={<Projetos />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to={authed ? '/dashboard' : '/login'} replace />} />
    </Routes>
  )
}
