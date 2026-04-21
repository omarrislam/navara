import { useState } from 'react'
import { Search, Save, Check, Globe } from 'lucide-react'

// A small sample of the actual i18n keys for demo purposes.
// When the backend is ready this will be loaded from the DB and saved via API.
const SAMPLE_KEYS = [
  { key: 'nav.cta',            en: 'Book a Free Call',              ar: 'احجز مكالمة مجانية' },
  { key: 'nav.links.services', en: 'Services',                      ar: 'الخدمات' },
  { key: 'nav.links.about',    en: 'About',                         ar: 'عنّا' },
  { key: 'nav.links.contact',  en: 'Contact',                       ar: 'اتصل بنا' },
  { key: 'hero.headline',      en: 'Grow Faster. Stay Ahead.',      ar: 'انمُ بسرعة. ابقَ في المقدمة.' },
  { key: 'hero.sub',           en: 'Egypt & KSA\'s integrated growth marketing agency.', ar: 'وكالة التسويق المتكاملة للنمو في مصر والسعودية.' },
  { key: 'hero.cta.primary',   en: 'Book a Free Call',              ar: 'احجز مكالمة مجانية' },
  { key: 'hero.cta.secondary', en: 'See Our Work',                  ar: 'استعرض أعمالنا' },
  { key: 'footer.tagline',     en: 'Integrated Growth Marketing',   ar: 'التسويق المتكامل للنمو' },
]

export default function DashboardTranslations() {
  const [keys, setKeys] = useState(SAMPLE_KEYS)
  const [search, setSearch] = useState('')
  const [saved, setSaved] = useState(false)

  const filtered = keys.filter((k) => {
    const q = search.toLowerCase()
    return !q || k.key.includes(q) || k.en.toLowerCase().includes(q) || k.ar.includes(q)
  })

  function updateKey(key, lang, value) {
    setKeys((prev) => prev.map((k) => k.key === key ? { ...k, [lang]: value } : k))
  }

  function handleSave() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-5 max-w-4xl">
      <div>
        <h1 className="text-xl font-bold text-slate-800">Translations</h1>
        <p className="text-sm text-slate-400 mt-0.5">Edit EN / AR strings for the public website. Full key list available once backend is connected.</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-700">
        <Globe size={15} className="inline mr-1.5" />
        <strong>Preview only.</strong> This shows a sample of translation keys. Full management (all keys, file save, live update)
        requires the backend translation API to be wired up.
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-3 p-4 border-b border-slate-100">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search keys or text…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-navara-blue/30"
            />
          </div>
          <span className="text-xs text-slate-400 ml-auto">{filtered.length} keys shown</span>
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              saved ? 'bg-emerald-500 text-white' : 'bg-navara-blue text-white hover:bg-blue-800'
            }`}
          >
            {saved ? <><Check size={13} /> Saved</> : <><Save size={13} /> Save All</>}
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide w-48">Key</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">English</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Arabic</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <tr key={item.key} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-5 py-3 align-top">
                    <code className="text-xs text-navara-blue bg-blue-50 px-1.5 py-0.5 rounded">{item.key}</code>
                  </td>
                  <td className="px-5 py-3 align-top">
                    <input
                      value={item.en}
                      onChange={(e) => updateKey(item.key, 'en', e.target.value)}
                      className="w-full bg-transparent border-b border-slate-200 focus:border-navara-blue py-0.5 text-sm text-slate-700 focus:outline-none transition-colors"
                    />
                  </td>
                  <td className="px-5 py-3 align-top">
                    <input
                      dir="rtl"
                      value={item.ar}
                      onChange={(e) => updateKey(item.key, 'ar', e.target.value)}
                      className="w-full bg-transparent border-b border-slate-200 focus:border-navara-blue py-0.5 text-sm text-slate-700 focus:outline-none transition-colors text-right"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
