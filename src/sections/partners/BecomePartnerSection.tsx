import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Send, ShieldCheck } from 'lucide-react';
import partnerReach from '../../assets/icons/partners/partner-reach.svg';
import partnerInstitutions from '../../assets/icons/partners/partner-institutions.svg';
import partnerSupport from '../../assets/icons/partners/partner-support.svg';
import partnerLegal from '../../assets/icons/partners/partner-legal.svg';
import customErpVisualImg from '../../assets/images/software-licensing/custom-erp-visual-banner.jpg';
import { BECOME_PARTNER_BENEFITS } from '../../constants/partnersData';
import {
  PARTNER_SECTOR_OPTIONS,
  partnerInquirySchema,
  type PartnerInquiryFormData,
} from '../../schemas/partnerInquiry';
import { submitInquiryForm } from '../../services/formSubmission';
import type { BecomePartnerBenefit } from '../../types/partners';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';

const BENEFIT_ICON_MAP: Record<BecomePartnerBenefit['iconKey'], string> = {
  reach: partnerReach,
  institutions: partnerInstitutions,
  support: partnerSupport,
  legal: partnerLegal,
};

export function BecomePartnerSection() {
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'error';
    message?: string;
  }>({ status: 'idle' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PartnerInquiryFormData>({
    resolver: zodResolver(partnerInquirySchema),
    defaultValues: {
      companyName: '',
      contactPerson: '',
      email: '',
      country: '',
      sector: '',
      productOverview: '',
    },
  });

  const onSubmit = async (data: PartnerInquiryFormData) => {
    setSubmitState({ status: 'submitting' });
    const result = await submitInquiryForm({
      formType: 'partner-representation',
      fields: {
        companyName: data.companyName,
        contactPerson: data.contactPerson,
        email: data.email,
        country: data.country,
        sector: data.sector,
        productOverview: data.productOverview,
      },
    });

    if (result.ok) {
      setSubmitState({
        status: 'success',
        message:
          'Thank you. Your partner representation inquiry has been received by our alliances team.',
      });
      reset();
      return;
    }

    setSubmitState({
      status: 'error',
      message:
        result.error ??
        'Unable to submit your inquiry at this moment. Please try again or contact info@aspireluganda.com.',
    });
  };

  return (
    <section
      id="become-a-partner"
      aria-labelledby="become-partner-heading"
      className="border-b border-white/10 bg-[#0f172a] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="max-w-[680px]">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              MANUFACTURER &amp; OEM ALLIANCES
            </p>
          </div>
          <h2
            id="become-partner-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[40px]"
          >
            Become a Brand Partner
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#cbd5e1]">
            Are you a global manufacturer or authorized distributor looking to establish or expand
            your presence in Uganda and the East African Community? Partner with Aspirel for
            compliant market entry.
          </p>
        </FadeInView>

        {/* 4-Phase / 4-Pillar Dark Glass Benefit Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BECOME_PARTNER_BENEFITS.map((benefit, index) => (
            <MotionCard
              key={benefit.id}
              delay={index * 0.06}
              hoverY={-5}
              className="group relative flex flex-col justify-between gap-5 overflow-hidden rounded-[14px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xs transition-colors duration-300 hover:border-[#e8c265]/50 hover:bg-white/[0.08]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#e8c265] to-[#112587] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#e8c265]/15 font-[var(--font-heading)] text-[15px] font-bold text-[#e8c265] transition-colors duration-300 group-hover:bg-[#e8c265] group-hover:text-[#0f172a]">
                    0{index + 1}
                  </span>
                  <img
                    src={BENEFIT_ICON_MAP[benefit.iconKey]}
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5 object-contain brightness-0 invert opacity-75"
                  />
                </div>
                <h3 className="font-[var(--font-heading)] text-[17px] font-bold leading-[24px] text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#cbd5e1]">
                  {benefit.description}
                </p>
              </div>
              <div className="flex items-center gap-2 border-t border-white/10 pt-3 font-[var(--font-body)] text-[11.5px] font-semibold uppercase tracking-[0.5px] text-[#e8c265]">
                <ShieldCheck className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Authorized Channel</span>
              </div>
            </MotionCard>
          ))}
        </div>

        {/* Elevated Inquiry Desk Container */}
        <FadeInView
          y={28}
          className="relative mt-12 overflow-hidden rounded-[20px] border border-white/10 bg-[#0b1644] p-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] sm:p-10 lg:p-12"
        >
          <img
            src={customErpVisualImg}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f172a]/92 via-[#0b1644]/85 to-[#0f172a]/92"
          />

          <div className="relative z-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
                PARTNER ENQUIRY DESK
              </p>
              <h3 className="mt-2.5 font-[var(--font-heading)] text-[26px] font-bold leading-[1.2] text-white sm:text-[32px]">
                Partner Representation Inquiry
              </h3>
              <p className="mt-3 font-[var(--font-body)] text-[15px] leading-[24px] text-[#e2e8f0]">
                Share your product portfolio, certifications, and East Africa distribution goals
                with our Kampala alliances desk.
              </p>

              <div className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-[13px] text-[#cbd5e1]">
                <p className="flex items-center gap-2">
                  <ArrowRight className="size-4 text-[#e8c265]" aria-hidden="true" />
                  <span>Direct commercial &amp; PPDA compliance review</span>
                </p>
                <p className="flex items-center gap-2">
                  <ArrowRight className="size-4 text-[#e8c265]" aria-hidden="true" />
                  <span>Response within 2 business days from Kampala HQ</span>
                </p>
              </div>
            </div>

            <div className="rounded-[16px] bg-white p-6 text-[#161b2a] shadow-xl sm:p-8 lg:col-span-7">
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="partner-company"
                      className="mb-1.5 block text-xs font-semibold text-[#161b2a]"
                    >
                      Company / Manufacturer Name *
                    </label>
                    <input
                      id="partner-company"
                      type="text"
                      placeholder="e.g. Acme Industrial GmbH"
                      {...register('companyName')}
                      className="w-full rounded-[10px] border border-[#dce3f5] bg-[#f8f9fd] px-3.5 py-2.5 text-sm text-[#161b2a] placeholder:text-[#8b92a8] focus:border-[#112587] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#112587]/20"
                    />
                    {errors.companyName && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.companyName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="partner-contact"
                      className="mb-1.5 block text-xs font-semibold text-[#161b2a]"
                    >
                      Contact Person *
                    </label>
                    <input
                      id="partner-contact"
                      type="text"
                      placeholder="Full name & title"
                      {...register('contactPerson')}
                      className="w-full rounded-[10px] border border-[#dce3f5] bg-[#f8f9fd] px-3.5 py-2.5 text-sm text-[#161b2a] placeholder:text-[#8b92a8] focus:border-[#112587] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#112587]/20"
                    />
                    {errors.contactPerson && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.contactPerson.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="partner-email"
                      className="mb-1.5 block text-xs font-semibold text-[#161b2a]"
                    >
                      Corporate Email *
                    </label>
                    <input
                      id="partner-email"
                      type="email"
                      placeholder="alliances@company.com"
                      {...register('email')}
                      className="w-full rounded-[10px] border border-[#dce3f5] bg-[#f8f9fd] px-3.5 py-2.5 text-sm text-[#161b2a] placeholder:text-[#8b92a8] focus:border-[#112587] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#112587]/20"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="partner-country"
                      className="mb-1.5 block text-xs font-semibold text-[#161b2a]"
                    >
                      Origin Country *
                    </label>
                    <input
                      id="partner-country"
                      type="text"
                      placeholder="e.g. Germany, UAE, India"
                      {...register('country')}
                      className="w-full rounded-[10px] border border-[#dce3f5] bg-[#f8f9fd] px-3.5 py-2.5 text-sm text-[#161b2a] placeholder:text-[#8b92a8] focus:border-[#112587] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#112587]/20"
                    />
                    {errors.country && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.country.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="partner-sector"
                    className="mb-1.5 block text-xs font-semibold text-[#161b2a]"
                  >
                    Primary Industry Sector *
                  </label>
                  <select
                    id="partner-sector"
                    {...register('sector')}
                    className="w-full rounded-[10px] border border-[#dce3f5] bg-[#f8f9fd] px-3.5 py-2.5 text-sm text-[#161b2a] focus:border-[#112587] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#112587]/20"
                  >
                    <option value="">Select primary sector...</option>
                    {PARTNER_SECTOR_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.sector && (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {errors.sector.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="partner-overview"
                    className="mb-1.5 block text-xs font-semibold text-[#161b2a]"
                  >
                    Product Portfolio &amp; Partnership Overview *
                  </label>
                  <textarea
                    id="partner-overview"
                    rows={3}
                    placeholder="Briefly describe your product lines, certifications, and East Africa representation objectives..."
                    {...register('productOverview')}
                    className="w-full rounded-[10px] border border-[#dce3f5] bg-[#f8f9fd] px-3.5 py-2.5 text-sm text-[#161b2a] placeholder:text-[#8b92a8] focus:border-[#112587] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#112587]/20"
                  />
                  {errors.productOverview && (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {errors.productOverview.message}
                    </p>
                  )}
                </div>

                {submitState.status === 'error' && submitState.message && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                  >
                    {submitState.message}
                  </div>
                )}

                {submitState.status === 'success' && submitState.message && (
                  <div
                    role="status"
                    className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                  >
                    {submitState.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#e8c265] px-6 py-3.5 font-[var(--font-heading)] text-sm font-semibold text-[#161b2a] shadow-md transition-colors hover:bg-[#dfb54d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c265] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="size-4" aria-hidden="true" />
                  <span>
                    {submitState.status === 'submitting'
                      ? 'Submitting Inquiry...'
                      : 'Submit Partner Application'}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
