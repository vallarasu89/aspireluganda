import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import whatsappDeskIcon from '../../assets/icons/whatsapp-desk.svg';
import { FormInput, FormTextarea } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';
import {
  requisitionSchema,
  type RequisitionFormValues,
} from '../../schemas/requisition';

export function FinalCtaSection() {
  const [submittedOrg, setSubmittedOrg] = useState<string | null>(null);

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

  const onSubmit = (data: RequisitionFormValues) => {
    setSubmittedOrg(data.organization);
    reset();
  };

  return (
    <section
      id="get-a-quote"
      aria-labelledby="quote-heading"
      className="bg-[var(--color-accent)] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Left CTA Copy */}
        <FadeInView className="flex flex-col items-start gap-4 lg:col-span-7">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-accent-eyebrow)]">
            DIRECT PROCUREMENT CHANNEL
          </p>

          <h2
            id="quote-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-accent-text)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Tell us what you need. One quotation, one partner.
          </h2>

          <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-accent-text)] sm:text-[17px] sm:leading-[27.63px]">
            Send your Bill of Quantities or request a custom enterprise quotation today.
            Our Kampala procurement desk responds within 4 business hours with certified
            specs and pricing.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button
              href="#express-requisition-org"
              variant="primary"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('express-requisition-org')?.focus();
              }}
            >
              Request Quotation Form
            </Button>

            <Button
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              className="!px-6"
            >
              <img
                src={whatsappDeskIcon}
                alt=""
                width={16.67}
                height={16.67}
                aria-hidden="true"
                className="shrink-0"
              />
              <span>WhatsApp Direct Desk</span>
            </Button>
          </div>
        </FadeInView>

        {/* Right Express Requisition Form Card */}
        <FadeInView delay={0.1} className="lg:col-span-5">
          <div className="rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xl)] sm:p-8">
            <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-heading)]">
              Express Requisition
            </h3>

            {submittedOrg ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 flex flex-col gap-3 rounded-[6px] bg-[var(--color-surface-alt)] p-4 text-[var(--color-body)]"
              >
                <p className="font-[var(--font-heading)] text-[15px] font-semibold text-[var(--color-heading)]">
                  Requisition Received
                </p>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px]">
                  Thank you, <span className="font-semibold">{submittedOrg}</span>. Our
                  Kampala procurement desk will respond within 4 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedOrg(null)}
                  className="self-start font-[var(--font-body)] text-[13px] font-semibold text-[var(--color-primary)] underline underline-offset-2 cursor-pointer"
                >
                  Submit another requisition
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="mt-4 flex flex-col gap-2"
              >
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

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="w-full !rounded-[4px]"
                  >
                    Submit Requisition
                  </Button>
                </div>
              </form>
            )}
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
