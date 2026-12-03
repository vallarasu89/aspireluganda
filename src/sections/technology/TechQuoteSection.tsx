import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import ctaBadgeBoltIcon from '../../assets/icons/technology/cta-badge-bolt.svg';
import ctaMailIcon from '../../assets/icons/technology/cta-mail.svg';
import ctaWhatsappIcon from '../../assets/icons/technology/cta-whatsapp.svg';
import { ActionButton } from '../../components/common/ActionButton';
import { FormInput } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import { Button } from '../../components/ui/Button';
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
      className="scroll-mt-36 bg-[var(--color-cream)] py-16 shadow-[var(--shadow-xs)] lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="rounded-[16px] bg-[var(--color-surface)] p-6 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
            {/* Left Copy & Direct Channels */}
            <div className="flex flex-col items-start lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-1.5 rounded-[12px] bg-[var(--color-surface-alt)] px-4 py-1">
                <img
                  src={ctaBadgeBoltIcon}
                  alt=""
                  width={12}
                  height={13.33}
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-electric)]">
                  Fast B2B Quotation Service
                </span>
              </div>

              <h2
                id="tech-quote-heading"
                className="mb-4 font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
              >
                Tell us what technology you need
              </h2>

              <p className="mb-6 font-[var(--font-body)] text-[16px] leading-[28px] text-[var(--color-muted)] sm:text-[17px]">
                Submit your required software seat quantities, computer hardware specifications, or
                surveying equipment requirements. We prepare formal pro-forma invoices with TIN and
                tax breakdown within 2 to 4 business hours.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Button
                  href={`${CONTACT_INFO.emailHref}?subject=Technology%20RFP%20-%20Aspirel%20Uganda`}
                  variant="accent"
                  className="h-[48px] !px-6 shadow-[var(--shadow-xs)]"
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
                </Button>

                <Button
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  className="h-[48px] !px-6 shadow-[var(--shadow-xs)]"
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
                </Button>
              </div>
            </div>

            {/* Right Quick Quote Form Box */}
            <div className="rounded-[8px] bg-[var(--color-surface-alt)] p-6 lg:col-span-5">
              <h3 className="mb-4 font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-ink-dark)]">
                Instant Quotation Request
              </h3>

              {submittedValues ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-start gap-3 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
                >
                  <div className="flex items-center gap-2 text-[var(--color-status-green)]">
                    <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
                    <p className="font-[var(--font-heading)] text-[16px] font-bold text-[var(--color-ink-dark)]">
                      Quotation Request Prepared
                    </p>
                  </div>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    Thank you, <strong>{submittedValues.contactPerson}</strong> (
                    {submittedValues.organization}). Your inquiry for{' '}
                    <strong>{submittedValues.productLine}</strong> is ready for our Kampala desk.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-1 font-[var(--font-body)] text-[13px] font-semibold text-[var(--color-primary)] underline underline-offset-4 hover:opacity-80 cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="flex flex-col gap-3"
                >
                  <FormInput
                    id="tech-org"
                    type="text"
                    variant="white"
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
                      variant="white"
                      fieldSize="md"
                      label="Contact Person"
                      placeholder="Full Name"
                      error={errors.contactPerson?.message}
                      {...register('contactPerson')}
                    />

                    <FormInput
                      id="tech-phone"
                      type="tel"
                      variant="white"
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
                        variant="white"
                        fieldSize="md"
                        label="Required Products or Software Lines"
                        options={TECH_QUOTE_PRODUCT_OPTIONS}
                        value={field.value}
                        onChange={field.onChange}
                        error={errors.productLine?.message}
                      />
                    )}
                  />

<<<<<<< HEAD
                  <ActionButton
=======
                  {submitError && (
                    <p
                      role="alert"
                      className="rounded-[4px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700"
                    >
                      {submitError}
                    </p>
                  )}

                  <button
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
                    type="submit"
                    variant="navy"
                    fullWidth
                    isLoading={isSubmitting}
                    className="mt-1 h-[48px]"
                  >
<<<<<<< HEAD
                    Submit Quote Request
                  </ActionButton>
=======
                    {isSubmitting ? 'Submitting...' : 'Submit Quote Request'}
                  </button>
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
                </form>
              )}
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
