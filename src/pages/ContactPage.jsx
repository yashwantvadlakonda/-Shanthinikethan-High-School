import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { SCHOOL_INFO } from '../data/schoolInfo'
import { TRANSLATIONS } from '../data/translations'
import PageTransition from '../components/PageTransition'
import SubpageHero from '../components/SubpageHero'
import ContactForm from '../components/ContactForm'

export default function ContactPage() {
  const { lang, pick } = useLanguage()

  return (
    <PageTransition>
      <SubpageHero
        eyebrow={pick(TRANSLATIONS.contact.eyebrow)}
        title={pick(TRANSLATIONS.contact.heading)}
        subtitle={pick({
          en: `${SCHOOL_INFO.nameEn} · ${SCHOOL_INFO.addressLine}`,
          te: `${SCHOOL_INFO.nameTe} · ${SCHOOL_INFO.addressLine}`,
        })}
        image="/images/hero-campus.jpg"
        imageAlt="Illustrative campus entrance placeholder"
      />

      <section className="py-18 sm:py-24 bg-[#FAFAF7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 sm:p-8 bg-[#FFFFFF] border border-[#102B50]/10 rounded-sm space-y-6 shadow-xs">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#E7B64A] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#102B50]/55">
                      {pick(TRANSLATIONS.contact.addressLabel)}
                    </p>
                    <p className="mt-1 font-editorial text-xl font-semibold text-[#102B50]">
                      {SCHOOL_INFO.nameEn}
                    </p>
                    <p className="text-sm text-[#102B50]/80 mt-0.5">{SCHOOL_INFO.addressLine}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-5 border-t border-[#102B50]/10">
                  <Phone className="w-5 h-5 text-[#E7B64A] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#102B50]/55">
                      {pick(TRANSLATIONS.contact.phoneLabel)}
                    </p>
                    <a
                      href={SCHOOL_INFO.phoneHref}
                      className="mt-1 inline-block text-xl font-semibold text-[#1D4E89] hover:text-[#102B50]"
                    >
                      {SCHOOL_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-5 border-t border-[#102B50]/10">
                  <Clock className="w-5 h-5 text-[#E7B64A] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#102B50]/55">
                      {pick(TRANSLATIONS.contact.hoursLabel)}
                    </p>
                    <p className="mt-1 text-sm text-[#102B50]/78">
                      {lang === 'te' ? SCHOOL_INFO.officeHoursTe : SCHOOL_INFO.officeHoursEn}
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row flex-wrap gap-3">
                  <a
                    href={SCHOOL_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#102B50] text-[#FAFAF7] text-xs font-semibold hover:bg-[#1D4E89] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#E7B64A]" />
                    <span>{pick(TRANSLATIONS.contact.callNow)}</span>
                  </a>
                  <a
                    href={SCHOOL_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#102B50]/20 text-[#102B50] text-xs font-semibold hover:border-[#102B50] transition-colors"
                  >
                    <span>{pick(TRANSLATIONS.contact.openMaps)}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>

          {/* Full Width Map Embed */}
          <div className="bg-[#FFFFFF] p-3 rounded-sm border border-[#102B50]/10 shadow-sm">
            <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-sm bg-[#102B50]/5">
              <iframe
                title="Shanthinikethan High School Campus Map"
                src={SCHOOL_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
