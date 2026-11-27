import { motion } from 'framer-motion'

export default function RevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  badge,
  children,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden bg-[#102B50]/8 ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${imgClassName}`}
      />
      {badge && (
        <span className="absolute top-3 left-3 z-10 max-w-[calc(100%-1.5rem)] truncate px-2.5 py-1 text-[10px] font-sans font-medium uppercase tracking-wider bg-[#102B50]/80 backdrop-blur-sm text-[#FAFAF7] rounded-sm border border-[#FAFAF7]/15">
          {badge}
        </span>
      )}
      {children}
    </motion.div>
  )
}
