import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { Heart, ShoppingCart, RefreshCw, Building2, Car, Store, GitBranch } from 'lucide-react'
import Section from '../components/layout/Section'
import FadeUp from '../components/animations/FadeUp'
import IndustryCard from '../components/ui/IndustryCard'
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

const INDUSTRIES = [
  { key: 'industry1', icon: Heart },
  { key: 'industry2', icon: ShoppingCart },
  { key: 'industry3', icon: RefreshCw },
  { key: 'industry4', icon: Building2 },
  { key: 'industry5', icon: Car },
  { key: 'industry6', icon: Store },
  { key: 'industry7', icon: GitBranch },
]

export default function Industries() {
  const { t } = useTranslation()

  return (
    <PageWrapper>
      <Helmet>
        <title>{t('industries.seo.title')}</title>
        <meta name="description" content={t('industries.seo.description')} />
        <meta property="og:title" content={t('industries.seo.title')} />
        <meta property="og:description" content={t('industries.seo.description')} />
        <link rel="canonical" href="https://navara.com/industries" />
      </Helmet>

      {/* Section 1 — Hero */}
      <Section
        variant="gradient"
        paddingY="pt-48 pb-32"
        backdrop={
          <PhotoBackdrop
            src="/brand/ab-lightbeam.png"
            opacity={0.25}
            position="left center"
          />
        }
      >
        <FadeUp>
          <h1
            className="font-glancyr font-bold text-center mb-4"
            style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)' }}
          >
            {t('industries.hero.h1')}
          </h1>
          <p className="font-sherika text-white/80 text-lg text-center max-w-2xl mx-auto leading-relaxed">
            {t('industries.hero.body')}
          </p>
        </FadeUp>
      </Section>

      {/* Section 2 — Industry Cards Grid */}
      <Section
        variant="white"
        backdrop={<PhotoBackdrop src="/brand/ab-figure.png" opacity={0.10} />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map(({ key, icon }, i) => (
            <IndustryCard
              key={key}
              titleKey={`industries.${key}.title`}
              bodyKey={`industries.${key}.body`}
              icon={icon}
              animationDelay={i * 0.08}
              glassy
            />
          ))}
        </div>
      </Section>

      {/* Section 3 — Market Focus */}
      <Section variant="light">
        <FadeUp>
          <h2
            className="font-glancyr font-semibold text-navara-blue text-center mb-10"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            {t('industries.marketFocus.h2')}
          </h2>
        </FadeUp>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {['egypt', 'ksa'].map((market) => (
            <FadeUp key={market} delay={market === 'ksa' ? 0.1 : 0}>
              <div className="bg-white rounded-xl p-8 border-t-4 border-navara-turquoise shadow-sm text-center">
                <h3 className="font-glancyr font-semibold text-navara-blue text-xl mb-3">
                  {t(`industries.marketFocus.${market}`)}
                </h3>
                <p className="font-sherika text-gray-600 text-sm leading-relaxed">
                  {t(`industries.marketFocus.${market}Body`)}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* Section 4 — CTA Banner */}
      <CTABanner headingKey="industries.cta.h2" />
    </PageWrapper>
  )
}
