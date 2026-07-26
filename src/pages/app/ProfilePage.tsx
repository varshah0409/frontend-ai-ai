import { UserRound, Sparkles } from 'lucide-react'

function ProfilePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex items-center gap-2 text-sm text-violet-300"><UserRound className="h-4 w-4" /> Profile</div>
        <h1 className="mt-3 text-2xl font-semibold text-white">Mina Chen</h1>
        <p className="mt-2 text-sm text-slate-400">Operations lead • Northstar Labs</p>
      </section>

      <section className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex items-center gap-2 text-sm text-violet-300"><Sparkles className="h-4 w-4" /> Preferences</div>
        <div className="mt-4 space-y-3 text-sm text-slate-300">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Daily digest: Enabled</div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Preferred workspace: Enterprise HQ</div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Favorite views: Meetings, Copilot, Analytics</div>
        </div>
      </section>
    </div>
  )
}

export default ProfilePage
