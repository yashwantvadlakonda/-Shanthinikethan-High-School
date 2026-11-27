import { useState } from 'react'
import { Info, Bell } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import { ANNOUNCEMENTS_DATA } from '../data/announcementsData'
import EditorialHeading from '../components/EditorialHeading'

export default function AnnouncementsSection() {
  const { lang, pick } = useLanguage()
  const [filter, setFilter] = useState('all')

  const categories = [
    { id: 'all', label: { en: 'All Notices', te: 'అన్ని ప్రకటనలు' } },
    { id: 'Admissions', label: { en: 'Admissions', te: 'ప్రవేశాలు' } },
    { id: 'Academics', label: { en: 'Academics', te: 'విద్య' } },
    { id: 'Student Life', label: { en: 'Student Life', te: 'విద్యార్థి జీవితం' } },
    { id: 'Campus', label: { en: 'Campus', te: 'ప్రాంగణం' } },
  ]

  const filtered =
    filter === 'all'
      ? ANNOUNCEMENTS_DATA
      : ANNOUNCEMENTS_DATA.filter((n) => n.category.en === filter)

  return (
    <section className="py-20 sm:py-28 bg-[#FAFAF7] border-t border-[#102B50]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <EditorialHeading
            eyebrow={pick(TRANSLATIONS.announcements.eyebrow)}
            title={pick(TRANSLATIONS.announcements.heading)}
          />

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  filter === cat.id
                    ? 'bg-[#102B50] text-[#FAFAF7]'
                    : 'bg-[#FFFFFF] text-[#102B50]/75 border border-[#102B50]/12 hover:border-[#102B50]/35'
                }`}
              >
                {pick(cat.label)}
              </button>
            ))}
          </div>
        </div>

        {/* Demo Content Banner */}
        <div className="mb-8 flex items-start sm:items-center gap-3 px-4 py-3.5 rounded-lg bg-[#E7B64A]/18 border border-[#E7B64A]/50 text-[#102B50]">
          <Info className="w-4 h-4 text-[#1D4E89] shrink-0 mt-0.5 sm:mt-0" />
          <p className="text-xs sm:text-[13px] font-medium">
            {pick(TRANSLATIONS.announcements.demoBanner)}
          </p>
        </div>

        {/* Notice Board Ledger */}
        <div className="bg-[#FFFFFF] border border-[#102B50]/10 rounded-sm divide-y divide-[#102B50]/10 shadow-[0_12px_36px_rgba(16,43,80,0.04)]">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="p-6 sm:p-8 flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-10 hover:bg-[#FAFAF7]/70 transition-colors"
            >
              <div className="md:w-64 shrink-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-sm bg-[#102B50] text-[#E7B64A]">
                    <Bell className="w-3 h-3" />
                    {pick(item.category)}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#E7B64A]/25 text-[#102B50]">
                    {pick(TRANSLATIONS.announcements.demoBadge)}
                  </span>
                </div>
                <p className="text-xs text-[#102B50]/55">{pick(item.date)}</p>
              </div>

              <div className="flex-1">
                <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#102B50]">
                  {pick(item.title)}
                </h3>
                <p className="mt-2 text-sm text-[#102B50]/75 leading-relaxed">
                  {pick(item.excerpt)}
                </p>
              </div>
            </article>
          ))}
          {filtered.length === 0 && (
            <div className="p-8 text-center text-sm text-[#102B50]/65">
              {lang === 'te' ? 'ప్రకటనలు లేవు.' : 'No sample notices in this category.'}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
