import { FormEvent, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Lock, Mail } from 'lucide-react'
import { api, saveSession } from '../../lib/api'

function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const session = await api<{ access_token: string; refresh_token: string; expires_in: number }>('/api/v1/auth/login', { method: 'POST', body: { email, password }, skipAuth: true })
      saveSession(session)
      navigate(location.state?.from ?? '/dashboard', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">Sign in</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Welcome back</h2>
        <p className="mt-2 text-sm text-slate-400">Continue into your intelligent workspace.</p>
      </div>

      <form className="space-y-4" onSubmit={onSubmit}>
        <label className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
          <span className="mb-2 flex items-center gap-2 text-slate-400"><Mail className="h-4 w-4" /> Email</span>
          <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full bg-transparent outline-none" placeholder="name@company.com" />
        </label>
        <label className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
          <span className="mb-2 flex items-center gap-2 text-slate-400"><Lock className="h-4 w-4" /> Password</span>
          <input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="w-full bg-transparent outline-none" placeholder="••••••••" />
        </label>
        <div className="flex items-center justify-between text-sm text-slate-400">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="rounded border-white/10 bg-transparent" />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-violet-300">Forgot password?</Link>
        </div>
        {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
        <button disabled={submitting} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-500 px-4 py-3 font-medium text-white transition hover:bg-violet-400 disabled:opacity-60">
          {submitting ? 'Signing in…' : 'Sign in'} <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-400">
        Need an account? <Link to="/register" className="font-medium text-violet-300">Create one</Link>
      </p>
    </div>
  )
}

export default LoginPage
