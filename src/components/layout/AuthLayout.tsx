import { Outlet, Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'

function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.2),_transparent_45%),linear-gradient(135deg,_#020617,_#111827)] px-4 py-10">
      <div className="w-full max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/70 shadow-2xl shadow-black/30 backdrop-blur-2xl">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
          <div className="hidden bg-slate-950/60 p-10 lg:flex lg:flex-col lg:justify-between">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-2xl bg-violet-500/20 p-2 text-violet-300">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-lg font-semibold">MeetMind AI</p>
                  <p className="text-sm text-slate-400">A calmer way to work with knowledge</p>
                </div>
              </div>
              <h1 className="text-4xl font-semibold leading-tight text-white">
                Capture the signal in every meeting and document.
              </h1>
              <p className="mt-4 max-w-md text-base text-slate-400">
                Turn scattered conversations into searchable, actionable memory for your whole company.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
              <p className="font-medium text-white">Trusted by 6,800+ teams</p>
              <p className="mt-2 text-slate-400">Meeting notes, transcripts, and strategy documents are instantly connected in one secure workspace.</p>
            </div>
          </div>
          <div className="p-6 sm:p-10">
            <div className="mb-8 flex items-center justify-between lg:hidden">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-violet-300" />
                <span className="font-semibold">MeetMind AI</span>
              </div>
              <Link to="/" className="text-sm text-slate-400">Back home</Link>
            </div>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
