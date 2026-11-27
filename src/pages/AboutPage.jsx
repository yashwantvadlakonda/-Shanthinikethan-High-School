import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Compass, HeartHandshake } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { SCHOOL_INFO } from '../data/schoolInfo'
import PageTransition from '../components/PageTransition'
import SubpageHero from '../components/SubpageHero'
import EditorialHeading from '../components/EditorialHeading'
import RevealImage from '../components/RevealImage'
import AdmissionsCtaSection from '../sections/AdmissionsCtaSection'

export default function AboutPage() {
  const { lang, pick } = useLanguage()

  const values = [
    {
      icon: BookOpen,
      title: { en: 'Clarity Before Speed', te: 'వేగం కంటే స్పష్టత మిన్న' },
      desc: {
        en: 'We prioritize genuine comprehension in every subject rather than rushing through chapters.',
        te: 'పాఠ్యాంశాలను తొందరగా పూర్తి చేయడం కంటే ప్రతి విద్యార్థికి స్పష్టమైన అవగాహన కలగడంపై దృష్టి పెడతాము.',
      },
    },
    {
      icon: Compass,
      title: { en: 'Quiet Daily Discipline', te: 'రోజువారీ క్రమశిక్షణ' },
      desc: {
        en: 'Punctuality, neat presentation, attentive listening, and respectful conduct shape lifelong habits.',
        te: 'సమయపాలన, శుభ్రత, ఏకాగ్రత మరియు మర్యాదపూర్వక ప్రవర్తన జీవితకాల అలవాట్లుగా మారతాయి.',
      },
    },
    {
      icon: HeartHandshake,
      title: { en: 'Community Partnership', te: 'కుటుంబాలతో సహకారం' },
      desc: {
        en: 'Rooted in Mall, Telangana, we view parents and teachers as steady partners in each child’s growth.',
        te: 'మాల్ ప్రాంతంలో తల్లిదండ్రులు మరియు ఉపాధ్యాయులు కలిసి విద్యార్థుల పురోగతికి తోడ్పడతాము.',
      },
    },
  ]

  return (
    <PageTransition>
      <SubpageHero
        eyebrow={pick({ en: 'About Our School', te: 'మా పాఠశాల గురించి' })}
        title={pick({
          en: 'A purposeful place to learn, reflect, and grow.',
          te: 'నేర్చుకోవడానికి, ఆలోచించడానికి మరియు ఎదగడానికి అంకితమైన వేదిక.',
        })}
        subtitle={pick({
          en: `${SCHOOL_INFO.nameEn} serves families in Mall, Telangana with steady academic structure, human warmth, and everyday values.`,
          te: `${SCHOOL_INFO.nameTe} మాల్, తెలంగాణ ప్రాంతంలోని కుటుంబాలకు క్రమబద్ధమైన విద్య మరియు నైతిక విలువలను అందిస్తోంది.`,
        })}
        image="/images/hero-campus.jpg"
        imageAlt="Illustrative campus courtyard placeholder"
      />

      {/* Editorial Story */}
      <section className="py-20 sm:py-24 bg-[#FAFAF7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <EditorialHeading
              eyebrow={pick({ en: 'Our Ethos', te: 'మా దృక్పథం' })}
              title={pick({
                en: 'Educating the mind while nurturing character.',
                te: 'మేధస్సుతో పాటు మంచి వ్యక్తిత్వాన్ని పెంపొందించడం.',
              })}
            />
            <p className="text-base text-[#102B50]/80 leading-relaxed">
              {pick({
                en: 'Shanthinikethan High School was conceived around a timeless belief: meaningful schooling happens in calm, respectful rooms where teachers know their students by name and encourage steady curiosity.',
                te: 'ఉపాధ్యాయులు ప్రతి విద్యార్థిని వ్యక్తిగతంగా అర్థం చేసుకుని, ప్రశాంతమైన వాతావరణంలో ఆసక్తిని పెంచినప్పుడే నిజమైన విద్య సాధ్యమవుతుందని శాంతినికేతన్ హై పాఠశాల నమ్ముతుంది.',
              })}
            </p>
            <p className="text-base text-[#102B50]/80 leading-relaxed">
              {pick({
                en: 'Situated at Mall, Telangana (508245), the school blends foundational academics, bilingual fluency, practical laboratory observation, and cultural pride without unnecessary complexity.',
                te: 'తెలంగాణలోని మాల్ (508245) లో ఉన్న మా పాఠశాల బలమైన పాఠ్యాంశాలు, భాషా నైపుణ్యం, ప్రయోగశాల అభ్యాసం మరియు సాంస్కృతిక విలువలను సమన్వయం చేస్తుంది.',
              })}
            </p>

            <div className="p-5 bg-[#FFFFFF] border-l-4 border-[#E7B64A] rounded-r-sm shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1D4E89] mb-1">
                {lang === 'te' ? 'గమనిక · సవరించదగిన సమాచారం' : 'Profile Note · Editable Placeholder'}
              </p>
              <p className="text-sm text-[#102B50]/75">
                {lang === 'te'
                  ? 'పాఠశాల స్థాపన సంవత్సరం, గుర్తింపు సంఖ్య మరియు ప్రిన్సిపాల్ సందేశం వంటి అధికారిక వివరాలను పాఠశాల కార్యాలయం ధృవీకరించిన తర్వాత ఇక్కడ జోడించవచ్చు.'
                  : 'Official establishment year, affiliation details, and leadership message can be inserted here once confirmed by the school office.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <RevealImage
              src="/images/welcome-classroom.jpg"
              alt="Illustrative classroom environment placeholder"
              aspectClass="aspect-[4/3]"
              className="rounded-sm shadow-[0_24px_60px_rgba(16,43,80,0.12)]"
              badge={lang === 'te' ? 'నమూనా చిత్రం' : 'Placeholder Photo'}
            />
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="py-20 sm:py-24 bg-[#FFFFFF] border-t border-[#102B50]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <EditorialHeading
            eyebrow={pick({ en: 'Guiding Principles', te: 'మార్గదర్శక సూత్రాలు' })}
            title={pick({
              en: 'What shapes our daily school culture.',
              te: 'మా పాఠశాల సంస్కృతిని తీర్చిదిద్దే అంశాలు.',
            })}
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((item, idx) => {
              const Icon = item.icon
              return (
                <div
                  key={idx}
                  className="pt-6 border-t-2 border-[#102B50]/15 hover:border-[#E7B64A] transition-colors space-y-3"
                >
                  <Icon className="w-6 h-6 text-[#1D4E89]" />
                  <h3 className="font-editorial text-2xl font-semibold text-[#102B50]">
                    {pick(item.title)}
                  </h3>
                  <p className="text-sm text-[#102B50]/75 leading-relaxed">
                    {pick(item.desc)}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-14 pt-8 border-t border-[#102B50]/10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#102B50]/75">
              {pick({
                en: 'Explore how our curriculum translates these values into classroom practice.',
                te: 'ఈ విలువలు మా తరగతి గదులలో ఎలా అమలవుతాయో తెలుసుకోండి.',
              })}
            </p>
            <Link
              to="/academics"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#102B50] text-[#FAFAF7] text-sm font-medium hover:bg-[#1D4E89] transition-colors"
            >
              <span>{pick({ en: 'Explore Academics', te: 'విద్యా విధానం చూడండి' })}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </PageTransition>
  )
}
