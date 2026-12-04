import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import logoLight from '../../assets/images/logo-light.png';
import logoMask from '../../assets/images/logo-mask.svg';
import teamworkImg from '../../assets/images/who-we-are.jpg';

export function LogoRevealSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const maskOverlayOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const logoMaskPx = useTransform(scrollYProgress, (v) => {
    const t = Math.max(0, Math.min(1, (v - 0.05) / (0.84 - 0.05)));
    const eased = 1 - Math.pow(1 - t, 2.2);
    const px = Math.round(2200 - eased * (2200 - 200));
    return `${px}px`;
  });
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.02, 1]);
  const captionOpacity = useTransform(scrollYProgress, [0.74, 0.92], [0, 1]);
  const captionY = useTransform(scrollYProgress, [0.74, 0.92], [20, 0]);

  if (prefersReducedMotion) {
    return (
      <section
        aria-label="Partner with Aspirel"
        className="border-b border-[#e5e7eb] bg-white py-20"
      >
        <div className="mx-auto flex max-w-[var(--container-width)] flex-col items-center px-4 text-center sm:px-8">
          <img
            src={logoLight}
            alt="Aspirel Uganda Limited"
            className="h-44 w-auto object-contain"
          />
          <h2 className="mt-6 font-[var(--font-heading)] text-[32px] font-bold tracking-[-0.02em] text-[#161b2a]">
            Partner with Us
          </h2>
          <p className="mt-2 max-w-[520px] font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#4b5563]">
            Your single-source partner for licensed engineering software, industrial assets, and
            corporate procurement across Uganda.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-[6px] bg-[#112587] px-6 py-3 font-[var(--font-heading)] text-[14px] font-semibold text-white transition-colors hover:bg-[#0d1d6b]"
          >
            <span>Start a Partnership</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="Partner with Aspirel"
      className="relative h-[220vh] w-full border-b border-[#e5e7eb] bg-white"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-white">
        {/* Full-Bleed Blue-Tinted Teamwork Photo */}
        <motion.div style={{ scale: photoScale }} className="absolute inset-0">
          <img
            src={teamworkImg}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#112587]/50 mix-blend-multiply"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#0f172a]/20" />
        </motion.div>

        {/* White Overlay with Shrinking Aspirel Logo Cutout */}
        <motion.div
          aria-hidden="true"
          style={
            {
              opacity: maskOverlayOpacity,
              '--logo-size': logoMaskPx,
              maskImage: `linear-gradient(#000, #000), url(${logoMask})`,
              WebkitMaskImage: `linear-gradient(#000, #000), url(${logoMask})`,
              maskPosition: 'center, center 44%',
              WebkitMaskPosition: 'center, center 44%',
              maskRepeat: 'no-repeat, no-repeat',
              WebkitMaskRepeat: 'no-repeat, no-repeat',
              maskSize: '100% 100%, var(--logo-size) auto',
              WebkitMaskSize: '100% 100%, var(--logo-size) auto',
              maskComposite: 'exclude',
              WebkitMaskComposite: 'xor',
            } as MotionStyle
          }
          className="pointer-events-none absolute inset-0 bg-white"
        />

        {/* Bottom Caption Revealed Once Logo Forms */}
        <motion.div
          style={{ opacity: captionOpacity, y: captionY }}
          className="relative z-10 mt-72 flex max-w-[600px] flex-col items-center px-4 text-center sm:mt-80"
        >
          <h2 className="font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[36px]">
            Partner with Us
          </h2>
          <p className="mt-2 font-[var(--font-body)] text-[15px] leading-[23px] text-[#4b5563]">
            One accountable partner for engineering software, industrial assets, and corporate
            procurement.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
