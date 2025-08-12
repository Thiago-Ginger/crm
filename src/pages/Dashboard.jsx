import React, { useMemo } from 'react'
import StatCard from '../components/StatCard.jsx'
import ChartCard from '../components/ChartCard.jsx'

export default function Dashboard() {
  // Mocks simples
  const proposals = [
    { id: 1, valor: 85000, status: 'Aprovada' },
    { id: 2, valor: 42000, status: 'Enviada' },
    { id: 3, valor: 103000, status: 'Aprovada' },
    { id: 4, valor: 29000, status: 'Em preparação' },
    { id: 5, valor: 56000, status: 'Aprovada' },
    { id: 6, valor: 36000, status: 'Enviada' },
    { id: 7, valor: 75000, status: 'À preparar' }
  ]
  const projects = [
    { id: 'P-101', status: 'Resultados' }, { id: 'P-102', status: 'Análise' }, { id: 'P-103', status: 'Campo' },
    { id: 'P-104', status: 'Resultados' }, { id: 'P-105', status: 'Pré Campo' }
  ]

  const metrics = useMemo(()=>{
    const totalProps = proposals.length
    const aprovadas = proposals.filter(p=>p.status==='Aprovada')
    const conv = totalProps ? Math.round((aprovadas.length/totalProps)*100) : 0
    const faturamento = aprovadas.reduce((sum,p)=>sum+p.valor,0)
    const projetosFechados = projects.filter(p=>p.status==='Resultados').length
    return { totalProps, conv, faturamento, projetosFechados }
  },[proposals, projects])

  const meses = ['Jan','Fev','Mar','Abr','Mai','Jun']
  const faturamentoMes = [120, 80, 160, 140, 180, 210] // em milhares
  const propsPorStatus = ['À preparar','Em preparação','Enviada','Aprovada']
  const propsSeries = [1, 1, 2, 3]
  const projetosStages = ['Não Iniciado','Pré Campo','Campo','Análise','Resultados']
  const projetosSeries = [1, 1, 1, 1, 2]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Conversão" value={`${metrics.conv}%`} diff={+6} />
        <StatCard title="Faturamento (Aprovadas)" value={`R$ ${(metrics.faturamento/1000).toFixed(1)}k`} diff={+12} />
        <StatCard title="Nº de Propostas" value={metrics.totalProps} diff={-2} />
        <StatCard title="Projetos Fechados" value={metrics.projetosFechados} diff={+1} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <ChartCard title="Faturamento últimos 6 meses" subtitle="em R$ mil" data={faturamentoMes} labels={meses} type="line" colorClass="text-ginger-600" />
        </div>
        <div>
          <ChartCard title="Propostas por status" data={propsSeries} labels={propsPorStatus} type="bar" colorClass="text-ginger-500" />
        </div>
        <div>
          <ChartCard title="Projetos por etapa" data={projetosSeries} labels={projetosStages} type="bar" colorClass="text-ginger-700" />
        </div>
        <div className="lg:col-span-2 glass rounded-2xl p-4 md:p-5">
          <div className="font-semibold mb-2">Atividades recentes</div>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-ginger-500"/> Enviado orçamento para ACME (R$ 42k)</li>
            <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-ginger-400"/> Reunião de kick-off marcada para Projeto Q-103</li>
            <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-ginger-600"/> Proposta aprovada pela Beta Corp (R$ 103k)</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
