import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import ctaBadgeBoltIcon from '../../assets/icons/technology/cta-badge-bolt.svg';
import ctaMailIcon from '../../assets/icons/technology/cta-mail.svg';
import ctaWhatsappIcon from '../../assets/icons/technology/cta-whatsapp.svg';
import heroPartnerOfficeImg from '../../assets/images/technology/hero-partner-office.png';
import { ActionButton } from '../../components/common/ActionButton';
import { FormInput } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import { CONTACT_INFO } from '../../constants/navigation';
import { TECH_QUOTE_PRODUCT_OPTIONS } from '../../constants/technologyData';
import {
  technologyQuoteSchema,
  type TechnologyQuoteFormValues,
} from '../../schemas/technologyQuote';
import { submitInquiryForm } from '../../services/formSubmission';

export function TechQuoteSection() {
  const [submittedValues, setSubmittedValues] = useState<TechnologyQuoteFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TechnologyQuoteFormValues>({
    resolver: zodResolver(technologyQuoteSchema),
    defaultValues: {
      organization: '',
      contactPerson: '',
      phone: '',
      productLine: TECH_QUOTE_PRODUCT_OPTIONS[0],
    },
  });

  const onSubmit = async (values: TechnologyQuoteFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'technology-quote',
      fields: {
        organization: values.organization,
        contactPerson: values.contactPerson,
        phone: values.phone,
        productLine: values.productLine,
      },
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit quote request.');
      return;
    }
    setSubmittedValues(values);
  };

  const handleReset = () => {
    setSubmittedValues(null);
    reset();
  };

  return (
    <section
      id="tech-quote"
      aria-labelledby="tech-quote-heading"
      className="scroll-mt-36 border-b border-[#e5e7eb] bg-[#f8f9fb] py-8 lg:py-10"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white shadow-[0_18px_40px_-14px_rgba(15,23,42,0.12)] lg:grid-cols-12">
          {/* Left Photography-Backed Dark CTA Column */}
          <FadeInView className="relative flex flex-col justify-between overflow-hidden bg-[#0f172a] p-4 text-white sm:p-8 lg:col-span-7 lg:p-10">
            <img
              src={heroPartnerOfficeImg}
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
                  src={ctaBadgeBoltIcon}
                  alt=""
                  width={12}
                  height={13.33}
                  aria-hidden="true"
                  className="shrink-0 brightness-0 invert"
                />
                <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1px] text-[#e8c265]">
                  Fast B2B Quotation Service
                </span>
              </div>

              <h2
                id="tech-quote-heading"
                className="mt-2 font-[var(--font-heading)] text-[24px] font-bold leading-[1.22] tracking-[-0.02em] text-white sm:text-[34px] lg:text-[38px]"
              >
                Tell us what technology you need
              </h2>

              <p className="mt-2 max-w-[560px] font-[var(--font-body)] text-[14.5px] leading-[24px] text-[#e2e8f0] sm:text-[16.5px] sm:leading-[26px]">
                Submit your required software seat quantities, computer hardware specifications, or
                surveying equipment requirements. We prepare formal pro-forma invoices with TIN and
                tax breakdown within 2 to 4 business hours.
              </p>
            </div>

            <div className="relative z-10 mt-6 flex flex-col gap-3 border-t border-white/15 pt-5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={`${CONTACT_INFO.emailHref}?subject=Technology%20RFP%20-%20Aspirel%20Uganda`}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[6px] bg-[#e8c265] px-5 font-[var(--font-heading)] text-[14px] font-semibold text-[#161b2a] shadow-sm transition-colors hover:bg-[#dfb54d] sm:w-auto"
              >
                <img
                  src={ctaMailIcon}
                  alt=""
                  width={15.83}
                  height={13.33}
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span>Email Technology RFP</span>
              </a>

              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[6px] bg-[var(--color-whatsapp)] px-5 font-[var(--font-heading)] text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[var(--color-whatsapp-hover)] sm:w-auto"
              >
                <img
                  src={ctaWhatsappIcon}
                  alt=""
                  width={16.67}
                  height={16.67}
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span>Chat with an Specialist</span>
              </a>
            </div>
          </FadeInView>

          {/* Right Quick Quote Form Column */}
          <FadeInView delay={0.08} className="bg-white p-4 sm:p-8 lg:col-span-5 lg:p-9">
            <h3 className="font-[var(--font-heading)] text-[19px] font-bold leading-[26px] text-[#161b2a]">
              Instant Quotation Request
            </h3>

            {submittedValues ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex flex-col items-start gap-3 rounded-[8px] border border-[#e5e7eb] bg-[#f8f9fb] p-5"
              >
                <div className="flex items-center gap-2 text-[#15803d]">
                  <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
                  <p className="font-[var(--font-heading)] text-[16px] font-bold text-[#161b2a]">
                    Quotation Request Prepared
                  </p>
                </div>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#4b5563]">
                  Thank you, <strong>{submittedValues.contactPerson}</strong> (
                  {submittedValues.organization}). Your inquiry for{' '}
                  <strong>{submittedValues.productLine}</strong> is ready for our Kampala desk.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-1 cursor-pointer font-[var(--font-body)] text-[13px] font-semibold text-[#112587] underline underline-offset-4 hover:opacity-80"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="mt-4 flex flex-col gap-3"
              >
                <FormInput
                  id="tech-org"
                  type="text"
                  variant="tinted"
                  fieldSize="md"
                  label="Organization / Company Name"
                  placeholder="e.g. Uganda National Roads Authority"
                  error={errors.organization?.message}
                  {...register('organization')}
                />

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <FormInput
                    id="tech-contact"
                    type="text"
                    variant="tinted"
                    fieldSize="md"
                    label="Contact Person"
                    placeholder="Full Name"
                    error={errors.contactPerson?.message}
                    {...register('contactPerson')}
                  />

                  <FormInput
                    id="tech-phone"
                    type="tel"
                    variant="tinted"
                    fieldSize="md"
                    label="Phone / WhatsApp"
                    placeholder="+256 7..."
                    error={errors.phone?.message}
                    {...register('phone')}
                  />
                </div>

                <Controller
                  name="productLine"
                  control={control}
                  render={({ field }) => (
                    <SearchableDropdown
                      id="tech-product-line"
                      variant="tinted"
                      fieldSize="md"
                      label="Required Products or Software Lines"
                      options={TECH_QUOTE_PRODUCT_OPTIONS}
                      value={field.value}
                      onChange={field.onChange}
                      error={errors.productLine?.message}
                    />
                  )}
                />

                {submitError && (
                  <p
                    role="alert"
                    className="rounded-[6px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700"
                  >
                    {submitError}
                  </p>
                )}

                <ActionButton
                  type="submit"
                  variant="navy"
                  fullWidth
                  isLoading={isSubmitting}
                  className="mt-1 h-11"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Quote Request'}
                </ActionButton>
              </form>
            )}
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
