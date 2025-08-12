import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      onLogin()
      const to = location.state?.from?.pathname || '/dashboard'
      navigate(to, { replace: true })
    }, 600)
  }

  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="glass w-full max-w-md rounded-2xl p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <img src="/logo.png" onError={(e)=>{e.currentTarget.style.display='none'}} alt="Logo" className="h-10 w-10 rounded" />
          <div>
            <div className="text-xl font-semibold text-ginger-700">Ginger CRM</div>
            <div className="text-xs text-gray-500">Acesse sua conta</div>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">E-mail</label>
            <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 w-full glass px-3 py-2 rounded-xl outline-none focus:ring-2 focus:ring-ginger-300" placeholder="voce@empresa.com" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Senha</label>
            <input type="password" required value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 w-full glass px-3 py-2 rounded-xl outline-none focus:ring-2 focus:ring-ginger-300" placeholder="••••••••" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center">{loading ? 'Entrando...' : 'Entrar'}</button>
        </form>
      </div>
    </div>
  )
}
