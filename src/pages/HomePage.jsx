import PageTransition from '../components/PageTransition'
import HeroSection from '../sections/HeroSection'
import WelcomeSection from '../sections/WelcomeSection'
import AcademicExcellenceSection from '../sections/AcademicExcellenceSection'
import WhyChooseUsSection from '../sections/WhyChooseUsSection'
import FacilitiesShowcaseSection from '../sections/FacilitiesShowcaseSection'
import StudentLifeSection from '../sections/StudentLifeSection'
import AnnouncementsSection from '../sections/AnnouncementsSection'
import GalleryPreviewSection from '../sections/GalleryPreviewSection'
import AdmissionsCtaSection from '../sections/AdmissionsCtaSection'
import ContactPreviewSection from '../sections/ContactPreviewSection'

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <WelcomeSection />
      <AcademicExcellenceSection />
      <WhyChooseUsSection />
      <FacilitiesShowcaseSection />
      <StudentLifeSection />
      <AnnouncementsSection />
      <GalleryPreviewSection />
      <AdmissionsCtaSection />
      <ContactPreviewSection />
    </PageTransition>
  )
}
