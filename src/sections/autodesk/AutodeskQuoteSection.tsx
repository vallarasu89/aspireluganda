import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import ctaMailIcon from '../../assets/icons/autodesk/cta-mail.svg';
import ctaPhoneIcon from '../../assets/icons/autodesk/cta-phone.svg';
import ctaShieldIcon from '../../assets/icons/autodesk/cta-shield.svg';
import { FormInput, FormTextarea } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import { Button } from '../../components/ui/Button';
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
      className="bg-[var(--color-accent)] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Left Copy */}
        <FadeInView className="flex flex-col items-start gap-2 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-[12px] bg-[#251a00]/10 px-3 py-1">
            <img
              src={ctaShieldIcon}
              alt=""
              width={10.67}
              height={13.33}
              aria-hidden="true"
            />
            <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-accent-text)]">
              Official East Africa Autodesk Procurement
            </span>
          </div>

          <h2
            id="autodesk-quote-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-accent-text)] sm:text-[34px] sm:leading-[43px] lg:text-[36px] lg:leading-[45px]"
          >
            Ready to choose your Autodesk software?
          </h2>

          <p className="max-w-[576px] pt-2 font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[#251a00]/80 sm:text-[17px] sm:leading-[28px]">
            Tell us about your team size, projects, or existing licenses. Our Kampala
            technical account team will issue an official itemized quotation within 4
            business hours.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-6">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] text-[var(--color-accent-text)] hover:underline"
            >
              <img
                src={ctaPhoneIcon}
                alt=""
                width={15}
                height={15}
                aria-hidden="true"
              />
              <span>Direct: {CONTACT_INFO.phone}</span>
            </a>

            <span aria-hidden="true" className="text-[#251a00]/40">
              ·
            </span>

            <a
              href={CONTACT_INFO.emailHref}
              className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] text-[var(--color-accent-text)] hover:underline"
            >
              <img
                src={ctaMailIcon}
                alt=""
                width={16.67}
                height={13.33}
                aria-hidden="true"
              />
              <span>{CONTACT_INFO.email}</span>
            </a>
          </div>
        </FadeInView>

        {/* Right In-Page Quote Form */}
        <FadeInView delay={0.08} className="lg:col-span-5">
          <div className="rounded-[16px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-lg)] sm:p-8">
            <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-heading)]">
              Request an Autodesk Quote
            </h3>
            <p className="mt-1 font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
              Instant procurement response for corporate &amp; institutional buyers.
            </p>

            {submittedCompany ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex flex-col gap-3 rounded-[8px] bg-[var(--color-surface-tint-soft)] p-5"
              >
                <p className="font-[var(--font-heading)] text-[16px] font-bold text-[var(--color-heading)]">
                  Quotation Request Received
                </p>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-body)]">
                  Thank you, <span className="font-semibold">{submittedCompany}</span>.
                  Our Kampala Autodesk desk will send an itemized proforma quotation
                  within 4 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedCompany(null)}
                  className="self-start font-[var(--font-body)] text-[13px] font-semibold text-[var(--color-primary)] underline underline-offset-2 cursor-pointer"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="mt-5 flex flex-col gap-4"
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

<<<<<<< HEAD
                <FormTextarea
                  id="aq-details"
                  variant="tinted"
                  rows={3}
                  label="Seats / License Requirement Details"
                  placeholder="e.g. 5 AEC seats, renewal for Ntinda Kampala office..."
                  error={errors.details?.message}
                  {...register('details')}
                />
=======
                {submitError && (
                  <p
                    role="alert"
                    className="rounded-[8px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700"
                  >
                    {submitError}
                  </p>
                )}
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0

                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? 'Sending...' : 'Send Request Now'}
                </Button>
              </form>
            )}
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
