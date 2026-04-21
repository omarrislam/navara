import { useState, useRef } from 'react'
import { Plus, Edit2, Trash2, X, Save, Upload } from 'lucide-react'
import { CASE_STUDIES as INITIAL } from '../../data/mockDashboard'

const EMPTY_FORM = {
  client: '', title: '', industry: '', market: 'Egypt',
  services: '', challenge: '', outcome: '', slug: '',
  status: 'draft', order: 99, imageUrl: null, accentColor: '#FB6107',
}

function StatusBadge({ status }) {
  return status === 'published'
    ? <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">Published</span>
    : <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">Draft</span>
}

function CaseStudyForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial)
  const imgRef = useRef()
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  function handleImageFile(file) {
    if (!file) return
    const reader = new FileReader()
    reader.onload = (e) => setForm((f) => ({ ...f, imageUrl: e.target.result }))
    reader.readAsDataURL(file)
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-800">{initial.id ? 'Edit Case Study' : 'New Case Study'}</h3>
        <button onClick={onCancel} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors">
          <X size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Client Name"><input className={INPUT} value={form.client} onChange={set('client')} placeholder="Clinica Pro" /></Field>
        <Field label="Title / Headline"><input className={INPUT} value={form.title} onChange={set('title')} placeholder="Healthcare Lead Generation — 3× in 90 Days" /></Field>
        <Field label="Industry"><input className={INPUT} value={form.industry} onChange={set('industry')} placeholder="Healthcare" /></Field>
        <Field label="Market">
          <select className={INPUT} value={form.market} onChange={set('market')}>
            <option>Egypt</option><option>KSA</option><option>Both</option>
          </select>
        </Field>
        <Field label="Services Delivered (comma-separated)">
          <input className={INPUT} value={form.services} onChange={set('services')} placeholder="Google Ads, Social Media, SEO" />
        </Field>
        <Field label="URL Slug"><input className={INPUT} value={form.slug} onChange={set('slug')} placeholder="clinica-pro-healthcare" /></Field>
        <Field label="Status">
          <select className={INPUT} value={form.status} onChange={set('status')}>
            <option value="draft">Draft</option><option value="published">Published</option>
          </select>
        </Field>
        <Field label="Display Order"><input className={INPUT} type="number" value={form.order} onChange={set('order')} /></Field>
      </div>

      <Field label="Challenge">
        <textarea className={`${INPUT} h-20 resize-none`} value={form.challenge} onChange={set('challenge')} placeholder="What problem did the client face?" />
      </Field>
      <Field label="Outcome / Result">
        <textarea className={`${INPUT} h-20 resize-none`} value={form.outcome} onChange={set('outcome')} placeholder="What was achieved? Include specific numbers." />
      </Field>

      {/* Image upload */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Screenshot / Cover Image">
          <div
            className="border-2 border-dashed border-slate-200 rounded-lg p-4 text-center cursor-pointer hover:border-navara-blue/40 hover:bg-blue-50/30 transition-colors"
            onClick={() => imgRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); handleImageFile(e.dataTransfer.files[0]) }}
          >
            <input ref={imgRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleImageFile(e.target.files[0])} />
            {form.imageUrl ? (
              <img src={form.imageUrl} alt="preview" className="mx-auto h-20 object-contain rounded" />
            ) : (
              <>
                <Upload size={18} className="mx-auto text-slate-400 mb-1" />
                <p className="text-xs text-slate-500">Click or drag to upload image</p>
              </>
            )}
          </div>
        </Field>
        <Field label="Accent Colour">
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={form.accentColor || '#FB6107'}
              onChange={set('accentColor')}
              className="w-10 h-10 rounded cursor-pointer border border-slate-200"
            />
            <input
              className={INPUT}
              value={form.accentColor || '#FB6107'}
              onChange={set('accentColor')}
              placeholder="#FB6107"
            />
          </div>
        </Field>
      </div>

      <div className="flex gap-2 pt-1">
        <button
          onClick={() => onSave(form)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-navara-blue text-white text-sm font-semibold hover:bg-blue-800 transition-colors"
        >
          <Save size={14} /> Save Case Study
        </button>
        <button onClick={onCancel} className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
          Cancel
        </button>
      </div>
    </div>
  )
}

const INPUT = 'w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-navara-blue/30'

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs text-slate-400 mb-1">{label}</label>
      {children}
    </div>
  )
}

let nextId = 100

export default function DashboardCaseStudies() {
  const [items, setItems] = useState(INITIAL)
  const [editing, setEditing] = useState(null) // null | 'new' | {item}

  function handleSave(form) {
    if (form.id) {
      setItems((prev) => prev.map((i) => (i.id === form.id ? { ...i, ...form } : i)))
    } else {
      nextId++
      setItems((prev) => [...prev, { ...form, id: nextId, coverImage: null, updatedAt: new Date().toISOString().slice(0,10) }])
    }
    setEditing(null)
  }

  function remove(id) {
    if (confirm('Delete this case study?')) setItems((prev) => prev.filter((i) => i.id !== id))
  }

  function toggleStatus(id) {
    setItems((prev) =>
      prev.map((i) => i.id === id ? { ...i, status: i.status === 'published' ? 'draft' : 'published' } : i)
    )
  }

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Case Studies</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manages the work showcase on the Home and Industries pages.</p>
        </div>
        {!editing && (
          <button
            onClick={() => setEditing('new')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-navara-blue text-white text-sm font-semibold hover:bg-blue-800 transition-colors"
          >
            <Plus size={15} /> New Case Study
          </button>
        )}
      </div>

      {editing && (
        <CaseStudyForm
          initial={editing === 'new' ? EMPTY_FORM : editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {!editing && (
        <div className="space-y-3">
          {items.length === 0 && (
            <div className="bg-white rounded-xl border border-slate-200 px-5 py-10 text-center text-sm text-slate-400">
              No case studies yet. Add your first one.
            </div>
          )}
          {items
            .slice()
            .sort((a, b) => a.order - b.order)
            .map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-slate-200 px-5 py-4 flex items-start gap-4">
                {/* Cover thumbnail */}
                <div className="w-16 h-16 rounded-lg bg-slate-100 flex-shrink-0 overflow-hidden flex items-center justify-center">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-slate-300 text-xs font-medium">IMG</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <p className="font-semibold text-slate-800 text-sm">{item.title || item.client}</p>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="text-xs text-slate-400">
                    {item.industry} · {item.market}
                    {item.updatedAt && ` · Updated ${item.updatedAt}`}
                  </p>
                  {item.outcome && (
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">{item.outcome}</p>
                  )}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => toggleStatus(item.id)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors ${
                      item.status === 'published'
                        ? 'border-amber-300 text-amber-600 bg-amber-50 hover:bg-amber-100'
                        : 'border-emerald-300 text-emerald-600 bg-emerald-50 hover:bg-emerald-100'
                    }`}
                  >
                    {item.status === 'published' ? 'Unpublish' : 'Publish'}
                  </button>
                  <button
                    onClick={() => setEditing(item)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-navara-blue text-navara-blue bg-blue-50 hover:bg-blue-100 transition-colors"
                  >
                    <Edit2 size={12} /> Edit
                  </button>
                  <button
                    onClick={() => remove(item.id)}
                    className="p-1.5 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  )
}
