import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Lock, SendHorizontal, ShieldCheck, Timer } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import heroGovernmentImg from '../../assets/images/government-public-sector/hero-government.png';
import { ActionButton } from '../../components/common/ActionButton';
import { FileUploadDropzone } from '../../components/common/FileUploadDropzone';
import { FormInput } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import {
  governmentTenderRequisitionSchema,
  type GovernmentTenderRequisitionFormValues,
} from '../../schemas/governmentTenderRequisition';
import { submitInquiryForm } from '../../services/formSubmission';

const HIGHLIGHTS = [
  {
    id: 'ppda',
    icon: ShieldCheck,
    title: 'Registered PPDA Vendor & Registered Taxpayer',
    description: 'TIN 1002634611 · Inc. No. 96353 · Active URA EFRIS compliance.',
  },
  {
    id: 'turnaround',
    icon: Timer,
    title: 'Urgent bids expedited within 12-24 hours',
    description: 'Dedicated government bid desk engineered for strict tender deadlines.',
  },
  {
    id: 'nda',
    icon: Lock,
    title: 'Strict institutional non-disclosure protocol',
    description: 'Confidential handling of BOQs, schedules, and agency specifications.',
  },
];

export function GovTenderUploadSection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState<GovernmentTenderRequisitionFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<GovernmentTenderRequisitionFormValues>({
    resolver: zodResolver(governmentTenderRequisitionSchema),
    defaultValues: {
      agencyName: '',
      contactOfficer: '',
      email: '',
      phone: '',
      tenderReference: '',
    },
  });

  const onSubmit = async (data: GovernmentTenderRequisitionFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'government-tender-requisition',
      fields: {
        agencyName: data.agencyName,
        contactOfficer: data.contactOfficer,
        email: data.email,
        phone: data.phone,
        tenderReference: data.tenderReference ?? '',
      },
      attachment: selectedFile,
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit tender schedule.');
      return;
    }
    setSubmitted(data);
    reset();
    setSelectedFile(null);
  };

  return (
    <section
      id="tender-upload"
      aria-labelledby="gov-tender-heading"
      className="relative overflow-hidden bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-8 overflow-hidden rounded-[20px] border border-[#e5e7eb] bg-[#f8fafc] shadow-lg lg:grid-cols-12">
          {/* Left Context Column with Hero Backdrop */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#112587] p-8 text-white sm:p-10 lg:col-span-5">
            <img
              src={heroGovernmentImg}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0f172a]/95 via-[#112587]/90 to-[#112587]/80"
            />

            <div className="relative z-10">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
                <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
                  FAST-TRACK SUBMISSION
                </p>
              </div>
              <h2
                id="gov-tender-heading"
                className="mt-3 font-[var(--font-heading)] text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[34px]"
              >
                Have an RFQ or Tender Document?
              </h2>
              <p className="mt-3 font-[var(--font-body)] text-[15px] leading-[24px] text-[#e2e8f0]">
                Upload your specifications, bill of quantities (BOQ), or institutional procurement
                schedule directly to our government bid desk. Our engineers review tender
                specifications immediately and return compliant, line-item quotations.
              </p>

              <div className="mt-8 space-y-5">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.id} className="flex items-start gap-3.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-white/10 text-[#e8c265]">
                        <Icon size={18} aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-[var(--font-heading)] text-[14px] font-semibold text-white">
                          {item.title}
                        </p>
                        <p className="mt-0.5 font-[var(--font-body)] text-[13px] leading-[20px] text-[#cbd5e1]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <FadeInView className="bg-white p-6 sm:p-10 lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full flex-col items-center justify-center rounded-[14px] border border-[#bbf7d0] bg-[#f0fdf4] p-8 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#16a34a] text-white">
                  <CheckCircle2 size={28} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-[var(--font-heading)] text-[22px] font-bold text-[#14532d]">
                  Tender Schedule Received
                </h3>
                <p className="mt-2 max-w-[420px] font-[var(--font-body)] text-[15px] leading-[24px] text-[#166534]">
                  Thank you, <span className="font-semibold">{submitted.contactOfficer}</span> (
                  {submitted.agencyName}). Our Tender &amp; RFQ Desk will return your itemized
                  quotation to <span className="font-semibold">{submitted.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-6 rounded-full border border-[#16a34a] px-5 py-2 font-[var(--font-body)] text-[13.5px] font-semibold text-[#15803d] transition-colors hover:bg-[#dcfce7]"
                >
                  Submit Another Tender / RFQ
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="flex flex-col gap-5"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput
                    id="gov-agency"
                    label="Agency / Ministry / Authority Name *"
                    placeholder="e.g. Ministry of Works & Transport"
                    error={errors.agencyName?.message}
                    {...register('agencyName')}
                  />
                  <FormInput
                    id="gov-officer"
                    label="Contact Officer & Title *"
                    placeholder="e.g. Sarah Namubiru, Procurement Off."
                    error={errors.contactOfficer?.message}
                    {...register('contactOfficer')}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput
                    id="gov-email"
                    type="email"
                    label="Official Institutional Email *"
                    placeholder="officer@agency.go.ug"
                    error={errors.email?.message}
                    {...register('email')}
                  />
                  <FormInput
                    id="gov-phone"
                    type="tel"
                    label="Direct Phone / WhatsApp *"
                    placeholder="+256 700 000 000"
                    error={errors.phone?.message}
                    {...register('phone')}
                  />
                </div>

                <FormInput
                  id="gov-ref"
                  label="Tender / RFQ Reference Number"
                  placeholder="e.g. MEMD/SUPLS/2024/00142"
                  error={errors.tenderReference?.message}
                  {...register('tenderReference')}
                />

                <FileUploadDropzone
                  id="gov-tender-file"
                  label="Upload Specification / BOQ Document (PDF, Word, Excel, max 25MB)"
                  file={selectedFile}
                  onFileChange={setSelectedFile}
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.zip"
                  maxSizeMB={25}
                  subtitle="Accepted: .pdf, .docx, .xlsx, .zip (Up to 25MB)"
                />

                {submitError ? (
                  <p
                    role="alert"
                    className="rounded-[8px] border border-[#fecaca] bg-[#fef2f2] px-4 py-2.5 text-[13.5px] font-medium text-[#b91c1c]"
                  >
                    {submitError}
                  </p>
                ) : null}

                <ActionButton
                  type="submit"
                  variant="navy"
                  icon={SendHorizontal}
                  fullWidth
                  isLoading={isSubmitting}
                  className="mt-1 rounded-full"
                >
                  {isSubmitting ? 'Submitting Tender Schedule...' : 'Submit Tender Schedule'}
                </ActionButton>
              </form>
            )}
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
