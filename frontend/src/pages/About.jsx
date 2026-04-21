import { motion, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { Target, Eye, CheckCircle, Calendar, FileCheck, Heart } from 'lucide-react'
import Section from '../components/layout/Section'
import FadeUp from '../components/animations/FadeUp'
import CTABanner from '../components/ui/CTABanner'
import PhotoBackdrop from '../components/ui/PhotoBackdrop'

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4 }}
  >
    {children}
  </motion.div>
)

const revealContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const revealItem = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

const WHY_POINTS = ['point1', 'point2', 'point3', 'point4', 'point5']

const APPROACH_PILLARS = [
  { key: 'pillar1', icon: Target },
  { key: 'pillar2', icon: Calendar },
  { key: 'pillar3', icon: FileCheck },
  { key: 'pillar4', icon: CheckCircle },
  { key: 'pillar5', icon: Heart },
]

export default function About() {
  const { t } = useTranslation()
  const shouldReduceMotion = useReducedMotion()

  return (
    <PageWrapper>
      <Helmet>
        <title>{t('about.seo.title')}</title>
        <meta name="description" content={t('about.seo.description')} />
        <meta property="og:title" content={t('about.seo.title')} />
        <meta property="og:description" content={t('about.seo.description')} />
        <link rel="canonical" href="https://navara.com/about" />
      </Helmet>

      {/* Section 1 — Page Hero */}
      <Section
        variant="gradient"
        paddingY="pt-48 pb-32"
        backdrop={<PhotoBackdrop src="/brand/ab-figure.png" opacity={0.25} />}
      >
        <FadeUp>
          <span className="block w-8 h-px bg-navara-orange mb-4 mx-auto" aria-hidden="true" />
          <h1
            className="font-glancyr font-bold text-center mb-4"
            style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)' }}
          >
            {t('about.hero.h1')}
          </h1>
          <p className="font-sherika text-white/80 text-lg text-center max-w-2xl mx-auto leading-relaxed">
            {t('about.hero.body')}
          </p>
        </FadeUp>
      </Section>

      {/* Section 2 — Our Story */}
      <Section variant="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeUp>
            <h2
              className="font-glancyr font-semibold text-navara-blue mb-4"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              {t('about.story.h2')}
            </h2>
            <p className="font-sherika text-gray-600 leading-relaxed text-lg">
              {t('about.story.body')}
            </p>
          </FadeUp>
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <img
              src="/brand/ab-phone.png"
              alt=""
              aria-hidden="true"
              className="w-full max-w-sm mx-auto lg:max-w-none rounded-2xl object-contain"
              loading="lazy"
            />
          </motion.div>
        </div>
      </Section>

      {/* Section 3 — Mission & Vision */}
      <Section variant="light">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <FadeUp>
            <div className="bg-white rounded-xl p-10 border-t-4 border-navara-turquoise shadow-sm h-full">
              <Target size={32} className="text-navara-orange mb-4" aria-hidden="true" />
              <h3 className="font-glancyr font-semibold text-navara-blue text-xl mb-3">
                {t('about.mission.h3')}
              </h3>
              <p className="font-sherika text-gray-600 leading-relaxed">
                {t('about.mission.body')}
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="bg-white rounded-xl p-10 border-t-4 border-navara-turquoise shadow-sm h-full">
              <Eye size={32} className="text-navara-turquoise mb-4" aria-hidden="true" />
              <h3 className="font-glancyr font-semibold text-navara-blue text-xl mb-3">
                {t('about.vision.h3')}
              </h3>
              <p className="font-sherika text-gray-600 leading-relaxed">
                {t('about.vision.body')}
              </p>
            </div>
          </FadeUp>
        </div>
      </Section>

      {/* Section 4 — Why Navara (reuses same structure as Home §5) */}
      <Section variant="blue">
        <motion.img
          src="/brand/ab-glitch.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute end-0 top-1/3 w-36 pointer-events-none select-none hidden lg:block"
          style={{ opacity: 0.15, mixBlendMode: 'screen', rotate: '12deg' }}
          animate={shouldReduceMotion ? {} : { y: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <FadeUp>
          <h2
            className="font-glancyr font-semibold text-center mb-12"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            {t('home.whyNavara.h2')}
          </h2>
        </FadeUp>
        <motion.div
          className="space-y-8 max-w-3xl mx-auto"
          variants={revealContainer}
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {WHY_POINTS.map((key, i) => (
            <motion.div
              key={key}
              className="flex gap-6 items-start"
              variants={revealItem}
            >
              <span
                className="font-glancyr font-bold text-navara-orange flex-shrink-0"
                style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)' }}
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-glancyr font-semibold text-white text-xl mb-1">
                  {t(`home.whyNavara.${key}.title`)}
                </h3>
                <p className="font-sherika text-white/70">{t(`home.whyNavara.${key}.body`)}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Section 5 — Our Approach */}
      <Section
        variant="white"
        backdrop={<PhotoBackdrop src="/brand/ab-texture.png" opacity={0.06} />}
      >
        <FadeUp>
          <h2
            className="font-glancyr font-semibold text-navara-blue text-center mb-12"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            {t('about.approach.h2')}
          </h2>
        </FadeUp>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {APPROACH_PILLARS.map(({ key, icon: Icon }, i) => (
            <FadeUp key={key} delay={i * 0.1}>
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 text-navara-turquoise mt-1">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <div className="border-s-2 border-navara-turquoise ps-4">
                  <h3 className="font-glancyr font-semibold text-navara-blue mb-1 text-lg">
                    {t(`about.approach.${key}.title`)}
                  </h3>
                  <p className="font-sherika text-gray-600 text-sm leading-relaxed">
                    {t(`about.approach.${key}.body`)}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* Section 6 — Markets We Serve */}
      <Section variant="light">
        <FadeUp>
          <h2
            className="font-glancyr font-semibold text-navara-blue text-center mb-10"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            {t('about.markets.h2')}
          </h2>
        </FadeUp>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {['egypt', 'ksa'].map((market, i) => (
            <FadeUp key={market} delay={i * 0.1}>
              <div className="bg-white rounded-xl p-8 border-t-4 border-navara-turquoise shadow-sm text-center">
                <h3 className="font-glancyr font-semibold text-navara-blue text-xl mb-3">
                  {t(`about.markets.${market}.name`)}
                </h3>
                <p className="font-sherika text-gray-600 text-sm leading-relaxed">
                  {t(`about.markets.${market}.body`)}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* Section 7 — CTA Banner */}
      <CTABanner headingKey="about.cta.h2" />
    </PageWrapper>
  )
}
