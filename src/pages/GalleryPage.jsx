import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import { Maximize2, Info } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import { GALLERY_CATEGORIES, GALLERY_DATA } from '../data/galleryData'
import PageTransition from '../components/PageTransition'
import SubpageHero from '../components/SubpageHero'
import LightboxModal from '../components/LightboxModal'

export default function GalleryPage() {
  const { pick } = useLanguage()
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filtered =
    activeCategory === 'all'
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === activeCategory)

  return (
    <PageTransition>
      <SubpageHero
        eyebrow={pick(TRANSLATIONS.gallery.eyebrow)}
        title={pick({
          en: 'Visual stories from classrooms, grounds, and celebrations.',
          te: 'తరగతి గదులు, క్రీడా మైదానం మరియు వేడుకల చిత్రమాలిక.',
        })}
        subtitle={pick(TRANSLATIONS.gallery.disclaimer)}
        image="/images/student-life-cultural.jpg"
        imageAlt="Illustrative cultural celebration placeholder"
      />

      <section className="py-16 sm:py-24 bg-[#FAFAF7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-12">
          {/* Disclaimer Banner */}
          <div className="flex items-start sm:items-center gap-3 p-4 rounded-lg bg-[#FFFFFF] border border-[#E7B64A]/50 text-[#102B50] shadow-xs">
            <Info className="w-4 h-4 text-[#1D4E89] shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-xs sm:text-sm font-medium">{pick(TRANSLATIONS.gallery.disclaimer)}</p>
          </div>

          {/* Swiper Highlight Slider */}
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#102B50] mb-6">
              {pick(TRANSLATIONS.gallery.carouselTitle)}
            </h2>
            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              autoplay={{ delay: 4500, disableOnInteraction: true }}
              pagination={{ clickable: true }}
              navigation
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                768: { slidesPerView: 2 },
                1280: { slidesPerView: 2.3 },
              }}
              className="!pb-12 [--swiper-navigation-color:#E7B64A] [--swiper-navigation-size:22px]"
            >
              {GALLERY_DATA.map((item) => (
                <SwiperSlide key={item.id}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(GALLERY_DATA.findIndex((g) => g.id === item.id))}
                    className="group relative w-full aspect-[16/10] overflow-hidden rounded-sm bg-[#102B50] text-left cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={pick(item.title)}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102B50]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#E7B64A]">
                          {item.category}
                        </span>
                        <h3 className="font-editorial text-lg sm:text-xl text-[#FFFFFF] mt-0.5">
                          {pick(item.title)}
                        </h3>
                      </div>
                      <span className="w-9 h-9 rounded-full bg-[#FAFAF7]/15 text-[#FFFFFF] flex items-center justify-center group-hover:bg-[#E7B64A] group-hover:text-[#102B50] transition-colors shrink-0">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Filter Pills + Masonry Grid */}
          <div>
            <div className="flex flex-wrap gap-2 mb-8">
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#102B50] text-[#FAFAF7]'
                      : 'bg-[#FFFFFF] text-[#102B50]/75 border border-[#102B50]/12 hover:border-[#102B50]/35'
                  }`}
                >
                  {pick(cat.label)}
                </button>
              ))}
            </div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {filtered.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative block w-full break-inside-avoid overflow-hidden rounded-sm bg-[#102B50] text-left cursor-pointer shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={pick(item.title)}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      item.span === 'tall' ? 'aspect-[4/5]' : 'aspect-[4/3]'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102B50]/85 via-[#102B50]/15 to-transparent sm:bg-none sm:bg-[#102B50]/0 sm:group-hover:bg-[#102B50]/65 transition-colors duration-300 flex flex-col justify-between p-4 sm:p-5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100">
                    <div className="flex justify-end">
                      <span className="w-9 h-9 rounded-full bg-[#E7B64A] text-[#102B50] flex items-center justify-center">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#E7B64A]">
                        {item.category}
                      </span>
                      <h4 className="font-editorial text-lg text-[#FFFFFF] mt-0.5">
                        {pick(item.title)}
                      </h4>
                      <p className="text-xs text-[#FAFAF7]/80 mt-1 line-clamp-2">
                        {pick(item.caption)}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={filtered}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </PageTransition>
  )
}
