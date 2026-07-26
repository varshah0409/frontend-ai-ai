import { Link } from 'react-router-dom'
import { ArrowRight, Mail } from 'lucide-react'

function ForgotPasswordPage() {
  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">Reset access</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Recover your account</h2>
        <p className="mt-2 text-sm text-slate-400">We’ll send a secure reset link to your inbox.</p>
      </div>

      <form className="space-y-4">
        <label className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
          <span className="mb-2 flex items-center gap-2 text-slate-400"><Mail className="h-4 w-4" /> Email</span>
          <input className="w-full bg-transparent outline-none" placeholder="name@company.com" />
        </label>
        <Link to="/reset-password" className="flex items-center justify-center gap-2 rounded-2xl bg-violet-500 px-4 py-3 font-medium text-white transition hover:bg-violet-400">
          Send reset link <ArrowRight className="h-4 w-4" />
        </Link>
      </form>

      <p className="mt-6 text-sm text-slate-400">
        Remembered it? <Link to="/login" className="font-medium text-violet-300">Back to sign in</Link>
      </p>
    </div>
  )
}

export default ForgotPasswordPage
