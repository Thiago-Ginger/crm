import React, { useState } from 'react'

export default function TopBar({ onMenu, onLogout }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 w-full">
      <div className="glass mx-4 mt-4 rounded-2xl px-4 md:px-6 py-3 flex items-center gap-3">
        <button aria-label="Abrir menu" onClick={onMenu} className="md:hidden p-2 rounded-lg hover:bg-ginger-100 text-ginger-700">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
        <div className="flex items-center gap-2">
          <img src="/logo.png" onError={(e)=>{e.currentTarget.style.display='none'}} alt="Logo" className="h-8 w-8 rounded"/>
          <span className="hidden sm:block font-semibold text-ginger-700">Ginger CRM</span>
        </div>
        <div className="flex-1" />
        <div className="hidden md:flex items-center gap-3 w-full max-w-md">
          <div className="flex items-center gap-2 flex-1 glass px-3 py-2 rounded-xl">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.9 14.32a8 8 0 111.414-1.414l3.387 3.387a1 1 0 01-1.414 1.414l-3.387-3.387zM14 8a6 6 0 11-12 0 6 6 0 0112 0z" clipRule="evenodd"/></svg>
            <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Buscar..." className="bg-transparent outline-none w-full text-sm"/>
          </div>
        </div>
        <div className="relative">
          <button onClick={()=>setOpen(o=>!o)} className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-ginger-100">
            <div className="h-8 w-8 rounded-full bg-ginger-500/20 flex items-center justify-center text-ginger-700 font-semibold">G</div>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd"/></svg>
          </button>
          {open && (
            <div className="absolute right-0 mt-2 glass rounded-xl w-44 p-2">
              <button onClick={onLogout} className="w-full text-left px-3 py-2 rounded-lg hover:bg-ginger-100">Sair</button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
