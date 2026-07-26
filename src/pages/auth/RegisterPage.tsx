import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Building2, Mail, UserRound } from 'lucide-react'
import { api, saveSession } from '../../lib/api'

function RegisterPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [workspaceName, setWorkspaceName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setSubmitting(true)
    try {
      const session = await api<{ access_token: string; refresh_token: string; expires_in: number }>('/api/v1/auth/register', { method: 'POST', body: { name, email, password, workspace_name: workspaceName }, skipAuth: true })
      saveSession(session); navigate('/dashboard', { replace: true })
    } catch (err) { setError(err instanceof Error ? err.message : 'Registration failed') } finally { setSubmitting(false) }
  }
  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">Create account</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Start your knowledge network</h2>
        <p className="mt-2 text-sm text-slate-400">Set up your workspace and begin organizing high-signal context.</p>
      </div>

      <form className="space-y-4" onSubmit={onSubmit}>
        <label className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
          <span className="mb-2 flex items-center gap-2 text-slate-400"><UserRound className="h-4 w-4" /> Full name</span>
          <input required value={name} onChange={(event) => setName(event.target.value)} className="w-full bg-transparent outline-none" placeholder="Mina Chen" />
        </label>
        <label className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
          <span className="mb-2 flex items-center gap-2 text-slate-400"><Mail className="h-4 w-4" /> Work email</span>
          <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full bg-transparent outline-none" placeholder="name@company.com" />
        </label>
        <label className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
          <span className="mb-2 flex items-center gap-2 text-slate-400"><Building2 className="h-4 w-4" /> Workspace name</span>
          <input value={workspaceName} onChange={(event) => setWorkspaceName(event.target.value)} className="w-full bg-transparent outline-none" placeholder="Northstar Labs" />
        </label>
        <label className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300"><span className="mb-2 flex items-center gap-2 text-slate-400">Password</span><input required minLength={8} type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="w-full bg-transparent outline-none" placeholder="At least 8 characters" /></label>
        {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
        <button disabled={submitting} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-500 px-4 py-3 font-medium text-white transition hover:bg-violet-400 disabled:opacity-60">{submitting ? 'Creating account…' : 'Create account'} <ArrowRight className="h-4 w-4" /></button>
      </form>

      <p className="mt-6 text-sm text-slate-400">
        Already have an account? <Link to="/login" className="font-medium text-violet-300">Sign in</Link>
      </p>
    </div>
  )
}

export default RegisterPage
