import { Link } from 'react-router-dom'
import * as CountUpPkg from 'react-countup'
import { ArrowRight } from 'lucide-react'

const CountUp = CountUpPkg.default?.default || CountUpPkg.default || CountUpPkg
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import { SCHOOL_INFO } from '../data/schoolInfo'
import EditorialHeading from '../components/EditorialHeading'
import RevealImage from '../components/RevealImage'

export default function WelcomeSection() {
  const { lang, pick } = useLanguage()

  const verifiedFrameworkMetrics = [
    {
      value: 6,
      label: { en: 'Campus Zones Featured', te: 'ప్రాంగణ విభాగాలు' },
    },
    {
      value: 5,
      label: { en: 'Educational Pillars', te: 'విద్యా స్తంభాలు' },
    },
    {
      value: 2,
      label: { en: 'Portal Languages (EN / తె)', te: 'ద్విభాషా పోర్టల్' },
    },
  ]

  return (
    <section id="welcome" className="py-20 sm:py-28 bg-[#FAFAF7] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Text */}
          <div className="lg:col-span-6 space-y-6">
            <EditorialHeading
              eyebrow={pick(TRANSLATIONS.welcome.eyebrow)}
              title={pick(TRANSLATIONS.welcome.heading)}
            />

            <div className="space-y-4 text-base text-[#102B50]/80 leading-relaxed pt-1">
              <p>{pick(TRANSLATIONS.welcome.p1)}</p>
              <p>{pick(TRANSLATIONS.welcome.p2)}</p>
            </div>

            {/* Verified structural count-up strip */}
            <div className="pt-5 pb-3 border-y border-[#102B50]/12 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {verifiedFrameworkMetrics.map((m, i) => (
                <div key={i} className="flex sm:block items-baseline justify-between gap-3">
                  <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#102B50]">
                    <CountUp end={m.value} duration={1.6} enableScrollSpy scrollSpyOnce />
                  </div>
                  <p className="mt-0 sm:mt-1 text-xs text-[#102B50]/68 leading-snug">
                    {pick(m.label)}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 min-h-[44px] text-sm font-semibold text-[#1D4E89] hover:text-[#102B50] transition-colors"
              >
                <span className="border-b border-[#E7B64A] pb-0.5">
                  {pick(TRANSLATIONS.welcome.learnMore)}
                </span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Split Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative pl-4 sm:pl-8 pb-6 sm:pb-8">
              <div
                aria-hidden="true"
                className="absolute left-0 bottom-0 w-3/4 h-3/4 border border-[#E7B64A]/55 rounded-sm pointer-events-none"
              />
              <RevealImage
                src="/images/welcome-classroom.jpg"
                alt="Illustrative sunlit classroom teaching session placeholder"
                aspectClass="aspect-[4/3]"
                className="rounded-sm shadow-[0_24px_60px_rgba(16,43,80,0.12)]"
                badge={lang === 'te' ? 'నమూనా చిత్రం' : 'Placeholder Photo'}
              />
              <div className="mt-3 flex items-center justify-between text-xs text-[#102B50]/60">
                <span>{SCHOOL_INFO.nameEn} · {SCHOOL_INFO.locationEn}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
