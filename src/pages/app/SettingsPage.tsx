import { Settings2, Sparkles } from 'lucide-react'

function SettingsPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex items-center gap-2 text-sm text-violet-300"><Settings2 className="h-4 w-4" /> Settings</div>
        <h1 className="mt-3 text-2xl font-semibold text-white">Workspace preferences</h1>
        <p className="mt-2 text-sm text-slate-400">Tune security, AI behavior, notification settings, and team access controls.</p>
      </section>

      <section className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex items-center gap-2 text-sm text-violet-300"><Sparkles className="h-4 w-4" /> Preferences</div>
        <div className="mt-4 space-y-3 text-sm text-slate-300">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Default theme: Dark</div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Meeting summaries: Enabled</div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Document auto-indexing: Enabled</div>
        </div>
      </section>
    </div>
  )
}

export default SettingsPage
