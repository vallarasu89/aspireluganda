import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import ctaMailIcon from '../../assets/icons/autodesk/cta-mail.svg';
import ctaPhoneIcon from '../../assets/icons/autodesk/cta-phone.svg';
import ctaShieldIcon from '../../assets/icons/autodesk/cta-shield.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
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
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="aq-fullName"
                    className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                  >
                    Full Name &amp; Title
                  </label>
                  <input
                    id="aq-fullName"
                    type="text"
                    placeholder="e.g. Eng. Sarah Namukasa"
                    aria-invalid={Boolean(errors.fullName)}
                    {...register('fullName')}
                    className="h-[48px] w-full rounded-[8px] bg-[var(--color-surface-tint-soft)] px-4 font-[var(--font-body)] text-[15px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)]"
                  />
                  {errors.fullName ? (
                    <p role="alert" className="text-[12px] text-red-600">
                      {errors.fullName.message}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="aq-company"
                    className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="aq-company"
                    type="text"
                    placeholder="Consultancy or Institution Name"
                    aria-invalid={Boolean(errors.company)}
                    {...register('company')}
                    className="h-[48px] w-full rounded-[8px] bg-[var(--color-surface-tint-soft)] px-4 font-[var(--font-body)] text-[15px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)]"
                  />
                  {errors.company ? (
                    <p role="alert" className="text-[12px] text-red-600">
                      {errors.company.message}
                    </p>
                  ) : null}
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="aq-phone"
                      className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="aq-phone"
                      type="tel"
                      placeholder="+256 700 000000"
                      aria-invalid={Boolean(errors.phone)}
                      {...register('phone')}
                      className="h-[48px] w-full rounded-[8px] bg-[var(--color-surface-tint-soft)] px-4 font-[var(--font-body)] text-[15px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)]"
                    />
                    {errors.phone ? (
                      <p role="alert" className="text-[12px] text-red-600">
                        {errors.phone.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="aq-collection"
                      className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                    >
                      Software Collection
                    </label>
                    <select
                      id="aq-collection"
                      {...register('collection')}
                      className="h-[48px] w-full rounded-[8px] bg-[var(--color-surface-tint-soft)] px-4 font-[var(--font-body)] text-[15px] text-[var(--color-ink-dark)]"
                    >
                      <option value="AEC Collection">AEC Collection</option>
                      <option value="PD&M Collection">PD&amp;M Collection</option>
                      <option value="Autodesk Forma">Autodesk Forma</option>
                      <option value="M&E Collection">M&amp;E Collection</option>
                      <option value="AutoCAD / AutoCAD LT">AutoCAD / AutoCAD LT</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="aq-details"
                    className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                  >
                    Seats / License Requirement Details
                  </label>
                  <textarea
                    id="aq-details"
                    rows={3}
                    placeholder="e.g. 5 AEC seats, renewal for Ntinda Kampala office..."
                    aria-invalid={Boolean(errors.details)}
                    {...register('details')}
                    className="min-h-[84px] w-full resize-y rounded-[8px] bg-[var(--color-surface-tint-soft)] p-3 font-[var(--font-body)] text-[15px] leading-[24px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)]"
                  />
                  {errors.details ? (
                    <p role="alert" className="text-[12px] text-red-600">
                      {errors.details.message}
                    </p>
                  ) : null}
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="rounded-[8px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700"
                  >
                    {submitError}
                  </p>
                )}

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
