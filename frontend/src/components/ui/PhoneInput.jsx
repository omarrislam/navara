import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

// Curated country list — markets we actually serve + common diaspora origins.
// `mobilePrefixes` are the digits that follow the leading "0" in a national mobile number.
// They let us infer the country when the user types in national format ("010..." → EG).
const COUNTRIES = [
  { code: 'EG', name: 'Egypt',          flag: '🇪🇬', dial: '20',  nationalLen: 10, mobilePrefixes: ['10', '11', '12', '15'] },
  { code: 'SA', name: 'Saudi Arabia',   flag: '🇸🇦', dial: '966', nationalLen: 9,  mobilePrefixes: ['50', '51', '53', '54', '55', '56', '57', '58', '59'] },
  { code: 'AE', name: 'UAE',            flag: '🇦🇪', dial: '971', nationalLen: 9,  mobilePrefixes: ['50', '52', '54', '55', '56', '58'] },
  { code: 'KW', name: 'Kuwait',         flag: '🇰🇼', dial: '965', nationalLen: 8,  mobilePrefixes: ['5', '6', '9'] },
  { code: 'QA', name: 'Qatar',          flag: '🇶🇦', dial: '974', nationalLen: 8,  mobilePrefixes: ['3', '5', '6', '7'] },
  { code: 'BH', name: 'Bahrain',        flag: '🇧🇭', dial: '973', nationalLen: 8,  mobilePrefixes: ['3', '6'] },
  { code: 'OM', name: 'Oman',           flag: '🇴🇲', dial: '968', nationalLen: 8,  mobilePrefixes: ['7', '9'] },
  { code: 'JO', name: 'Jordan',         flag: '🇯🇴', dial: '962', nationalLen: 9,  mobilePrefixes: ['77', '78', '79'] },
  { code: 'LB', name: 'Lebanon',        flag: '🇱🇧', dial: '961', nationalLen: 8,  mobilePrefixes: ['3', '7'] },
  { code: 'MA', name: 'Morocco',        flag: '🇲🇦', dial: '212', nationalLen: 9,  mobilePrefixes: ['6', '7'] },
  { code: 'TR', name: 'Türkiye',        flag: '🇹🇷', dial: '90',  nationalLen: 10, mobilePrefixes: ['5'] },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', dial: '44',  nationalLen: 10, mobilePrefixes: ['7'] },
  { code: 'US', name: 'United States',  flag: '🇺🇸', dial: '1',   nationalLen: 10, mobilePrefixes: [] },
  { code: 'DE', name: 'Germany',        flag: '🇩🇪', dial: '49',  nationalLen: 11, mobilePrefixes: ['15', '16', '17'] },
  { code: 'FR', name: 'France',         flag: '🇫🇷', dial: '33',  nationalLen: 9,  mobilePrefixes: ['6', '7'] },
]

const BY_CODE = Object.fromEntries(COUNTRIES.map((c) => [c.code, c]))
// Sort dial codes by length descending so longest-prefix match wins (e.g. "971" before "9")
const DIAL_LOOKUP = [...COUNTRIES].sort((a, b) => b.dial.length - a.dial.length)

function detectByDial(digits) {
  for (const c of DIAL_LOOKUP) {
    if (digits.startsWith(c.dial)) return c
  }
  return null
}

function detectByNationalPrefix(digits, defaultCountry) {
  // National format: skip a leading 0, then match the first 1–2 digits against mobilePrefixes.
  const stripped = digits.replace(/^0+/, '')
  if (!stripped) return defaultCountry
  // Try longest mobilePrefix first (2 digits) then 1 digit
  for (const c of COUNTRIES) {
    if (c.mobilePrefixes.some((p) => stripped.startsWith(p) && p.length === 2)) return c
  }
  for (const c of COUNTRIES) {
    if (c.mobilePrefixes.some((p) => stripped.startsWith(p) && p.length === 1)) return c
  }
  return defaultCountry
}

/**
 * Visitor-friendly phone field with auto-detected country code + flag.
 * - User can paste "+20 ...", "00 20 ...", or a national "010..." — we figure out the country.
 * - Click the flag to manually override (dropdown).
 * - `value` is always the E.164 number (e.g. "+201012345678") so the backend stores a single canonical form.
 *
 * @param {object} props
 * @param {string} props.value           Current E.164 value
 * @param {(v:string)=>void} props.onChange Receives the E.164 value
 * @param {string} [props.defaultCountry='EG']  Country code to fall back to when nothing can be inferred
 * @param {boolean} [props.hasError]     If true, render the red error state
 * @param {string} [props.id]
 * @param {string} [props.placeholder]
 * @param {string} [props.ariaLabel]
 */
export default function PhoneInput({
  value,
  onChange,
  defaultCountry = 'EG',
  hasError,
  id,
  placeholder,
  ariaLabel,
}) {
  const [country, setCountry] = useState(BY_CODE[defaultCountry] || COUNTRIES[0])
  const [national, setNational] = useState('')
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Sync incoming value (E.164) into local state once on mount + when defaultCountry changes
  useEffect(() => {
    if (!value) {
      setCountry(BY_CODE[defaultCountry] || COUNTRIES[0])
      return
    }
    const digits = value.replace(/\D/g, '')
    const detected = detectByDial(digits)
    if (detected) {
      setCountry(detected)
      setNational(digits.slice(detected.dial.length))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultCountry])

  // Close the dropdown on outside click
  useEffect(() => {
    if (!open) return
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  const emit = (nextCountry, nextNational) => {
    const e164 = nextNational ? `+${nextCountry.dial}${nextNational}` : ''
    onChange?.(e164)
  }

  const handleInput = (e) => {
    const raw = e.target.value
    // Keep only digits and one leading "+"
    const trimmed = raw.trim()
    const hasPlus = trimmed.startsWith('+') || trimmed.startsWith('00')
    let digits = trimmed.replace(/\D/g, '')
    if (trimmed.startsWith('00')) digits = digits.replace(/^00/, '')

    if (hasPlus && digits) {
      const detected = detectByDial(digits)
      if (detected) {
        const rest = digits.slice(detected.dial.length)
        setCountry(detected)
        setNational(rest)
        emit(detected, rest)
        return
      }
    }

    // Strip a stray leading "0" (national prefix) — visitors often type "010..." for EG
    const withoutZero = digits.replace(/^0+/, '')

    // Try to upgrade country based on what they're typing nationally
    const inferred = detectByNationalPrefix(withoutZero, country)
    setCountry(inferred)
    setNational(withoutZero)
    emit(inferred, withoutZero)
  }

  const pickCountry = (c) => {
    setCountry(c)
    setOpen(false)
    emit(c, national)
  }

  const displayValue = useMemo(() => national, [national])

  return (
    <div className={`flex w-full overflow-hidden rounded-md border ${hasError ? 'border-red-400' : 'border-gray-200'} bg-white focus-within:ring-1 ${hasError ? 'focus-within:ring-red-400/30 focus-within:border-red-400' : 'focus-within:ring-primary-cyan/30 focus-within:border-primary-cyan'} transition-colors relative`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 px-3 border-e border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
        aria-label={`Country: ${country.name}`}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className="text-lg leading-none">{country.flag}</span>
        <span className="font-somar text-sm text-text-dark font-medium">+{country.dial}</span>
        <ChevronDown size={14} className="text-gray-400" aria-hidden="true" />
      </button>

      <input
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        dir="ltr"
        value={displayValue}
        onChange={handleInput}
        placeholder={placeholder || '1012345678'}
        aria-label={ariaLabel || 'Phone number'}
        className="flex-1 min-w-0 px-3 py-3 font-somar text-sm bg-transparent focus:outline-none"
      />

      {open && (
        <ul
          ref={dropdownRef}
          role="listbox"
          className="absolute top-full start-0 mt-1 z-30 max-h-64 w-64 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg"
        >
          {COUNTRIES.map((c) => (
            <li key={c.code} role="option" aria-selected={c.code === country.code}>
              <button
                type="button"
                onClick={() => pickCountry(c)}
                className={`w-full flex items-center gap-2 px-3 py-2 text-start font-somar text-sm hover:bg-gray-50 cursor-pointer ${
                  c.code === country.code ? 'bg-primary-cyan/5 text-primary-dark-blue font-semibold' : 'text-text-dark'
                }`}
              >
                <span className="text-lg leading-none">{c.flag}</span>
                <span className="flex-1">{c.name}</span>
                <span className="text-gray-400">+{c.dial}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
