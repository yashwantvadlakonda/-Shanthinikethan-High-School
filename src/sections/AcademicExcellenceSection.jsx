import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import EditorialHeading from '../components/EditorialHeading'
import RevealImage from '../components/RevealImage'

export default function AcademicExcellenceSection() {
  const { pick } = useLanguage()
  const subjects = TRANSLATIONS.academics.subjects

  return (
    <section className="py-20 sm:py-28 bg-[#102B50] text-[#FAFAF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Manifesto & Image Diptych */}
          <div className="lg:col-span-6 space-y-8">
            <EditorialHeading
              dark
              eyebrow={pick(TRANSLATIONS.academics.eyebrow)}
              title={pick(TRANSLATIONS.academics.heading)}
              subtitle={pick(TRANSLATIONS.academics.lead)}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <RevealImage
                src="/images/facility-library.jpg"
                alt="Illustrative school library reading environment placeholder"
                aspectClass="aspect-[4/5]"
                className="rounded-sm border border-[#FAFAF7]/10"
              />
              <div className="sm:pt-10">
                <RevealImage
                  src="/images/facility-science-lab.jpg"
                  alt="Illustrative science laboratory experiment placeholder"
                  aspectClass="aspect-[4/5]"
                  className="rounded-sm border border-[#FAFAF7]/10"
                />
              </div>
            </div>
          </div>

          {/* Right: Methodology, Environment & Subject Ledger */}
          <div className="lg:col-span-6 lg:pt-4 space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-8 border-b border-[#FAFAF7]/15">
              <div>
                <h3 className="font-editorial text-xl text-[#E7B64A] mb-2">
                  {pick(TRANSLATIONS.academics.approachTitle)}
                </h3>
                <p className="text-sm text-[#FAFAF7]/80 leading-relaxed">
                  {pick(TRANSLATIONS.academics.approachDesc)}
                </p>
              </div>
              <div>
                <h3 className="font-editorial text-xl text-[#E7B64A] mb-2">
                  {pick(TRANSLATIONS.academics.envTitle)}
                </h3>
                <p className="text-sm text-[#FAFAF7]/80 leading-relaxed">
                  {pick(TRANSLATIONS.academics.envDesc)}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-[#E7B64A] mb-4">
                {pick(TRANSLATIONS.academics.subjectsLabel)}
              </p>

              <div className="divide-y divide-[#FAFAF7]/12">
                {subjects.map((sub, idx) => (
                  <div
                    key={idx}
                    className="group py-5 flex items-start gap-5 transition-colors"
                  >
                    <span className="font-editorial text-lg text-[#E7B64A]/80 pt-0.5">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="font-editorial text-xl text-[#FFFFFF] group-hover:text-[#E7B64A] transition-colors">
                        {pick(sub.title)}
                      </h4>
                      <p className="mt-1.5 text-sm text-[#FAFAF7]/75 leading-relaxed">
                        {pick(sub.desc)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Link
                to="/academics"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#E7B64A]/55 text-[#E7B64A] text-sm font-medium hover:bg-[#E7B64A] hover:text-[#102B50] transition-colors"
              >
                <span>{pick(TRANSLATIONS.academics.exploreLink)}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
