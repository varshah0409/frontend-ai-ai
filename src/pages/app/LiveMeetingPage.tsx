import { Mic, PauseCircle, PhoneOff, PlayCircle, Sparkles, TimerReset, Video } from 'lucide-react'

function LiveMeetingPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-400">Live meeting room</p>
            <h1 className="text-2xl font-semibold text-white">Product launch rehearsal</h1>
            <p className="mt-2 text-sm text-slate-400">Recording • Transcribing • Summarising in real time</p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-rose-400/20 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
            <div className="h-2 w-2 rounded-full bg-rose-400" />
            Live
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Transcript stream</p>
              <h2 className="text-xl font-semibold text-white">Current speaker</h2>
            </div>
            <div className="rounded-2xl bg-violet-500/10 p-2 text-violet-300">
              <Video className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-5 space-y-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
              <p className="font-medium text-white">Mina Chen</p>
              <p>We are focusing on the onboarding handoff and support automation story.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
              <p className="font-medium text-white">Daryl</p>
              <p>I’ll share the pilot metrics after the review and add them to the follow-up notes.</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="flex items-center gap-2 rounded-2xl bg-violet-500 px-4 py-3 text-sm font-medium text-white"><Mic className="h-4 w-4" /> Mute</button>
            <button className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300"><PauseCircle className="h-4 w-4" /> Pause</button>
            <button className="flex items-center gap-2 rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"><PhoneOff className="h-4 w-4" /> End</button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-sm text-violet-300"><TimerReset className="h-4 w-4" /> Meeting timer</div>
            <p className="mt-4 text-4xl font-semibold text-white">18:42</p>
            <p className="mt-2 text-sm text-slate-400">Duration and pacing indicators are updated live.</p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-sm text-violet-300"><Sparkles className="h-4 w-4" /> Summary preview</div>
            <p className="mt-4 text-sm leading-7 text-slate-300">The AI is drafting a concise executive summary with the launch narrative and the next follow-up tasks.</p>
            <button className="mt-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300"><PlayCircle className="h-4 w-4" /> Preview summary</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LiveMeetingPage
