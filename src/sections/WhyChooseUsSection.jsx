import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import EditorialHeading from '../components/EditorialHeading'

gsap.registerPlugin(ScrollTrigger)

export default function WhyChooseUsSection() {
  const { pick } = useLanguage()
  const pillars = TRANSLATIONS.whyChoose.pillars
  const [activeIndex, setActiveIndex] = useState(0)
  const imageWrapRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !imageWrapRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageWrapRef.current,
        { y: 24 },
        {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] border-y border-[#102B50]/8 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Anchor + Subtle Parallax Image */}
          <div className="lg:col-span-5 space-y-8">
            <EditorialHeading
              eyebrow={pick(TRANSLATIONS.whyChoose.eyebrow)}
              title={pick(TRANSLATIONS.whyChoose.heading)}
            />

            <div ref={imageWrapRef} className="relative overflow-hidden rounded-sm shadow-[0_20px_50px_rgba(16,43,80,0.1)]">
              <img
                src="/images/facility-computer-lab.jpg"
                alt="Illustrative computer lab and guided learning placeholder"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-4 bg-[#FAFAF7] border-t border-[#102B50]/10">
                <p className="font-editorial italic text-base text-[#102B50]">
                  “{pick(pillars[activeIndex].title)}”
                </p>
                <p className="mt-1 text-xs text-[#102B50]/65">
                  {pick(pillars[activeIndex].desc)}
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Pillar Ledger */}
          <div className="lg:col-span-7 divide-y divide-[#102B50]/12 border-t border-b border-[#102B50]/12">
            {pillars.map((pillar, idx) => {
              const isActive = activeIndex === idx
              return (
                <button
                  key={pillar.num}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full min-h-[48px] text-left py-5 sm:py-7 px-2.5 sm:px-5 transition-colors duration-300 cursor-pointer flex items-start gap-3.5 sm:gap-7 ${
                    isActive ? 'bg-[#FAFAF7]' : 'bg-transparent hover:bg-[#FAFAF7]/60'
                  }`}
                >
                  <span
                    className={`font-editorial text-2xl sm:text-3xl font-semibold transition-colors ${
                      isActive ? 'text-[#E7B64A]' : 'text-[#102B50]/25'
                    }`}
                  >
                    {pillar.num}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#102B50]">
                        {pick(pillar.title)}
                      </h3>
                      <span
                        className={`h-2 w-2 rounded-full transition-all ${
                          isActive ? 'bg-[#E7B64A] scale-125' : 'bg-[#102B50]/15'
                        }`}
                      />
                    </div>
                    <p className="mt-2 text-sm sm:text-[15px] text-[#102B50]/75 leading-relaxed">
                      {pick(pillar.desc)}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
