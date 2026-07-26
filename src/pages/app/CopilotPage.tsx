import { FormEvent, useState } from 'react'
import { Bot, SendHorizonal, Sparkles } from 'lucide-react'
import { api } from '../../lib/api'

const suggestions = ['Summarize the last planning session', 'Find the launch decision from Q3 docs', 'Draft an executive follow-up email']
type Message = { role: 'user' | 'assistant'; content: string }

function CopilotPage() {
  const [query, setQuery] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  async function ask(event: FormEvent) {
    event.preventDefault(); if (!query.trim() || loading) return
    const question = query.trim(); setQuery(''); setError(''); setMessages((items) => [...items, { role: 'user', content: question }]); setLoading(true)
    try { const result = await api<{ answer: string }>('/api/v1/chat/query', { method: 'POST', body: { query: question } }); setMessages((items) => [...items, { role: 'assistant', content: result.answer }]) }
    catch (err) { setError(err instanceof Error ? err.message : 'Copilot request failed') } finally { setLoading(false) }
  }
  return <div className="space-y-6"><section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6"><div className="flex items-center gap-2 text-sm text-violet-300"><Bot className="h-4 w-4" />MeetMind Copilot</div><h1 className="mt-3 text-2xl font-semibold text-white">Ask your business context anything</h1><p className="mt-2 text-sm text-slate-400">The assistant synthesizes the knowledge available in your workspace.</p></section><section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6"><div className="space-y-4">{messages.length === 0 && <p className="text-sm text-slate-400">Ask a question to start a conversation.</p>}{messages.map((message, index) => <div key={index} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300"><p className="font-medium text-white">{message.role === 'assistant' ? 'Copilot' : 'You'}</p><p className="mt-2">{message.content}</p></div>)}{loading && <p className="text-sm text-violet-300">Copilot is thinking…</p>}</div>{error && <p role="alert" className="mt-4 text-sm text-rose-300">{error}</p>}<div className="mt-6 flex flex-wrap gap-3">{suggestions.map((suggestion) => <button onClick={() => setQuery(suggestion)} key={suggestion} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300">{suggestion}</button>)}</div><form onSubmit={ask} className="mt-6 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-slate-400"><Sparkles className="h-4 w-4 text-violet-300" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full bg-transparent outline-none" placeholder="Ask about meetings, knowledge, or documents" /><button aria-label="Send question" disabled={loading} className="rounded-xl bg-violet-500 p-2 text-white disabled:opacity-60"><SendHorizonal className="h-4 w-4" /></button></form></section></div>
}
export default CopilotPage
