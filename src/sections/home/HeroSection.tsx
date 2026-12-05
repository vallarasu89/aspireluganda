import heroAutodeskArchitect from '../../assets/images/hero-autodesk-architect.jpg';
import heroCadEngineer from '../../assets/images/hero-cad-engineer.jpg';
import heroIndustrialTeam from '../../assets/images/hero-industrial-team.jpg';
import { HeroCarousel, type HeroCarouselSlide } from '../../components/common/HeroCarousel';
import { HERO_SLIDES } from '../../constants/homeData';

const HERO_SLIDE_IMAGES = [heroCadEngineer, heroAutodeskArchitect, heroIndustrialTeam];

const HOME_CAROUSEL_SLIDES: HeroCarouselSlide[] = HERO_SLIDES.map((slide, index) => ({
  id: slide.id,
  badge: slide.badge,
  headline: slide.headline,
  description: slide.description,
  image: HERO_SLIDE_IMAGES[index % HERO_SLIDE_IMAGES.length] ?? heroCadEngineer,
}));

export function HeroSection() {
  return (
    <HeroCarousel
      id="top"
      ariaLabel="Hero"
      slides={HOME_CAROUSEL_SLIDES}
      primaryCta={{ label: 'Request a Quote', to: '/contact', showArrow: true }}
      secondaryCta={{ label: 'Explore Products', href: '#products' }}
      trustText="PPDA Registered · URA Tax Compliant · Kampala HQ"
    />
  );
}
