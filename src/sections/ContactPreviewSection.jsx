import { useState } from 'react'
import { MapPin, Phone, Clock, ExternalLink, Share2, Globe, Mail } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import { SCHOOL_INFO } from '../data/schoolInfo'
import EditorialHeading from '../components/EditorialHeading'

export default function ContactPreviewSection() {
  const { lang, pick } = useLanguage()
  const [socialMsg, setSocialMsg] = useState('')

  const notifySocial = (name) => {
    setSocialMsg(
      lang === 'te'
        ? `${name} పేజీ లింక్ త్వరలో పాఠశాల ద్వారా జోడించబడుతుంది (నమూనా).`
        : `${name} icon is a placeholder — official link to be added by the school.`
    )
    setTimeout(() => setSocialMsg(''), 3500)
  }

  return (
    <section className="py-20 sm:py-28 bg-[#FAFAF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-7">
            <EditorialHeading
              eyebrow={pick(TRANSLATIONS.contact.eyebrow)}
              title={pick(TRANSLATIONS.contact.heading)}
            />

            <div className="space-y-5 pt-2">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#102B50]/6 text-[#1D4E89] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#102B50]/55">
                    {pick(TRANSLATIONS.contact.addressLabel)}
                  </p>
                  <p className="mt-1 font-medium text-[#102B50]">
                    {SCHOOL_INFO.nameEn}
                  </p>
                  <p className="text-sm text-[#102B50]/78">{SCHOOL_INFO.addressLine}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#102B50]/6 text-[#1D4E89] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#102B50]/55">
                    {pick(TRANSLATIONS.contact.phoneLabel)}
                  </p>
                  <a
                    href={SCHOOL_INFO.phoneHref}
                    className="mt-1 inline-block text-lg font-semibold text-[#1D4E89] hover:text-[#102B50] transition-colors"
                  >
                    {SCHOOL_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#102B50]/6 text-[#1D4E89] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#102B50]/55">
                    {pick(TRANSLATIONS.contact.hoursLabel)}
                  </p>
                  <p className="mt-1 text-sm text-[#102B50]/78">
                    {lang === 'te' ? SCHOOL_INFO.officeHoursTe : SCHOOL_INFO.officeHoursEn}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <a
                href={SCHOOL_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-[#102B50] text-[#FAFAF7] text-sm font-semibold hover:bg-[#1D4E89] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E7B64A]" />
                <span>{pick(TRANSLATIONS.contact.callNow)}</span>
              </a>

              <a
                href={SCHOOL_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full border border-[#102B50]/20 text-[#102B50] text-sm font-medium hover:border-[#102B50] transition-colors"
              >
                <span>{pick(TRANSLATIONS.contact.openMaps)}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Social Placeholders */}
            <div className="pt-4 border-t border-[#102B50]/10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#102B50]/55 mb-3">
                {pick(TRANSLATIONS.contact.socialLabel)}
              </p>
              <div className="flex items-center gap-2.5">
                {[
                  { name: 'Facebook', icon: Share2 },
                  { name: 'Instagram', icon: Globe },
                  { name: 'Email', icon: Mail },
                ].map(({ name, icon: Icon }) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => notifySocial(name)}
                    aria-label={`${name} placeholder`}
                    className="w-11 h-11 rounded-full border border-[#102B50]/15 bg-[#FFFFFF] text-[#102B50] flex items-center justify-center hover:border-[#E7B64A] hover:text-[#1D4E89] transition-colors cursor-pointer"
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
              {socialMsg && (
                <p className="mt-2.5 text-xs text-[#1D4E89] font-medium">{socialMsg}</p>
              )}
            </div>
          </div>

          {/* Map Embed Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#FFFFFF] p-2.5 sm:p-3 rounded-sm border border-[#102B50]/12 shadow-[0_18px_48px_rgba(16,43,80,0.07)]">
              <div className="aspect-[16/11] w-full overflow-hidden rounded-sm bg-[#102B50]/5">
                <iframe
                  title="Shanthinikethan High School, Mall, Telangana Location Map"
                  src={SCHOOL_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-2 pt-3 pb-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#102B50]/65">
                <span>{SCHOOL_INFO.addressLine}</span>
                <a
                  href={SCHOOL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1D4E89] hover:underline inline-flex items-center gap-1"
                >
                  {pick(TRANSLATIONS.contact.openMaps)}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
