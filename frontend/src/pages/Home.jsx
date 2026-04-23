import React from 'react'
import { motion, useReducedMotion, useScroll, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import {
  BarChart2, Target, Layers, Palette, FileText,
  ArrowRight, ChevronDown,
} from 'lucide-react'
import Section from '../components/layout/Section'
import LineShadeWrapper from '../components/layout/LineShadeWrapper'
import Button from '../components/ui/Button'
import FadeUp from '../components/animations/FadeUp'
import RevealText from '../components/animations/RevealText'
import MagneticHover from '../components/animations/MagneticHover'
import SectionDivider from '../components/layout/SectionDivider'
import ServicesSlider from '../components/ui/ServicesSlider'
import VideoHero from '../components/ui/VideoHero'
import PhotoBackdrop from '../components/ui/PhotoBackdrop'
import ProcessStep from '../components/ui/ProcessStep'
import FAQAccordion from '../components/ui/FAQAccordion'
import CTABanner from '../components/ui/CTABanner'
import LogosMarquee from '../components/ui/LogosMarquee'
import CaseStudyCard from '../components/ui/CaseStudyCard'
import VideoTestimonialCard from '../components/ui/VideoTestimonialCard'
import CountUp from '../components/animations/CountUp'
import { CAL_LINK, WHATSAPP_FULL_URL } from "../config/links"
import { LOGOS, CASE_STUDIES, TESTIMONIALS } from '../data/mockDashboard'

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

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const wordVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

function CyclingWord({ reduced }) {
  const { t, i18n } = useTranslation()
  const [index, setIndex] = React.useState(0)

  const words = t('home.hero.h1CycleWords', { returnObjects: true })

  // Reset to first word whenever language switches
  React.useEffect(() => { setIndex(0) }, [i18n.language])

  React.useEffect(() => {
    if (reduced) return
    const id = setInterval(() => setIndex(i => (i + 1) % words.length), 2500)
    return () => clearInterval(id)
  }, [reduced, words.length])

  const word = words[index]

  if (reduced) {
    return <span className="text-navara-orange">{word}</span>
  }

  return (
    // inline-grid: all words occupy the same cell so the container
    // auto-sizes to the widest word — no reflow, no JS measurement.
    <span style={{ display: 'inline-grid', overflow: 'hidden', verticalAlign: 'bottom' }}>
      {words.map(w => (
        <span
          key={w}
          style={{ gridArea: '1/1', visibility: 'hidden', pointerEvents: 'none', userSelect: 'none', letterSpacing: i18n.language === 'ar' ? '0.08em' : undefined }}
          aria-hidden="true"
        >
          {w}
        </span>
      ))}
      <AnimatePresence initial={false}>
        <motion.span
          key={word}
          className="text-navara-orange"
          style={{ gridArea: '1/1', letterSpacing: i18n.language === 'ar' ? '0.08em' : undefined }}
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const revealContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const revealItem = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

const HOME_CASE_STUDIES = (() => {
  const published = CASE_STUDIES.filter(c => c.status === 'published')
  const placeholders = [
    { id: 'p1', clientName: '', industry: '', outcome: '', imageUrl: null, accentColor: '#FB6107' },
    { id: 'p2', clientName: '', industry: '', outcome: '', imageUrl: null, accentColor: '#FB6107' },
    { id: 'p3', clientName: '', industry: '', outcome: '', imageUrl: null, accentColor: '#FB6107' },
  ]
  const items = [...published, ...placeholders].slice(0, 3)
  return items
})()

const HOME_TESTIMONIALS = (() => {
  const published = TESTIMONIALS.filter(t => t.status === 'published')
  const placeholders = [
    { id: 'tp1', clientName: '', clientTitle: '', clientCompany: '', videoUrl: null, thumbnailUrl: null, quote: '', rating: 5 },
    { id: 'tp2', clientName: '', clientTitle: '', clientCompany: '', videoUrl: null, thumbnailUrl: null, quote: '', rating: 5 },
    { id: 'tp3', clientName: '', clientTitle: '', clientCompany: '', videoUrl: null, thumbnailUrl: null, quote: '', rating: 5 },
  ]
  const mapped = published.map(t => ({
    id: t.id,
    clientName: t.author,
    clientTitle: t.title,
    clientCompany: t.company,
    videoUrl: t.videoUrl,
    thumbnailUrl: t.thumbnailUrl || t.photo,
    quote: t.quote,
    rating: t.rating,
  }))
  return [...mapped, ...placeholders].slice(0, 3)
})()

const SERVICES = [
  { titleKey: 'home.services.card1.title', bodyKey: 'home.services.card1.body', icon: BarChart2 },
  { titleKey: 'home.services.card2.title', bodyKey: 'home.services.card2.body', icon: Target },
  { titleKey: 'home.services.card3.title', bodyKey: 'home.services.card3.body', icon: Layers },
  { titleKey: 'home.services.card4.title', bodyKey: 'home.services.card4.body', icon: Palette },
  { titleKey: 'home.services.card5.title', bodyKey: 'home.services.card5.body', icon: FileText },
]

const WHY_POINTS = ['point1', 'point2', 'point3', 'point4', 'point5']

const PROCESS_STEPS = ['step1', 'step2', 'step3', 'step4', 'step5']

const INDUSTRY_CHIPS = [
  'medical', 'ecommerce', 'serviceBusinesses', 'multiBranch', 'realEstate', 'automotive',
]

const FAQ_ITEMS = [
  { id: 'faq1', questionKey: 'home.faq.item1.q', answerKey: 'home.faq.item1.a' },
  { id: 'faq2', questionKey: 'home.faq.item2.q', answerKey: 'home.faq.item2.a' },
  { id: 'faq3', questionKey: 'home.faq.item3.q', answerKey: 'home.faq.item3.a' },
  { id: 'faq4', questionKey: 'home.faq.item4.q', answerKey: 'home.faq.item4.a' },
  { id: 'faq5', questionKey: 'home.faq.item5.q', answerKey: 'home.faq.item5.a' },
  { id: 'faq6', questionKey: 'home.faq.item6.q', answerKey: 'home.faq.item6.a' },
  { id: 'faq7', questionKey: 'home.faq.item7.q', answerKey: 'home.faq.item7.a' },
]

function ScrollProgressAccent() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const { i18n } = useTranslation()
  const isRTL = i18n.language === 'ar'

  return (
    <motion.div
      aria-hidden="true"
      className={`fixed ${isRTL ? 'start-8' : 'end-8'} bottom-16 z-50 w-[2px] h-40 bg-white/10 hidden lg:block rounded-full overflow-hidden`}
    >
      <motion.div
        className="w-full origin-top bg-navara-orange/60"
        style={{
          scaleY: shouldReduceMotion ? 1 : scrollYProgress,
          height: '100%',
        }}
      />
    </motion.div>
  )
}

export default function Home() {
  const { t, i18n } = useTranslation()
  const shouldReduceMotion = useReducedMotion()
  const isRTL = i18n.language === 'ar'

  return (
    <PageWrapper>
      <ScrollProgressAccent />
      <Helmet>
        <title>{t('home.seo.title')}</title>
        <meta name="description" content={t('home.seo.description')} />
        <meta property="og:title" content={t('home.seo.title')} />
        <meta property="og:description" content={t('home.seo.description')} />
        <link rel="canonical" href="https://navara.com/" />
      </Helmet>

      {/* Section 1 — Hero */}
      <section
        className="bg-navara-blue min-h-screen flex items-center relative overflow-hidden"
        aria-label="Hero"
      >
        <VideoHero
          src="/brand/video-hero.mp4"
          poster="/brand/ab-figure.png"
          reduced={shouldReduceMotion}
        />

        <div className={`max-w-[1200px] mx-auto px-6 md:px-8 relative z-40 pt-32 pb-20 ${isRTL ? 'text-start' : 'text-center lg:text-start'}`}>
          <FadeUp delay={0}>
            <p className="font-sherika text-xs tracking-[0.2em] uppercase font-semibold text-navara-turquoise mb-4">
              {t('home.hero.eyebrow')}
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <span className="block w-8 h-px bg-navara-orange mb-4" aria-hidden="true" />
          </FadeUp>

          {(() => {
            // Split h1Line1 on {{word}} placeholder — handles different word
            // order per language (EN: "Structured {{word}}", AR: "{{word}} منظّم.")
            const [h1Before = '', h1After = ''] = t('home.hero.h1Line1').split('{{word}}')
            const toWords = (str) => str.trim() ? str.trim().split(' ') : []

            return shouldReduceMotion ? (
              <h1
                className="font-glancyr font-bold text-white mb-6"
                style={{ fontSize: 'clamp(2.8rem, 8vw, 6rem)', lineHeight: 1.05 }}
              >
                <span className="block">
                  {h1Before.trim() && <>{h1Before.trim()}&nbsp;</>}
                  <CyclingWord reduced />
                  {h1After.trim() && <>&nbsp;{h1After.trim()}</>}
                </span>
                <span className="block">{t('home.hero.h1Line2')}</span>
              </h1>
            ) : (
              <motion.h1
                className="font-glancyr font-bold text-white mb-6"
                style={{ fontSize: 'clamp(2.8rem, 8vw, 6rem)', lineHeight: 1.05 }}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                <span className="block">
                  {toWords(h1Before).map((w, i) => (
                    <motion.span key={i} variants={wordVariant} style={{ display: 'inline-block', marginInlineEnd: '0.25em' }}>
                      {w}
                    </motion.span>
                  ))}
                  <motion.span variants={wordVariant} style={{ display: 'inline-block' }}>
                    <CyclingWord reduced={false} />
                  </motion.span>
                  {toWords(h1After).map((w, i) => (
                    <motion.span key={i} variants={wordVariant} style={{ display: 'inline-block', marginInlineStart: '0.25em' }}>
                      {w}
                    </motion.span>
                  ))}
                </span>
                <span className="block">
                  {t('home.hero.h1Line2').split(' ').map((w, i) => (
                    <motion.span key={i} variants={wordVariant} style={{ display: 'inline-block', marginInlineEnd: '0.25em' }}>
                      {w}
                    </motion.span>
                  ))}
                </span>
              </motion.h1>
            )
          })()}

          <FadeUp delay={0.5}>
            <p className="font-sherika text-white/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {t('home.hero.sub')}
            </p>
          </FadeUp>
          <FadeUp delay={0.7}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <MagneticHover strength={0.3}>
                <Button variant="primary" calLink={CAL_LINK} spark>
                  {t('common.cta.bookCall')}
                </Button>
              </MagneticHover>
              <MagneticHover strength={0.25}>
                <Button variant="whatsapp" href={WHATSAPP_FULL_URL} external>
                  {t('common.cta.whatsapp')}
                </Button>
              </MagneticHover>
            </div>
          </FadeUp>
          <FadeUp delay={0.9}>
            <p className="font-sherika text-white/50 text-sm mt-8 max-w-xl mx-auto lg:mx-0">
              {t('home.hero.support')}
            </p>
          </FadeUp>
        </div>

        {/* Scroll indicator */}
        {!shouldReduceMotion && (
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 text-white/40"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <ChevronDown size={28} />
          </motion.div>
        )}
      </section>

      <SectionDivider variant="wave" fillColor="#ffffff" bgColor="#001192" />

      {/* Section 2 — Trust / Credibility Strip */}
      <Section variant="white" paddingY="py-12" id="trust">
        <FadeUp>
          <p className="font-sherika font-medium text-center text-gray-500 text-sm mb-6">
            {t('home.trust.heading')}
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {['focus', 'model', 'experience', 'delivery'].map((key) => (
              <span
                key={key}
                className="border border-navara-turquoise text-navara-dark font-sherika font-medium text-sm px-4 py-2 rounded-full"
              >
                {t(`home.trust.chips.${key}`)}
              </span>
            ))}
          </div>
          <LogosMarquee logos={LOGOS} />
        </FadeUp>
      </Section>

      {/* Section 3 — Who We Help */}
      <Section variant="light" id="who-we-help">
        <RevealText
          as="h2"
          className="font-glancyr font-semibold text-navara-blue text-center mb-4"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          {t('home.whoWeHelp.h2')}
        </RevealText>
        <FadeUp>
          <p className="font-sherika text-gray-600 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
            {t('home.whoWeHelp.body')}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {INDUSTRY_CHIPS.map((key, i) => (
              <motion.a
                key={key}
                href="/industries"
                className="border border-navara-blue text-navara-blue font-sherika font-medium text-sm px-5 py-2 rounded-full cursor-pointer hover:bg-navara-blue hover:text-white transition-all duration-200"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                {t(`industries_chips.${key}`)}
              </motion.a>
            ))}
          </div>
        </FadeUp>
      </Section>

      {/* Section 4 — Services Snapshot */}
      <Section
        variant="light"
        id="services-snapshot"
        backdrop={<PhotoBackdrop src="/brand/ab-texture.png" opacity={0.08} />}
      >
        <RevealText
          as="h2"
          className="font-glancyr font-semibold text-navara-blue text-center mb-2"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          {t('home.services.h2')}
        </RevealText>
        <FadeUp>
          <p className="font-sherika text-gray-500 text-center max-w-2xl mx-auto mb-12">
            {t('home.services.subheading')}
          </p>
        </FadeUp>
        <ServicesSlider services={SERVICES} />
        <FadeUp>
          <div className="text-center">
            <MagneticHover strength={0.3}>
              <a
                href="/services"
                className="inline-flex items-center gap-2 font-glancyr font-semibold text-navara-blue border-2 border-navara-blue px-8 py-3 rounded-md hover:bg-navara-blue hover:text-white transition-all duration-300"
              >
                {t('home.services.cta')}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </MagneticHover>
          </div>
        </FadeUp>
      </Section>

      {/* Section 5 — Why Navara */}
      <Section variant="blue" id="why-navara">
        <RevealText
          as="h2"
          className="font-glancyr font-semibold text-white text-center mb-12"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          {t('home.whyNavara.h2')}
        </RevealText>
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
                <p className="font-sherika text-white/70">
                  {t(`home.whyNavara.${key}.body`)}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <SectionDivider variant="slant" fillColor="#0C0F0A" bgColor="#001192" />

      {/* Section 5b — Stats Bar */}
      <section className="bg-navara-dark py-20 relative overflow-hidden" aria-label="Statistics">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8 relative isolate">
          <LineShadeWrapper variant="horizontal" color="#FB6107" direction="down" density="normal" />
          <RevealText
            as="h2"
            className="font-glancyr font-bold text-white text-center mb-14"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            {t('home.stats.heading')}
          </RevealText>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-0 lg:divide-x lg:divide-white/10">
            {[
              { key: 'stat1', suffix: '+' },
              { key: 'stat2', suffix: '' },
              { key: 'stat3', suffix: '+' },
              { key: 'stat4', suffix: '%' },
            ].map(({ key, suffix }, i) => (
              <FadeUp key={key} delay={i * 0.12}>
                <div className="text-center px-4 py-4">
                  <div className="border-s-2 border-navara-orange ps-4">
                    <CountUp
                      numericValue={Number(t(`home.stats.${key}.numericValue`))}
                      suffix={suffix}
                      duration={2.5}
                      className="font-glancyr font-bold text-navara-orange"
                      style={{ fontSize: 'clamp(3rem, 7vw, 5rem)' }}
                    />
                    <p className="font-sherika text-white/60 text-sm mt-3 uppercase tracking-wider">{t(`home.stats.${key}.label`)}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="curve" fillColor="#F9FAFB" bgColor="#0C0F0A" />

      {/* Section 6 — How We Work Summary */}
      <Section variant="light" id="how-we-work-summary">
        <RevealText
          as="h2"
          className="font-glancyr font-semibold text-navara-blue text-center mb-12"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          {t('home.howWeWorkSummary.h2')}
        </RevealText>
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-10 relative">
          {PROCESS_STEPS.map((key, i) => (
            <ProcessStep
              key={key}
              number={t(`home.howWeWorkSummary.${key}.number`)}
              titleKey={`home.howWeWorkSummary.${key}.title`}
              bodyKey={`home.howWeWorkSummary.${key}.body`}
              isLast={i === PROCESS_STEPS.length - 1}
              animationDelay={i * 0.15}
            />
          ))}
        </div>
        <FadeUp>
          <div className="text-center">
            <MagneticHover strength={0.3}>
              <a
                href="/how-we-work"
                className="inline-flex items-center gap-2 font-glancyr font-semibold text-navara-blue hover:text-navara-turquoise transition-colors"
              >
                {t('home.howWeWorkSummary.cta')}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </MagneticHover>
          </div>
        </FadeUp>
      </Section>

      {/* Section 7 — Proof / Case Studies */}
      <Section variant="white" id="case-studies">
        <RevealText
          as="h2"
          className="font-glancyr font-semibold text-navara-blue text-center mb-4"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          {t('home.proof.h2')}
        </RevealText>
        <FadeUp>
          <p className="font-sherika text-gray-500 text-center max-w-2xl mx-auto mb-12">
            {t('home.proof.intro')}
          </p>
        </FadeUp>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {HOME_CASE_STUDIES.map((cs, i) => (
            <CaseStudyCard
              key={cs.id}
              clientName={cs.clientName || cs.client || ''}
              industry={cs.industry || ''}
              challenge={cs.challenge || ''}
              outcome={cs.outcome || ''}
              imageUrl={cs.imageUrl || cs.coverImage || null}
              accentColor={cs.accentColor || '#FB6107'}
              animationDelay={i * 0.1}
            />
          ))}
        </div>
        <FadeUp>
          <div className="text-center">
            <MagneticHover strength={0.3}>
              <a
                href="/services"
                className="inline-flex items-center gap-2 font-glancyr font-semibold text-navara-blue border-2 border-navara-blue px-8 py-3 rounded-md hover:bg-navara-blue hover:text-white transition-all duration-300"
              >
                {t('home.proof.cta')}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </MagneticHover>
          </div>
        </FadeUp>
      </Section>

      {/* Section 8 — Testimonials */}
      <Section variant="light" id="testimonials">
        <RevealText
          as="h2"
          className="font-glancyr font-semibold text-navara-blue text-center mb-12"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          {t('home.testimonials.h2')}
        </RevealText>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {HOME_TESTIMONIALS.map((tm, i) => (
            <VideoTestimonialCard
              key={tm.id}
              clientName={tm.clientName}
              clientTitle={tm.clientTitle}
              clientCompany={tm.clientCompany}
              videoUrl={tm.videoUrl}
              thumbnailUrl={tm.thumbnailUrl}
              quote={tm.quote}
              rating={tm.rating}
              animationDelay={i * 0.1}
            />
          ))}
        </div>
      </Section>

      {/* Section 9 — FAQ */}
      <Section variant="white" id="faq">
        <RevealText
          as="h2"
          className="font-glancyr font-semibold text-navara-blue text-center mb-10"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          {t('home.faq.h2')}
        </RevealText>
        <div className="max-w-3xl mx-auto">
          <FAQAccordion items={FAQ_ITEMS} />
        </div>
      </Section>

      {/* Section 10 — Final CTA */}
      <CTABanner
        headingKey="home.cta.h2"
        bodyKey="home.cta.body"
        backgroundImage="/brand/poster-arch.png"
      />
    </PageWrapper>
  )
}
