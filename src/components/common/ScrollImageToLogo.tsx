import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useId, useRef } from 'react';
import defaultLogoImg from '../../assets/images/logo-light.png';
import defaultTeamworkImg from '../../assets/images/teamwork-scroll-reveal.jpg';

gsap.registerPlugin(ScrollTrigger);

type Point = readonly [number, number];

const LEFT_STAGE_1: readonly Point[] = [
  [0, 0],
  [720, 0],
  [720, 300],
  [720, 450],
  [720, 600],
  [720, 900],
  [0, 900],
];

const LEFT_STAGE_2: readonly Point[] = [
  [180, 60],
  [760, 60],
  [760, 260],
  [500, 450],
  [760, 640],
  [760, 840],
  [180, 840],
];

const LEFT_STAGE_3: readonly Point[] = [
  [575, 225],
  [725, 140],
  [725, 355],
  [635, 425],
  [725, 495],
  [725, 710],
  [575, 625],
];

const RIGHT_STAGE_1: readonly Point[] = [
  [720, 0],
  [1440, 0],
  [1440, 900],
  [720, 900],
  [720, 600],
  [720, 450],
  [720, 300],
];

const RIGHT_STAGE_2: readonly Point[] = [
  [840, 60],
  [1260, 60],
  [1260, 840],
  [840, 840],
  [840, 600],
  [580, 450],
  [840, 300],
];

const RIGHT_STAGE_3: readonly Point[] = [
  [760, 255],
  [875, 320],
  [875, 580],
  [760, 645],
  [760, 490],
  [675, 425],
  [760, 360],
];

function lerpPoints(from: readonly Point[], to: readonly Point[], t: number): string {
  return from
    .map(([x1, y1], i) => {
      const [x2, y2] = to[i];
      const x = (x1 + (x2 - x1) * t).toFixed(1);
      const y = (y1 + (y2 - y1) * t).toFixed(1);
      return `${x},${y}`;
    })
    .join(' ');
}

export interface ScrollImageToLogoProps {
  imageSrc?: string;
  imageAlt?: string;
  logoSrc?: string;
  logoAlt?: string;
  heading?: string;
  subheading?: string;
}

export function ScrollImageToLogo({
  imageSrc = defaultTeamworkImg,
  imageAlt = 'Aspirel Uganda team collaboration',
  logoSrc = defaultLogoImg,
  logoAlt = 'Aspirel Uganda Limited',
  heading = 'Partner with Us',
  subheading = 'One accountable partner for engineering software, industrial assets, and corporate procurement.',
}: ScrollImageToLogoProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const leftPolyRef = useRef<SVGPolygonElement>(null);
  const rightPolyRef = useRef<SVGPolygonElement>(null);
  const photoGroupRef = useRef<SVGGElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const maskId = useId().replace(/:/g, '');

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    const leftPoly = leftPolyRef.current;
    const rightPoly = rightPolyRef.current;
    const photoGroup = photoGroupRef.current;
    const logoWrap = logoWrapRef.current;
    const caption = captionRef.current;

    if (!section || !pinEl || !leftPoly || !rightPoly || !photoGroup || !logoWrap || !caption) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(photoGroup, { opacity: 0 });
      gsap.set(logoWrap, { opacity: 1, scale: 1 });
      gsap.set(caption, { opacity: 1, y: 0 });
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const state = { morph: 0 };

      const updatePolygons = () => {
        const p = state.morph;
        if (p <= 0.45) {
          const localT = p / 0.45;
          leftPoly.setAttribute('points', lerpPoints(LEFT_STAGE_1, LEFT_STAGE_2, localT));
          rightPoly.setAttribute('points', lerpPoints(RIGHT_STAGE_1, RIGHT_STAGE_2, localT));
        } else {
          const localT = (p - 0.45) / 0.55;
          leftPoly.setAttribute('points', lerpPoints(LEFT_STAGE_2, LEFT_STAGE_3, localT));
          rightPoly.setAttribute('points', lerpPoints(RIGHT_STAGE_2, RIGHT_STAGE_3, localT));
        }
      };

      updatePolygons();
      gsap.set(logoWrap, { opacity: 0, scale: 0.9 });
      gsap.set(caption, { opacity: 0, y: 24 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=220%',
          pin: pinEl,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Stage 1 -> Stage 2: Full image splits into angular zigzag & shrinks to compact mark
      tl.to(state, {
        morph: 1,
        duration: 0.72,
        ease: 'power2.inOut',
        onUpdate: updatePolygons,
      });

      // Stage 2 -> Stage 3: Geometric mark crossfades into original Aspirel logo
      tl.to(
        photoGroup,
        {
          opacity: 0,
          duration: 0.2,
          ease: 'power2.out',
        },
        0.68,
      );

      tl.to(
        logoWrap,
        {
          opacity: 1,
          scale: 1,
          duration: 0.24,
          ease: 'power2.out',
        },
        0.72,
      );

      tl.to(
        caption,
        {
          opacity: 1,
          y: 0,
          duration: 0.22,
          ease: 'power2.out',
        },
        0.78,
      );
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label={heading}
      className="relative w-full overflow-hidden border-b border-[#e5e7eb] bg-white"
    >
      <div
        ref={pinRef}
        className="relative flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-white"
      >
        {/* Stage 1 & 2: Full Teamwork Image Masked by Morphing Angular Geometric Polygons */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <mask id={`aspirel-morph-mask-${maskId}`}>
              <rect width="1440" height="900" fill="black" />
              <polygon ref={leftPolyRef} fill="white" points={lerpPoints(LEFT_STAGE_1, LEFT_STAGE_1, 0)} />
              <polygon ref={rightPolyRef} fill="white" points={lerpPoints(RIGHT_STAGE_1, RIGHT_STAGE_1, 0)} />
            </mask>
          </defs>

          <g ref={photoGroupRef} mask={`url(#aspirel-morph-mask-${maskId})`}>
            <image
              href={imageSrc}
              x="0"
              y="0"
              width="1440"
              height="900"
              preserveAspectRatio="xMidYMid slice"
            />
            <rect width="1440" height="900" fill="#112587" opacity="0.38" />
          </g>
        </svg>

        {/* Accessible Hidden Image Reference */}
        <img src={imageSrc} alt={imageAlt} className="sr-only" loading="lazy" decoding="async" />

        {/* Stage 3: Original Aspirel Logo Reveal */}
        <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center">
          <div ref={logoWrapRef} className="will-change-transform">
            <img
              src={logoSrc}
              alt={logoAlt}
              loading="lazy"
              decoding="async"
              className="h-36 w-auto object-contain sm:h-48 lg:h-56"
            />
          </div>

          <div ref={captionRef} className="mt-6 max-w-[580px]">
            <h2 className="font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[36px]">
              {heading}
            </h2>
            <p className="mt-2 font-[var(--font-body)] text-[15px] leading-[24px] text-[#4b5563] sm:text-[16px]">
              {subheading}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
