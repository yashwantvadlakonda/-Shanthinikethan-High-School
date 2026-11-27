import { useState } from 'react'
import { CheckCircle2, Info, AlertCircle, RotateCcw } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import { SCHOOL_INFO } from '../data/schoolInfo'

const INITIAL = {
  parentName: '',
  studentName: '',
  grade: '',
  phone: '',
  email: '',
  village: '',
  message: '',
}

export default function EnquiryForm() {
  const { lang, pick } = useLanguage()
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const validate = () => {
    const next = {}
    if (!form.parentName.trim() || form.parentName.trim().length < 2) {
      next.parentName =
        lang === 'te' ? 'దయచేసి తల్లిదండ్రుల పేరు నమోదు చేయండి.' : 'Please enter parent/guardian name.'
    }
    if (!form.studentName.trim() || form.studentName.trim().length < 2) {
      next.studentName =
        lang === 'te' ? 'దయచేసి విద్యార్థి పేరు నమోదు చేయండి.' : 'Please enter student name.'
    }
    if (!form.grade) {
      next.grade =
        lang === 'te' ? 'దయచేసి తరగతిని ఎంచుకోండి.' : 'Please select the class seeking admission.'
    }
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 12) {
      next.phone =
        lang === 'te'
          ? 'సరైన 10-అంకెల మొబైల్ నంబర్ నమోదు చేయండి.'
          : 'Please enter a valid 10-digit mobile number.'
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email =
        lang === 'te' ? 'సరైన ఇమెయిల్ చిరునామా నమోదు చేయండి.' : 'Please enter a valid email address.'
    }
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSubmitted({ ...form, timestamp: new Date().toLocaleTimeString() })
  }

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  if (submitted) {
    return (
      <div className="bg-[#FFFFFF] border border-[#102B50]/12 rounded-xl p-6 sm:p-10 shadow-[0_14px_40px_rgba(16,43,80,0.06)] space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-[#1D4E89]/10 text-[#1D4E89] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#E7B64A]/25 text-[#102B50] mb-2">
              {lang === 'te' ? 'డెమో నిర్ధారణ మాత్రమే' : 'Demo Confirmation Only'}
            </span>
            <h3 className="font-editorial text-2xl font-semibold text-[#102B50]">
              {lang === 'te'
                ? 'మీ డెమో ప్రవేశ విచారణ పరిశీలించబడింది'
                : 'Demo Enquiry Validated Locally'}
            </h3>
            <p className="mt-1.5 text-sm text-[#102B50]/75 leading-relaxed">
              {lang === 'te'
                ? `గమనిక: ఇది ఫ్రంట్‌ఎండ్ డెమో మాత్రమే — ఈ వివరాలు ఎక్కడా సేవ్ చేయబడలేదు. నిజమైన ప్రవేశ విచారణ కోసం దయచేసి ${SCHOOL_INFO.phoneDisplay} కు కాల్ చేయండి.`
                : `Important: This is a frontend-only demonstration—no details were sent or stored. To speak directly with the school office, please call ${SCHOOL_INFO.phoneDisplay}.`}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAFAF7] p-5 rounded-lg border border-[#102B50]/8 text-sm">
          <div>
            <dt className="text-xs text-[#102B50]/55">{pick(TRANSLATIONS.forms.parentName)}</dt>
            <dd className="font-medium text-[#102B50] mt-0.5">{submitted.parentName}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#102B50]/55">{pick(TRANSLATIONS.forms.studentName)}</dt>
            <dd className="font-medium text-[#102B50] mt-0.5">{submitted.studentName}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#102B50]/55">{pick(TRANSLATIONS.forms.gradeApplying)}</dt>
            <dd className="font-medium text-[#102B50] mt-0.5">{submitted.grade}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#102B50]/55">{pick(TRANSLATIONS.forms.phone)}</dt>
            <dd className="font-medium text-[#102B50] mt-0.5">{submitted.phone}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmitted(null)
              setForm(INITIAL)
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#102B50] text-[#FAFAF7] text-sm font-medium hover:bg-[#1D4E89] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{pick(TRANSLATIONS.forms.resetBtn)}</span>
          </button>
          <a
            href={SCHOOL_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#102B50]/20 text-[#102B50] text-sm font-medium hover:border-[#102B50] transition-colors"
          >
            {pick(TRANSLATIONS.contact.callNow)}: {SCHOOL_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFFFFF] border border-[#102B50]/10 rounded-xl p-6 sm:p-9 shadow-[0_14px_40px_rgba(16,43,80,0.06)] space-y-6"
    >
      {/* Demo Notice Banner */}
      <div className="flex items-start gap-3 p-4 rounded-lg bg-[#E7B64A]/15 border border-[#E7B64A]/45 text-[#102B50]">
        <Info className="w-5 h-5 text-[#1D4E89] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-[13px] leading-relaxed">
          <p className="font-semibold">{pick(TRANSLATIONS.forms.demoNoticeTitle)}</p>
          <p className="text-[#102B50]/80 mt-0.5">{pick(TRANSLATIONS.forms.demoNoticeBody)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#102B50]/80 mb-2">
            {pick(TRANSLATIONS.forms.parentName)} *
          </label>
          <input
            type="text"
            value={form.parentName}
            onChange={handleChange('parentName')}
            placeholder={lang === 'te' ? 'ఉదా. రమేష్ కుమార్' : 'e.g., Ramesh Kumar'}
            className={`w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#FAFAF7] border text-base sm:text-sm text-[#102B50] focus:outline-none focus:ring-2 focus:ring-[#1D4E89]/30 ${
              errors.parentName ? 'border-red-600' : 'border-[#102B50]/15'
            }`}
          />
          {errors.parentName && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.parentName}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#102B50]/80 mb-2">
            {pick(TRANSLATIONS.forms.studentName)} *
          </label>
          <input
            type="text"
            value={form.studentName}
            onChange={handleChange('studentName')}
            placeholder={lang === 'te' ? 'ఉదా. అనన్య' : 'e.g., Ananya'}
            className={`w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#FAFAF7] border text-base sm:text-sm text-[#102B50] focus:outline-none focus:ring-2 focus:ring-[#1D4E89]/30 ${
              errors.studentName ? 'border-red-600' : 'border-[#102B50]/15'
            }`}
          />
          {errors.studentName && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.studentName}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#102B50]/80 mb-2">
            {pick(TRANSLATIONS.forms.gradeApplying)} *
          </label>
          <select
            value={form.grade}
            onChange={handleChange('grade')}
            className={`w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#FAFAF7] border text-base sm:text-sm text-[#102B50] focus:outline-none focus:ring-2 focus:ring-[#1D4E89]/30 ${
              errors.grade ? 'border-red-600' : 'border-[#102B50]/15'
            }`}
          >
            <option value="">
              {lang === 'te' ? 'తరగతిని ఎంచుకోండి...' : 'Select grade / class...'}
            </option>
            <option value="Primary (Confirm Grades)">Primary Section (Confirm with Office)</option>
            <option value="Class 6">Class VI</option>
            <option value="Class 7">Class VII</option>
            <option value="Class 8">Class VIII</option>
            <option value="Class 9">Class IX</option>
            <option value="Class 10">Class X</option>
          </select>
          {errors.grade && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.grade}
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
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#102B50]/80 mb-2">
            {pick(TRANSLATIONS.forms.email)}
          </label>
          <input
            type="email"
            value={form.email}
            onChange={handleChange('email')}
            placeholder="name@example.com"
            className={`w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#FAFAF7] border text-base sm:text-sm text-[#102B50] focus:outline-none focus:ring-2 focus:ring-[#1D4E89]/30 ${
              errors.email ? 'border-red-600' : 'border-[#102B50]/15'
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#102B50]/80 mb-2">
            {pick(TRANSLATIONS.forms.village)}
          </label>
          <input
            type="text"
            value={form.village}
            onChange={handleChange('village')}
            placeholder={lang === 'te' ? 'ఉదా. మాల్, తెలంగాణ' : 'e.g., Mall, Telangana'}
            className="w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#FAFAF7] border border-[#102B50]/15 text-base sm:text-sm text-[#102B50] focus:outline-none focus:ring-2 focus:ring-[#1D4E89]/30"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#102B50]/80 mb-2">
          {pick(TRANSLATIONS.forms.message)}
        </label>
        <textarea
          rows={3}
          value={form.message}
          onChange={handleChange('message')}
          placeholder={
            lang === 'te'
              ? 'రవాణా, పాఠశాల వేళలు లేదా ఇతర ప్రశ్నలు...'
              : 'Questions about timings, documents, or campus visit...'
          }
          className="w-full px-4 py-3 rounded-lg bg-[#FAFAF7] border border-[#102B50]/15 text-base sm:text-sm text-[#102B50] focus:outline-none focus:ring-2 focus:ring-[#1D4E89]/30"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-7 py-3.5 rounded-full bg-[#102B50] text-[#FAFAF7] text-sm font-semibold hover:bg-[#1D4E89] transition-colors shadow-sm cursor-pointer"
        >
          {pick(TRANSLATIONS.forms.submitEnquiry)}
        </button>
        <span className="text-xs text-[#102B50]/60">
          {lang === 'te' ? 'డెమో మాత్రమే · సర్వర్ నిల్వ లేదు' : 'Demo validation only · No data saved'}
        </span>
      </div>
    </form>
  )
}
