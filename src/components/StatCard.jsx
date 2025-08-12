import React from 'react'

export default function StatCard({ title, value, diff, icon, tone='ginger' }) {
  const up = typeof diff === 'number' ? diff >= 0 : String(diff||'').startsWith('+')
  return (
    <div className="glass rounded-2xl p-4 md:p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-500">{title}</div>
          <div className="text-2xl md:text-3xl font-semibold mt-1">{value}</div>
          {diff !== undefined && (
            <div className={`mt-1 text-xs font-medium ${up ? 'text-green-600' : 'text-red-600'}`}>
              {up ? '▲' : '▼'} {typeof diff === 'number' ? `${diff}%` : diff}
            </div>
          )}
        </div>
        <div className={`h-12 w-12 rounded-xl bg-${tone}-500/15 text-${tone}-600 flex items-center justify-center`}> 
          {icon || (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zM8 12l2.5 2.5L16 9"/></svg>
          )}
        </div>
      </div>
    </div>
  )
}
