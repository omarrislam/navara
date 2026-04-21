import { motion, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { Eye, CheckSquare, Shield } from 'lucide-react'
import Section from '../components/layout/Section'
import FadeUp from '../components/animations/FadeUp'
import ProcessStep from '../components/ui/ProcessStep'
import CTABanner from '../components/ui/CTABanner'
import VideoHero from '../components/ui/VideoHero'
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

const PROCESS_STEPS = ['step1', 'step2', 'step3', 'step4', 'step5']

const BENEFITS = [
  { key: 'clarity', icon: Eye },
  { key: 'accountability', icon: CheckSquare },
  { key: 'quality', icon: Shield },
]

export default function HowWeWork() {
  const { t } = useTranslation()
  const shouldReduceMotion = useReducedMotion()

  return (
    <PageWrapper>
      <Helmet>
        <title>{t('howWeWork.seo.title')}</title>
        <meta name="description" content={t('howWeWork.seo.description')} />
        <meta property="og:title" content={t('howWeWork.seo.title')} />
        <meta property="og:description" content={t('howWeWork.seo.description')} />
        <link rel="canonical" href="https://navara.com/how-we-work" />
      </Helmet>

      {/* Section 1 — Hero */}
      <section className="bg-navara-blue min-h-[60vh] flex items-center relative overflow-hidden pt-36 pb-24">
        <VideoHero
          src="/brand/video-secondary.mp4"
          poster="/brand/ab-burst.png"
          overlayClassName="from-navara-blue/95 via-navara-blue/75 to-navara-blue/90"
          reduced={shouldReduceMotion}
        />
        <div className="max-w-[1200px] mx-auto px-6 md:px-8 relative z-10 text-center">
          <FadeUp>
            <h1
              className="font-glancyr font-bold text-white mb-4"
              style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)' }}
            >
              {t('howWeWork.hero.h1')}
            </h1>
            <p className="font-sherika text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
              {t('howWeWork.hero.body')}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Section 2 — Five-Step Process */}
      <Section
        variant="white"
        backdrop={<PhotoBackdrop src="/brand/ab-burst.png" opacity={0.08} />}
      >
        <FadeUp>
          <h2
            className="font-glancyr font-semibold text-navara-blue text-center mb-16"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            {t('howWeWork.process.h2')}
          </h2>
        </FadeUp>
        {/* Desktop: horizontal 5-col grid with connectors */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-10 relative">
          {PROCESS_STEPS.map((key, i) => (
            <ProcessStep
              key={key}
              number={t(`howWeWork.process.${key}.number`)}
              titleKey={`howWeWork.process.${key}.title`}
              bodyKey={`howWeWork.process.${key}.body`}
              isLast={i === PROCESS_STEPS.length - 1}
              animationDelay={i * 0.2}
            />
          ))}
        </div>
      </Section>

      {/* Section 3 — What This Means for Clients */}
      <Section variant="light">
        <motion.img
          src="/brand/ab-glitch.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute end-0 top-0 w-28 pointer-events-none select-none hidden lg:block"
          style={{ opacity: 0.20, mixBlendMode: 'screen' }}
          animate={shouldReduceMotion ? {} : { y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        />
        <FadeUp>
          <h2
            className="font-glancyr font-semibold text-navara-blue text-center mb-10"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            {t('howWeWork.benefits.h2')}
          </h2>
        </FadeUp>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto"
          variants={revealContainer}
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {BENEFITS.map(({ key, icon: Icon }) => (
            <motion.div key={key} variants={revealItem}>
              <div className="text-center">
                <div className="w-14 h-14 bg-navara-blue/5 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-navara-turquoise" aria-hidden="true" />
                </div>
                <h3 className="font-glancyr font-semibold text-navara-blue text-xl mb-2">
                  {t(`howWeWork.benefits.${key}.title`)}
                </h3>
                <p className="font-sherika text-gray-600 text-sm leading-relaxed">
                  {t(`howWeWork.benefits.${key}.body`)}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Section 4 — Closing Note */}
      <Section variant="blue" paddingY="py-16">
        <FadeUp>
          <p
            className="font-glancyr font-medium text-white text-center max-w-2xl mx-auto"
            style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)' }}
          >
            {t('howWeWork.closing')}
          </p>
        </FadeUp>
      </Section>

      {/* Section 5 — CTA Banner */}
      <CTABanner headingKey="howWeWork.cta.h2" />
    </PageWrapper>
  )
}
