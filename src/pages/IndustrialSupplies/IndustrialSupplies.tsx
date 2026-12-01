import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { INDUSTRIAL_CATALOG_CATEGORIES } from '../../constants/industrialData';
import { IndustrialHeroSection } from '../../sections/industrial/IndustrialHeroSection';
import { IndustrialStickyNavSection } from '../../sections/industrial/IndustrialStickyNavSection';
import { IndustrialQuoteBarSection } from '../../sections/industrial/IndustrialQuoteBarSection';
import { IndustrialCatalogSection } from '../../sections/industrial/IndustrialCatalogSection';
import { CleaningSuppliesSection } from '../../sections/industrial/CleaningSuppliesSection';
import { LaboratoryEquipmentSection } from '../../sections/industrial/LaboratoryEquipmentSection';
import { VerifiedBrandsSection } from '../../sections/industrial/VerifiedBrandsSection';
import { IndustrialClosingCtaSection } from '../../sections/industrial/IndustrialClosingCtaSection';
import { IndustrialFaqSection } from '../../sections/industrial/IndustrialFaqSection';

export default function IndustrialSupplies() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)]">
      <Header />
      <main id="main-content" className="flex-1">
        <IndustrialHeroSection />
        <IndustrialStickyNavSection />
        <IndustrialQuoteBarSection />
        {INDUSTRIAL_CATALOG_CATEGORIES.map((category) => (
          <IndustrialCatalogSection key={category.id} category={category} />
        ))}
        <CleaningSuppliesSection />
        <LaboratoryEquipmentSection />
        <VerifiedBrandsSection />
        <IndustrialClosingCtaSection />
        <IndustrialFaqSection />
      </main>
      <Footer />
    </div>
  );
}
