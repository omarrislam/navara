import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { useForm } from 'react-hook-form'
import { Mail, MessageCircle, MapPin, Clock } from 'lucide-react'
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

const FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID || 'xyzabcde'
const FORMSPREE_URL = `https://formspree.io/f/${FORM_ID}`

const MARKET_OPTIONS = ['egypt', 'ksa', 'both', 'other']
const INDUSTRY_OPTIONS = ['healthcare', 'ecommerce', 'servicesBusiness', 'realEstate', 'automotive', 'retail', 'multiBranch', 'other']
const GOAL_OPTIONS = ['brandPresence', 'leadGeneration', 'integratedGrowth', 'creativeExecution', 'notSure']
const SERVICES_OPTIONS = ['brandPresence', 'performanceMarketing', 'integratedGrowth', 'creativeProduction', 'seo', 'other']
const BUDGET_OPTIONS = ['under1k', '1kTo3k', '3kTo6k', '6kPlus', 'preferNot']

export default function Contact() {
  const { t } = useTranslation()
  const [submitStatus, setSubmitStatus] = useState('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    setSubmitStatus('submitting')
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setSubmitStatus('success')
      } else {
        setSubmitStatus('error')
      }
    } catch {
      setSubmitStatus('error')
    }
  }

  return (
    <PageWrapper>
      <Helmet>
        <title>{t('contact.seo.title')}</title>
        <meta name="description" content={t('contact.seo.description')} />
        <meta property="og:title" content={t('contact.seo.title')} />
        <meta property="og:description" content={t('contact.seo.description')} />
        <link rel="canonical" href="https://navara.com/contact" />
      </Helmet>

      {/* Section 1 — Hero */}
      <Section
        variant="gradient"
        paddingY="pt-44 pb-24"
        backdrop={<PhotoBackdrop src="/brand/poster-arch.png" opacity={0.20} />}
      >
        <FadeUp>
          <h1
            className="font-glancyr font-bold text-center mb-4"
            style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)' }}
          >
            {t('contact.hero.h1')}
          </h1>
          <p className="font-sherika text-white/80 text-lg text-center max-w-2xl mx-auto mb-8 leading-relaxed">
            {t('contact.hero.body')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" calLink={CAL_LINK} spark>
              {t('common.cta.bookCall')}
            </Button>
            <Button variant="whatsapp" href={WHATSAPP_FULL_URL} external>
              {t('common.cta.whatsapp')}
            </Button>
          </div>
        </FadeUp>
      </Section>

      {/* Section 2 — Contact Split Layout */}
      <Section variant="light">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left — Contact Info */}
          <FadeUp>
            <h2
              className="font-glancyr font-semibold text-navara-blue mb-3"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              {t('contact.info.h2')}
            </h2>
            <p className="font-sherika text-gray-600 mb-8 leading-relaxed">
              {t('contact.info.body')}
            </p>

            <div className="space-y-4 mb-8">
              {/* Email */}
              <div className="bg-white rounded-lg p-4 border-s-4 border-navara-turquoise flex items-start gap-3">
                <Mail size={18} className="text-navara-turquoise mt-1 flex-shrink-0" aria-hidden="true" />
                <div>
                  <a href={`mailto:${t('contact.info.email1')}`} className="font-sherika text-sm text-navara-blue hover:text-navara-turquoise block">
                    {t('contact.info.email1')}
                  </a>
                  <a href={`mailto:${t('contact.info.email2')}`} className="font-sherika text-sm text-gray-500 hover:text-navara-turquoise block">
                    {t('contact.info.email2')}
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="bg-white rounded-lg p-4 border-s-4 border-navara-turquoise flex items-center gap-3">
                <MessageCircle size={18} className="text-navara-turquoise flex-shrink-0" aria-hidden="true" />
                <a
                  href={WHATSAPP_FULL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sherika text-sm text-navara-blue hover:text-navara-turquoise font-medium"
                >
                  {t('contact.info.whatsapp')}
                </a>
              </div>

              {/* Office */}
              <div className="bg-white rounded-lg p-4 border-s-4 border-navara-turquoise flex items-center gap-3">
                <MapPin size={18} className="text-navara-turquoise flex-shrink-0" aria-hidden="true" />
                <span className="font-sherika text-sm text-gray-600">{t('contact.info.office')}</span>
              </div>

              {/* Hours */}
              <div className="bg-white rounded-lg p-4 border-s-4 border-navara-turquoise flex items-center gap-3">
                <Clock size={18} className="text-navara-turquoise flex-shrink-0" aria-hidden="true" />
                <span className="font-sherika text-sm text-gray-600">{t('contact.info.hours')}</span>
              </div>
            </div>

            <p className="font-sherika text-sm text-gray-400 italic mb-6">
              {t('contact.info.expectation')}
            </p>
          </FadeUp>

          {/* Right — Contact Form */}
          <FadeUp delay={0.1}>
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="font-glancyr font-semibold text-navara-blue mb-6 text-xl">
                {t('contact.form.title')}
              </h3>

              {submitStatus === 'success' ? (
                <div role="status" aria-live="polite" className="text-center py-8">
                  <p className="font-sherika text-navara-blue font-medium text-lg">
                    {t('contact.success')}
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  aria-label={t('contact.form.title')}
                  noValidate
                >
                  {/* Error banner */}
                  {submitStatus === 'error' && (
                    <div role="alert" aria-live="polite" className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                      <p className="font-sherika text-sm text-red-600">{t('contact.error')}</p>
                    </div>
                  )}

                  <div className="space-y-4">
                    {/* Full Name */}
                    <div>
                      <label htmlFor="fullName" className="block font-sherika text-sm font-medium text-gray-700 mb-1">
                        {t('contact.form.fullName')} *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder={t('contact.form.fullNamePlaceholder')}
                        className={`w-full border rounded-md px-4 py-3 font-sherika text-sm focus:outline-none focus:border-navara-turquoise focus:ring-1 focus:ring-navara-turquoise transition-colors ${errors.fullName ? 'border-red-400' : 'border-gray-200'}`}
                        {...register('fullName', { required: t('contact.validation.fullNameRequired') })}
                      />
                      {errors.fullName && (
                        <p role="alert" className="font-sherika text-xs text-red-500 mt-1">{errors.fullName.message}</p>
                      )}
                    </div>

                    {/* Business Name */}
                    <div>
                      <label htmlFor="businessName" className="block font-sherika text-sm font-medium text-gray-700 mb-1">
                        {t('contact.form.businessName')} *
                      </label>
                      <input
                        id="businessName"
                        type="text"
                        placeholder={t('contact.form.businessNamePlaceholder')}
                        className={`w-full border rounded-md px-4 py-3 font-sherika text-sm focus:outline-none focus:border-navara-turquoise focus:ring-1 focus:ring-navara-turquoise transition-colors ${errors.businessName ? 'border-red-400' : 'border-gray-200'}`}
                        {...register('businessName', { required: t('contact.validation.businessNameRequired') })}
                      />
                      {errors.businessName && (
                        <p role="alert" className="font-sherika text-xs text-red-500 mt-1">{errors.businessName.message}</p>
                      )}
                    </div>

                    {/* Market */}
                    <div>
                      <label htmlFor="market" className="block font-sherika text-sm font-medium text-gray-700 mb-1">
                        {t('contact.form.market')} *
                      </label>
                      <select
                        id="market"
                        className={`w-full border rounded-md px-4 py-3 font-sherika text-sm focus:outline-none focus:border-navara-turquoise focus:ring-1 focus:ring-navara-turquoise transition-colors bg-white ${errors.market ? 'border-red-400' : 'border-gray-200'}`}
                        {...register('market', { required: t('contact.validation.marketRequired') })}
                      >
                        <option value="">{t('contact.form.marketPlaceholder')}</option>
                        {MARKET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{t(`contact.form.marketOptions.${opt}`)}</option>
                        ))}
                      </select>
                      {errors.market && (
                        <p role="alert" className="font-sherika text-xs text-red-500 mt-1">{errors.market.message}</p>
                      )}
                    </div>

                    {/* Industry (optional) */}
                    <div>
                      <label htmlFor="industry" className="block font-sherika text-sm font-medium text-gray-700 mb-1">
                        {t('contact.form.industry')}
                      </label>
                      <select
                        id="industry"
                        className="w-full border border-gray-200 rounded-md px-4 py-3 font-sherika text-sm focus:outline-none focus:border-navara-turquoise focus:ring-1 focus:ring-navara-turquoise transition-colors bg-white"
                        {...register('industry')}
                      >
                        <option value="">{t('contact.form.industryPlaceholder')}</option>
                        {INDUSTRY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{t(`contact.form.industryOptions.${opt}`)}</option>
                        ))}
                      </select>
                    </div>

                    {/* Primary Goal (optional) */}
                    <div>
                      <label htmlFor="primaryGoal" className="block font-sherika text-sm font-medium text-gray-700 mb-1">
                        {t('contact.form.primaryGoal')}
                      </label>
                      <select
                        id="primaryGoal"
                        className="w-full border border-gray-200 rounded-md px-4 py-3 font-sherika text-sm focus:outline-none focus:border-navara-turquoise focus:ring-1 focus:ring-navara-turquoise transition-colors bg-white"
                        {...register('primaryGoal')}
                      >
                        <option value="">{t('contact.form.primaryGoalPlaceholder')}</option>
                        {GOAL_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{t(`contact.form.primaryGoalOptions.${opt}`)}</option>
                        ))}
                      </select>
                    </div>

                    {/* Services of Interest (multi-checkbox) */}
                    <div>
                      <fieldset>
                        <legend className="block font-sherika text-sm font-medium text-gray-700 mb-2">
                          {t('contact.form.servicesOfInterest')}
                        </legend>
                        <div className="grid grid-cols-2 gap-2">
                          {SERVICES_OPTIONS.map((opt) => (
                            <label key={opt} className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                value={opt}
                                className="accent-navara-turquoise w-4 h-4"
                                {...register('servicesOfInterest')}
                              />
                              <span className="font-sherika text-sm text-gray-600">
                                {t(`contact.form.servicesOptions.${opt}`)}
                              </span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                    </div>

                    {/* Budget Range (optional) */}
                    <div>
                      <label htmlFor="budgetRange" className="block font-sherika text-sm font-medium text-gray-700 mb-1">
                        {t('contact.form.budgetRange')}
                      </label>
                      <select
                        id="budgetRange"
                        className="w-full border border-gray-200 rounded-md px-4 py-3 font-sherika text-sm focus:outline-none focus:border-navara-turquoise focus:ring-1 focus:ring-navara-turquoise transition-colors bg-white"
                        {...register('budgetRange')}
                      >
                        <option value="">{t('contact.form.budgetPlaceholder')}</option>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{t(`contact.form.budgetOptions.${opt}`)}</option>
                        ))}
                      </select>
                    </div>

                    {/* WhatsApp Number */}
                    <div>
                      <label htmlFor="whatsappNumber" className="block font-sherika text-sm font-medium text-gray-700 mb-1">
                        {t('contact.form.whatsapp')} *
                      </label>
                      <input
                        id="whatsappNumber"
                        type="tel"
                        placeholder={t('contact.form.whatsappPlaceholder')}
                        className={`w-full border rounded-md px-4 py-3 font-sherika text-sm focus:outline-none focus:border-navara-turquoise focus:ring-1 focus:ring-navara-turquoise transition-colors ${errors.whatsappNumber ? 'border-red-400' : 'border-gray-200'}`}
                        {...register('whatsappNumber', { required: t('contact.validation.whatsappRequired') })}
                      />
                      {errors.whatsappNumber && (
                        <p role="alert" className="font-sherika text-xs text-red-500 mt-1">{errors.whatsappNumber.message}</p>
                      )}
                    </div>

                    {/* Email (optional) */}
                    <div>
                      <label htmlFor="email" className="block font-sherika text-sm font-medium text-gray-700 mb-1">
                        {t('contact.form.email')}
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder={t('contact.form.emailPlaceholder')}
                        className={`w-full border rounded-md px-4 py-3 font-sherika text-sm focus:outline-none focus:border-navara-turquoise focus:ring-1 focus:ring-navara-turquoise transition-colors ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
                        {...register('email', {
                          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: t('contact.validation.emailInvalid') },
                        })}
                      />
                      {errors.email && (
                        <p role="alert" className="font-sherika text-xs text-red-500 mt-1">{errors.email.message}</p>
                      )}
                    </div>

                    {/* Brief Note (optional) */}
                    <div>
                      <label htmlFor="briefNote" className="block font-sherika text-sm font-medium text-gray-700 mb-1">
                        {t('contact.form.briefNote')}
                      </label>
                      <textarea
                        id="briefNote"
                        rows={4}
                        placeholder={t('contact.form.briefNotePlaceholder')}
                        className="w-full border border-gray-200 rounded-md px-4 py-3 font-sherika text-sm focus:outline-none focus:border-navara-turquoise focus:ring-1 focus:ring-navara-turquoise transition-colors resize-none"
                        {...register('briefNote', { maxLength: 1000 })}
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={submitStatus === 'submitting'}
                      className="w-full bg-navara-orange text-white font-glancyr font-semibold py-4 rounded-md hover:bg-[#E55506] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitStatus === 'submitting' ? t('contact.form.submitting') : t('contact.form.submit')}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </FadeUp>
        </div>
      </Section>
    </PageWrapper>
  )
}
