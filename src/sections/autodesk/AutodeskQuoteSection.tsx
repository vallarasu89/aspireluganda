import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import ctaMailIcon from '../../assets/icons/autodesk/cta-mail.svg';
import ctaPhoneIcon from '../../assets/icons/autodesk/cta-phone.svg';
import ctaShieldIcon from '../../assets/icons/autodesk/cta-shield.svg';
import autodeskHeroBg from '../../assets/images/autodesk/autodesk-hero-bg.png';
import { FormInput, FormTextarea } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import { CONTACT_INFO } from '../../constants/navigation';
import {
  autodeskQuoteSchema,
  type AutodeskQuoteFormValues,
} from '../../schemas/autodeskQuote';
import { submitInquiryForm } from '../../services/formSubmission';

export function AutodeskQuoteSection() {
  const [submittedCompany, setSubmittedCompany] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AutodeskQuoteFormValues>({
    resolver: zodResolver(autodeskQuoteSchema),
    defaultValues: {
      fullName: '',
      company: '',
      phone: '',
      collection: 'AEC Collection',
      details: '',
    },
  });

  const onSubmit = async (data: AutodeskQuoteFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'autodesk-quote',
      fields: {
        fullName: data.fullName,
        company: data.company,
        phone: data.phone,
        collection: data.collection,
        details: data.details,
      },
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit request.');
      return;
    }
    setSubmittedCompany(data.company);
    reset();
  };

  return (
    <section
      id="autodesk-quote-form"
      aria-labelledby="autodesk-quote-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch rounded-[12px] border border-[#e5e7eb] bg-white shadow-[0_18px_40px_-14px_rgba(15,23,42,0.12)] lg:grid-cols-12">
          {/* Left Photography-Backed Dark CTA Column matching Home FinalCtaSection */}
          <FadeInView className="relative flex flex-col justify-between overflow-hidden rounded-t-[12px] bg-[#0f172a] p-5 text-white sm:p-8 lg:col-span-7 lg:rounded-l-[12px] lg:rounded-tr-none lg:p-12">
            <img
              src={autodeskHeroBg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#0f172a]/80"
            />

            <div className="relative z-10 flex flex-col items-start gap-2">
              <div className="inline-flex items-center gap-2 rounded-[4px] border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-sm">
                <img
                  src={ctaShieldIcon}
                  alt=""
                  width={10.67}
                  height={13.33}
                  aria-hidden="true"
                  className="brightness-0 invert"
                />
                <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1px] text-[#e8c265]">
                  Official East Africa Autodesk Procurement
                </span>
              </div>

              <h2
                id="autodesk-quote-heading"
                className="mt-2 font-[var(--font-heading)] text-[24px] font-bold leading-[1.22] tracking-[-0.02em] text-white sm:text-[34px] lg:text-[38px]"
              >
                Ready to choose your Autodesk software?
              </h2>

              <p className="mt-2 max-w-[560px] font-[var(--font-body)] text-[14.5px] leading-[24px] text-[#e2e8f0] sm:text-[16.5px] sm:leading-[26px]">
                Tell us about your team size, projects, or existing licenses. Our Kampala
                technical account team will issue an official itemized quotation within 4
                business hours.
              </p>
            </div>

            <div className="relative z-10 mt-6 flex flex-col items-start gap-2.5 border-t border-white/15 pt-5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-[var(--font-body)] text-[14px] font-semibold text-[#e8c265] transition-colors hover:text-[#ffdf96] hover:underline sm:text-[15px]"
              >
                <img
                  src={ctaPhoneIcon}
                  alt=""
                  width={15}
                  height={15}
                  aria-hidden="true"
                  className="brightness-0 invert"
                />
                <span>Direct: {CONTACT_INFO.phone}</span>
              </a>

              <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                ·
              </span>

              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex items-center gap-2 font-[var(--font-body)] text-[14px] font-semibold text-white transition-colors hover:text-[#e8c265] hover:underline sm:text-[15px]"
              >
                <img
                  src={ctaMailIcon}
                  alt=""
                  width={16.67}
                  height={13.33}
                  aria-hidden="true"
                  className="brightness-0 invert"
                />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </FadeInView>

          {/* Right In-Page Quote Form Column */}
          <FadeInView delay={0.08} className="bg-white p-5 sm:p-8 lg:col-span-5 lg:p-10">
            <h3 className="font-[var(--font-heading)] text-[19px] font-bold leading-[26px] text-[#161b2a]">
              Request an Autodesk Quote
            </h3>
            <p className="mt-1 font-[var(--font-body)] text-[14px] leading-[22px] text-[#4b5563]">
              Instant procurement response for corporate &amp; institutional buyers.
            </p>

            {submittedCompany ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex flex-col gap-3 rounded-[8px] border border-[#e5e7eb] bg-[#f8f9fb] p-5"
              >
                <p className="font-[var(--font-heading)] text-[16px] font-bold text-[#161b2a]">
                  Quotation Request Received
                </p>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#4b5563]">
                  Thank you, <span className="font-semibold text-[#161b2a]">{submittedCompany}</span>.
                  Our Kampala Autodesk desk will send an itemized proforma quotation
                  within 4 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedCompany(null)}
                  className="self-start font-[var(--font-body)] text-[13px] font-semibold text-[#112587] underline underline-offset-2 cursor-pointer"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="mt-5 flex flex-col gap-3.5"
              >
                <FormInput
                  id="aq-fullName"
                  type="text"
                  variant="tinted"
                  fieldSize="md"
                  label="Full Name & Title"
                  placeholder="e.g. Eng. Sarah Namukasa"
                  error={errors.fullName?.message}
                  {...register('fullName')}
                />

                <FormInput
                  id="aq-company"
                  type="text"
                  variant="tinted"
                  fieldSize="md"
                  label="Company / Organization"
                  placeholder="Consultancy or Institution Name"
                  error={errors.company?.message}
                  {...register('company')}
                />

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <FormInput
                    id="aq-phone"
                    type="tel"
                    variant="tinted"
                    fieldSize="md"
                    label="Phone / WhatsApp"
                    placeholder="+256 700 000000"
                    error={errors.phone?.message}
                    {...register('phone')}
                  />

                  <Controller
                    name="collection"
                    control={control}
                    render={({ field }) => (
                      <SearchableDropdown
                        id="aq-collection"
                        variant="tinted"
                        fieldSize="md"
                        label="Software Collection"
                        options={[
                          'AEC Collection',
                          'PD&M Collection',
                          'Autodesk Forma',
                          'M&E Collection',
                          'AutoCAD / AutoCAD LT',
                        ]}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </div>

                <FormTextarea
                  id="aq-details"
                  variant="tinted"
                  rows={3}
                  label="Seats / License Requirement Details"
                  placeholder="e.g. 5 AEC seats, renewal for Ntinda Kampala office..."
                  error={errors.details?.message}
                  {...register('details')}
                />

                {submitError && (
                  <p
                    role="alert"
                    className="rounded-[6px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700"
                  >
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#112587] px-6 font-[var(--font-heading)] text-[14.5px] font-semibold text-white transition-colors hover:bg-[#0d1d6b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
                  <span>{isSubmitting ? 'Sending...' : 'Send Request Now'}</span>
                </button>
              </form>
            )}
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
