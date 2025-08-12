import React from 'react'

function Bars({ data, labels }) {
  const max = Math.max(1, ...data)
  return (
    <svg viewBox="0 0 100 40" className="w-full h-28 md:h-32">
      {data.map((v, i) => {
        const w = 100 / data.length - 4
        const x = i * (100 / data.length) + 2
        const h = (v / max) * 34
        const y = 38 - h
        return <rect key={i} x={x} y={y} width={w} height={h} rx="1.5" className="fill-current opacity-80" />
      })}
      <line x1="0" y1="38" x2="100" y2="38" stroke="currentColor" strokeOpacity="0.2" strokeWidth="0.5" />
    </svg>
  )
}

function Line({ data }) {
  const max = Math.max(1, ...data)
  const step = 100 / (data.length - 1)
  const points = data.map((v, i) => {
    const x = i * step
    const y = 38 - (v / max) * 34
    return `${x},${y}`
  }).join(' ')
  return (
    <svg viewBox="0 0 100 40" className="w-full h-28 md:h-32">
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" />
      {data.map((v,i)=>{
        const x = i * step
        const y = 38 - (v / max) * 34
        return <circle key={i} cx={x} cy={y} r="1.5" className="fill-current" />
      })}
      <line x1="0" y1="38" x2="100" y2="38" stroke="currentColor" strokeOpacity="0.2" strokeWidth="0.5" />
    </svg>
  )
}

export default function ChartCard({ title, subtitle, data = [], labels = [], type = 'bar', colorClass = 'text-ginger-600' }) {
  return (
    <div className="glass rounded-2xl p-4 md:p-5">
      <div className="flex items-baseline justify-between">
        <div>
          <div className="font-semibold">{title}</div>
          {subtitle && <div className="text-xs text-gray-500">{subtitle}</div>}
        </div>
      </div>
      <div className={`${colorClass} mt-3`}>
        {type === 'bar' ? <Bars data={data} labels={labels} /> : <Line data={data} labels={labels} />}
      </div>
      {labels?.length ? (
        <div className="mt-2 grid grid-cols-6 gap-1 text-[10px] text-gray-500">
          {labels.map((l,i)=> <div key={i} className="truncate">{l}</div>)}
        </div>
      ) : null}
    </div>
  )}
