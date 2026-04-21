import PropTypes from 'prop-types'

/**
 * SectionWrapper — standard section component.
 * Applies consistent padding, max-width container, and background variant.
 *
 * variant: 'white' | 'light' | 'blue' | 'gradient'
 * backdrop: optional React node rendered before the inner container so it can
 *           bleed full-width outside the 1200px constraint (e.g. PhotoBackdrop).
 */
const BG_MAP = {
  white: 'bg-white',
  light: 'bg-navara-light',
  blue: 'bg-navara-blue text-white',
  gradient: 'bg-navara-gradient text-white',
}

export default function Section({
  id,
  variant = 'white',
  paddingY = 'py-24',
  className = '',
  backdrop,
  children,
}) {
  const bg = BG_MAP[variant] ?? BG_MAP.white

  return (
    <section
      id={id}
      className={`${bg} ${paddingY} relative overflow-hidden scroll-mt-20 ${className}`}
    >
      {backdrop}
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 relative isolate">{children}</div>
    </section>
  )
}

Section.propTypes = {
  id: PropTypes.string,
  variant: PropTypes.oneOf(['white', 'light', 'blue', 'gradient']),
  paddingY: PropTypes.string,
  className: PropTypes.string,
  backdrop: PropTypes.node,
  children: PropTypes.node,
}
