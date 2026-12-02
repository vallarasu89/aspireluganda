import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import partnerReach from '../../assets/icons/partners/partner-reach.svg';
import partnerInstitutions from '../../assets/icons/partners/partner-institutions.svg';
import partnerSupport from '../../assets/icons/partners/partner-support.svg';
import partnerLegal from '../../assets/icons/partners/partner-legal.svg';
import partnerSubmit from '../../assets/icons/partners/partner-submit.svg';
import { BECOME_PARTNER_BENEFITS } from '../../constants/partnersData';
import {
  PARTNER_SECTOR_OPTIONS,
  partnerInquirySchema,
  type PartnerInquiryFormData,
} from '../../schemas/partnerInquiry';
import { submitInquiryForm } from '../../services/formSubmission';
import type { BecomePartnerBenefit } from '../../types/partners';
import { FadeInView } from '../../components/common/MotionPrimitives';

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
      className="bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <FadeInView className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[1.2px] text-[#112587] uppercase">
              Manufacturer &amp; OEM Alliances
            </p>
            <h2
              id="become-partner-heading"
              className="mt-2 font-['Poppins'] text-3xl font-semibold tracking-tight text-[#161b2a] sm:text-[36px] sm:leading-[44px]"
            >
              Become a Brand Partner
            </h2>
            <p className="mt-3 text-base leading-[26px] text-[#555b6e]">
              Are you a global manufacturer or authorized distributor looking to establish or
              expand your presence in Uganda and the East African Community? Partner with
              Aspirel for compliant market entry.
            </p>

            <div className="mt-8 space-y-5">
              {BECOME_PARTNER_BENEFITS.map((benefit) => (
                <div key={benefit.id} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eaedff]">
                    <img
                      src={BENEFIT_ICON_MAP[benefit.iconKey]}
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-['Poppins'] text-base font-semibold text-[#161b2a]">
                      {benefit.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#555b6e]">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeInView>

          <FadeInView className="lg:col-span-7">
            <div className="rounded-2xl border border-[#e3e7fc] bg-[#faf8ff] p-6 shadow-sm sm:p-8">
              <h3 className="font-['Poppins'] text-xl font-semibold text-[#161b2a]">
                Partner Representation Inquiry
              </h3>
              <p className="mt-1 text-sm text-[#555b6e]">
                Share your product portfolio and regional distribution goals with our alliances team.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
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
                      className="w-full rounded-lg border border-[#d6dcf5] bg-white px-3.5 py-2.5 text-sm text-[#161b2a] placeholder:text-[#8b92a8] focus:border-[#112587] focus:outline-none focus:ring-2 focus:ring-[#112587]/20"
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
                      className="w-full rounded-lg border border-[#d6dcf5] bg-white px-3.5 py-2.5 text-sm text-[#161b2a] placeholder:text-[#8b92a8] focus:border-[#112587] focus:outline-none focus:ring-2 focus:ring-[#112587]/20"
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
                      className="w-full rounded-lg border border-[#d6dcf5] bg-white px-3.5 py-2.5 text-sm text-[#161b2a] placeholder:text-[#8b92a8] focus:border-[#112587] focus:outline-none focus:ring-2 focus:ring-[#112587]/20"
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
                      className="w-full rounded-lg border border-[#d6dcf5] bg-white px-3.5 py-2.5 text-sm text-[#161b2a] placeholder:text-[#8b92a8] focus:border-[#112587] focus:outline-none focus:ring-2 focus:ring-[#112587]/20"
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
                    className="w-full rounded-lg border border-[#d6dcf5] bg-white px-3.5 py-2.5 text-sm text-[#161b2a] focus:border-[#112587] focus:outline-none focus:ring-2 focus:ring-[#112587]/20"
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
                    rows={4}
                    placeholder="Briefly describe your product lines, certifications, and East Africa representation objectives..."
                    {...register('productOverview')}
                    className="w-full rounded-lg border border-[#d6dcf5] bg-white px-3.5 py-2.5 text-sm text-[#161b2a] placeholder:text-[#8b92a8] focus:border-[#112587] focus:outline-none focus:ring-2 focus:ring-[#112587]/20"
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
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#112587] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0c1b66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <img src={partnerSubmit} alt="" aria-hidden="true" className="h-4 w-4" />
                  <span>
                    {submitState.status === 'submitting'
                      ? 'Submitting Inquiry...'
                      : 'Submit Partner Application'}
                  </span>
                </button>
              </form>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
