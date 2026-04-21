import { useState, useRef } from 'react'
import { Upload, Trash2, GripVertical, Plus } from 'lucide-react'
import { LOGOS as INITIAL } from '../../data/mockDashboard'

let nextId = 300

function LogoChip({ item, onRemove }) {
  return (
    <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-3 group">
      <GripVertical size={14} className="text-slate-300 cursor-grab flex-shrink-0" />
      <div className="w-10 h-10 rounded-lg bg-slate-100 flex-shrink-0 overflow-hidden flex items-center justify-center">
        {item.image ? (
          <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" />
        ) : (
          <span className="text-slate-400 text-xs font-bold">{item.name.slice(0, 2).toUpperCase()}</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-700 truncate">{item.name}</p>
        <p className="text-xs text-slate-400">{item.type === 'partner' ? 'Partner Badge' : 'Client Logo'}</p>
      </div>
      <button
        onClick={() => onRemove(item.id)}
        className="opacity-0 group-hover:opacity-100 p-1 rounded text-red-400 hover:text-red-600 hover:bg-red-50 transition-all"
      >
        <Trash2 size={13} />
      </button>
    </div>
  )
}

function UploadZone({ onAdd, type }) {
  const ref = useRef()

  function handleFile(file) {
    if (!file) return
    const name = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ')
    const reader = new FileReader()
    reader.onload = (e) => {
      nextId++
      onAdd({ id: nextId, name, type, image: e.target.result, url: '', order: 99 })
    }
    reader.readAsDataURL(file)
  }

  return (
    <div
      className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center cursor-pointer hover:border-navara-blue/40 hover:bg-blue-50/30 transition-colors"
      onClick={() => ref.current?.click()}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]) }}
    >
      <input ref={ref} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files[0])} />
      <Upload size={20} className="mx-auto text-slate-400 mb-2" />
      <p className="text-sm font-semibold text-slate-600">
        Upload {type === 'partner' ? 'Partner Badge' : 'Client Logo'}
      </p>
      <p className="text-xs text-slate-400 mt-1">SVG or PNG with transparent background · min 200px wide</p>
      <p className="text-xs text-slate-400">Drag & drop or click to browse</p>
    </div>
  )
}

export default function DashboardLogos() {
  const [items, setItems] = useState(INITIAL)

  const clients = items.filter((i) => i.type === 'client').sort((a, b) => a.order - b.order)
  const partners = items.filter((i) => i.type === 'partner').sort((a, b) => a.order - b.order)

  function remove(id) {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  function addItem(item) {
    setItems((prev) => [...prev, item])
  }

  function addManual(type) {
    const name = prompt(`Enter ${type === 'partner' ? 'partner' : 'client'} name:`)
    if (!name?.trim()) return
    nextId++
    setItems((prev) => [...prev, { id: nextId, name: name.trim(), type, image: null, url: '', order: prev.filter(i=>i.type===type).length + 1 }])
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl font-bold text-slate-800">Client Logos &amp; Partner Badges</h1>
        <p className="text-sm text-slate-400 mt-0.5">Controls the Trust Strip on the Home page. Drag items to reorder.</p>
      </div>

      {/* Client Logos */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide">Client Logos</h2>
          <button
            onClick={() => addManual('client')}
            className="flex items-center gap-1.5 text-xs font-semibold text-navara-blue hover:underline"
          >
            <Plus size={13} /> Add manually
          </button>
        </div>

        <div className="space-y-2 mb-3">
          {clients.map((item) => (
            <LogoChip key={item.id} item={item} onRemove={remove} />
          ))}
          {clients.length === 0 && (
            <p className="text-sm text-slate-400 text-center py-4">No client logos yet.</p>
          )}
        </div>

        <UploadZone type="client" onAdd={addItem} />
      </section>

      {/* Partner Badges */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide">Partner Badges</h2>
          <button
            onClick={() => addManual('partner')}
            className="flex items-center gap-1.5 text-xs font-semibold text-navara-blue hover:underline"
          >
            <Plus size={13} /> Add manually
          </button>
        </div>

        <div className="space-y-2 mb-3">
          {partners.map((item) => (
            <LogoChip key={item.id} item={item} onRemove={remove} />
          ))}
          {partners.length === 0 && (
            <p className="text-sm text-slate-400 text-center py-4">No partner badges yet.</p>
          )}
        </div>

        <UploadZone type="partner" onAdd={addItem} />
      </section>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-700">
        <strong>Note:</strong> Drag-and-drop reordering and actual image storage will be activated once the backend is connected.
        For now, adding items updates the preview in this session only.
      </div>
    </div>
  )
}
