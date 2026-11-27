import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone, MapPin, ArrowUpRight, Share2, Globe, Mail } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import { SCHOOL_INFO } from '../data/schoolInfo'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const { lang, pick } = useLanguage()
  const [socialNotice, setSocialNotice] = useState('')

  const handleSocialPlaceholder = (platform) => {
    setSocialNotice(
      lang === 'te'
        ? `${platform} లింక్ నమూనా మాత్రమే — పాఠశాల ధృవీకరించిన తర్వాత జోడించబడుతుంది.`
        : `${platform} link is a placeholder — official handle to be added by the school.`
    )
    setTimeout(() => setSocialNotice(''), 4000)
  }

  return (
    <footer className="bg-[#102B50] text-[#FAFAF7] border-t border-[#E7B64A]/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#FAFAF7]/12">
          {/* Identity */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg border border-[#E7B64A]/60 bg-[#1D4E89]/35">
                <span className="font-editorial text-base font-semibold tracking-widest text-[#E7B64A]">
                  {SCHOOL_INFO.initials}
                </span>
              </div>
              <div>
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#FFFFFF]">
                  {SCHOOL_INFO.nameEn}
                </h2>
                <p
                  className="text-sm text-[#E7B64A]"
                  style={{ fontFamily: 'var(--font-telugu)' }}
                >
                  {SCHOOL_INFO.nameTe}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#FAFAF7]/78 max-w-md">
              {pick(TRANSLATIONS.footer.tagline)}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              {['Facebook', 'Instagram', 'YouTube'].map((platform) => (
                <button
                  key={platform}
                  type="button"
                  onClick={() => handleSocialPlaceholder(platform)}
                  aria-label={`${platform} placeholder`}
                  title={`${platform} (Placeholder)`}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#FAFAF7]/20 text-[#FAFAF7]/80 hover:border-[#E7B64A] hover:text-[#E7B64A] transition-colors cursor-pointer"
                >
                  {platform === 'Facebook' && <Share2 className="w-4 h-4" />}
                  {platform === 'Instagram' && <Globe className="w-4 h-4" />}
                  {platform === 'YouTube' && <Mail className="w-4 h-4" />}
                </button>
              ))}
              <span className="text-[11px] uppercase tracking-wider text-[#FAFAF7]/50">
                {lang === 'te' ? 'సోషల్ మీడియా నమూనా' : 'Social Placeholders'}
              </span>
            </div>
            {socialNotice && (
              <p className="text-xs text-[#E7B64A] bg-[#1D4E89]/40 border border-[#E7B64A]/30 rounded-md px-3 py-2 max-w-md">
                {socialNotice}
              </p>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#E7B64A] mb-5">
              {pick(TRANSLATIONS.footer.quickLinks)}
            </h3>
            <ul className="space-y-3 text-sm text-[#FAFAF7]/80">
              <li>
                <Link to="/" className="hover:text-[#E7B64A] transition-colors">
                  {pick(TRANSLATIONS.nav.home)}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#E7B64A] transition-colors">
                  {pick(TRANSLATIONS.nav.about)}
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-[#E7B64A] transition-colors">
                  {pick(TRANSLATIONS.nav.academics)}
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-[#E7B64A] transition-colors">
                  {pick(TRANSLATIONS.nav.facilities)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Important Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#E7B64A] mb-5">
              {pick(TRANSLATIONS.footer.importantLinks)}
            </h3>
            <ul className="space-y-3 text-sm text-[#FAFAF7]/80">
              <li>
                <Link to="/gallery" className="hover:text-[#E7B64A] transition-colors">
                  {pick(TRANSLATIONS.nav.gallery)}
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="hover:text-[#E7B64A] transition-colors">
                  {pick(TRANSLATIONS.nav.admissions)}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E7B64A] transition-colors">
                  {pick(TRANSLATIONS.nav.contact)}
                </Link>
              </li>
              <li>
                <a
                  href={SCHOOL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#E7B64A] transition-colors"
                >
                  <span>{pick(TRANSLATIONS.contact.openMaps)}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#E7B64A] mb-5">
              {pick(TRANSLATIONS.footer.contactTitle)}
            </h3>
            <div className="flex items-start gap-3 text-sm text-[#FAFAF7]/82">
              <MapPin className="w-4 h-4 text-[#E7B64A] shrink-0 mt-1" />
              <span>{SCHOOL_INFO.addressLine}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-[#E7B64A] shrink-0" />
              <a
                href={SCHOOL_INFO.phoneHref}
                className="text-[#FFFFFF] font-medium hover:text-[#E7B64A] transition-colors"
              >
                {SCHOOL_INFO.phoneDisplay}
              </a>
            </div>
            <p className="text-xs text-[#FAFAF7]/60 leading-relaxed pt-1">
              {pick(SCHOOL_INFO.officeHoursEn ? { en: SCHOOL_INFO.officeHoursEn, te: SCHOOL_INFO.officeHoursTe } : '')}
            </p>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#FAFAF7]/60">
          <p>
            © {CURRENT_YEAR} {pick(TRANSLATIONS.footer.copyright)}
          </p>
          <p>{pick(TRANSLATIONS.footer.demoFootNote)}</p>
        </div>
      </div>
    </footer>
  )
}
