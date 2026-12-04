import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import whatsappDeskIcon from '../../assets/icons/whatsapp-desk.svg';
<<<<<<< HEAD
<<<<<<< HEAD
import { FormInput, FormTextarea } from '../../components/common/FormField';
=======
import ctaBgImg from '../../assets/images/procurement/hero-logistics.png';
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
=======
import ctaBgImg from '../../assets/images/all images/hero-logistics.webp';
>>>>>>> 8d9032dd1d18f68e12edd8dc27aea7d324545f3a
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CONTACT_INFO } from '../../constants/navigation';
import { requisitionSchema, type RequisitionFormValues } from '../../schemas/requisition';
import { submitInquiryForm } from '../../services/formSubmission';

export function FinalCtaSection() {
  const [submittedOrg, setSubmittedOrg] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RequisitionFormValues>({
    resolver: zodResolver(requisitionSchema),
    defaultValues: {
      organization: '',
      email: '',
      requirements: '',
    },
  });

  const onSubmit = async (data: RequisitionFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'home-express-requisition',
      fields: {
        organization: data.organization,
        email: data.email,
        requirements: data.requirements,
      },
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit requisition.');
      return;
    }
    setSubmittedOrg(data.organization);
    reset();
  };

  return (
    <section
      id="get-a-quote"
      aria-labelledby="quote-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-[8px] border border-[#e5e7eb] bg-white lg:grid-cols-12">
          {/* Left Photography-Backed Brand CTA Column */}
          <FadeInView className="relative flex flex-col justify-between overflow-hidden bg-[#0f172a] p-8 text-white sm:p-10 lg:col-span-7 lg:p-12">
            <img
              src={ctaBgImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f172a]/92 via-[#0f172a]/80 to-[#0f172a]/65"
            />

            <div className="relative z-10">
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
                Direct Procurement Channel
              </p>

              <h2
                id="quote-heading"
                className="mt-3 font-[var(--font-heading)] text-[28px] font-bold leading-[1.24] tracking-[-0.02em] text-white sm:text-[34px]"
              >
                Tell us what you need. One quotation, one partner.
              </h2>

              <p className="mt-3.5 max-w-[540px] font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#e2e8f0]">
                Send your Bill of Quantities or request a custom enterprise quotation today.
                Our Kampala procurement desk responds within 4 business hours with certified
                specs and pricing.
              </p>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-[#e8c265] px-6 font-[var(--font-heading)] text-[14.5px] font-semibold text-[#161b2a] transition-colors hover:bg-[#dfb54d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Open Full Quote Desk</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>

              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border border-white/25 bg-white/10 px-5 font-[var(--font-heading)] text-[14.5px] font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <img
                  src={whatsappDeskIcon}
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span>WhatsApp Direct Desk</span>
              </a>
            </div>
          </FadeInView>

          {/* Right Express Requisition Form */}
          <FadeInView delay={0.08} className="bg-white p-8 sm:p-10 lg:col-span-5">
            <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[#161b2a]">
              Express Requisition
            </h3>

            {submittedOrg ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 flex flex-col gap-3 rounded-[6px] border border-[#e5e7eb] bg-[#f8f9fb] p-4 text-[#4b5563]"
              >
                <p className="font-[var(--font-heading)] text-[15px] font-semibold text-[#161b2a]">
                  Requisition Received
                </p>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px]">
                  Thank you, <span className="font-semibold">{submittedOrg}</span>. Our Kampala
                  procurement desk will respond within 4 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedOrg(null)}
                  className="cursor-pointer self-start font-[var(--font-body)] text-[13px] font-semibold text-[#112587] underline underline-offset-2"
                >
                  Submit another requisition
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="mt-4 flex flex-col gap-3.5"
              >
<<<<<<< HEAD
                <FormInput
                  id="express-requisition-org"
                  type="text"
                  variant="tinted"
                  fieldSize="md"
                  label="Full Name / Organization"
                  placeholder="e.g. TotalEnergies E&P Uganda"
                  error={errors.organization?.message}
                  {...register('organization')}
                />

                <FormInput
                  id="express-requisition-email"
                  type="email"
                  variant="tinted"
                  fieldSize="md"
                  label="Corporate Email Address"
                  placeholder="procurement@company.com"
                  error={errors.email?.message}
                  {...register('email')}
                />

                <FormTextarea
                  id="express-requisition-requirements"
                  variant="tinted"
                  rows={3}
                  label="Items or Software Required"
                  placeholder="Specify software seats, quantities or attach BOQ reference..."
                  className="min-h-[90px]"
                  error={errors.requirements?.message}
                  {...register('requirements')}
                />
=======
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="express-requisition-org"
                    className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] text-[#4b5563]"
                  >
                    Full Name / Organization
                  </label>
                  <input
                    id="express-requisition-org"
                    type="text"
                    placeholder="e.g. TotalEnergies E&P Uganda"
                    aria-invalid={Boolean(errors.organization)}
                    aria-describedby={errors.organization ? 'error-organization' : undefined}
                    {...register('organization')}
                    className="h-11 w-full rounded-[6px] border border-[#d1d5db] bg-[#f8f9fb] px-3.5 font-[var(--font-body)] text-[14px] text-[#161b2a] placeholder:text-[#9ca3af] focus:border-[#112587] focus:bg-white focus:outline-none"
                  />
                  {errors.organization && (
                    <p id="error-organization" role="alert" className="text-[12px] text-red-600">
                      {errors.organization.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="express-requisition-email"
                    className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] text-[#4b5563]"
                  >
                    Corporate Email Address
                  </label>
                  <input
                    id="express-requisition-email"
                    type="email"
                    placeholder="procurement@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    {...register('email')}
                    className="h-11 w-full rounded-[6px] border border-[#d1d5db] bg-[#f8f9fb] px-3.5 font-[var(--font-body)] text-[14px] text-[#161b2a] placeholder:text-[#9ca3af] focus:border-[#112587] focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p id="error-email" role="alert" className="text-[12px] text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="express-requisition-requirements"
                    className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] text-[#4b5563]"
                  >
                    Items or Software Required
                  </label>
                  <textarea
                    id="express-requisition-requirements"
                    rows={3}
                    placeholder="Specify software seats, quantities or attach BOQ reference..."
                    aria-invalid={Boolean(errors.requirements)}
                    aria-describedby={errors.requirements ? 'error-requirements' : undefined}
                    {...register('requirements')}
                    className="min-h-[88px] w-full resize-y rounded-[6px] border border-[#d1d5db] bg-[#f8f9fb] p-3 font-[var(--font-body)] text-[14px] leading-[22px] text-[#161b2a] placeholder:text-[#9ca3af] focus:border-[#112587] focus:bg-white focus:outline-none"
                  />
                  {errors.requirements && (
                    <p id="error-requirements" role="alert" className="text-[12px] text-red-600">
                      {errors.requirements.message}
                    </p>
                  )}
                </div>
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0

                <div className="pt-1">
                  {submitError && (
                    <p
                      role="alert"
                      className="mb-3 rounded-[6px] border border-red-200 bg-red-50 px-3 py-2 font-[var(--font-body)] text-[13px] text-red-700"
                    >
                      {submitError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-[6px] bg-[#112587] px-5 font-[var(--font-heading)] text-[14.5px] font-semibold text-white transition-colors hover:bg-[#0d1d6b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Requisition'}
                  </button>
                </div>
              </form>
            )}
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
