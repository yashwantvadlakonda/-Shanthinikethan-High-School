import { motion } from 'framer-motion'

export default function EditorialHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start'

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-3xl ${alignment} ${className}`}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-2.5 mb-3.5">
          <span className="h-[1px] w-7 bg-[#E7B64A]" />
          <span
            className={`text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-[0.22em] ${
              dark ? 'text-[#E7B64A]' : 'text-[#1D4E89]'
            }`}
          >
            {eyebrow}
          </span>
          {align === 'center' && <span className="h-[1px] w-7 bg-[#E7B64A]" />}
        </div>
      )}

      <h2
        className={`font-editorial text-[1.75rem] sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.2] sm:leading-[1.14] tracking-tight ${
          dark ? 'text-[#FFFFFF]' : 'text-[#102B50]'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            dark ? 'text-[#FAFAF7]/80' : 'text-[#102B50]/75'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
