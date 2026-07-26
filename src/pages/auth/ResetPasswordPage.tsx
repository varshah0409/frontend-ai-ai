import { Link } from 'react-router-dom'
import { ArrowRight, Lock } from 'lucide-react'

function ResetPasswordPage() {
  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">Set new password</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Choose a strong password</h2>
        <p className="mt-2 text-sm text-slate-400">Use at least 12 characters and a mix of letters and numbers.</p>
      </div>

      <form className="space-y-4">
        <label className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
          <span className="mb-2 flex items-center gap-2 text-slate-400"><Lock className="h-4 w-4" /> New password</span>
          <input type="password" className="w-full bg-transparent outline-none" placeholder="••••••••" />
        </label>
        <label className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
          <span className="mb-2 flex items-center gap-2 text-slate-400"><Lock className="h-4 w-4" /> Confirm password</span>
          <input type="password" className="w-full bg-transparent outline-none" placeholder="••••••••" />
        </label>
        <Link to="/login" className="flex items-center justify-center gap-2 rounded-2xl bg-violet-500 px-4 py-3 font-medium text-white transition hover:bg-violet-400">
          Save password <ArrowRight className="h-4 w-4" />
        </Link>
      </form>
    </div>
  )
}

export default ResetPasswordPage
