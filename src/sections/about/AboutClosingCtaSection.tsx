import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ctaBgImg from '../../assets/images/all images/hero-logistics.webp';
import { FadeInView } from '../../components/common/MotionPrimitives';

export function AboutClosingCtaSection() {
  return (
    <section
      id="talk-to-us"
      aria-labelledby="about-cta-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb]/85 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView
          y={40}
          scale={0.97}
          duration={0.72}
          className="relative overflow-hidden rounded-[16px] bg-[#0b1644] px-6 py-12 text-center text-white shadow-[0_20px_50px_-20px_rgba(11,22,68,0.5)] sm:px-12 lg:py-16"
        >
          <img
            src={ctaBgImg}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f172a]/92 via-[#0b1644]/85 to-[#0f172a]/92"
          />

          <div className="relative z-10 mx-auto flex max-w-[660px] flex-col items-center">
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              DIRECT PROCUREMENT CHANNEL
            </p>
            <h2
              id="about-cta-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[34px]"
            >
              Work with a supplier who knows your industry
            </h2>
            <p className="mt-3 font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#e2e8f0]">
              Speak with our technical sales engineers in Ntinda, Kampala today for competitive
              bids, software consultations, and procurement logistics.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/#get-a-quote"
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[6px] bg-[#e8c265] px-7 font-[var(--font-heading)] text-[14.5px] font-bold text-[#0f172a] shadow-sm transition-colors hover:bg-[#f2cf78]"
              >
                <span>Request a Quote</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-[46px] items-center justify-center rounded-[6px] border border-white/25 bg-white/10 px-6 font-[var(--font-heading)] text-[14.5px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Contact Kampala Desk
              </Link>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
