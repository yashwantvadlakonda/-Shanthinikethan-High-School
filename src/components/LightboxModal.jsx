import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { SCHOOL_INFO } from '../data/schoolInfo'

export default function LightboxModal({ items, currentIndex, onClose, onNavigate }) {
  const { lang, pick } = useLanguage()
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length
  const current = isOpen ? items[currentIndex] : null

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length)
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, currentIndex, items.length, onClose, onNavigate])

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[90] bg-[#102B50]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={pick(current.title)}
          onClick={onClose}
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between text-[#FAFAF7]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs tracking-widest uppercase text-[#E7B64A]">
              {currentIndex + 1} / {items.length} · {current.category}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#FAFAF7]/25 text-[#FAFAF7] hover:border-[#E7B64A] hover:text-[#E7B64A] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image area */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 max-h-[75vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
              aria-label="Previous image"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#102B50]/75 border border-[#FAFAF7]/25 text-[#FAFAF7] hover:border-[#E7B64A] hover:text-[#E7B64A] transition-colors mr-4 shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-4xl w-full max-h-[72vh] flex items-center justify-center"
            >
              <img
                src={current.image}
                alt={pick(current.title)}
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-lg shadow-2xl border border-[#FAFAF7]/10"
              />
            </motion.div>

            <button
              type="button"
              onClick={() => onNavigate((currentIndex + 1) % items.length)}
              aria-label="Next image"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#102B50]/75 border border-[#FAFAF7]/25 text-[#FAFAF7] hover:border-[#E7B64A] hover:text-[#E7B64A] transition-colors ml-4 shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption + mobile nav */}
          <div
            className="max-w-3xl mx-auto w-full text-center text-[#FAFAF7] space-y-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-editorial text-xl sm:text-2xl text-[#FFFFFF]">
              {pick(current.title)}
            </h3>
            <p className="text-xs sm:text-sm text-[#FAFAF7]/80">{pick(current.caption)}</p>
            <p className="text-[11px] text-[#E7B64A]/85">
              {lang === 'te' ? SCHOOL_INFO.photoDisclaimerTe : SCHOOL_INFO.photoDisclaimerEn}
            </p>
            <div className="flex sm:hidden items-center justify-center gap-4 pt-3">
              <button
                type="button"
                onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
                className="min-h-[44px] px-5 py-2 rounded-full border border-[#FAFAF7]/25 text-xs font-medium"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % items.length)}
                className="min-h-[44px] px-5 py-2 rounded-full border border-[#FAFAF7]/25 text-xs font-medium"
              >
                Next
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
