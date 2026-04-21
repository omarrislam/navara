import { motion, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

export default function ProcessStep({
  number,
  titleKey,
  bodyKey,
  isLast = false,
  animationDelay = 0,
}) {
  const { t } = useTranslation()
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className="flex flex-col items-center text-center relative"
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: [0.16, 1, 0.3, 1],
        delay: shouldReduceMotion ? 0 : animationDelay,
      }}
    >
      {/* Step number circle */}
      <div className="relative mb-4">
        <div
          className="w-14 h-14 rounded-full bg-navara-orange flex items-center justify-center shadow-lg shadow-navara-orange/30"
        >
          <span className="font-glancyr font-bold text-white text-xl">{number}</span>
        </div>
      </div>

      {/* Animated SVG connector (desktop only, hidden for last step) */}
      {!isLast && (
        <div className="hidden lg:block absolute top-7 start-[calc(50%+1.75rem)] end-[calc(-50%+1.75rem)] h-0.5 overflow-hidden" aria-hidden="true">
          <motion.div
            className="h-full bg-gradient-to-r rtl:bg-gradient-to-l from-navara-orange to-navara-turquoise"
            initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : animationDelay + 0.3 }}
            style={{ transformOrigin: 'left center' }}
          />
        </div>
      )}

      {/* Mobile vertical connector */}
      {!isLast && (
        <div className="lg:hidden w-0.5 h-8 bg-gradient-to-b from-navara-orange to-navara-turquoise my-1" aria-hidden="true" />
      )}

      {/* Title */}
      <h3 className="font-glancyr font-semibold text-navara-blue mb-2"
        style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)' }}>
        {t(titleKey)}
      </h3>

      {/* Body */}
      <p className="font-sherika text-sm text-gray-600 max-w-[180px]">
        {t(bodyKey)}
      </p>
    </motion.div>
  )
}
