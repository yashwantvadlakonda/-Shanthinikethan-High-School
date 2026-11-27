import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Keyboard } from 'swiper/modules'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/pagination'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import { FACILITIES_DATA } from '../data/facilitiesData'
import EditorialHeading from '../components/EditorialHeading'

export default function FacilitiesShowcaseSection() {
  const { pick } = useLanguage()
  const swiperRef = useRef(null)

  return (
    <section className="py-20 sm:py-28 bg-[#FAFAF7] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header + Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <EditorialHeading
            eyebrow={pick(TRANSLATIONS.facilities.eyebrow)}
            title={pick(TRANSLATIONS.facilities.heading)}
            subtitle={pick(TRANSLATIONS.facilities.subnote)}
          />

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous facility"
              className="w-11 h-11 rounded-full border border-[#102B50]/20 bg-[#FFFFFF] text-[#102B50] flex items-center justify-center hover:bg-[#102B50] hover:text-[#FAFAF7] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next facility"
              className="w-11 h-11 rounded-full border border-[#102B50]/20 bg-[#FFFFFF] text-[#102B50] flex items-center justify-center hover:bg-[#102B50] hover:text-[#FAFAF7] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/facilities"
              className="sm:ml-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#102B50] text-[#FAFAF7] text-xs font-semibold tracking-wide hover:bg-[#1D4E89] transition-colors"
            >
              <span>{pick(TRANSLATIONS.facilities.viewAll)}</span>
            </Link>
          </div>
        </div>

        {/* Horizontal Showcase */}
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper
          }}
          modules={[Navigation, Pagination, Keyboard]}
          keyboard={{ enabled: true }}
          pagination={{ clickable: true }}
          spaceBetween={16}
          slidesPerView={1.08}
          breakpoints={{
            640: { slidesPerView: 1.6, spaceBetween: 24 },
            1024: { slidesPerView: 2.4, spaceBetween: 24 },
            1280: { slidesPerView: 2.7, spaceBetween: 24 },
          }}
          className="!pb-14"
        >
          {FACILITIES_DATA.map((item) => (
            <SwiperSlide key={item.id} className="h-auto">
              <article className="group h-full flex flex-col bg-[#FFFFFF] border border-[#102B50]/10 rounded-sm overflow-hidden shadow-[0_12px_36px_rgba(16,43,80,0.05)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#102B50]/10">
                  <img
                    src={item.image}
                    alt={pick(item.title)}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest bg-[#102B50]/85 text-[#E7B64A] rounded-sm">
                    {pick(item.tag)}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#102B50]">
                      {pick(item.title)}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#102B50]/75 leading-relaxed">
                      {pick(item.summary)}
                    </p>
                  </div>
                  <p className="mt-5 pt-3 border-t border-[#102B50]/8 text-[11px] text-[#1D4E89] font-medium">
                    {pick(item.placeholderNote)}
                  </p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
