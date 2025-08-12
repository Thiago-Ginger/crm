import React, { useMemo, useState } from 'react'

const seedClients = [
  {
    id: 1,
    nome: 'Beta Corp',
    segmento: 'Tecnologia',
    porte: 'Enterprise',
    receita: 'R$ 500M+',
    local: 'São Paulo - SP',
    site: 'https://beta.example',
    stage: 'Cliente',
    ultimoContato: '2025-07-01',
    contatos: [
      { nome: 'Carla Mendes', cargo: 'Compras', email: 'carla@beta.example', tel: '+55 11 99999-0001' },
      { nome: 'Rafael Gomes', cargo: 'Marketing', email: 'rafael@beta.example', tel: '+55 11 99999-0002' }
    ],
    nps: 72,
    tags: ['quanti','retainer'],
    faturamentoYTD: 420000,
    propostas: 8,
    winRate: 62,
    notas: ['Projeto tracker aprovado em Jun/25.', 'Avaliar expansão LATAM Q4.']
  },
  {
    id: 2,
    nome: 'ACME',
    segmento: 'Varejo',
    porte: 'Mid-Market',
    receita: 'R$ 80M',
    local: 'Curitiba - PR',
    site: 'https://acme.example',
    stage: 'Oportunidade',
    ultimoContato: '2025-07-10',
    contatos: [
      { nome: 'João Pedro', cargo: 'Brand Manager', email: 'joao@acme.example', tel: '+55 41 88888-0003' }
    ],
    nps: 0,
    tags: ['quali'],
    faturamentoYTD: 0,
    propostas: 2,
    winRate: 0,
    notas: ['Aguardando resposta da proposta (R$ 42k).']
  },
  {
    id: 3,
    nome: 'Delta Ltda',
    segmento: 'Serviços Financeiros',
    porte: 'Enterprise',
    receita: 'R$ 1B+',
    local: 'Rio de Janeiro - RJ',
    site: 'https://delta.example',
    stage: 'Lead',
    ultimoContato: '2025-07-05',
    contatos: [
      { nome: 'Marina Rocha', cargo: 'Insights Lead', email: 'marina@delta.example', tel: '+55 21 97777-4444' }
    ],
    nps: 0,
    tags: ['quanti','tracker'],
    faturamentoYTD: 0,
    propostas: 1,
    winRate: 0,
    notas: ['Agendar reunião de diagnóstico.']
  }
]

export default function Clientes() {
  const [clientes, setClientes] = useState(seedClients)
  const [query, setQuery] = useState('')
  const [sel, setSel] = useState(seedClients[0])
  const [nota, setNota] = useState('')

  const filtrados = useMemo(()=> clientes.filter(c => !query || `${c.nome} ${c.segmento}`.toLowerCase().includes(query.toLowerCase())), [clientes, query])

  const addNota = () => {
    if (!nota.trim()) return
    setClientes(prev => prev.map(c => c.id === sel.id ? { ...c, notas: [...c.notas, nota.trim()] } : c))
    setSel(s => ({ ...s, notas: [...s.notas, nota.trim()] }))
    setNota('')
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-1 space-y-3">
        <div className="glass rounded-xl px-3 py-2 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.9 14.32a8 8 0 111.414-1.414l3.387 3.387a1 1 0 01-1.414 1.414l-3.387-3.387zM14 8a6 6 0 11-12 0 6 6 0 0112 0z" clipRule="evenodd"/></svg>
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar clientes" className="bg-transparent outline-none w-full text-sm"/>
        </div>
        <div className="glass rounded-2xl divide-y divide-white/40">
          {filtrados.map(c => (
            <button key={c.id} onClick={()=>setSel(c)} className={`w-full text-left px-4 py-3 hover:bg-ginger-50 ${sel.id===c.id? 'bg-ginger-100/60' : ''}`}>
              <div className="font-medium">{c.nome}</div>
              <div className="text-xs text-gray-500">{c.segmento} • {c.stage}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-2 glass rounded-2xl p-4 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-ginger-500/20 text-ginger-700 font-semibold grid place-items-center">{sel?.nome?.slice(0,2) || 'CL'}</div>
          <div>
            <div className="text-xl font-semibold">{sel?.nome}</div>
            <div className="text-xs text-gray-500">{sel?.segmento} • {sel?.porte} • {sel?.local}</div>
          </div>
          <span className="pill bg-ginger-100 text-ginger-800">{sel?.stage}</span>
          {sel?.nps>0 && <span className="pill bg-green-100 text-green-700">NPS {sel.nps}</span>}
          <div className="ml-auto text-sm text-gray-500">Último contato: {new Date(sel?.ultimoContato).toLocaleDateString('pt-BR')}</div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div className="glass rounded-xl p-3">
            <div className="font-medium mb-2">Contatos</div>
            <ul className="space-y-2 text-sm">
              {sel?.contatos?.map((ct, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-ginger-500/15 text-ginger-700 grid place-items-center">{ct.nome.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
                  <div>
                    <div className="font-medium">{ct.nome} <span className="text-gray-500 font-normal">• {ct.cargo}</span></div>
                    <div className="text-xs text-gray-500">{ct.email} • {ct.tel}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass rounded-xl p-3">
            <div className="font-medium mb-2">Resumo</div>
            <ul className="text-sm space-y-1">
              <li>Site: <a className="text-ginger-700 hover:underline" href={sel?.site} target="_blank" rel="noreferrer">{sel?.site}</a></li>
              <li>Receita: {sel?.receita}</li>
              <li>Propostas: {sel?.propostas} • Win rate: {sel?.winRate}%</li>
              <li>Faturamento YTD: R$ {(sel?.faturamentoYTD||0).toLocaleString('pt-BR')}</li>
              <li>Tags: {sel?.tags?.map(t=> <span key={t} className="pill bg-ginger-50 text-ginger-700 mx-1">{t}</span>)}</li>
            </ul>
          </div>
        </div>

        <div className="glass rounded-xl p-3">
          <div className="font-medium mb-2">Notas e Atividades</div>
          <ul className="space-y-2 text-sm mb-3">
            {sel?.notas?.map((n, i) => <li key={i} className="px-3 py-2 rounded-lg bg-ginger-50">{n}</li>)}
          </ul>
          <div className="flex items-center gap-2">
            <input value={nota} onChange={e=>setNota(e.target.value)} placeholder="Adicionar nota..." className="flex-1 glass rounded-xl px-3 py-2"/>
            <button onClick={addNota} className="btn-primary">Adicionar</button>
          </div>
        </div>
      </div>
    </div>
  )
}
