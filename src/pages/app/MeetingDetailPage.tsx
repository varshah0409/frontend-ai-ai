import { ArrowRight, Bot, CheckCircle2, Clock3, MessageSquareText, NotebookPen, Sparkles } from 'lucide-react'

function MeetingDetailPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm text-slate-400">Meeting detail</p>
            <h1 className="text-2xl font-semibold text-white">Quarterly planning review</h1>
            <p className="mt-2 text-sm text-slate-400">Captured on 12 Jul 2026 • 42 min • 12 participants</p>
          </div>
          <button className="flex items-center gap-2 rounded-2xl bg-violet-500 px-4 py-3 text-sm font-medium text-white">
            Ask about this meeting <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-sm text-violet-300">
              <NotebookPen className="h-4 w-4" />
              Summary
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">The team aligned on the product roadmap, prioritized three wins for the next quarter, and documented the launch milestones with owners and dates.</p>
          </div>

          <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-sm text-violet-300">
              <MessageSquareText className="h-4 w-4" />
              Live transcript highlights
            </div>
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                <p className="font-medium text-white">Mina:</p>
                <p>We should keep the launch scope focused on onboarding reliability and retention insights.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                <p className="font-medium text-white">Alex:</p>
                <p>We can compress the rollout into a phased pilot and export the follow-up email once approved.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-sm text-violet-300">
              <CheckCircle2 className="h-4 w-4" />
              Decisions
            </div>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>• Approved the retention pilot scope.</li>
              <li>• Delegated CRM sync work to the ops team.</li>
              <li>• Set a review checkpoint for the following week.</li>
            </ul>
          </div>

          <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-sm text-violet-300">
              <Clock3 className="h-4 w-4" />
              Action items
            </div>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>• Prepare launch brief by Friday.</li>
              <li>• Share executive summary with stakeholders.</li>
              <li>• Export meeting notes for legal review.</li>
            </ul>
          </div>

          <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-sm text-violet-300">
              <Bot className="h-4 w-4" />
              Suggested follow-up
            </div>
            <p className="mt-4 text-sm text-slate-300">Draft follow-up email with milestone owners and review dates.</p>
            <button className="mt-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300">
              <Sparkles className="h-4 w-4" /> Generate email
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default MeetingDetailPage
