import { BarChart3, TrendingUp } from 'lucide-react'

function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex items-center gap-2 text-sm text-violet-300"><BarChart3 className="h-4 w-4" /> Analytics</div>
        <h1 className="mt-3 text-2xl font-semibold text-white">Signal and adoption insights</h1>
        <p className="mt-2 text-sm text-slate-400">Understand how knowledge is being captured, searched, and reused across teams.</p>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Knowledge usage</p>
              <h2 className="text-xl font-semibold text-white">Search growth</h2>
            </div>
            <div className="rounded-2xl bg-emerald-500/10 p-2 text-emerald-300"><TrendingUp className="h-4 w-4" /></div>
          </div>
          <div className="mt-6 h-40 rounded-2xl border border-white/10 bg-gradient-to-r from-violet-500/20 to-cyan-500/20" />
        </div>
        <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
          <p className="text-sm text-slate-400">Highlights</p>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li>• 37% increase in document retrieval this month.</li>
            <li>• 82% of meetings are now summarized automatically.</li>
            <li>• Copilot usage is strongest in product and operations teams.</li>
          </ul>
        </div>
      </section>
    </div>
  )
}

export default AnalyticsPage
