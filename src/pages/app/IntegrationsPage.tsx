import { PlugZap, Sparkles } from 'lucide-react'

function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex items-center gap-2 text-sm text-violet-300"><PlugZap className="h-4 w-4" /> Integrations</div>
        <h1 className="mt-3 text-2xl font-semibold text-white">Connect the tools you already rely on</h1>
        <p className="mt-2 text-sm text-slate-400">Slack, Zoom, Google Workspace, Notion, and more are ready to sync with your workspace.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {['Slack', 'Zoom', 'Notion', 'Google Drive'].map((name) => (
          <div key={name} className="rounded-[24px] border border-white/10 bg-slate-900/70 p-5">
            <div className="flex items-center justify-between">
              <p className="font-medium text-white">{name}</p>
              <div className="rounded-full bg-emerald-500/10 p-2 text-emerald-300"><Sparkles className="h-4 w-4" /></div>
            </div>
            <p className="mt-3 text-sm text-slate-400">Connected and syncing knowledge automatically.</p>
          </div>
        ))}
      </section>
    </div>
  )
}

export default IntegrationsPage
