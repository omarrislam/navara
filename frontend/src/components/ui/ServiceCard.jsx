import { useTranslation } from 'react-i18next'
import FadeUp from '../animations/FadeUp'

export default function ServiceCard({ titleKey, bodyKey, icon: Icon, number, animationDelay = 0 }) {
  const { t } = useTranslation()

  return (
    <FadeUp delay={animationDelay} className="h-full">
      <div className="relative bg-white border-t-4 border-navara-turquoise rounded-xl shadow-sm p-8 h-full group hover:-translate-y-2 hover:shadow-2xl hover:border-navara-orange transition-all duration-300 overflow-hidden">
        {/* Background watermark icon */}
        <div className="absolute -bottom-2 -end-2 text-navara-blue/[0.07] group-hover:text-navara-orange/[0.12] group-hover:scale-110 transition-all duration-500 pointer-events-none" aria-hidden="true">
          <Icon size={110} />
        </div>

        {/* Number badge */}
        {number !== undefined && (
          <span className="absolute top-3 end-4 font-glancyr font-bold text-navara-blue/[0.08] group-hover:text-navara-orange/25 transition-colors duration-300 select-none"
            style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1 }}
            aria-hidden="true"
          >
            {String(number).padStart(2, '0')}
          </span>
        )}

        <div className="text-navara-turquoise mb-4 group-hover:text-navara-orange transition-colors duration-300 relative z-10">
          <Icon size={28} aria-hidden="true" />
        </div>
        <h3
          className="font-glancyr font-semibold text-navara-blue mb-3 relative z-10"
          style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)' }}
        >
          {t(titleKey)}
        </h3>
        <p className="font-sherika text-[#555] text-sm leading-relaxed relative z-10">{t(bodyKey)}</p>
      </div>
    </FadeUp>
  )
}
