import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import ctaDeskBadgeIcon from '../../assets/icons/procurement/cta-desk-badge.svg';
import ctaNdaIcon from '../../assets/icons/procurement/cta-nda.svg';
import ctaSubmitArrowIcon from '../../assets/icons/procurement/cta-submit-arrow.svg';
import ctaTurnaroundIcon from '../../assets/icons/procurement/cta-turnaround.svg';
import ctaUploadCloudIcon from '../../assets/icons/procurement/cta-upload-cloud.svg';
import ctaWhatsappIcon from '../../assets/icons/procurement/cta-whatsapp.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';
import {
  procurementDispatchSchema,
  type ProcurementDispatchFormValues,
} from '../../schemas/procurementDispatch';
import { submitInquiryForm } from '../../services/formSubmission';

export function ProcurementFinalCtaSection() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedFileName, setSelectedFileName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProcurementDispatchFormValues>({
    resolver: zodResolver(procurementDispatchSchema),
    defaultValues: {
      workEmail: '',
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setSelectedFileName(file.name);
    }
  };

  const onSubmit = async (data: ProcurementDispatchFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'corporate-procurement-rfq',
      fields: {
        workEmail: data.workEmail,
      },
      attachment: selectedFile,
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit RFQ schedule.');
      return;
    }
    setSubmitted(true);
    reset();
    setSelectedFile(null);
    setSelectedFileName('');
  };

  return (
    <section
      id="get-a-quote"
      aria-labelledby="procurement-cta-heading"
      className="scroll-mt-36 bg-[var(--color-accent)] py-16 lg:py-24"
    >
      <div id="dispatch" className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-10 rounded-[16px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xl)] sm:p-10 lg:flex-row lg:items-center lg:p-14">
          {/* Left Content */}
          <div className="flex max-w-[672px] flex-col items-start gap-3">
            <div className="inline-flex items-center gap-1.5 rounded-[2px] bg-[var(--color-cream)] px-2 py-1">
              <img
                src={ctaDeskBadgeIcon}
                alt=""
                width={10.67}
                height={13.33}
                aria-hidden="true"
                className="shrink-0"
              />
              <span className="font-[var(--font-body)] text-[12px] font-bold leading-[16px] tracking-[0.48px] text-[var(--color-badge-amber)]">
                Immediate Response Desk
              </span>
            </div>

            <h2
              id="procurement-cta-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.9px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Send us your list, BOQ or tender specification
            </h2>

            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)] sm:text-[17px] sm:leading-[28px]">
              Upload your Excel schedule, scanned specification, or PDF tender file. Our
              procurement managers reply with itemized availability, CIF/DDP freight breakdowns,
              and pricing within 24 hours.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <div className="flex items-center gap-2">
                <img
                  src={ctaNdaIcon}
                  alt=""
                  width={12}
                  height={15.75}
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  Strict NDA Protected
                </span>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src={ctaTurnaroundIcon}
                  alt=""
                  width={13.5}
                  height={15.75}
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  24hr Technical Turnaround
                </span>
              </div>
            </div>
          </div>

          {/* Right Direct Document Dispatch Card */}
          <div className="w-full rounded-[8px] bg-[var(--color-surface-alt)] p-6 lg:w-[376px] lg:shrink-0">
            <h3 className="mb-4 font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
              Direct Document Dispatch
            </h3>

            {submitted && (
              <div
                role="status"
                className="mb-4 rounded-[8px] border border-[var(--color-status-green)]/30 bg-[var(--color-status-green)]/10 px-3.5 py-2.5 font-[var(--font-body)] text-[13px] font-medium text-[var(--color-ink-dark)]"
              >
                RFQ schedule received. Our procurement desk will respond within 24 hours.
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="dispatch-email"
                  className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                >
                  Work Email / Organization
                </label>
                <input
                  id="dispatch-email"
                  type="text"
                  placeholder="procurement@organization.com"
                  {...register('workEmail')}
                  className="h-12 rounded-[8px] bg-[var(--color-surface)] px-4 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)] outline-none ring-1 ring-transparent transition-shadow focus:ring-[var(--color-primary)]"
                />
                {errors.workEmail && (
                  <span className="text-[12px] text-red-600">{errors.workEmail.message}</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]">
                  Attach BOQ / File (PDF, XLSX)
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.xlsx,.xls,.csv"
                  onChange={handleFileChange}
                  className="sr-only"
                  aria-label="Attach BOQ or RFQ file"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex h-20 flex-col items-center justify-center gap-1 rounded-[8px] bg-[var(--color-surface)] px-4 text-center transition-colors hover:bg-[var(--color-surface-tint-soft)] cursor-pointer"
                >
                  <img
                    src={ctaUploadCloudIcon}
                    alt=""
                    width={22}
                    height={16}
                    aria-hidden="true"
                  />
                  <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                    {selectedFileName
                      ? `Selected: ${selectedFileName}`
                      : 'Click to select files (Max 25MB)'}
                  </span>
                </button>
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
                <span>{isSubmitting ? 'Submitting...' : 'Submit RFQ Schedule'}</span>
                <img
                  src={ctaSubmitArrowIcon}
                  alt=""
                  width={14.25}
                  height={12}
                  aria-hidden="true"
                />
              </Button>

              <Button
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                className="w-full"
              >
                <img
                  src={ctaWhatsappIcon}
                  alt=""
                  width={16.67}
                  height={16.67}
                  aria-hidden="true"
                />
                <span>Instant Dispatch via WhatsApp</span>
              </Button>
            </form>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
