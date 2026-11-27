import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Phone } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import { SCHOOL_INFO } from '../data/schoolInfo'

export default function AdmissionsCtaSection() {
  const { pick } = useLanguage()

  return (
    <section className="relative py-24 sm:py-32 bg-[#102B50] text-[#FAFAF7] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/hero-campus.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102B50] via-[#102B50]/90 to-[#1D4E89]/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-[1px] w-8 bg-[#E7B64A]" />
            <span className="text-xs font-sans font-semibold uppercase tracking-[0.22em] text-[#E7B64A]">
              {pick(TRANSLATIONS.cta.eyebrow)}
            </span>
            <span className="h-[1px] w-8 bg-[#E7B64A]" />
          </div>

          <h2 className="font-editorial text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold text-[#FFFFFF] leading-[1.1] max-w-4xl mx-auto">
            {pick(TRANSLATIONS.cta.heading)}
          </h2>

          <p className="mt-6 text-base sm:text-lg text-[#FAFAF7]/82 max-w-2xl mx-auto leading-relaxed">
            {pick(TRANSLATIONS.cta.body)}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
            <Link
              to="/admissions"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-full bg-[#E7B64A] text-[#102B50] font-semibold text-sm hover:bg-[#f2c662] transition-colors shadow-lg"
            >
              <span>{pick(TRANSLATIONS.cta.primaryBtn)}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <a
              href={SCHOOL_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-full border border-[#FAFAF7]/35 text-[#FFFFFF] font-medium text-sm hover:border-[#E7B64A] hover:text-[#E7B64A] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E7B64A]" />
              <span>{pick(TRANSLATIONS.cta.secondaryBtn)}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
