import { useEffect, useState } from 'react'
import { LanguageContext } from './useLanguage'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('shs_lang')
      return saved === 'te' ? 'te' : 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    document.documentElement.lang = lang === 'te' ? 'te' : 'en'
    document.documentElement.dataset.lang = lang
    try {
      localStorage.setItem('shs_lang', lang)
    } catch {
      // Ignore storage restrictions
    }
  }, [lang])

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'te' : 'en'))

  const pick = (obj) => {
    if (!obj) return ''
    if (typeof obj === 'string') return obj
    return obj[lang] ?? obj.en ?? ''
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, pick }}>
      {children}
    </LanguageContext.Provider>
  )
}
