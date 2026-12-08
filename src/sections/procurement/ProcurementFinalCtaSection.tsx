import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import ctaDeskBadgeIcon from '../../assets/icons/procurement/cta-desk-badge.svg';
import ctaNdaIcon from '../../assets/icons/procurement/cta-nda.svg';
import ctaSubmitArrowIcon from '../../assets/icons/procurement/cta-submit-arrow.svg';
import ctaTurnaroundIcon from '../../assets/icons/procurement/cta-turnaround.svg';
import ctaBgImg from '../../assets/images/procurement/hero-logistics.png';
import ctaWhatsappIcon from '../../assets/icons/procurement/cta-whatsapp.svg';
import { FileUploadDropzone } from '../../components/common/FileUploadDropzone';
import { FormInput } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';
import {
  procurementDispatchSchema,
  type ProcurementDispatchFormValues,
} from '../../schemas/procurementDispatch';
import { submitInquiryForm } from '../../services/formSubmission';

export function ProcurementFinalCtaSection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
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
  };

  return (
    <section
      id="get-a-quote"
      aria-labelledby="procurement-cta-heading"
      className="scroll-mt-36 bg-[#f8f9fb] py-6 lg:py-8"
    >
      <div id="dispatch" className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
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
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e8c265]/40 bg-[#e8c265]/15 px-3 py-1">
                <img
                  src={ctaDeskBadgeIcon}
                  alt=""
                  width={10.67}
                  height={13.33}
                  aria-hidden="true"
                  className="shrink-0 brightness-0 invert"
                />
                <span className="font-[var(--font-body)] text-[11px] font-bold uppercase leading-[16px] tracking-[0.8px] text-[#e8c265]">
                  Immediate Response Desk
                </span>
              </div>

              <h2
                id="procurement-cta-heading"
                className="mt-3 font-[var(--font-heading)] text-[28px] font-bold leading-[1.24] tracking-[-0.02em] text-white sm:text-[34px]"
              >
                Send us your list, BOQ or tender specification
              </h2>

              <p className="mt-3.5 max-w-[540px] font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#e2e8f0]">
                Upload your Excel schedule, scanned specification, or PDF tender file. Our
                procurement managers reply with itemized availability, CIF/DDP freight breakdowns,
                and pricing within 24 hours.
              </p>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5">
                <img
                  src={ctaNdaIcon}
                  alt=""
                  width={12}
                  height={15.75}
                  aria-hidden="true"
                  className="shrink-0 brightness-0 invert"
                />
                <span className="font-[var(--font-body)] text-[13px] font-semibold leading-[18px] text-white">
                  Strict NDA Protected
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5">
                <img
                  src={ctaTurnaroundIcon}
                  alt=""
                  width={13.5}
                  height={15.75}
                  aria-hidden="true"
                  className="shrink-0 brightness-0 invert"
                />
                <span className="font-[var(--font-body)] text-[13px] font-semibold leading-[18px] text-white">
                  24hr Technical Turnaround
                </span>
              </div>
            </div>
          </FadeInView>

          {/* Right Direct Document Dispatch Card */}
          <div className="flex flex-col justify-center bg-white p-8 sm:p-10 lg:col-span-5">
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
              <FormInput
                id="dispatch-email"
                type="text"
                variant="white"
                fieldSize="md"
                label="Work Email / Organization"
                placeholder="procurement@organization.com"
                error={errors.workEmail?.message}
                {...register('workEmail')}
              />

              <FileUploadDropzone
                label="Attach BOQ / File (PDF, XLSX)"
                labelClassName="block font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                file={selectedFile}
                onFileChange={setSelectedFile}
                accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.zip"
                maxSizeMB={25}
                subtitle="PDF, Excel, Word, or CSV up to 25MB"
              />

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
        </div>
      </div>
    </section>
  );
}
