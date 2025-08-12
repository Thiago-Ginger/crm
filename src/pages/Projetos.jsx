import React, { useMemo, useState } from 'react'

const COLS = ['Não Iniciado','Pré Campo','Campo','Análise','Resultados']

const seedProjects = [
  { id: 'Q-101', cliente: 'Beta Corp', projeto: 'Pesquisa de Satisfação 2025', numero: '2025-001', status: 'Análise', responsavel: 'Ana Silva', prazo: '2025-08-30', tipo: 'Quanti' },
  { id: 'Q-102', cliente: 'ACME', projeto: 'Entrevistas em Profundidade', numero: '2025-002', status: 'Campo', responsavel: 'João Souza', prazo: '2025-08-05', tipo: 'Quali' },
  { id: 'Q-103', cliente: 'Gamma S/A', projeto: 'Brand Tracker', numero: '2025-003', status: 'Não Iniciado', responsavel: 'Marina Alves', prazo: '2025-09-15', tipo: 'Quanti' },
  { id: 'Q-104', cliente: 'Delta Ltda', projeto: 'NPS Semestral', numero: '2025-004', status: 'Resultados', responsavel: 'Pedro Lima', prazo: '2025-07-28', tipo: 'Quanti' }
]

export default function Projetos() {
  const [projetos, setProjetos] = useState(seedProjects)
  const cols = useMemo(() => COLS.map(name => ({ name, items: projetos.filter(p=>p.status===name) })), [projetos])

  const move = (id, dir) => {
    setProjetos(prev => prev.map(p => {
      if (p.id !== id) return p
      const idx = COLS.indexOf(p.status)
      const to = Math.min(COLS.length-1, Math.max(0, idx + dir))
      return { ...p, status: COLS[to] }
    }))
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
      {cols.map(col => (
        <div key={col.name} className="glass rounded-2xl p-3 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <div className="font-semibold">{col.name}</div>
            <div className="text-xs text-gray-500">{col.items.length}</div>
          </div>
          <div className="space-y-3 overflow-auto max-h-[70vh] pr-1">
            {col.items.map(p => (
              <div key={p.id} className="rounded-xl p-3 bg-white/60 border border-white/40 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm text-gray-500">{p.cliente}</div>
                    <div className="font-semibold">{p.projeto}</div>
                    <div className="text-xs text-gray-500">Nº {p.numero}</div>
                  </div>
                  <span className={`pill ${p.tipo==='Quanti' ? 'bg-ginger-100 text-ginger-700' : 'bg-ginger-50 text-ginger-700'}`}>{p.tipo}</span>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-gray-600">
                  <div><span className="text-gray-500">Responsável: </span>{p.responsavel}</div>
                  <div><span className="text-gray-500">Prazo: </span>{new Date(p.prazo).toLocaleDateString('pt-BR')}</div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <button onClick={()=>move(p.id,-1)} className="btn-secondary text-xs">◀ Anterior</button>
                  <button onClick={()=>move(p.id,1)} className="btn-primary text-xs">Próximo ▶</button>
                </div>
              </div>
            ))}
            {col.items.length===0 && <div className="text-sm text-gray-500">Sem cards.</div>}
          </div>
        </div>
      ))}
    </div>
  )
}
