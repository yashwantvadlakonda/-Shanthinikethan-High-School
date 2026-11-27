import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SCHOOL_INFO } from '../data/schoolInfo'

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return false
    try {
      if (sessionStorage.getItem('shs_intro_seen') === '1') return false
    } catch {
      // ignore
    }
    return true
  })

  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(() => {
      setVisible(false)
      try {
        sessionStorage.setItem('shs_intro_seen', '1')
      } catch {
        // ignore
      }
    }, 950)
    return () => clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#102B50] text-[#FAFAF7]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex flex-col items-center text-center px-6"
          >
            <div className="relative flex items-center justify-center w-20 h-20 border border-[#E7B64A]/50 rounded-full mb-5">
              <span className="font-editorial text-2xl tracking-[0.22em] text-[#FAFAF7] pl-[0.22em]">
                {SCHOOL_INFO.initials}
              </span>
              <motion.span
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.08, opacity: 0.35 }}
                transition={{ duration: 0.9, repeat: Infinity, repeatType: 'reverse' }}
                className="absolute inset-0 rounded-full border border-[#E7B64A]"
              />
            </div>

            <p className="font-editorial text-lg sm:text-xl tracking-wide text-[#FAFAF7]">
              {SCHOOL_INFO.nameEn}
            </p>
            <p className="mt-1 text-sm text-[#E7B64A]" style={{ fontFamily: 'var(--font-telugu)' }}>
              {SCHOOL_INFO.nameTe}
            </p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 h-[2px] w-36 origin-left bg-gradient-to-r from-transparent via-[#E7B64A] to-transparent"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
