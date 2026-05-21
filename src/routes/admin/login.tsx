import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { login, getUser, AuthError, MissingIdentityError } from '@netlify/identity'

export const Route = createFileRoute('/admin/login')({
  component: AdminLoginPage,
})

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    getUser().then(user => {
      if (user) {
        const roles: string[] = user.app_metadata?.roles ?? []
        if (roles.includes('admin')) {
          navigate({ to: '/admin' })
        }
      }
      setChecking(false)
    })
  }, [navigate])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login(email, password)
      const roles: string[] = user.app_metadata?.roles ?? []
      if (!roles.includes('admin')) {
        setError('Access denied. Admin privileges required.')
        setLoading(false)
        return
      }
      navigate({ to: '/admin' })
    } catch (err) {
      if (err instanceof MissingIdentityError) {
        setError('Identity service not configured. Run via netlify dev.')
      } else if (err instanceof AuthError) {
        setError(err.status === 401 ? 'Invalid email or password.' : err.message)
      } else {
        setError('An unexpected error occurred.')
      }
      setLoading(false)
    }
  }

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8faff]">
        <div className="w-8 h-8 border-4 border-[#194a9a] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8faff] px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#194a9a] mb-4">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="font-display text-2xl font-bold text-[#0f2e62]">Admin Portal</h1>
          <p className="text-gray-500 text-sm mt-1">Leptis Groups Content Management</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8eeff] p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#0f2e62] mb-1.5">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2.5 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a] transition-colors"
                placeholder="admin@leptisgroups.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#0f2e62] mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2.5 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a] transition-colors"
                placeholder="••••••••"
              />
            </div>
            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#194a9a] text-white font-semibold rounded-xl hover:bg-[#0f2e62] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          Access restricted to authorised administrators only
        </p>
      </div>
    </div>
  )
}
