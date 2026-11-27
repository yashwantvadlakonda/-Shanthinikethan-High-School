import { motion } from 'framer-motion'

export default function SubpageHero({ eyebrow, title, subtitle, image, imageAlt }) {
  return (
    <section className="relative min-h-[48vh] sm:min-h-[58vh] flex items-end bg-[#102B50] text-[#FAFAF7] overflow-hidden pt-28 pb-12 sm:pb-16">
      <motion.div
        initial={{ scale: 1.07, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102B50] via-[#102B50]/72 to-[#102B50]/55" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="h-[1px] w-8 bg-[#E7B64A]" />
            <span className="text-xs font-sans font-semibold uppercase tracking-[0.22em] text-[#E7B64A]">
              {eyebrow}
            </span>
          </div>
          <h1 className="font-editorial text-[2rem] sm:text-5xl lg:text-6xl font-semibold text-[#FFFFFF] leading-[1.16] sm:leading-[1.08] tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-base sm:text-lg text-[#FAFAF7]/85 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
