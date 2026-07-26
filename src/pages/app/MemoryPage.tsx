import { FormEvent, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Brain, Search, Sparkles } from 'lucide-react'
import { api } from '../../lib/api'

type Memory = { id: string; content: string; memory_type: string; tags: string[]; confidence: number }
function MemoryPage() {
  const client = useQueryClient()
  const [query, setQuery] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const { data: memories = [], isLoading } = useQuery({ queryKey: ['memory', query], queryFn: () => api<Memory[]>(`/api/v1/memory/search?query=${encodeURIComponent(query || ' ')}`), enabled: Boolean(query.trim()) })
  async function save(event: FormEvent) {
    event.preventDefault(); if (!content.trim()) return
    setSaving(true); setError('')
    try { await api('/api/v1/memory/write', { method: 'POST', body: { content } }); setContent(''); await client.invalidateQueries({ queryKey: ['memory'] }) }
    catch (err) { setError(err instanceof Error ? err.message : 'Could not save memory') } finally { setSaving(false) }
  }
  return <div className="space-y-6"><section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6"><div className="flex items-center gap-2 text-sm text-violet-300"><Brain className="h-4 w-4" /> Memory graph</div><h1 className="mt-3 text-2xl font-semibold text-white">Team knowledge memory</h1><p className="mt-2 text-sm text-slate-400">Store and search real workspace context.</p></section><section className="rounded-[24px] border border-white/10 bg-slate-900/70 p-5"><form onSubmit={save} className="flex gap-3"><input value={content} onChange={(event) => setContent(event.target.value)} className="w-full rounded-xl bg-white/5 px-3 py-2 text-white outline-none" placeholder="Save a decision, insight, or note" /><button disabled={saving} className="rounded-xl bg-violet-500 px-4 text-sm font-medium text-white disabled:opacity-60">{saving ? 'Saving…' : 'Save'}</button></form>{error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}</section><section className="rounded-[24px] border border-white/10 bg-slate-900/70 p-5"><label className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-slate-400"><Search className="h-4 w-4" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full bg-transparent outline-none" placeholder="Search saved memory" /></label><div className="mt-4 grid gap-4 md:grid-cols-3">{!query ? <p className="text-sm text-slate-400">Enter a search term to view saved memory.</p> : isLoading ? <p className="text-sm text-slate-400">Searching…</p> : memories.length === 0 ? <p className="text-sm text-slate-400">No matching memory found.</p> : memories.map((memory) => <div key={memory.id} className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="flex items-center gap-2 text-sm text-violet-300"><Sparkles className="h-4 w-4" /> {memory.memory_type}</div><p className="mt-3 text-sm text-slate-300">{memory.content}</p></div>)}</div></section></div>
}
export default MemoryPage
