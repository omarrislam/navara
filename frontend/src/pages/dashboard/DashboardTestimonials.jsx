import { useState, useRef } from 'react'
import { Plus, Edit2, Trash2, X, Save, Star, Upload, Play } from 'lucide-react'
import { TESTIMONIALS as INITIAL } from '../../data/mockDashboard'
import VideoLightbox from '../../components/ui/VideoLightbox'

const EMPTY_FORM = {
  quote: '', author: '', title: '', company: '',
  industry: '', rating: 5, status: 'draft', order: 99,
  videoUrl: '', thumbnailUrl: null,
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

function StarRating({ value, onChange }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          className="transition-transform hover:scale-110"
        >
          <Star
            size={20}
            className={n <= value ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}
          />
        </button>
      ))}
    </div>
  )
}

function TestimonialForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial)
  const [testVideo, setTestVideo] = useState(false)
  const thumbRef = useRef()
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  function handleThumbFile(file) {
    if (!file) return
    const reader = new FileReader()
    reader.onload = (e) => setForm((f) => ({ ...f, thumbnailUrl: e.target.result }))
    reader.readAsDataURL(file)
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-800">{initial.id ? 'Edit Testimonial' : 'New Testimonial'}</h3>
        <button onClick={onCancel} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors">
          <X size={16} />
        </button>
      </div>

      <Field label="Quote Text">
        <textarea
          className={`${INPUT} h-24 resize-none`}
          value={form.quote}
          onChange={set('quote')}
          placeholder='"Navara brought real structure to our monthly operations..."'
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Client Name"><input className={INPUT} value={form.author} onChange={set('author')} placeholder="Dr. Sara K." /></Field>
        <Field label="Title"><input className={INPUT} value={form.title} onChange={set('title')} placeholder="CEO" /></Field>
        <Field label="Company"><input className={INPUT} value={form.company} onChange={set('company')} placeholder="Clinica Pro" /></Field>
        <Field label="Industry"><input className={INPUT} value={form.industry} onChange={set('industry')} placeholder="Healthcare" /></Field>
        <Field label="Status">
          <select className={INPUT} value={form.status} onChange={set('status')}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </Field>
        <Field label="Display Order">
          <input className={INPUT} type="number" value={form.order} onChange={set('order')} />
        </Field>
      </div>

      <Field label="Star Rating">
        <StarRating value={form.rating} onChange={(v) => setForm((f) => ({ ...f, rating: v }))} />
      </Field>

      {/* Video URL + thumbnail */}
      <Field label="Video URL (YouTube, Vimeo, or direct MP4)">
        <div className="flex gap-2">
          <input
            className={INPUT}
            value={form.videoUrl || ''}
            onChange={set('videoUrl')}
            placeholder="https://youtube.com/watch?v=..."
          />
          {form.videoUrl && (
            <button
              type="button"
              onClick={() => setTestVideo(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-navara-blue text-white text-xs font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap flex-shrink-0"
            >
              <Play size={12} /> Test
            </button>
          )}
        </div>
      </Field>

      <Field label="Custom Thumbnail (optional — auto-derived from YouTube if left blank)">
        <div
          className="border-2 border-dashed border-slate-200 rounded-lg p-4 text-center cursor-pointer hover:border-navara-blue/40 hover:bg-blue-50/30 transition-colors"
          onClick={() => thumbRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); handleThumbFile(e.dataTransfer.files[0]) }}
        >
          <input ref={thumbRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleThumbFile(e.target.files[0])} />
          {form.thumbnailUrl ? (
            <img src={form.thumbnailUrl} alt="thumbnail preview" className="mx-auto h-20 object-contain rounded" />
          ) : (
            <>
              <Upload size={18} className="mx-auto text-slate-400 mb-1" />
              <p className="text-xs text-slate-500">Upload custom thumbnail (optional)</p>
            </>
          )}
        </div>
      </Field>

      {testVideo && (
        <VideoLightbox
          videoUrl={form.videoUrl}
          isOpen={testVideo}
          onClose={() => setTestVideo(false)}
          clientName={form.author}
        />
      )}

      <div className="flex gap-2 pt-1">
        <button
          onClick={() => onSave(form)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-navara-blue text-white text-sm font-semibold hover:bg-blue-800 transition-colors"
        >
          <Save size={14} /> Save Testimonial
        </button>
        <button onClick={onCancel} className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
          Cancel
        </button>
      </div>
    </div>
  )
}

let nextId = 200

export default function DashboardTestimonials() {
  const [items, setItems] = useState(INITIAL)
  const [editing, setEditing] = useState(null)

  function handleSave(form) {
    if (form.id) {
      setItems((prev) => prev.map((i) => (i.id === form.id ? { ...i, ...form } : i)))
    } else {
      nextId++
      setItems((prev) => [...prev, { ...form, id: nextId, photo: null }])
    }
    setEditing(null)
  }

  function remove(id) {
    if (confirm('Remove this testimonial?')) setItems((prev) => prev.filter((i) => i.id !== id))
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
          <h1 className="text-xl font-bold text-slate-800">Testimonials</h1>
          <p className="text-sm text-slate-400 mt-0.5">Client quotes displayed on the Home page.</p>
        </div>
        {!editing && (
          <button
            onClick={() => setEditing('new')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-navara-blue text-white text-sm font-semibold hover:bg-blue-800 transition-colors"
          >
            <Plus size={15} /> Add Testimonial
          </button>
        )}
      </div>

      {editing && (
        <TestimonialForm
          initial={editing === 'new' ? EMPTY_FORM : editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {!editing && (
        <div className="space-y-3">
          {items.length === 0 && (
            <div className="bg-white rounded-xl border border-slate-200 px-5 py-10 text-center text-sm text-slate-400">
              No testimonials yet.
            </div>
          )}
          {items
            .slice()
            .sort((a, b) => a.order - b.order)
            .map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    {/* Stars */}
                    <div className="flex gap-0.5 mb-2">
                      {[1,2,3,4,5].map((n) => (
                        <Star
                          key={n}
                          size={14}
                          className={n <= item.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}
                        />
                      ))}
                    </div>
                    {/* Quote */}
                    <p className="text-sm text-slate-600 italic line-clamp-2">"{item.quote}"</p>
                    {/* Attribution */}
                    <p className="text-xs text-slate-800 font-semibold mt-2">
                      {item.author}
                      {item.title && <span className="font-normal text-slate-500"> · {item.title}</span>}
                      {item.company && <span className="font-normal text-slate-500">, {item.company}</span>}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {item.industry} · {' '}
                      <span className={`font-semibold ${item.status === 'published' ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {item.status === 'published' ? 'Published' : 'Draft'}
                      </span>
                      {item.videoUrl && <span className="ml-2 text-navara-blue font-semibold">· Video</span>}
                    </p>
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
              </div>
            ))}
        </div>
      )}
    </div>
  )
}
