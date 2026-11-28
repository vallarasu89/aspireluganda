import storyHistoryIcon from '../../assets/icons/about/story-history.svg';
import storyCertifiedIcon from '../../assets/icons/about/story-certified.svg';
import ourStoryCollabImg from '../../assets/images/about/our-story-collaboration.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { STORY_STATS } from '../../constants/aboutData';

export function OurStorySection() {
  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Content Column */}
          <FadeInView className="flex flex-col gap-4 lg:col-span-6">
            <div className="flex items-center gap-1.5">
              <img
                src={storyHistoryIcon}
                alt=""
                width={16.25}
                height={13.33}
                aria-hidden="true"
                className="shrink-0"
              />
              <span className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
                OUR EVOLUTION
              </span>
            </div>

            <h2
              id="our-story-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              From ICT distributor to multi-line supplier
            </h2>

            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)]">
              Aspirel Uganda Limited began as a focused ICT solutions provider and hardware
              reseller. Through our involvement in major civil works, national utility expansions,
              infrastructure developments, and corporate institutional projects across the region, we
              gained firsthand insight into a recurring challenge in the Ugandan marketplace:
              organizations and project managers often had to rely on multiple suppliers to meet
              their technology, equipment, and infrastructure needs.
            </p>

            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)]">
              Recognizing this gap, we evolved our business to become a trusted multi-line
              institutional supplier, providing integrated solutions under one roof. Today, Aspirel
              bridges the gap between digital innovation and physical infrastructure by combining
              world-class design and engineering software, including Autodesk Forma, Revit, AutoCAD
              and Civil 3D, with a comprehensive range of industrial and mechanical equipment,
              surveying instruments, electrical supplies, construction supplies, and corporate
              office furnishings.
            </p>

            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)]">
              Our approach is built on simplifying procurement, strengthening project delivery, and
              providing organizations with a reliable, technically capable partner who understands
              both the digital tools and physical resources required to bring projects to life.
            </p>

            <div className="pt-2">
              <div className="grid grid-cols-1 gap-4 rounded-[8px] bg-[var(--color-surface-alt)] p-4 sm:grid-cols-2">
                {STORY_STATS.map((stat) => (
                  <div key={stat.id} className="flex flex-col">
                    <span
                      className={`font-[var(--font-heading)] text-[32px] font-bold leading-[40px] tracking-[-0.36px] sm:text-[36px] sm:leading-[44px] ${stat.valueColorClass}`}
                    >
                      {stat.value}
                    </span>
                    <span className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </FadeInView>

          {/* Visual / Image Column */}
          <FadeInView delay={0.1} className="relative pb-6 lg:col-span-6 lg:pb-0">
            <div className="relative overflow-hidden rounded-[8px] bg-[var(--color-on-dark)] shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)]">
              <img
                src={ourStoryCollabImg}
                alt="Aspirel engineers and procurement officers collaborating on site-ready specifications"
                width={596}
                height={447}
                className="h-[340px] w-full object-cover sm:h-[447px]"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[rgba(43,48,63,0.8)] via-transparent to-transparent p-6">
                <div>
                  <p className="font-[var(--font-body)] text-[16px] font-bold leading-[24px] tracking-[0.16px] text-[var(--color-white)]">
                    On-the-ground technical collaboration
                  </p>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
                    Engineers and commercial procurement officers aligning on site-ready
                    specifications.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10 mx-4 -mt-6 flex max-w-[320px] items-center gap-2 rounded-[8px] bg-[var(--color-surface)] p-4 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] lg:absolute lg:-bottom-6 lg:-left-6 lg:mx-0 lg:mt-0">
              <div className="flex size-[48px] shrink-0 items-center justify-center rounded-[4px] bg-[var(--color-surface-tint)]">
                <img
                  src={storyCertifiedIcon}
                  alt=""
                  width={25.67}
                  height={24.5}
                  aria-hidden="true"
                  className="shrink-0"
                />
              </div>
              <div>
                <p className="font-[var(--font-body)] text-[14px] font-bold leading-[20px] tracking-[0.28px] text-[var(--color-ink-dark)]">
                  Registered Vendor
                </p>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  PPDA &amp; URA Fully Certified Entity
                </p>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
