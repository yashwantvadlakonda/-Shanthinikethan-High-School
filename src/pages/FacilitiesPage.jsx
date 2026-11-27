import { Check } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import { FACILITIES_DATA } from '../data/facilitiesData'
import PageTransition from '../components/PageTransition'
import SubpageHero from '../components/SubpageHero'
import RevealImage from '../components/RevealImage'
import AdmissionsCtaSection from '../sections/AdmissionsCtaSection'

export default function FacilitiesPage() {
  const { lang, pick } = useLanguage()

  return (
    <PageTransition>
      <SubpageHero
        eyebrow={pick(TRANSLATIONS.facilities.eyebrow)}
        title={pick({
          en: 'Learning spaces crafted for focus, curiosity, and physical vitality.',
          te: 'ఏకాగ్రత, జిజ్ఞాస మరియు శారీరక వికాసానికి అనువైన పాఠశాల వసతులు.',
        })}
        subtitle={pick(TRANSLATIONS.facilities.subnote)}
        image="/images/facility-science-lab.jpg"
        imageAlt="Illustrative science lab placeholder"
      />

      <section className="py-20 sm:py-24 bg-[#FAFAF7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-20 sm:space-y-24">
          {FACILITIES_DATA.map((facility, idx) => {
            const isEven = idx % 2 === 0
            return (
              <article
                key={facility.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <RevealImage
                    src={facility.image}
                    alt={pick(facility.title)}
                    aspectClass="aspect-[4/3]"
                    className="rounded-sm shadow-[0_20px_50px_rgba(16,43,80,0.1)]"
                    badge={lang === 'te' ? 'నమూనా చిత్రం' : 'Placeholder Photo'}
                  />
                </div>

                <div className={`lg:col-span-6 space-y-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="inline-flex items-center gap-2.5">
                    <span className="font-editorial text-lg text-[#E7B64A] font-semibold">
                      0{idx + 1}
                    </span>
                    <span className="h-[1px] w-6 bg-[#E7B64A]" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1D4E89]">
                      {pick(facility.tag)}
                    </span>
                  </div>

                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#102B50]">
                    {pick(facility.title)}
                  </h2>

                  <p className="text-base text-[#102B50]/80 leading-relaxed">
                    {pick(facility.summary)}
                  </p>

                  <ul className="space-y-2.5 pt-2">
                    {pick(facility.highlights).map((point, pIdx) => (
                      <li key={pIdx} className="flex items-center gap-2.5 text-sm text-[#102B50]/85">
                        <span className="w-5 h-5 rounded-full bg-[#E7B64A]/25 text-[#102B50] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="pt-2 text-xs font-medium text-[#1D4E89] border-t border-[#102B50]/10">
                    {pick(facility.placeholderNote)}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <AdmissionsCtaSection />
    </PageTransition>
  )
}
