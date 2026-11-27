import { motion } from 'framer-motion'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import EditorialHeading from '../components/EditorialHeading'

const COLLAGE_ITEMS = [
  {
    src: '/images/student-life-cultural.jpg',
    title: { en: 'Annual Cultural Celebrations', te: 'వార్షిక సాంస్కృతిక వేడుకలు' },
    tag: { en: 'Cultural Arts', te: 'సాంస్కృతిక కళలు' },
    gridClass: 'md:col-span-7 md:row-span-2 aspect-[4/3] md:aspect-auto md:min-h-[420px]',
  },
  {
    src: '/images/facility-sports.jpg',
    title: { en: 'Sports & Morning Track', te: 'క్రీడలు & ఉదయపు వ్యాయామం' },
    tag: { en: 'Athletics', te: 'క్రీడలు' },
    gridClass: 'md:col-span-5 aspect-[4/3]',
  },
  {
    src: '/images/student-life-arts.jpg',
    title: { en: 'Creative Arts & Science Models', te: 'చిత్రకళ & సైన్స్ నమూనాలు' },
    tag: { en: 'Creative Clubs', te: 'సృజనాత్మకత' },
    gridClass: 'md:col-span-5 aspect-[4/3]',
  },
]

export default function StudentLifeSection() {
  const { pick } = useLanguage()

  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] border-t border-[#102B50]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7">
            <EditorialHeading
              eyebrow={pick(TRANSLATIONS.studentLife.eyebrow)}
              title={pick(TRANSLATIONS.studentLife.heading)}
              subtitle={pick(TRANSLATIONS.studentLife.intro)}
            />
          </div>
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 border-l-2 border-[#E7B64A] pl-5">
            {TRANSLATIONS.studentLife.highlights.map((item, idx) => (
              <div key={idx}>
                <h3 className="font-editorial text-base font-semibold text-[#102B50]">
                  {pick(item.title)}
                </h3>
                <p className="text-xs text-[#102B50]/70 leading-relaxed mt-0.5">
                  {pick(item.desc)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Premium Asymmetric Image Collage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {COLLAGE_ITEMS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className={`group relative overflow-hidden rounded-sm bg-[#102B50] ${item.gridClass}`}
            >
              <img
                src={item.src}
                alt={pick(item.title)}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102B50]/88 via-[#102B50]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 text-[#FAFAF7] transform transition-transform duration-500 group-hover:-translate-y-1">
                <span className="inline-block text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#E7B64A] mb-1.5">
                  {pick(item.tag)}
                </span>
                <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#FFFFFF]">
                  {pick(item.title)}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
