import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { BarChart2, Target, Layers, Palette, Search, Plus } from 'lucide-react'
import Section from '../components/layout/Section'
import FadeUp from '../components/animations/FadeUp'
import Button from '../components/ui/Button'
import PhotoBackdrop from '../components/ui/PhotoBackdrop'
import { CAL_LINK, WHATSAPP_FULL_URL } from '../config/links'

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

const SERVICE_BLOCKS = [
  { key: 'service1', icon: BarChart2 },
  { key: 'service2', icon: Target },
  { key: 'service3', icon: Layers },
  { key: 'service4', icon: Palette },
  { key: 'service5', icon: Search },
  { key: 'service6', icon: Plus },
]

function ServiceStage() {
  const { t } = useTranslation()
  const shouldReduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const active = SERVICE_BLOCKS[activeIndex]
  const ActiveIcon = active.icon

  useEffect(() => {
    if (shouldReduceMotion) return undefined
    const id = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % SERVICE_BLOCKS.length)
    }, 4200)
    return () => window.clearInterval(id)
  }, [shouldReduceMotion])

  const includes = t(`services.${active.key}.includes`).split(' · ')

  return (
    <Section
      id="services-stage"
      variant="blue"
      paddingY="py-24"
      className="isolate"
      backdrop={
        <PhotoBackdrop
          src="/brand/ab-lightbeam.png"
          opacity={0.28}
          position="center"
          className="scale-110"
        />
      }
    >
      <div className="relative z-10">
        <motion.div
          className="mx-auto mb-14 max-w-3xl text-center"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="mx-auto mb-5 block h-px w-10 bg-navara-orange" aria-hidden="true" />
          <p className="font-sherika text-xs font-semibold uppercase tracking-[0.2em] text-navara-turquoise">
            {t('services.stage.eyebrow')}
          </p>
          <h2
            className="mx-auto mt-4 max-w-full text-balance font-glancyr font-semibold leading-tight text-white"
            style={{ fontSize: 'clamp(1.85rem, 8vw, 4.5rem)' }}
          >
            {t('services.stage.h2')}
          </h2>
        </motion.div>

        <div className="relative max-w-full overflow-hidden rounded-[2rem] border border-white/10 bg-navara-dark/45 px-4 py-8 shadow-2xl shadow-navara-dark/30 md:px-8 lg:px-10 lg:py-12">
          <div className="absolute inset-x-8 top-1/2 hidden h-px bg-gradient-to-r from-transparent via-navara-turquoise/50 to-transparent lg:block" />
          <div className="absolute inset-y-10 left-1/2 hidden w-px bg-gradient-to-b from-transparent via-navara-orange/40 to-transparent lg:block" />

          <div className="relative z-20 mx-auto flex max-w-full flex-col items-center justify-center pt-6 text-center lg:max-w-[560px] lg:pt-0">
            <div className="relative mb-8 flex h-56 w-56 items-center justify-center sm:h-72 sm:w-72 md:h-88 md:w-88">
              <span className="absolute inset-8 rounded-full border border-navara-turquoise/25" />
              <span className="absolute inset-0 rounded-full border border-dashed border-white/15" />
              <motion.div
                className="relative flex h-28 w-28 items-center justify-center rounded-full bg-white text-navara-blue shadow-2xl shadow-navara-turquoise/20"
                animate={shouldReduceMotion ? undefined : { scale: [1, 1.05, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ActiveIcon size={42} aria-hidden="true" />
              </motion.div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.key}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -14, filter: 'blur(8px)' }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-md"
              >
                <h3 className="font-glancyr text-2xl font-semibold text-white sm:text-3xl md:text-4xl">
                  {t(`services.${active.key}.title`)}
                </h3>
                <p className="mt-4 font-sherika text-base leading-relaxed text-white/72">
                  {t(`services.${active.key}.body`)}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {includes.slice(0, 4).map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 font-sherika text-xs font-medium text-white/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative z-30 mt-10 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {SERVICE_BLOCKS.map(({ key, icon: Icon }, index) => {
              const selected = index === activeIndex
              return (
                <motion.button
                  key={key}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className={`group flex w-full items-center gap-3 rounded-xl border p-4 text-start transition-colors ${
                    selected
                      ? 'border-navara-turquoise bg-white text-navara-blue shadow-xl shadow-navara-turquoise/20'
                      : 'border-white/10 bg-white/5 text-white hover:border-white/25 hover:bg-white/10'
                  }`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: shouldReduceMotion ? 0 : index * 0.08,
                    duration: 0.45,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  aria-pressed={selected}
                >
                  <span
                    className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg ${
                      selected ? 'bg-navara-blue text-white' : 'bg-white/10 text-navara-turquoise'
                    }`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-glancyr text-base font-semibold leading-tight">
                      {t(`services.${key}.title`)}
                    </span>
                    <span
                      className={`mt-1 block font-sherika text-xs ${
                        selected ? 'text-navara-blue/65' : 'text-white/55'
                      }`}
                    >
                      0{index + 1}
                    </span>
                  </span>
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>
    </Section>
  )
}

export default function Services() {
  const { t } = useTranslation()

  return (
    <PageWrapper>
      <Helmet>
        <title>{t('services.seo.title')}</title>
        <meta name="description" content={t('services.seo.description')} />
        <meta property="og:title" content={t('services.seo.title')} />
        <meta property="og:description" content={t('services.seo.description')} />
        <link rel="canonical" href="https://navara.com/services" />
      </Helmet>

      {/* Section 1 — Hero */}
      <Section
        variant="gradient"
        paddingY="pt-48 pb-32"
        backdrop={
          <PhotoBackdrop
            src="/brand/ab-burst.png"
            opacity={0.15}
            position="center"
            className="scale-150"
          />
        }
      >
        <FadeUp>
          <h1
            className="font-glancyr font-bold text-center mb-4"
            style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)' }}
          >
            {t('services.hero.h1')}
          </h1>
          <p className="font-sherika text-white/80 text-lg text-center max-w-2xl mx-auto leading-relaxed">
            {t('services.hero.body')}
          </p>
        </FadeUp>
      </Section>

      {/* Section 2 — Core Services (alternating layout) */}
      <ServiceStage />

      <Section variant="white">
        <div className="space-y-16">
          {SERVICE_BLOCKS.map(({ key, icon: Icon }, i) => (
            <FadeUp key={key} delay={0.1}>
              <div
                className={`flex flex-col lg:flex-row gap-10 items-start ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="flex-shrink-0 w-16 h-16 bg-navara-blue/5 rounded-xl flex items-center justify-center">
                  <Icon size={32} className="text-navara-turquoise" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h2
                    className="font-glancyr font-semibold text-navara-blue mb-3"
                    style={{ fontSize: 'clamp(1.3rem, 3vw, 1.8rem)' }}
                  >
                    {t(`services.${key}.title`)}
                  </h2>
                  <p className="font-sherika text-gray-600 mb-3 leading-relaxed">
                    {t(`services.${key}.body`)}
                  </p>
                  <p className="font-sherika text-sm text-navara-turquoise font-medium">
                    {t(`services.${key}.includes`)}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* Section 3 — Service Philosophy Note */}
      <Section
        variant="light"
        backdrop={<PhotoBackdrop src="/brand/ab-texture.png" opacity={0.05} />}
      >
        <FadeUp>
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-sherika text-gray-500 text-lg leading-relaxed italic">
              {t('services.philosophy.note')}
            </p>
          </div>
        </FadeUp>
      </Section>

      {/* Section 4 — CTA Band */}
      <section className="bg-navara-orange py-16 relative overflow-hidden">
        <PhotoBackdrop src="/brand/ab-lightbeam.png" opacity={0.2} />
        <div className="max-w-[1200px] mx-auto px-6 md:px-8 text-center relative z-10">
          <FadeUp>
            <h2
              className="font-glancyr font-semibold text-white mb-8"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              {t('services.cta.h2')}
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" calLink={CAL_LINK} spark>
                {t('common.cta.bookCall')}
              </Button>
              <Button variant="whatsapp" href={WHATSAPP_FULL_URL} external>
                {t('common.cta.whatsapp')}
              </Button>
            </div>
          </FadeUp>
        </div>
      </section>
    </PageWrapper>
  )
}
