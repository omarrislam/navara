import PropTypes from 'prop-types'
import { useTranslation } from 'react-i18next'
import FadeUp from '../animations/FadeUp'

/**
 * Industry card — turquoise icon default, orange on hover, turquoise top border.
 * When `glassy` is true, the card uses a translucent white with backdrop blur so
 * an atmospheric PhotoBackdrop behind the grid stays subtly visible.
 */
export default function IndustryCard({
  titleKey,
  bodyKey,
  icon: Icon,
  animationDelay = 0,
  glassy = false,
}) {
  const { t } = useTranslation()

  const surface = glassy
    ? 'bg-white/80 backdrop-blur-sm'
    : 'bg-white'

  return (
    <FadeUp delay={animationDelay}>
      <div className={`${surface} border-t-4 border-navara-turquoise rounded-xl shadow-sm p-8 h-full group hover:-translate-y-2 hover:shadow-xl transition-all duration-300`}>
        <div className="text-navara-turquoise mb-4 group-hover:text-navara-orange transition-colors duration-300">
          <Icon size={28} aria-hidden="true" />
        </div>
        <h3
          className="font-glancyr font-semibold text-navara-blue mb-3"
          style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)' }}
        >
          {t(titleKey)}
        </h3>
        <p className="font-sherika text-gray-600 text-sm leading-relaxed">{t(bodyKey)}</p>
      </div>
    </FadeUp>
  )
}

IndustryCard.propTypes = {
  titleKey: PropTypes.string.isRequired,
  bodyKey: PropTypes.string.isRequired,
  icon: PropTypes.elementType.isRequired,
  animationDelay: PropTypes.number,
  glassy: PropTypes.bool,
}
