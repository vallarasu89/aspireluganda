import { ArrowDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import customErpVisualImg from '../../assets/images/software-licensing/custom-erp-visual.png';
import { PageBanner } from '../../components/common/PageBanner';
import { Button } from '../../components/ui/Button';

export function CustomSoftwareHeroSection() {
  return (
    <PageBanner
      id="hero"
      headingId="custom-software-hero-heading"
      contentClassName="flex max-w-[672px] flex-col items-start gap-3"
      backgroundImage={customErpVisualImg}
      backgroundImageClassName="h-full w-full object-cover opacity-30"
      backgroundOverlayClassName="absolute inset-y-0 left-0 w-full lg:w-[870px]"
      backgroundOverlayStyle={{
        background:
          'linear-gradient(90deg, #112587 0%, rgba(17, 37, 135, 0.95) 55%, rgba(17, 37, 135, 0) 100%)',
      }}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Services', to: '/#services' },
        { label: 'Custom Software Development' },
      ]}
      badge={{
        label: 'TAILORED ENTERPRISE SYSTEMS',
        className:
          'inline-flex items-center gap-1.5 rounded-[12px] bg-white/10 px-4 py-1 backdrop-blur-[4px]',
        labelClassName:
          'font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-accent-light)]',
      }}
      title="Custom Software Development"
      description="We design and build customised database, human resource management, and sales management systems engineered around the exact way your organisation operates."
      descriptionClassName="max-w-[620px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-on-dark)] sm:text-[17px] sm:leading-[28px]"
      actions={
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/request-quote"
            className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[var(--color-accent)] px-6 sm:px-8 font-[var(--font-heading)] text-[16px] font-normal leading-[24px] tracking-[0.16px] text-[var(--color-accent-text)] shadow-[var(--shadow-md)] transition-all duration-200 hover:bg-[var(--color-accent-hover)] active:scale-[0.98]"
          >
            <span>Discuss Your Project</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

          <Button href="#software-solutions" variant="glass" className="!px-6">
            <span>Explore Our Services</span>
            <ArrowDown size={15} aria-hidden="true" />
          </Button>
        </div>
      }
    />
  );
}
