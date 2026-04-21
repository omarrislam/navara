import { useState } from 'react'
import { Search, Eye, Check, X, Trash2, ArrowLeft } from 'lucide-react'
import { LEADS as INITIAL_LEADS } from '../../data/mockDashboard'

const STATUS_CONFIG = {
  new:       { label: 'New',       cls: 'bg-emerald-100 text-emerald-700' },
  reviewed:  { label: 'Reviewed',  cls: 'bg-indigo-100  text-indigo-700'  },
  contacted: { label: 'Contacted', cls: 'bg-slate-100   text-slate-600'   },
}

function formatDate(iso) {
  const d = new Date(iso)
  const now = new Date()
  const diffH = (now - d) / 3600000
  if (diffH < 24) return `Today ${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`
  if (diffH < 48) return 'Yesterday'
  return `${Math.floor(diffH / 24)} days ago`
}

function LeadDetail({ lead, onBack, onUpdateStatus, onArchive }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
      {/* Header */}
      <div className="flex items-start gap-3">
        <button
          onClick={onBack}
          className="mt-0.5 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft size={16} />
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-lg font-bold text-slate-800">{lead.name}</h2>
            <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${STATUS_CONFIG[lead.status].cls}`}>
              {STATUS_CONFIG[lead.status].label}
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-0.5">{lead.company} · {lead.market} · {formatDate(lead.submittedAt)}</p>
        </div>
      </div>

      {/* Fields grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          { label: 'Full Name',     value: lead.name },
          { label: 'Company',       value: lead.company },
          { label: 'WhatsApp',      value: lead.phone },
          { label: 'Email',         value: lead.email },
          { label: 'Market',        value: lead.market },
          { label: 'Industry',      value: lead.industry },
          { label: 'Goal',          value: lead.goal },
          { label: 'Budget Range',  value: lead.budget },
          { label: 'Services',      value: lead.services.join(', ') },
        ].map(({ label, value }) => (
          <div key={label}>
            <p className="text-xs text-slate-400 mb-1">{label}</p>
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700">
              {value}
            </div>
          </div>
        ))}
      </div>

      {/* Note */}
      <div>
        <p className="text-xs text-slate-400 mb-1">Brief Note</p>
        <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 min-h-[72px]">
          "{lead.note}"
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center flex-wrap gap-2 pt-1">
        {lead.status !== 'reviewed' && (
          <button
            onClick={() => onUpdateStatus(lead.id, 'reviewed')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold border border-navara-blue text-navara-blue bg-blue-50 hover:bg-blue-100 transition-colors"
          >
            <Eye size={14} /> Mark as Reviewed
          </button>
        )}
        {lead.status !== 'contacted' && (
          <button
            onClick={() => onUpdateStatus(lead.id, 'contacted')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold border border-navara-blue text-navara-blue bg-blue-50 hover:bg-blue-100 transition-colors"
          >
            <Check size={14} /> Mark as Contacted
          </button>
        )}
        <button
          onClick={() => onUpdateStatus(lead.id, 'new')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold border border-emerald-500 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 transition-colors ${lead.status === 'new' ? 'opacity-40 cursor-not-allowed' : ''}`}
          disabled={lead.status === 'new'}
        >
          Convert to Client
        </button>
        <button
          onClick={() => onArchive(lead.id)}
          className="ml-auto flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold border border-red-300 text-red-500 bg-red-50 hover:bg-red-100 transition-colors"
        >
          <Trash2 size={14} /> Archive
        </button>
      </div>
    </div>
  )
}

export default function DashboardLeads() {
  const [leads, setLeads] = useState(INITIAL_LEADS)
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = leads.filter((l) => {
    const matchFilter = filter === 'all' || l.status === filter
    const q = search.toLowerCase()
    const matchSearch = !q || l.name.toLowerCase().includes(q) || l.company.toLowerCase().includes(q)
    return matchFilter && matchSearch
  })

  function updateStatus(id, status) {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)))
    if (selected?.id === id) setSelected((prev) => ({ ...prev, status }))
  }

  function archive(id) {
    setLeads((prev) => prev.filter((l) => l.id !== id))
    setSelected(null)
  }

  const activeLead = selected ? leads.find((l) => l.id === selected) : null

  return (
    <div className="space-y-5 max-w-5xl">
      <div>
        <h1 className="text-xl font-bold text-slate-800">Leads / Inquiries</h1>
        <p className="text-sm text-slate-400 mt-0.5">All contact form submissions from the website.</p>
      </div>

      {activeLead ? (
        <LeadDetail
          lead={activeLead}
          onBack={() => setSelected(null)}
          onUpdateStatus={updateStatus}
          onArchive={archive}
        />
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          {/* Toolbar */}
          <div className="flex items-center gap-3 p-4 border-b border-slate-100 flex-wrap">
            {/* Filter tabs */}
            <div className="flex gap-1">
              {['all', 'new', 'reviewed', 'contacted'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                    filter === f
                      ? 'bg-navara-blue text-white'
                      : 'text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {f}
                  {f !== 'all' && (
                    <span className="ml-1 opacity-70">
                      ({leads.filter((l) => l.status === f).length})
                    </span>
                  )}
                </button>
              ))}
            </div>
            {/* Search */}
            <div className="relative ml-auto">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search name or company…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-navara-blue/30 w-52"
              />
              {search && (
                <button
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  onClick={() => setSearch('')}
                >
                  <X size={12} />
                </button>
              )}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50">
                  {['Name', 'Company', 'Market', 'Industry', 'Budget', 'Received', 'Status', ''].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-5 py-10 text-center text-sm text-slate-400">
                      No leads found.
                    </td>
                  </tr>
                )}
                {filtered.map((lead) => {
                  const pill = STATUS_CONFIG[lead.status]
                  return (
                    <tr key={lead.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-5 py-3.5 font-medium text-slate-800 whitespace-nowrap">{lead.name}</td>
                      <td className="px-5 py-3.5 text-slate-600 whitespace-nowrap">{lead.company}</td>
                      <td className="px-5 py-3.5 text-slate-500 whitespace-nowrap">{lead.market}</td>
                      <td className="px-5 py-3.5 text-slate-500 whitespace-nowrap">{lead.industry}</td>
                      <td className="px-5 py-3.5 text-slate-500 whitespace-nowrap text-xs">{lead.budget}</td>
                      <td className="px-5 py-3.5 text-slate-400 whitespace-nowrap text-xs">{formatDate(lead.submittedAt)}</td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${pill.cls}`}>
                          {pill.label}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <button
                          onClick={() => setSelected(lead.id)}
                          className="text-xs font-semibold text-navara-turquoise hover:underline"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
