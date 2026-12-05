import step1Icon from '../../assets/icons/contact/step-1.svg';
import step1MetaIcon from '../../assets/icons/contact/step-1-meta.svg';
import step2Icon from '../../assets/icons/contact/step-2.svg';
import step2MetaIcon from '../../assets/icons/contact/step-2-meta.svg';
import step3Icon from '../../assets/icons/contact/step-3.svg';
import step3MetaIcon from '../../assets/icons/contact/step-3-meta.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CONTACT_STEPS } from '../../constants/contactData';
import type { ContactStepItem } from '../../types/contact';

const STEP_ICON_MAP: Record<ContactStepItem['iconKey'], string> = {
  step1: step1Icon,
  step2: step2Icon,
  step3: step3Icon,
};

const META_ICON_MAP: Record<ContactStepItem['metaIconKey'], string> = {
  meta1: step1MetaIcon,
  meta2: step2MetaIcon,
  meta3: step3MetaIcon,
};

export function WhatHappensNextSection() {
  return (
    <section
      id="what-happens-next"
      aria-labelledby="what-happens-next-heading"
      className="bg-[#f2f3ff] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[672px] text-center">
          <p className="text-xs font-bold tracking-[0.6px] text-[#112587] uppercase">
            Standard Operating Procedure
          </p>
          <h2
            id="what-happens-next-heading"
            className="mt-2 font-['Poppins'] text-3xl font-bold tracking-[-0.36px] text-[#161b2a] sm:text-[36px] sm:leading-[44px]"
          >
            What Happens Next?
          </h2>
          <p className="mt-2 text-base leading-[26px] text-[#555b6e]">
            Our institutional workflow ensures complete transparency from receipt of specification
            to formal contract execution.
          </p>
        </FadeInView>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CONTACT_STEPS.map((item, index) => (
            <FadeInView key={item.step} delay={index * 0.06} className="flex">
              <article className="flex w-full flex-col justify-between rounded-[8px] bg-white p-8 shadow-md">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-[12px] bg-[#e8c265] font-['Poppins'] text-base font-bold text-[#251a00] shadow-xs">
                      {item.step}
                    </span>
                    <img
                      src={STEP_ICON_MAP[item.iconKey]}
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-6 object-contain"
                    />
                  </div>

                  <h3 className="mt-6 font-['Poppins'] text-lg font-bold text-[#161b2a]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[22.75px] text-[#555b6e]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-[#f0f2fb] pt-4 text-xs font-semibold tracking-[0.48px] text-[#112587]">
                  <img
                    src={META_ICON_MAP[item.metaIconKey]}
                    alt=""
                    aria-hidden="true"
                    className="size-3.5 shrink-0"
                  />
                  <span>{item.metaLabel}</span>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
