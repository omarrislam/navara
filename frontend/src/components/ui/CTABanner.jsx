import PropTypes from 'prop-types'
import { useTranslation } from 'react-i18next'
import FadeUp from '../animations/FadeUp'
import MagneticHover from '../animations/MagneticHover'
import Button from './Button'
import PhotoBackdrop from './PhotoBackdrop'
import { CAL_LINK, WHATSAPP_FULL_URL } from '../../config/links'

/**
 * Reusable full-width CTA Banner.
 * Appears at the bottom of all pages except Contact.
 */
export default function CTABanner({
  headingKey,
  bodyKey,
  primaryCtaKey = 'common.cta.bookCall',
  secondaryCtaKey = 'common.cta.whatsapp',
  backgroundImage,
}) {
  const { t } = useTranslation()

  return (
    <section
      className="bg-navara-gradient py-20 relative overflow-hidden"
      aria-label="Call to action"
    >
      {backgroundImage && (
        <PhotoBackdrop src={backgroundImage} opacity={0.15} />
      )}
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 text-center relative isolate">
        <FadeUp>
          <h2 className="font-glancyr font-semibold text-white mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
            {t(headingKey)}
          </h2>
          {bodyKey && (
            <p className="text-white/80 font-sherika text-lg mb-8 max-w-2xl mx-auto">
              {t(bodyKey)}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <MagneticHover strength={0.3}>
              <Button variant="primary" calLink={CAL_LINK} spark>
                {t(primaryCtaKey)}
              </Button>
            </MagneticHover>
            <MagneticHover strength={0.3}>
              <Button variant="whatsapp" href={WHATSAPP_FULL_URL} external>
                {t(secondaryCtaKey)}
              </Button>
            </MagneticHover>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

CTABanner.propTypes = {
  headingKey: PropTypes.string.isRequired,
  bodyKey: PropTypes.string,
  primaryCtaKey: PropTypes.string,
  secondaryCtaKey: PropTypes.string,
  backgroundImage: PropTypes.string,
}
