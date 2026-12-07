import { FadeInView } from '../../components/common/MotionPrimitives';
import { SURVEILLANCE_CARDS } from '../../constants/securityData';
import eyebrowIcon from '../../assets/icons/security/sec-eyebrow.svg';
import dispatchIcon from '../../assets/icons/security/sec-dispatch.svg';
import arrowIcon from '../../assets/icons/security/sec-arrow.svg';

export function SecuritySurveillanceSection() {
  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[1.2px] text-[#b8963e]">
                <img src={eyebrowIcon} alt="" className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Physical Infrastructure Defense</span>
              </div>
              <h2 className="mt-2 font-[var(--font-heading)] text-[28px] sm:text-[34px] font-bold leading-[1.2] tracking-[-0.5px] text-slate-900">
                CCTV, access control and security screening
              </h2>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-[12px] font-semibold text-slate-700">
              <img src={dispatchIcon} alt="" className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Commercial &amp; Enterprise Dispatch</span>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SURVEILLANCE_CARDS.map((card) => (
              <article
                key={card.id}
                id={card.id}
                className="group relative flex flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)] scroll-mt-36"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 transition-colors duration-300 group-hover:bg-[#112587]">
                    <img
                      src={card.icon}
                      alt=""
                      className="h-5 w-5 transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[1.3] text-slate-900">
                    {card.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-slate-600">
                    {card.description}
                  </p>

                  <a
                    href="#security-rfp"
                    className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1a2881] transition-colors hover:text-[#b8963e]"
                  >
                    <span>{card.ctaLabel}</span>
                    <img
                      src={arrowIcon}
                      alt=""
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
