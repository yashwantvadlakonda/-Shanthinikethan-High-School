import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { LottieLight as Lottie } from 'lottie-react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import { SCHOOL_INFO } from '../data/schoolInfo'
import { SCROLL_INDICATOR_LOTTIE } from '../data/lottieScroll'

export default function HeroSection() {
  const { lang, pick } = useLanguage()
  const bgRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !bgRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.09 },
        { scale: 1.0, duration: 2.6, ease: 'power2.out' }
      )
    })
    return () => ctx.revert()
  }, [])

  const scrollToWelcome = () => {
    const el = document.getElementById('welcome')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-[92vh] lg:min-h-screen flex items-end pb-14 sm:pb-20 pt-28 bg-[#102B50] text-[#FAFAF7] overflow-hidden">
      {/* Cinematic Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src="/images/hero-campus.jpg"
          alt="Illustrative sunlit Indian high school courtyard placeholder"
          className="w-full h-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102B50] via-[#102B50]/60 to-[#102B50]/38" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102B50]/82 via-[#102B50]/35 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-10">
          <div className="lg:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-3 mb-5"
            >
              <span className="h-[1px] w-9 bg-[#E7B64A]" />
              <span className="text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-[0.24em] text-[#E7B64A]">
                {pick(TRANSLATIONS.hero.tagline)}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-[2.15rem] sm:text-5xl md:text-6xl lg:text-[4.65rem] font-semibold text-[#FFFFFF] leading-[1.16] sm:leading-[1.06] tracking-tight"
            >
              <span className="block">{pick(TRANSLATIONS.hero.headingLine1)}</span>
              <span className="block text-[#E7B64A] italic font-normal mt-1.5 sm:mt-1">
                {pick(TRANSLATIONS.hero.headingLine2)}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-5 sm:mt-6 text-[15px] sm:text-lg text-[#FAFAF7]/88 max-w-2xl leading-relaxed"
            >
              {pick(TRANSLATIONS.hero.intro)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48 }}
              className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4"
            >
              <button
                type="button"
                onClick={scrollToWelcome}
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 rounded-full bg-[#E7B64A] text-[#102B50] font-semibold text-sm tracking-wide hover:bg-[#f2c662] transition-all shadow-[0_10px_28px_rgba(0,0,0,0.22)] cursor-pointer"
              >
                <span>{pick(TRANSLATIONS.hero.exploreBtn)}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/admissions"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-full border border-[#FAFAF7]/40 bg-[#102B50]/45 backdrop-blur-sm text-[#FFFFFF] font-medium text-sm hover:border-[#E7B64A] hover:text-[#E7B64A] transition-colors"
              >
                <span>{pick(TRANSLATIONS.hero.admissionBtn)}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Scroll indicator + Placeholder notice */}
          <div className="lg:col-span-3 flex flex-col-reverse sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={scrollToWelcome}
              aria-label={pick(TRANSLATIONS.hero.scrollHint)}
              className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#FAFAF7]/75 hover:text-[#E7B64A] transition-colors cursor-pointer"
            >
              <span className="hidden sm:inline">{pick(TRANSLATIONS.hero.scrollHint)}</span>
              <div className="w-7 h-11">
                <Lottie src={SCROLL_INDICATOR_LOTTIE} className="w-full h-full" loop autoplay />
              </div>
            </button>

            <p className="text-[11px] text-[#FAFAF7]/55 lg:text-right max-w-[210px] leading-snug">
              {lang === 'te' ? SCHOOL_INFO.photoDisclaimerTe : SCHOOL_INFO.photoDisclaimerEn}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
