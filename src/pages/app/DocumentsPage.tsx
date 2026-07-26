import { ChangeEvent, useRef, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { FileText, Image, Mic, PlusCircle, Search } from 'lucide-react'
import { api } from '../../lib/api'

type Document = { id: string; filename: string; file_type: string; processing_status: string; uploaded_by: string }

function DocumentsPage() {
  const fileInput = useRef<HTMLInputElement>(null)
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const { data: documents = [], isLoading } = useQuery({ queryKey: ['documents'], queryFn: () => api<Document[]>('/api/v1/documents') })
  const visibleDocuments = documents.filter((document) => document.filename.toLowerCase().includes(search.toLowerCase()))

  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    setError(''); setUploading(true)
    try {
      const form = new FormData(); form.append('file', file)
      await api('/api/v1/documents/upload', { method: 'POST', body: form })
      await queryClient.invalidateQueries({ queryKey: ['documents'] })
    } catch (err) { setError(err instanceof Error ? err.message : 'Upload failed') } finally { setUploading(false); event.target.value = '' }
  }

  return <div className="space-y-6">
    <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6"><div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"><div><p className="text-sm text-slate-400">Documents</p><h1 className="text-2xl font-semibold text-white">Knowledge library</h1><p className="mt-2 text-sm text-slate-400">Upload, process, and retrieve business context across every file type.</p></div><div className="flex flex-wrap gap-3"><label className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-400"><Search className="h-4 w-4" /><input value={search} onChange={(event) => setSearch(event.target.value)} className="bg-transparent outline-none" placeholder="Search documents" /></label><button onClick={() => fileInput.current?.click()} disabled={uploading} className="flex items-center gap-2 rounded-2xl bg-violet-500 px-3 py-2 text-sm font-medium text-white disabled:opacity-60"><PlusCircle className="h-4 w-4" /> {uploading ? 'Uploading…' : 'Upload'}</button><input ref={fileInput} onChange={upload} type="file" className="hidden" /></div></div></section>
    {error && <p role="alert" className="rounded-2xl bg-rose-500/10 p-3 text-sm text-rose-300">{error}</p>}
    <section className="rounded-[24px] border border-dashed border-violet-400/30 bg-violet-500/10 p-6 text-sm text-slate-300"><div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between"><div><p className="font-medium text-white">Select a file to index new knowledge</p><p className="mt-1 text-slate-400">PDF, DOCX, PPTX, images, and audio are supported.</p></div><button onClick={() => fileInput.current?.click()} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-white">Browse files</button></div></section>
    <section className="grid gap-4">{isLoading ? <p className="text-slate-400">Loading documents…</p> : visibleDocuments.length === 0 ? <p className="text-slate-400">No documents found.</p> : visibleDocuments.map((document) => <div key={document.id} className="rounded-[24px] border border-white/10 bg-slate-900/70 p-5"><div className="flex items-center justify-between gap-4"><div className="flex items-center gap-3"><div className="rounded-2xl bg-violet-500/10 p-2 text-violet-300">{document.file_type === 'image' ? <Image className="h-4 w-4" /> : <FileText className="h-4 w-4" />}</div><div><p className="font-medium text-white">{document.filename}</p><p className="text-sm text-slate-400">{document.file_type.toUpperCase()}</p></div></div><span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">{document.processing_status}</span></div></div>)}</section>
    <section className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6"><div className="flex items-center gap-2 text-sm text-violet-300"><Mic className="h-4 w-4" /> Audio uploads are transcribed automatically</div><p className="mt-2 text-sm text-slate-400">The platform extracts transcripts, citations, and searchable snippets for every upload.</p></section>
  </div>
}

export default DocumentsPage
