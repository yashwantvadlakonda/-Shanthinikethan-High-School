import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { Maximize2, ArrowRight } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/pagination'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import { GALLERY_CATEGORIES, GALLERY_DATA } from '../data/galleryData'
import EditorialHeading from '../components/EditorialHeading'
import LightboxModal from '../components/LightboxModal'

export default function GalleryPreviewSection() {
  const { pick } = useLanguage()
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filteredItems =
    activeCategory === 'all'
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === activeCategory)

  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] border-t border-[#102B50]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <EditorialHeading
            eyebrow={pick(TRANSLATIONS.gallery.eyebrow)}
            title={pick(TRANSLATIONS.gallery.heading)}
            subtitle={pick(TRANSLATIONS.gallery.disclaimer)}
          />

          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 min-h-[44px] self-start lg:self-end px-5 py-2.5 rounded-full border border-[#102B50]/20 text-xs font-semibold text-[#102B50] hover:bg-[#102B50] hover:text-[#FAFAF7] transition-colors shrink-0"
          >
            <span>{pick(TRANSLATIONS.gallery.openFull)}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Featured Swiper Carousel */}
        <div className="mb-12">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 4200, disableOnInteraction: true }}
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
            }}
            className="!pb-11"
          >
            {GALLERY_DATA.slice(0, 4).map((item, idx) => (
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
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E7B64A]">
                        0{idx + 1} · {item.category}
                      </span>
                      <h3 className="font-editorial text-xl text-[#FFFFFF] mt-1">
                        {pick(item.title)}
                      </h3>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-[#FAFAF7]/15 backdrop-blur-sm text-[#FFFFFF] flex items-center justify-center group-hover:bg-[#E7B64A] group-hover:text-[#102B50] transition-colors shrink-0">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-7">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#102B50] text-[#FAFAF7]'
                  : 'bg-[#FAFAF7] text-[#102B50]/75 border border-[#102B50]/12 hover:border-[#102B50]/35'
              }`}
            >
              {pick(cat.label)}
            </button>
          ))}
        </div>

        {/* Masonry-style Column Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-sm bg-[#102B50] text-left cursor-pointer"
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
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <LightboxModal
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  )
}
