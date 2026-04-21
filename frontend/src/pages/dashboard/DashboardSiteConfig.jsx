import { useState } from 'react'
import { Save, Check } from 'lucide-react'
import { SITE_CONFIG as INITIAL } from '../../data/mockDashboard'

const INPUT = 'w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-navara-blue/30'

function Field({ label, hint, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1">{label}</label>
      {hint && <p className="text-xs text-slate-400 mb-1.5">{hint}</p>}
      {children}
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-100 bg-slate-50">
        <h2 className="text-xs font-bold text-slate-600 uppercase tracking-widest">{title}</h2>
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </div>
  )
}

export default function DashboardSiteConfig() {
  const [config, setConfig] = useState(INITIAL)
  const [saved, setSaved] = useState(false)

  const set = (k) => (e) => setConfig((c) => ({ ...c, [k]: e.target.value }))

  function handleSave() {
    // When backend is ready: PUT /api/config
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-5 max-w-2xl">
      <div>
        <h1 className="text-xl font-bold text-slate-800">Site Configuration</h1>
        <p className="text-sm text-slate-400 mt-0.5">Live operational details — phone, links, hours. Changes publish to the website.</p>
      </div>

      {/* Contact & Links */}
      <Section title="Contact & Links">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="WhatsApp Number" hint="Used in the sticky CTA and Contact page">
            <input className={INPUT} value={config.whatsapp} onChange={set('whatsapp')} placeholder="+20 100 000 0000" />
          </Field>
          <Field label="LinkedIn URL">
            <input className={INPUT} value={config.linkedinUrl} onChange={set('linkedinUrl')} placeholder="https://linkedin.com/company/navara" />
          </Field>
          <Field label="Instagram URL">
            <input className={INPUT} value={config.instagramUrl} onChange={set('instagramUrl')} placeholder="https://instagram.com/navara" />
          </Field>
          <Field label="Contact Email">
            <input className={INPUT} type="email" value={config.emailContact} onChange={set('emailContact')} placeholder="hello@navara.com" />
          </Field>
        </div>
        <Field
          label="Cal.com Event Link"
          hint='The path after cal.com/ — e.g. "omarelsady/discovery-call". Every "Book a Call" button on the site uses this.'
        >
          <div className="flex items-center gap-0">
            <span className="flex-shrink-0 px-3 py-2.5 text-sm text-slate-400 bg-slate-100 border border-r-0 border-slate-200 rounded-l-lg">
              cal.com/
            </span>
            <input
              className="flex-1 bg-white border border-slate-200 rounded-r-lg px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-navara-blue/30"
              value={config.calLink}
              onChange={set('calLink')}
              placeholder="omarelsady/discovery-call"
            />
          </div>
          {config.calLink && (
            <a
              href={`https://cal.com/${config.calLink}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-1.5 text-xs text-navara-turquoise hover:underline"
            >
              Preview → cal.com/{config.calLink}
            </a>
          )}
        </Field>
      </Section>

      {/* Office & Hours */}
      <Section title="Office & Hours">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Office — Egypt">
            <input className={INPUT} value={config.officeEgypt} onChange={set('officeEgypt')} placeholder="Cairo, Egypt" />
          </Field>
          <Field label="Office — KSA">
            <input className={INPUT} value={config.officeKSA} onChange={set('officeKSA')} placeholder="Riyadh, KSA" />
          </Field>
          <Field label="Working Hours" hint="Displayed on the Contact page">
            <input className={INPUT} value={config.workingHours} onChange={set('workingHours')} placeholder="Sun–Thu, 9 am – 6 pm EET" />
          </Field>
        </div>
      </Section>

      {/* SEO Meta */}
      <Section title="SEO & Meta Defaults">
        <Field label="Default Meta Title" hint="Used on pages that don't override it">
          <input className={INPUT} value={config.metaTitle} onChange={set('metaTitle')} placeholder="Navara | Integrated Growth Marketing" />
        </Field>
        <Field label="Default Meta Description">
          <textarea
            className={`${INPUT} h-20 resize-none`}
            value={config.metaDescription}
            onChange={set('metaDescription')}
            placeholder="Navara is Egypt and Saudi Arabia's integrated growth marketing agency..."
          />
        </Field>
      </Section>

      {/* Save */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            saved
              ? 'bg-emerald-500 text-white'
              : 'bg-navara-blue text-white hover:bg-blue-800'
          }`}
        >
          {saved ? <><Check size={15} /> Saved!</> : <><Save size={15} /> Save &amp; Publish Changes</>}
        </button>
        <p className="text-xs text-slate-400">
          Changes will take effect on the live website once the backend is connected.
        </p>
      </div>
    </div>
  )
}
