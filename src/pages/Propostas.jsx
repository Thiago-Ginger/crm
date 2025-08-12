import React, { useMemo, useState } from 'react'

const STATUS = ['À preparar','Em preparação','Enviada','Aprovada']
const TIPOS = ['Quali','Quanti']

const seed = [
  { id: 1, projeto: 'Pesquisa de Satisfação 2025', cliente: 'Beta Corp', responsavel: 'Ana Silva', status: 'Aprovada', tipo: 'Quanti', valor: 103000 },
  { id: 2, projeto: 'Entrevistas em Profundidade', cliente: 'ACME', responsavel: 'João Souza', status: 'Enviada', tipo: 'Quali', valor: 42000 },
  { id: 3, projeto: 'Brand Tracker', cliente: 'Delta Ltda', responsavel: 'Marina Alves', status: 'Em preparação', tipo: 'Quanti', valor: 56000 },
  { id: 4, projeto: 'NPS Semestral', cliente: 'Gamma S/A', responsavel: 'Pedro Lima', status: 'À preparar', tipo: 'Quanti', valor: 36000 },
]

export default function Propostas() {
  const [list, setList] = useState(seed)
  const [filtroStatus, setFiltroStatus] = useState('')
  const [filtroTipo, setFiltroTipo] = useState('')
  const [query, setQuery] = useState('')
  const [novo, setNovo] = useState({ projeto: '', cliente: '', responsavel: '', status: STATUS[0], tipo: TIPOS[0], valor: 0 })
  const [showForm, setShowForm] = useState(false)

  const filtrados = useMemo(()=>{
    return list.filter(p=>
      (!filtroStatus || p.status === filtroStatus) &&
      (!filtroTipo || p.tipo === filtroTipo) &&
      (!query || `${p.projeto} ${p.cliente} ${p.responsavel}`.toLowerCase().includes(query.toLowerCase()))
    )
  }, [list, filtroStatus, filtroTipo, query])

  const addProposta = (e) => {
    e.preventDefault()
    const id = Math.max(0, ...list.map(p=>p.id)) + 1
    setList([...list, { ...novo, id, valor: Number(novo.valor || 0) }])
    setNovo({ projeto: '', cliente: '', responsavel: '', status: STATUS[0], tipo: TIPOS[0], valor: 0 })
    setShowForm(false)
  }

  const updateStatus = (id, status) => setList(list.map(p=> p.id===id ? { ...p, status } : p))

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
        <div className="flex-1 glass rounded-xl px-3 py-2 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.9 14.32a8 8 0 111.414-1.414l3.387 3.387a1 1 0 01-1.414 1.414l-3.387-3.387zM14 8a6 6 0 11-12 0 6 6 0 0112 0z" clipRule="evenodd"/></svg>
          <input placeholder="Buscar proposta, cliente ou responsável" value={query} onChange={e=>setQuery(e.target.value)} className="bg-transparent outline-none w-full text-sm"/>
        </div>
        <select value={filtroStatus} onChange={e=>setFiltroStatus(e.target.value)} className="glass rounded-xl px-3 py-2 text-sm">
          <option value="">Todos os status</option>
          {STATUS.map(s=> <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={filtroTipo} onChange={e=>setFiltroTipo(e.target.value)} className="glass rounded-xl px-3 py-2 text-sm">
          <option value="">Todos os tipos</option>
          {TIPOS.map(s=> <option key={s} value={s}>{s}</option>)}
        </select>
        <button onClick={()=>setShowForm(v=>!v)} className="btn-primary">Nova Proposta</button>
      </div>

      {showForm && (
        <form onSubmit={addProposta} className="glass rounded-2xl p-4 grid grid-cols-1 md:grid-cols-6 gap-3">
          <input required value={novo.projeto} onChange={e=>setNovo({...novo, projeto:e.target.value})} placeholder="Nome do projeto" className="md:col-span-2 glass px-3 py-2 rounded-xl"/>
          <input required value={novo.cliente} onChange={e=>setNovo({...novo, cliente:e.target.value})} placeholder="Cliente" className="md:col-span-1 glass px-3 py-2 rounded-xl"/>
          <input required value={novo.responsavel} onChange={e=>setNovo({...novo, responsavel:e.target.value})} placeholder="Responsável" className="md:col-span-1 glass px-3 py-2 rounded-xl"/>
          <select value={novo.status} onChange={e=>setNovo({...novo, status:e.target.value})} className="glass px-3 py-2 rounded-xl"><option>À preparar</option><option>Em preparação</option><option>Enviada</option><option>Aprovada</option></select>
          <select value={novo.tipo} onChange={e=>setNovo({...novo, tipo:e.target.value})} className="glass px-3 py-2 rounded-xl"><option>Quali</option><option>Quanti</option></select>
          <input type="number" value={novo.valor} onChange={e=>setNovo({...novo, valor:e.target.value})} placeholder="Valor (R$)" className="glass px-3 py-2 rounded-xl"/>
          <div className="md:col-span-6 flex justify-end gap-2">
            <button type="button" onClick={()=>setShowForm(false)} className="btn-secondary">Cancelar</button>
            <button className="btn-primary">Salvar</button>
          </div>
        </form>
      )}

      <div className="glass rounded-2xl p-3 overflow-auto">
        <div className="min-w-[800px]">
          <div className="grid grid-cols-8 gap-2 px-2 py-2 text-xs font-medium text-gray-500">
            <div className="col-span-2">Projeto</div>
            <div>Cliente</div>
            <div>Responsável</div>
            <div>Status</div>
            <div>Tipo</div>
            <div>Valor</div>
            <div className="text-right pr-2">Ação</div>
          </div>
          {filtrados.map(p => (
            <div key={p.id} className="grid grid-cols-8 gap-2 items-center px-2 py-2 rounded-xl hover:bg-ginger-50">
              <div className="col-span-2 font-medium">{p.projeto}</div>
              <div>{p.cliente}</div>
              <div>{p.responsavel}</div>
              <div>
                <span className={`pill ${p.status==='Aprovada' ? 'bg-green-100 text-green-700' : p.status==='Enviada' ? 'bg-blue-100 text-blue-700' : p.status==='Em preparação' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-700'}`}>{p.status}</span>
              </div>
              <div>
                <span className={`pill ${p.tipo==='Quanti' ? 'bg-ginger-100 text-ginger-700' : 'bg-ginger-50 text-ginger-700'}`}>{p.tipo}</span>
              </div>
              <div>R$ {(p.valor).toLocaleString('pt-BR')}</div>
              <div className="text-right">
                <select value={p.status} onChange={e=>updateStatus(p.id, e.target.value)} className="glass rounded-lg px-2 py-1 text-sm">
                  {STATUS.map(s=> <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
