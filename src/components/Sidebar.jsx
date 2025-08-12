import React from 'react'
import { NavLink } from 'react-router-dom'

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M11 3a1 1 0 011 1v7h7a1 1 0 110 2h-7v7a1 1 0 11-2 0v-7H3a1 1 0 110-2h7V4a1 1 0 011-1z"/></svg>
  )},
  { to: '/propostas', label: 'Propostas', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4a2 2 0 012-2h7l5 5v13a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm9 1.5V8a1 1 0 001 1h2.5L13 5.5z"/></svg>
  )},
  { to: '/clientes', label: 'Clientes', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.657 0 3-1.79 3-4s-1.343-4-3-4-3 1.79-3 4 1.343 4 3 4zM8 11c1.657 0 3-1.79 3-4S9.657 3 8 3 5 4.79 5 7s1.343 4 3 4zm8 2c-2.33 0-7 1.17-7 3.5V19a1 1 0 001 1h12a1 1 0 001-1v-2.5C23 14.17 18.33 13 16 13zM8 13c-.29 0-.61.02-.95.05C4.61 13.36 2 14.59 2 16.5V19a1 1 0 001 1h6v-2.5C9 14.17 11.33 13 13.5 13H8z"/></svg>
  )},
  { to: '/projetos', label: 'Projetos', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M4 5a2 2 0 012-2h2a2 2 0 012 2v2h2V5a2 2 0 012-2h2a2 2 0 012 2v2h1a1 1 0 011 1v11a2 2 0 01-2 2H4a2 2 0 01-2-2V8a1 1 0 011-1h1V5zm2 0v2h2V5H6zm10 0v2h2V5h-2z"/></svg>
  )}
]

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      {/* Overlay mobile */}
      {open && <div onClick={()=>setOpen(false)} className="fixed inset-0 bg-black/30 backdrop-blur-xs z-30 md:hidden" />}
      <aside className={`fixed md:static z-40 h-full md:h-auto w-72 transition-transform ${open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="glass h-full md:h-auto md:mx-4 md:my-4 md:rounded-2xl p-4 flex flex-col gap-4">
          <div className="hidden md:flex items-center gap-3 px-2">
            <img src="/logo.png" onError={(e)=>{e.currentTarget.style.display='none'}} alt="Logo" className="h-8 w-8 rounded"/>
            <div>
              <div className="font-semibold text-ginger-700">Ginger CRM</div>
              <div className="text-xs text-gray-500">strategic research</div>
            </div>
          </div>
          <nav className="mt-2 flex-1">
            <ul className="space-y-1">
              {nav.map(item => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={()=>setOpen(false)}
                    className={({isActive}) => `flex items-center gap-3 px-3 py-2 rounded-xl transition-colors ${isActive ? 'bg-ginger-500 text-white' : 'hover:bg-ginger-100 text-gray-700'}`}
                  >
                    <span className="text-current">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto hidden md:block text-xs text-gray-500 px-2">v1.0 • Palette from logo</div>
        </div>
      </aside>
    </>
  )
}
