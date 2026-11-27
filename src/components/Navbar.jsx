import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Globe, ArrowUpRight, Phone } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import { SCHOOL_INFO } from '../data/schoolInfo'

const NAV_LINKS = [
  { to: '/', key: 'home' },
  { to: '/about', key: 'about' },
  { to: '/academics', key: 'academics' },
  { to: '/facilities', key: 'facilities' },
  { to: '/gallery', key: 'gallery' },
  { to: '/admissions', key: 'admissions' },
  { to: '/contact', key: 'contact' },
]

export default function Navbar() {
  const { lang, toggleLang, pick } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [openForPath, setOpenForPath] = useState(null)
  const location = useLocation()
  const mobileOpen = openForPath === location.pathname
  const setMobileOpen = (next) => {
    setOpenForPath((prev) => {
      const currentlyOpen = prev === location.pathname
      const resolved = typeof next === 'function' ? next(currentlyOpen) : next
      return resolved ? location.pathname : null
    })
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const useLightText = !scrolled && !mobileOpen

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAFAF7]/95 backdrop-blur-md border-b border-[#102B50]/10 shadow-[0_6px_28px_rgba(16,43,80,0.06)] py-2.5 sm:py-3'
            : 'bg-gradient-to-b from-[#102B50]/75 via-[#102B50]/35 to-transparent py-3.5 sm:py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-10 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            aria-label={SCHOOL_INFO.nameEn}
            className="group min-w-0 flex-1 lg:flex-none flex items-center gap-2.5 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7B64A] rounded-md"
          >
            <div
              className={`flex items-center justify-center w-10 h-10 shrink-0 rounded-lg border transition-colors duration-300 ${
                useLightText
                  ? 'bg-[#102B50]/70 border-[#E7B64A]/60 text-[#FAFAF7]'
                  : 'bg-[#102B50] border-[#102B50] text-[#FAFAF7]'
              }`}
            >
              <span className="font-editorial text-sm font-semibold tracking-wider text-[#E7B64A]">
                {SCHOOL_INFO.initials}
              </span>
            </div>
            <div className="min-w-0 leading-tight">
              <span
                className={`block font-editorial text-[15px] sm:text-lg font-semibold tracking-tight truncate transition-colors ${
                  useLightText ? 'text-[#FFFFFF]' : 'text-[#102B50]'
                }`}
              >
                {lang === 'te' ? (
                  SCHOOL_INFO.shortNameTe
                ) : (
                  <>
                    <span className="sm:hidden">{SCHOOL_INFO.shortNameEn}</span>
                    <span className="hidden sm:inline">{SCHOOL_INFO.nameEn}</span>
                  </>
                )}
              </span>
              <span
                className={`block text-[10px] sm:text-[11px] tracking-wider uppercase truncate transition-colors ${
                  useLightText ? 'text-[#E7B64A]' : 'text-[#1D4E89]'
                }`}
              >
                {lang === 'te' ? SCHOOL_INFO.locationTe : SCHOOL_INFO.locationEn}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-3 py-2 text-[13.5px] font-medium transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? useLightText
                        ? 'text-[#E7B64A]'
                        : 'text-[#1D4E89]'
                      : useLightText
                        ? 'text-[#FAFAF7]/90 hover:text-[#FFFFFF]'
                        : 'text-[#102B50]/80 hover:text-[#102B50]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{pick(TRANSLATIONS.nav[item.key])}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute bottom-0.5 left-3 right-3 h-[2px] bg-[#E7B64A] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="shrink-0 flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch language between English and Telugu"
              className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-3.5 rounded-full text-xs font-medium border transition-all cursor-pointer whitespace-nowrap ${
                useLightText
                  ? 'border-[#FAFAF7]/35 bg-[#102B50]/45 text-[#FAFAF7] hover:border-[#E7B64A] hover:text-[#E7B64A]'
                  : 'border-[#102B50]/15 bg-[#FFFFFF] text-[#102B50] hover:border-[#1D4E89] hover:text-[#1D4E89]'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-[#E7B64A] shrink-0" />
              <span className={lang === 'en' ? 'font-semibold' : 'opacity-70'}>EN</span>
              <span className="opacity-40">/</span>
              <span
                className={lang === 'te' ? 'font-semibold' : 'opacity-75'}
                style={{ fontFamily: 'var(--font-telugu)' }}
              >
                తెలుగు
              </span>
            </button>

            {/* Admission Enquiry CTA */}
            <Link
              to="/admissions"
              className={`hidden md:inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 whitespace-nowrap ${
                useLightText
                  ? 'bg-[#E7B64A] text-[#102B50] hover:bg-[#f1c45e] shadow-sm'
                  : 'bg-[#102B50] text-[#FAFAF7] hover:bg-[#1D4E89] shadow-sm'
              }`}
            >
              <span>{pick(TRANSLATIONS.nav.enquiryBtn)}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border transition-colors cursor-pointer shrink-0 ${
                useLightText
                  ? 'border-[#FAFAF7]/35 bg-[#102B50]/50 text-[#FAFAF7]'
                  : 'border-[#102B50]/15 bg-[#FFFFFF] text-[#102B50]'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 lg:hidden bg-[#102B50] text-[#FAFAF7] pt-24 pb-10 px-5 sm:px-6 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#E7B64A] mb-4">
                {pick(TRANSLATIONS.nav.menuLabel)}
              </p>
              <nav className="flex flex-col divide-y divide-[#FAFAF7]/10" aria-label="Mobile Navigation">
                {NAV_LINKS.map((item, idx) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `min-h-[48px] py-3.5 flex items-center justify-between text-xl sm:text-2xl font-editorial transition-colors ${
                        isActive ? 'text-[#E7B64A]' : 'text-[#FAFAF7] hover:text-[#E7B64A]'
                      }`
                    }
                  >
                    <span>{pick(TRANSLATIONS.nav[item.key])}</span>
                    <span className="text-xs font-sans tracking-widest text-[#FAFAF7]/45">
                      0{idx + 1}
                    </span>
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="pt-8 border-t border-[#FAFAF7]/15 space-y-3.5">
              <Link
                to="/admissions"
                onClick={() => setMobileOpen(false)}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#E7B64A] text-[#102B50] font-semibold text-sm"
              >
                <span>{pick(TRANSLATIONS.nav.enquiryBtn)}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={SCHOOL_INFO.phoneHref}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full border border-[#FAFAF7]/25 text-[#FAFAF7] text-sm"
              >
                <Phone className="w-4 h-4 text-[#E7B64A]" />
                <span>{SCHOOL_INFO.phoneDisplay}</span>
              </a>
              <p className="text-xs text-center text-[#FAFAF7]/65 pt-1">
                {SCHOOL_INFO.addressLine}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
