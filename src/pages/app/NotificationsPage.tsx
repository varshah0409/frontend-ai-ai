import { Bell, Sparkles } from 'lucide-react'

function NotificationsPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex items-center gap-2 text-sm text-violet-300"><Bell className="h-4 w-4" /> Notifications</div>
        <h1 className="mt-3 text-2xl font-semibold text-white">Stay on top of what matters</h1>
        <p className="mt-2 text-sm text-slate-400">Get notified when action items, meetings, or documents need attention.</p>
      </section>

      <section className="space-y-4">
        {[
          ['New action item assigned', 'A document summary needs review before the launch checkpoint.'],
          ['Transcript ready', 'The latest planning session is now searchable and summarized.'],
          ['Integrations synced', 'Slack and Notion updates were refreshed successfully.'],
        ].map(([title, body]) => (
          <div key={title} className="rounded-[24px] border border-white/10 bg-slate-900/70 p-5">
            <div className="flex items-center gap-2 text-sm text-violet-300"><Sparkles className="h-4 w-4" /> {title}</div>
            <p className="mt-2 text-sm text-slate-400">{body}</p>
          </div>
        ))}
      </section>
    </div>
  )
}

export default NotificationsPage
