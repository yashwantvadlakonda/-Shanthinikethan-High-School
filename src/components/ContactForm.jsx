import { useState } from 'react'
import { CheckCircle2, Info, AlertCircle, RotateCcw } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import { SCHOOL_INFO } from '../data/schoolInfo'

const INITIAL = {
  name: '',
  phone: '',
  subject: '',
  message: '',
}

export default function ContactForm() {
  const { lang, pick } = useLanguage()
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const next = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = lang === 'te' ? 'దయచేసి మీ పేరు నమోదు చేయండి.' : 'Please enter your name.'
    }
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 12) {
      next.phone =
        lang === 'te' ? 'సరైన 10-అంకెల ఫోన్ నంబర్ ఇవ్వండి.' : 'Please enter a valid 10-digit phone number.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message =
        lang === 'te'
          ? 'దయచేసి కనీసం 10 అక్షరాల సందేశాన్ని నమోదు చేయండి.'
          : 'Please enter a short message (at least 10 characters).'
    }
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSent(true)
  }

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  if (sent) {
    return (
      <div className="bg-[#FFFFFF] border border-[#102B50]/12 rounded-xl p-6 sm:p-9 shadow-[0_14px_40px_rgba(16,43,80,0.06)] space-y-5">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-full bg-[#1D4E89]/10 text-[#1D4E89] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#E7B64A]/25 text-[#102B50] mb-2">
              {lang === 'te' ? 'డెమో సందేశం' : 'Demo Submission Only'}
            </span>
            <h3 className="font-editorial text-2xl font-semibold text-[#102B50]">
              {lang === 'te' ? 'ధన్యవాదాలు — డెమో ప్రివ్యూ పూర్తయింది' : 'Thank You — Demo Message Previewed'}
            </h3>
            <p className="mt-1.5 text-sm text-[#102B50]/75 leading-relaxed">
              {lang === 'te'
                ? `ఈ వెబ్‌సైట్ ఫ్రంట్‌ఎండ్ డెమో మాత్రమే. పాఠశాల కార్యాలయాన్ని నేరుగా సంప్రదించడానికి ${SCHOOL_INFO.phoneDisplay} కు కాల్ చేయండి.`
                : `This form does not send emails or save messages. To reach Shanthinikethan High School directly, please call ${SCHOOL_INFO.phoneDisplay}.`}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setSent(false)
            setForm(INITIAL)
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#102B50] text-[#FAFAF7] text-sm font-medium hover:bg-[#1D4E89] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{pick(TRANSLATIONS.forms.resetBtn)}</span>
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFFFFF] border border-[#102B50]/10 rounded-xl p-6 sm:p-9 shadow-[0_14px_40px_rgba(16,43,80,0.06)] space-y-5"
    >
      <div className="flex items-start gap-3 p-4 rounded-lg bg-[#E7B64A]/15 border border-[#E7B64A]/45 text-[#102B50]">
        <Info className="w-5 h-5 text-[#1D4E89] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-[13px] leading-relaxed text-[#102B50]/85">
          {pick(TRANSLATIONS.forms.demoNoticeBody)}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#102B50]/80 mb-2">
            {pick(TRANSLATIONS.forms.parentName)} *
          </label>
          <input
            type="text"
            value={form.name}
            onChange={handleChange('name')}
            placeholder={lang === 'te' ? 'మీ పూర్తి పేరు' : 'Your full name'}
            className={`w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#FAFAF7] border text-base sm:text-sm text-[#102B50] focus:outline-none focus:ring-2 focus:ring-[#1D4E89]/30 ${
              errors.name ? 'border-red-600' : 'border-[#102B50]/15'
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#102B50]/80 mb-2">
            {pick(TRANSLATIONS.forms.phone)} *
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={handleChange('phone')}
            placeholder="e.g., 98765 43210"
            className={`w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#FAFAF7] border text-base sm:text-sm text-[#102B50] focus:outline-none focus:ring-2 focus:ring-[#1D4E89]/30 ${
              errors.phone ? 'border-red-600' : 'border-[#102B50]/15'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#102B50]/80 mb-2">
          {pick(TRANSLATIONS.forms.subject)}
        </label>
        <input
          type="text"
          value={form.subject}
          onChange={handleChange('subject')}
          placeholder={lang === 'te' ? 'ఉదా. పాఠశాల సందర్శన లేదా సాధారణ సమాచారం' : 'e.g., Campus visit or general enquiry'}
          className="w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#FAFAF7] border border-[#102B50]/15 text-base sm:text-sm text-[#102B50] focus:outline-none focus:ring-2 focus:ring-[#1D4E89]/30"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#102B50]/80 mb-2">
          {pick(TRANSLATIONS.forms.message)} *
        </label>
        <textarea
          rows={4}
          value={form.message}
          onChange={handleChange('message')}
          placeholder={lang === 'te' ? 'మీ సందేశాన్ని ఇక్కడ రాయండి...' : 'Write your message here...'}
          className={`w-full px-4 py-3 rounded-lg bg-[#FAFAF7] border text-base sm:text-sm text-[#102B50] focus:outline-none focus:ring-2 focus:ring-[#1D4E89]/30 ${
            errors.message ? 'border-red-600' : 'border-[#102B50]/15'
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-7 py-3.5 rounded-full bg-[#102B50] text-[#FAFAF7] text-sm font-semibold hover:bg-[#1D4E89] transition-colors shadow-sm cursor-pointer"
      >
        {pick(TRANSLATIONS.forms.submitContact)}
      </button>
    </form>
  )
}
