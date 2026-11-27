// Gallery items using locally stored illustrative placeholder photographs.
// Replace image paths with confirmed school photographs when available.

export const GALLERY_CATEGORIES = [
  { id: 'all', label: { en: 'All Moments', te: 'అన్ని చిత్రాలు' } },
  { id: 'campus', label: { en: 'Campus', te: 'ప్రాంగణం' } },
  { id: 'academics', label: { en: 'Academics', te: 'విద్య' } },
  { id: 'facilities', label: { en: 'Facilities', te: 'సౌకర్యాలు' } },
  { id: 'student-life', label: { en: 'Student Life', te: 'విద్యార్థి జీవితం' } },
]

export const GALLERY_DATA = [
  {
    id: 'gal-1',
    category: 'campus',
    span: 'tall',
    image: '/images/hero-campus.jpg',
    title: { en: 'Morning Courtyard Walkways', te: 'ఉదయపు ప్రాంగణ వాతావరణం' },
    caption: {
      en: 'Illustrative placeholder: peaceful arched corridors and shaded pathways welcoming students each morning.',
      te: 'నమూనా చిత్రం: ప్రశాంతమైన ప్రాంగణం మరియు పచ్చని చెట్ల మధ్య విద్యార్థుల ఉదయపు రాక.',
    },
  },
  {
    id: 'gal-2',
    category: 'academics',
    span: 'normal',
    image: '/images/welcome-classroom.jpg',
    title: { en: 'Interactive Classroom Learning', te: 'తరగతి గది బోధన' },
    caption: {
      en: 'Illustrative placeholder: concept-first explanation and engaged classroom dialogue.',
      te: 'నమూనా చిత్రం: ఉపాధ్యాయుల మార్గదర్శకత్వంలో స్పష్టమైన భావనాత్మక బోధన.',
    },
  },
  {
    id: 'gal-3',
    category: 'facilities',
    span: 'normal',
    image: '/images/facility-library.jpg',
    title: { en: 'Quiet Library Reading Hours', te: 'గ్రంథాలయ పఠన సమయం' },
    caption: {
      en: 'Illustrative placeholder: students developing independent reading and research habits.',
      te: 'నమూనా చిత్రం: పుస్తక పఠనం మరియు స్వయం అభ్యాసంపై ఆసక్తిని పెంచే గ్రంథాలయం.',
    },
  },
  {
    id: 'gal-4',
    category: 'facilities',
    span: 'tall',
    image: '/images/facility-science-lab.jpg',
    title: { en: 'Supervised Science Exploration', te: 'సైన్స్ ప్రయోగశాల అభ్యాసం' },
    caption: {
      en: 'Illustrative placeholder: practical observation with microscopes and laboratory apparatus.',
      te: 'నమూనా చిత్రం: ప్రయోగశాలలో ఉపాధ్యాయుల పర్యవేక్షణలో విద్యార్థుల శాస్త్రీయ పరిశీలన.',
    },
  },
  {
    id: 'gal-5',
    category: 'student-life',
    span: 'wide',
    image: '/images/student-life-cultural.jpg',
    title: { en: 'Cultural Heritage & Annual Celebrations', te: 'సాంస్కృతిక వేడుకలు' },
    caption: {
      en: 'Illustrative placeholder: celebrating Telangana traditions, music, classical arts, and student expression.',
      te: 'నమూనా చిత్రం: సాంప్రదాయ కళలు, సంగీతం మరియు వార్షిక వేడుకలలో విద్యార్థుల ఉత్సాహం.',
    },
  },
  {
    id: 'gal-6',
    category: 'facilities',
    span: 'normal',
    image: '/images/facility-computer-lab.jpg',
    title: { en: 'Digital Literacy & Computing', te: 'కంప్యూటర్ విద్యా సెషన్' },
    caption: {
      en: 'Illustrative placeholder: structured computer practice building early technical confidence.',
      te: 'నమూనా చిత్రం: కంప్యూటర్ ప్రయోగశాలలో డిజిటల్ నైపుణ్యాల సాధన.',
    },
  },
  {
    id: 'gal-7',
    category: 'student-life',
    span: 'normal',
    image: '/images/facility-sports.jpg',
    title: { en: 'Morning Athletics & Teamwork', te: 'క్రీడా మైదానంలో ఉత్సాహం' },
    caption: {
      en: 'Illustrative placeholder: outdoor games fostering stamina, fair play, and camaraderie.',
      te: 'నమూనా చిత్రం: మైదానంలో క్రీడలు, వ్యాయామం మరియు జట్టు సహకారం.',
    },
  },
  {
    id: 'gal-8',
    category: 'student-life',
    span: 'normal',
    image: '/images/student-life-arts.jpg',
    title: { en: 'Creative Arts & Science Models', te: 'సృజనాత్మక కళలు & నమూనాలు' },
    caption: {
      en: 'Illustrative placeholder: collaborative poster making, craftwork, and project preparation.',
      te: 'నమూనా చిత్రం: కళలు, చిత్రలేఖనం మరియు సైన్స్ నమూనాల రూపకల్పన.',
    },
  },
]
