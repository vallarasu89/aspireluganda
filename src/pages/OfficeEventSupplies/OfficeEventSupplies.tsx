import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { OfficeHeroSection } from '../../sections/office/OfficeHeroSection';
import { OfficeStickyNavSection } from '../../sections/office/OfficeStickyNavSection';
import { OfficeQuoteBarSection } from '../../sections/office/OfficeQuoteBarSection';
import { OfficeStationerySection } from '../../sections/office/OfficeStationerySection';
import { OfficeFurnitureSection } from '../../sections/office/OfficeFurnitureSection';
import { KitchenHomeSection } from '../../sections/office/KitchenHomeSection';
import { FitnessEquipmentSection } from '../../sections/office/FitnessEquipmentSection';
import { EventHireSection } from '../../sections/office/EventHireSection';
import { CorporateOrdersSection } from '../../sections/office/CorporateOrdersSection';
import { OfficeClosingCtaSection } from '../../sections/office/OfficeClosingCtaSection';
import { OfficeFaqSection } from '../../sections/office/OfficeFaqSection';

export default function OfficeEventSupplies() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)]">
      <Header />
      <main id="main-content" className="flex-1">
        <OfficeHeroSection />
        <OfficeStickyNavSection />
        <OfficeQuoteBarSection />
        <OfficeStationerySection />
        <OfficeFurnitureSection />
        <KitchenHomeSection />
        <FitnessEquipmentSection />
        <EventHireSection />
        <CorporateOrdersSection />
        <OfficeClosingCtaSection />
        <OfficeFaqSection />
      </main>
      <Footer />
    </div>
  );
}
