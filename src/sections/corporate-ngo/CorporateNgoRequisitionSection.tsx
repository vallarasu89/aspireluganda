import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, SendHorizontal, ShieldCheck, Timer, Truck } from 'lucide-react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import heroCorporateNgoImg from '../../assets/images/corporate-ngo/hero-corporate-ngo.png';
import { ActionButton } from '../../components/common/ActionButton';
import { FileUploadDropzone } from '../../components/common/FileUploadDropzone';
import { FormInput, FormTextarea } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import {
  corporateNgoRequisitionSchema,
  type CorporateNgoRequisitionFormValues,
} from '../../schemas/corporateNgoRequisition';
import { submitInquiryForm } from '../../services/formSubmission';

const CATEGORY_OPTIONS = [
  'Multi-Category Consolidated Schedule',
  'Corporate IT & Business Software (M365 / Oracle)',
  'Ergonomic Furniture & Office Fit-Out',
  'Power Continuity & Facility Electrical',
  'Security, Access & Surveillance',
  'Corporate Event Hire & Facility Assets',
];

const HIGHLIGHTS = [
  {
    id: 'efris',
    icon: ShieldCheck,
    title: 'Institutional EFRIS Compliant',
    description: 'Every line item fully fiscalized with URA-matched documentation.',
  },
  {
    id: 'sla',
    icon: Timer,
    title: 'Guaranteed Turnaround SLA',
    description: 'Proforma invoice returned within 24 business hours of upload.',
  },
  {
    id: 'freight',
    icon: Truck,
    title: 'Regional Field Freight Coordination',
    description: 'Direct site delivery throughout Uganda and greater East Africa.',
  },
];

export function CorporateNgoRequisitionSection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState<CorporateNgoRequisitionFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CorporateNgoRequisitionFormValues>({
    resolver: zodResolver(corporateNgoRequisitionSchema),
    defaultValues: {
      contactPerson: '',
      organization: '',
      email: '',
      phone: '',
      category: CATEGORY_OPTIONS[0],
      details: '',
    },
  });

  const onSubmit = async (data: CorporateNgoRequisitionFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'corporate-ngo-requisition',
      fields: {
        contactPerson: data.contactPerson,
        organization: data.organization,
        email: data.email,
        phone: data.phone,
        category: data.category,
        details: data.details ?? '',
      },
      attachment: selectedFile,
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to transmit requisition.');
      return;
    }
    setSubmitted(data);
    reset();
    setSelectedFile(null);
  };

  return (
    <section
      id="requisition-desk"
      aria-labelledby="corporate-ngo-requisition-heading"
      className="scroll-mt-24 border-b border-[#e5e7eb] bg-[#f8f9fb] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-[8px] border border-[#e5e7eb] bg-white lg:grid-cols-12">
          {/* Left Photography-Backed Dark Navy Column (Home FinalCtaSection Style) */}
          <FadeInView className="relative flex flex-col justify-between overflow-hidden bg-[#0f172a] p-8 text-white sm:p-10 lg:col-span-5 lg:p-11">
            <img
              src={heroCorporateNgoImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0f172a]/95 via-[#0f172a]/88 to-[#112587]/80"
            />

            <div className="relative z-10">
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
                CONSOLIDATED REQUISITION DESK
              </p>

              <h2
                id="corporate-ngo-requisition-heading"
                className="mt-3 font-[var(--font-heading)] text-[28px] font-bold leading-[1.22] tracking-[-0.02em] text-white sm:text-[34px]"
              >
                Submit Your Organization’s Procurement Schedule
              </h2>

              <p className="mt-3.5 font-[var(--font-body)] text-[15px] leading-[24px] text-[#e2e8f0]">
                Whether refreshing 80 workstations across regional offices or furnishing a new
                country headquarters, submit your schedule for consolidated institutional pricing.
              </p>

              <div className="mt-7 space-y-4 border-t border-white/15 pt-6">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.id} className="flex items-start gap-3">
                      <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-[#e8c265]/15 text-[#e8c265]">
                        <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-[var(--font-heading)] text-[14.5px] font-bold leading-[20px] text-white">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 font-[var(--font-body)] text-[13px] leading-[19px] text-[#cbd5e1]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeInView>

          {/* Right White Form Column */}
          <FadeInView delay={0.08} className="bg-white p-6 sm:p-8 lg:col-span-7 lg:p-11">
            {submitted ? (
              <div className="flex h-full min-h-[400px] flex-col items-center justify-center py-8 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-[#ecfdf5] text-[#059669]">
                  <CheckCircle2 className="size-8" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-[var(--font-heading)] text-[22px] font-bold text-[#161b2a]">
                  Requisition Schedule Received
                </h3>
                <p className="mt-2 max-w-[440px] font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                  Thank you, <strong className="text-[#112587]">{submitted.contactPerson}</strong>.
                  Our enterprise desk is preparing a consolidated URA EFRIS-compliant quotation for{' '}
                  <strong className="text-[#112587]">{submitted.organization}</strong> within 24
                  business hours.
                </p>
                <ActionButton onClick={() => setSubmitted(null)} className="mt-6">
                  Submit Another Schedule
                </ActionButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
                {submitError && (
                  <p
                    role="alert"
                    className="rounded-[8px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-700"
                  >
                    {submitError}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput
                    id="ngo-contactPerson"
                    type="text"
                    label="Contact Person"
                    requiredMark
                    placeholder="e.g. Sarah Namubiru"
                    error={errors.contactPerson?.message}
                    {...register('contactPerson')}
                  />

                  <FormInput
                    id="ngo-organization"
                    type="text"
                    label="Organization / Institution"
                    requiredMark
                    placeholder="e.g. Global Health Initiative NGO"
                    error={errors.organization?.message}
                    {...register('organization')}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput
                    id="ngo-email"
                    type="email"
                    label="Official Corporate Email"
                    requiredMark
                    placeholder="procurement@organization.org"
                    error={errors.email?.message}
                    {...register('email')}
                  />

                  <FormInput
                    id="ngo-phone"
                    type="tel"
                    label="Direct Phone / WhatsApp"
                    requiredMark
                    placeholder="+256 700 000 000"
                    error={errors.phone?.message}
                    {...register('phone')}
                  />
                </div>

                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <SearchableDropdown
                      id="ngo-category"
                      label="Primary Category Interest"
                      requiredMark
                      options={CATEGORY_OPTIONS}
                      value={field.value}
                      onChange={field.onChange}
                      error={errors.category?.message}
                    />
                  )}
                />

                <FormTextarea
                  id="ngo-details"
                  label="Requisition Details / Target Delivery Hubs"
                  rows={3}
                  placeholder="Specify quantities, target branches (e.g. Kampala HQ + 3 Regional sub-offices), or specific brand preferences..."
                  className="resize-none"
                  {...register('details')}
                />

                <FileUploadDropzone
                  id="ngo-schedule-input"
                  label="Attach BOQ, RFP, or Requisition Schedule (.xlsx, .pdf)"
                  labelClassName="block font-[var(--font-body)] text-[11.5px] font-semibold text-[#1e293b]"
                  file={selectedFile}
                  onFileChange={setSelectedFile}
                  accept=".pdf,.xlsx,.xls,.doc,.docx,.csv"
                  maxSizeMB={25}
                  subtitle="Drag file or click to browse (PDF, Excel, Word up to 25MB)"
                />

                <ActionButton
                  type="submit"
                  variant="navy"
                  icon={SendHorizontal}
                  fullWidth
                  isLoading={isSubmitting}
                  className="mt-1 rounded-full"
                >
                  Transmit Requisition to Enterprise Desk
                </ActionButton>
              </form>
            )}
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
