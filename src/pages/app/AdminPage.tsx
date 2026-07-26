import { ShieldCheck, Sparkles } from 'lucide-react'

function AdminPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex items-center gap-2 text-sm text-violet-300"><ShieldCheck className="h-4 w-4" /> Admin</div>
        <h1 className="mt-3 text-2xl font-semibold text-white">Operations controls</h1>
        <p className="mt-2 text-sm text-slate-400">Manage governance, workspace policies, and enterprise permissions.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-5">
          <div className="flex items-center gap-2 text-sm text-violet-300"><Sparkles className="h-4 w-4" /> Team access</div>
          <p className="mt-3 text-sm text-slate-400">34 members, 2 pending invites, and 3 admin roles.</p>
        </div>
        <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-5">
          <div className="flex items-center gap-2 text-sm text-violet-300"><Sparkles className="h-4 w-4" /> Audit log</div>
          <p className="mt-3 text-sm text-slate-400">Recent changes to integrations, retention rules, and permissions.</p>
        </div>
      </section>
    </div>
  )
}

export default AdminPage
