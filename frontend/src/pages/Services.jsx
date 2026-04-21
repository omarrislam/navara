import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { BarChart2, Target, Layers, Palette, Search, Plus } from 'lucide-react'
import Section from '../components/layout/Section'
import FadeUp from '../components/animations/FadeUp'
import Button from '../components/ui/Button'
import PhotoBackdrop from '../components/ui/PhotoBackdrop'
import { CAL_LINK, WHATSAPP_FULL_URL } from "../config/links"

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
      <Section variant="white">
        <div className="space-y-16">
          {SERVICE_BLOCKS.map(({ key, icon: Icon }, i) => (
            <FadeUp key={key} delay={0.1}>
              <div className={`flex flex-col lg:flex-row gap-10 items-start ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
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
        <PhotoBackdrop src="/brand/ab-lightbeam.png" opacity={0.20} />
        <div className="max-w-[1200px] mx-auto px-6 md:px-8 text-center relative z-10">
          <FadeUp>
            <h2
              className="font-glancyr font-semibold text-white mb-8"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              {t('services.cta.h2')}
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" calLink={CAL_LINK}>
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
