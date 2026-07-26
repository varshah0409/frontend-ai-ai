import { FileText, Search, Sparkles } from 'lucide-react'

function DocumentDetailPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm text-slate-400">Document detail</p>
            <h1 className="text-2xl font-semibold text-white">2026 GTM brief.pdf</h1>
            <p className="mt-2 text-sm text-slate-400">Processed • 1,240 chunks • 14 citations</p>
          </div>
          <button className="rounded-2xl bg-violet-500 px-4 py-3 text-sm font-medium text-white">Search within document</button>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center gap-2 text-sm text-violet-300"><FileText className="h-4 w-4" /> Extracted text</div>
          <p className="mt-4 text-sm leading-7 text-slate-300">The product launch narrative is centered on three pillars: onboarding quality, segmentation accuracy, and faster support resolution. Strategic conditions are attached to the rollout plan and linked to follow-up actions.</p>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 text-sm text-slate-300"><Search className="h-4 w-4" /> Search snippets</div>
            <p className="mt-3 text-sm text-slate-400">“faster support resolution” • “segment accuracy” • “launch quality gate”</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-sm text-violet-300"><Sparkles className="h-4 w-4" /> Source snippets</div>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>• Onboarding quality is the primary success metric.</li>
              <li>• Support resolution will be improved through AI automation.</li>
              <li>• The launch decision hinges on data freshness and segmentation reliability.</li>
            </ul>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-sm text-violet-300"><FileText className="h-4 w-4" /> Citations & references</div>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">Source 1 • Page 4 • Executive summary</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">Source 2 • Page 8 • KPI assumptions</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default DocumentDetailPage
