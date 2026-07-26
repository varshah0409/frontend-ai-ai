import { Activity, Brain, FileText, MessageSquareMore, Sparkles, TrendingUp, Users, Video } from 'lucide-react'
import { Link } from 'react-router-dom'

const stats = [
  { label: 'Knowledge indexed', value: '18.2k', icon: Brain },
  { label: 'Meetings this week', value: '86', icon: Video },
  { label: 'Active documents', value: '124', icon: FileText },
  { label: 'Copilot answers', value: '3.4k', icon: MessageSquareMore },
]

const meetings = [
  { title: 'Quarterly planning', time: '09:00', participants: '12 attendees', type: 'Strategy' },
  { title: 'Product launch sync', time: '13:30', participants: '8 attendees', type: 'Launch' },
  { title: 'Client research review', time: '16:00', participants: '5 attendees', type: 'Research' },
]

function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-white/10 bg-gradient-to-br from-violet-500/20 via-slate-900 to-cyan-500/20 p-6 shadow-2xl shadow-black/20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-violet-200">
              <Sparkles className="h-4 w-4" />
              AI workspace health is strong
            </div>
            <h1 className="mt-3 text-3xl font-semibold text-white">Your team’s next best answer is already in motion.</h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-300">Connect meetings, documents, and conversations into one calm operational surface.</p>
          </div>
          <Link to="/copilot" className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/20">Open Copilot</Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon
          return (
            <div key={item.label} className="rounded-3xl border border-white/10 bg-slate-900/70 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">{item.label}</p>
                <div className="rounded-2xl bg-violet-500/10 p-2 text-violet-300">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
            </div>
          )
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Upcoming meetings</p>
              <h2 className="text-xl font-semibold text-white">Today’s rhythm</h2>
            </div>
            <button className="text-sm text-violet-300">View all</button>
          </div>
          <div className="mt-5 space-y-3">
            {meetings.map((meeting) => (
              <div key={meeting.title} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                <div>
                  <p className="font-medium text-white">{meeting.title}</p>
                  <p className="text-sm text-slate-400">{meeting.participants}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-violet-300">{meeting.time}</p>
                  <p className="text-xs text-slate-500">{meeting.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Signals</p>
              <h2 className="text-xl font-semibold text-white">Weekly momentum</h2>
            </div>
            <div className="rounded-2xl bg-emerald-500/10 p-2 text-emerald-300">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-sm text-slate-300"><Users className="h-4 w-4" /> 4 new decisions captured</div>
              <p className="mt-2 text-sm text-slate-400">The best follow-ups are already surfaced for your team.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-sm text-slate-300"><Activity className="h-4 w-4" /> 2 documents processed</div>
              <p className="mt-2 text-sm text-slate-400">Insights are indexed and ready for semantic search.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default DashboardPage
