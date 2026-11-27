import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { TRANSLATIONS } from '../data/translations'
import PageTransition from '../components/PageTransition'
import SubpageHero from '../components/SubpageHero'
import EditorialHeading from '../components/EditorialHeading'
import RevealImage from '../components/RevealImage'
import AdmissionsCtaSection from '../sections/AdmissionsCtaSection'

export default function AcademicsPage() {
  const { pick } = useLanguage()

  const rhythm = [
    {
      step: '01',
      title: { en: 'Concept Introduction', te: 'భావన పరిచయం' },
      desc: {
        en: 'Teachers introduce ideas visually and logically on the board, connecting new concepts to everyday observations.',
        te: 'కొత్త పాఠ్యాంశాలను రోజువారీ ఉదాహరణలతో అనుసంధానించి స్పష్టంగా వివరిస్తారు.',
      },
    },
    {
      step: '02',
      title: { en: 'Guided Practice & Reading', te: 'మార్గదర్శక అభ్యాసం & పఠనం' },
      desc: {
        en: 'Students work through structured exercises, notebook neatness, and reading comprehension under teacher supervision.',
        te: 'ఉపాధ్యాయుల పర్యవేక్షణలో అభ్యాసాలు, రాత నైపుణ్యం మరియు పఠన సాధన చేస్తారు.',
      },
    },
    {
      step: '03',
      title: { en: 'Lab & Practical Observation', te: 'ప్రయోగశాల పరిశీలన' },
      desc: {
        en: 'Science demonstrations and computer practice transform abstract textbook diagrams into lasting understanding.',
        te: 'సైన్స్ ప్రయోగాలు మరియు కంప్యూటర్ సాధన ద్వారా పాఠ్యపుస్తక జ్ఞానాన్ని ఆచరణలో తెలుసుకుంటారు.',
      },
    },
    {
      step: '04',
      title: { en: 'Formative Review & Feedback', te: 'పునశ్చరణ & మార్గదర్శకత్వం' },
      desc: {
        en: 'Periodic class checks identify learning gaps early and keep parents informed on steady progress.',
        te: 'క్రమం తప్పకుండా నిర్వహించే సమీక్షల ద్వారా విద్యార్థుల పురోగతిని తల్లిదండ్రులతో పంచుకుంటాము.',
      },
    },
  ]

  return (
    <PageTransition>
      <SubpageHero
        eyebrow={pick(TRANSLATIONS.academics.eyebrow)}
        title={pick({
          en: 'Thoughtful academics built on clarity, practice, and curiosity.',
          te: 'స్పష్టత, సాధన మరియు జిజ్ఞాసపై ఆధారపడిన సమగ్ర విద్యా విధానం.',
        })}
        subtitle={pick(TRANSLATIONS.academics.lead)}
        image="/images/facility-library.jpg"
        imageAlt="Illustrative school library placeholder"
      />

      {/* Core Subjects */}
      <section className="py-20 sm:py-24 bg-[#FAFAF7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <EditorialHeading
                eyebrow={pick(TRANSLATIONS.academics.subjectsLabel)}
                title={pick({
                  en: 'Balanced foundations across languages, sciences, and reasoning.',
                  te: 'భాషలు, విజ్ఞానం మరియు తార్కిక గణితంలో సమతుల్య పునాది.',
                })}
              />
              <RevealImage
                src="/images/facility-science-lab.jpg"
                alt="Illustrative science lab placeholder"
                aspectClass="aspect-[4/3]"
                className="rounded-sm shadow-lg"
              />
            </div>

            <div className="lg:col-span-7 divide-y divide-[#102B50]/12 border-y border-[#102B50]/12">
              {TRANSLATIONS.academics.subjects.map((sub, idx) => (
                <div key={idx} className="py-7 flex items-start gap-6">
                  <span className="font-editorial text-2xl font-semibold text-[#E7B64A]">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#102B50]">
                      {pick(sub.title)}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#102B50]/78 leading-relaxed">
                      {pick(sub.desc)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Learning Rhythm */}
      <section className="py-20 sm:py-24 bg-[#FFFFFF] border-t border-[#102B50]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <EditorialHeading
            eyebrow={pick(TRANSLATIONS.academics.approachTitle)}
            title={pick({
              en: 'How a concept becomes lasting knowledge.',
              te: 'పాఠం శాశ్వత జ్ఞానంగా మారే నాలుగు దశలు.',
            })}
            className="mb-14"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {rhythm.map((item) => (
              <div
                key={item.step}
                className="pt-5 border-t-2 border-[#E7B64A] space-y-3"
              >
                <span className="text-xs font-sans font-semibold tracking-widest text-[#1D4E89]">
                  STEP {item.step}
                </span>
                <h3 className="font-editorial text-xl font-semibold text-[#102B50]">
                  {pick(item.title)}
                </h3>
                <p className="text-sm text-[#102B50]/75 leading-relaxed">
                  {pick(item.desc)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-8 border-t border-[#102B50]/10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#102B50]/75">
              {pick({
                en: 'Looking for specific grade-level syllabus details? Visit our Admissions or Contact page.',
                te: 'తరగతుల వారీగా పాఠ్యాంశ వివరాల కోసం మా ప్రవేశాలు లేదా సంప్రదింపు పేజీని చూడండి.',
              })}
            </p>
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#102B50] text-[#FAFAF7] text-sm font-medium hover:bg-[#1D4E89] transition-colors"
            >
              <span>{pick(TRANSLATIONS.nav.enquiryBtn)}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </PageTransition>
  )
}
