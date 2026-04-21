import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ChevronDown } from 'lucide-react'

/**
 * Accessible FAQ accordion — single-open, Framer Motion expand/collapse.
 * items: Array of { id, questionKey, answerKey }
 */
export default function FAQAccordion({ items = [] }) {
  const { t } = useTranslation()
  const [openId, setOpenId] = useState(null)
  const shouldReduceMotion = useReducedMotion()

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id))

  const handleKeyDown = (e, id) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle(id)
    }
  }

  return (
    <div className="divide-y divide-gray-100">
      {items.map(({ id, questionKey, answerKey }) => {
        const isOpen = openId === id
        const answerId = `faq-answer-${id}`

        return (
          <div key={id}>
            <button
              className="w-full flex items-center justify-between py-5 text-start cursor-pointer group"
              onClick={() => toggle(id)}
              onKeyDown={(e) => handleKeyDown(e, id)}
              aria-expanded={isOpen}
              aria-controls={answerId}
              type="button"
            >
              <span className="font-glancyr font-semibold text-navara-blue group-hover:text-navara-turquoise transition-colors pe-4"
                style={{ fontSize: 'clamp(1rem, 2vw, 1.15rem)' }}>
                {t(questionKey)}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
                className="flex-shrink-0 text-navara-turquoise"
                aria-hidden="true"
              >
                <ChevronDown size={20} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={answerId}
                  role="region"
                  initial={shouldReduceMotion ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={shouldReduceMotion ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: 'easeInOut' }}
                  style={{ overflow: 'hidden' }}
                >
                  <p className="font-sherika text-gray-600 pb-5 leading-relaxed">
                    {t(answerKey)}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
