import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { AboutClosingCtaSection } from '../../sections/about/AboutClosingCtaSection';
import { AboutFaqSection } from '../../sections/about/AboutFaqSection';
import { AboutHeroSection } from '../../sections/about/AboutHeroSection';
import { CareersSection } from '../../sections/about/CareersSection';
import { CompanyDetailsSection } from '../../sections/about/CompanyDetailsSection';
import { MeetTeamSection } from '../../sections/about/MeetTeamSection';
import { OurStorySection } from '../../sections/about/OurStorySection';
import { VisionMissionSection } from '../../sections/about/VisionMissionSection';
import { WhatWeDoSection } from '../../sections/about/WhatWeDoSection';
import { WhereWeSourceSection } from '../../sections/about/WhereWeSourceSection';

export default function About() {
  return (
    <div id="top" className="min-h-screen bg-[var(--color-background)] text-[var(--color-body)]">
      <Header />
      <main>
        <AboutHeroSection />
        <OurStorySection />
        <WhatWeDoSection />
        <VisionMissionSection />
        <WhereWeSourceSection />
        <MeetTeamSection />
        <CompanyDetailsSection />
        <CareersSection />
        <AboutClosingCtaSection />
        <AboutFaqSection />
      </main>
      <Footer />
    </div>
  );
}
