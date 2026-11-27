import { Phone, MapPin, FileText } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { SCHOOL_INFO } from '../data/schoolInfo'
import { TRANSLATIONS } from '../data/translations'
import PageTransition from '../components/PageTransition'
import SubpageHero from '../components/SubpageHero'
import EditorialHeading from '../components/EditorialHeading'
import EnquiryForm from '../components/EnquiryForm'

export default function AdmissionsPage() {
  const { lang, pick } = useLanguage()

  const steps = [
    {
      num: '01',
      title: { en: 'Initial Enquiry', te: 'ప్రాథమిక విచారణ' },
      desc: {
        en: 'Call the school office or visit in person at Mall, Telangana to check seat availability for your child’s grade.',
        te: 'తరగతిలో సీట్ల లభ్యతను తెలుసుకోవడానికి పాఠశాల కార్యాలయానికి కాల్ చేయండి లేదా నేరుగా సందర్శించండి.',
      },
    },
    {
      num: '02',
      title: { en: 'Campus Visit & Interaction', te: 'ప్రాంగణ సందర్శన' },
      desc: {
        en: 'Meet the faculty, see the classrooms and learning environment, and clarify academic expectations.',
        te: 'ఉపాధ్యాయులను కలిసి తరగతి గదులు, సౌకర్యాలు మరియు బోధనా పద్ధతులను పరిశీలించండి.',
      },
    },
    {
      num: '03',
      title: { en: 'Document Verification', te: 'పత్రాల పరిశీలన' },
      desc: {
        en: 'Submit standard academic records (transfer certificate, birth certificate, photographs) as advised by the office.',
        te: 'కార్యాలయ సూచనల మేరకు బదిలీ ధృవీకరణ పత్రం, జనన ధృవీకరణ పత్రం మరియు ఫోటోలు అందజేయండి.',
      },
    },
  ]

  const documents = {
    en: [
      'Birth Certificate copy (confirm requirements with office)',
      'Transfer Certificate / Record Sheet from previous school (if applicable)',
      'Recent passport-size photographs of the student',
      'Parent/Guardian ID & contact details',
    ],
    te: [
      'విద్యార్థి జనన ధృవీకరణ పత్రం నకలు (కార్యాలయంలో నిర్ధారించండి)',
      'మునుపటి పాఠశాల నుండి బదిలీ ధృవీకరణ పత్రం (TC) / రికార్డ్ షీట్',
      'విద్యార్థి ఇటీవలి పాస్‌పోర్ట్ సైజ్ ఫోటోలు',
      'తల్లిదండ్రులు / సంరక్షకుల గుర్తింపు మరియు సంప్రదింపు వివరాలు',
    ],
  }

  return (
    <PageTransition>
      <SubpageHero
        eyebrow={pick(TRANSLATIONS.cta.eyebrow)}
        title={pick(TRANSLATIONS.cta.heading)}
        subtitle={pick(TRANSLATIONS.cta.body)}
        image="/images/welcome-classroom.jpg"
        imageAlt="Illustrative classroom placeholder"
      />

      <section className="py-18 sm:py-24 bg-[#FAFAF7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Guidance */}
            <div className="lg:col-span-5 space-y-10">
              <EditorialHeading
                eyebrow={pick({ en: 'Admission Process', te: 'ప్రవేశ ప్రక్రియ' })}
                title={pick({
                  en: 'Clear, welcoming steps for families.',
                  te: 'కుటుంబాలకు సులభమైన ప్రవేశ మార్గదర్శిని.',
                })}
              />

              <div className="space-y-6 border-l-2 border-[#E7B64A] pl-6">
                {steps.map((s) => (
                  <div key={s.num}>
                    <span className="text-xs font-semibold tracking-widest text-[#1D4E89]">
                      {s.num}
                    </span>
                    <h3 className="font-editorial text-xl font-semibold text-[#102B50] mt-0.5">
                      {pick(s.title)}
                    </h3>
                    <p className="mt-1 text-sm text-[#102B50]/75 leading-relaxed">
                      {pick(s.desc)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Documents Checklist */}
              <div className="p-6 bg-[#FFFFFF] border border-[#102B50]/10 rounded-sm space-y-3">
                <div className="flex items-center gap-2 text-[#102B50]">
                  <FileText className="w-4 h-4 text-[#E7B64A]" />
                  <h3 className="font-editorial text-lg font-semibold">
                    {lang === 'te' ? 'సాధారణంగా అవసరమైన పత్రాలు' : 'Typical Documents Checklist'}
                  </h3>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#102B50]/78 list-disc pl-5">
                  {pick(documents).map((doc, i) => (
                    <li key={i}>{doc}</li>
                  ))}
                </ul>
              </div>

              {/* Direct Call Box */}
              <div className="p-6 bg-[#102B50] text-[#FAFAF7] rounded-sm space-y-3">
                <p className="text-xs uppercase tracking-widest text-[#E7B64A]">
                  {pick({ en: 'Speak Directly With Office', te: 'నేరుగా సంప్రదించండి' })}
                </p>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-xl font-semibold text-[#FFFFFF] hover:text-[#E7B64A] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#E7B64A]" />
                  <span>{SCHOOL_INFO.phoneDisplay}</span>
                </a>
                <p className="text-xs text-[#FAFAF7]/75 flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#E7B64A] shrink-0 mt-0.5" />
                  <span>{SCHOOL_INFO.addressLine}</span>
                </p>
              </div>
            </div>

            {/* Right Interactive Demo Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
