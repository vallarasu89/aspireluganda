import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  SendHorizontal,
  ShieldCheck,
  Timer,
  Truck,
} from 'lucide-react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import engineeringHeroBg from '../../assets/images/engneering/engineering-hero-bg.jpg';
import { ActionButton } from '../../components/common/ActionButton';
import { FileUploadDropzone } from '../../components/common/FileUploadDropzone';
import { FormInput, FormTextarea } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import {
  boqFastTrackSchema,
  type BoqFastTrackFormValues,
} from '../../schemas/boqFastTrack';
import { submitInquiryForm } from '../../services/formSubmission';

const SCOPE_OPTIONS = [
  'Complete BOQ (Multiple Categories)',
  'Autodesk & BIM Software Licensing',
  'Topcon Surveying Equipment & Drones',
  'Road & Civil Construction Supplies',
  'PPE & Site Safety Compliance Gear',
];

const HIGHLIGHTS = [
  {
    id: 'sla',
    icon: Timer,
    title: '24-Hour SLA for Tender Submissions',
    description: 'Fast turnarounds to help contractors meet pressing PPDA deadlines.',
  },
  {
    id: 'mobilization',
    icon: Truck,
    title: 'Upcountry Mobilization',
    description: 'Delivery networks covering Gulu, Mbarara, Fort Portal, Jinja, Mbale, and Arua.',
  },
  {
    id: 'guarantee',
    icon: ShieldCheck,
    title: 'Authorized Guarantee',
    description: 'Official warranty cards and genuine manufacturer software licensing keys.',
  },
];

export function EngineeringBoqSection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState<BoqFastTrackFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BoqFastTrackFormValues>({
    resolver: zodResolver(boqFastTrackSchema),
    defaultValues: {
      contactName: '',
      organization: '',
      email: '',
      phone: '',
      procurementScope: SCOPE_OPTIONS[0],
      deliveryLocation: '',
      notes: '',
    },
  });

  const onSubmit = async (data: BoqFastTrackFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'engineering-boq-fast-track',
      fields: {
        contactName: data.contactName,
        organization: data.organization,
        email: data.email,
        phone: data.phone,
        procurementScope: data.procurementScope,
        deliveryLocation: data.deliveryLocation ?? '',
        notes: data.notes ?? '',
      },
      attachment: selectedFile,
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit BOQ specifications.');
      return;
    }
    setSubmitted(data);
    reset();
    setSelectedFile(null);
  };

  return (
    <section
      id="boq-fast-track"
      aria-labelledby="boq-fast-track-heading"
      className="scroll-mt-24 border-b border-[#e5e7eb] bg-[#f8f9fb] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-[8px] border border-[#e5e7eb] bg-white lg:grid-cols-12">
          {/* Left Photography-Backed Dark Navy Column (Home FinalCtaSection Style) */}
          <FadeInView className="relative flex flex-col justify-between overflow-hidden bg-[#0f172a] p-8 text-white sm:p-10 lg:col-span-5 lg:p-11">
            <img
              src={engineeringHeroBg}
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
                Fast Project Quotation Engine
              </p>

              <h2
                id="boq-fast-track-heading"
                className="mt-3 font-[var(--font-heading)] text-[28px] font-bold leading-[1.22] tracking-[-0.02em] text-white sm:text-[34px]"
              >
                BOQ &amp; RFP Fast Track
              </h2>

              <p className="mt-3.5 font-[var(--font-body)] text-[15px] leading-[24px] text-[#e2e8f0]">
                Upload your Bill of Quantities (Excel, PDF, or CAD schedules). Our civil procurement
                engineers itemize costs, verify technical compliance, and return a comprehensive
                quotation.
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
                        <h3 className="font-[var(--font-heading)] text-[14px] font-bold leading-[20px] text-white">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 font-[var(--font-body)] text-[12.5px] leading-[18px] text-[#cbd5e1]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-white/15 bg-white/[0.06] px-4 py-3 backdrop-blur-xs">
              <div className="flex items-center gap-2 font-[var(--font-body)] text-[12.5px] font-semibold text-white">
                <CheckCircle2 className="size-4 shrink-0 text-[#e8c265]" aria-hidden="true" />
                <span>Official Partner: Autodesk &amp; Topcon</span>
              </div>
              <span className="font-[var(--font-body)] text-[11.5px] font-medium text-[#e8c265]">
                Kampala HQ
              </span>
            </div>
          </FadeInView>

          {/* Right White Form Column (Home FinalCtaSection Style) */}
          <FadeInView delay={0.08} className="bg-white p-6 sm:p-8 lg:col-span-7 lg:p-11">
            {submitted ? (
              <div className="flex h-full min-h-[400px] flex-col items-center justify-center py-8 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-[#ecfdf5] text-[#059669]">
                  <CheckCircle2 className="size-8" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-[var(--font-heading)] text-[22px] font-bold text-[#161b2a]">
                  BOQ &amp; Specifications Received
                </h3>
                <p className="mt-2 max-w-[440px] font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                  Thank you, <strong className="text-[#112587]">{submitted.contactName}</strong>.
                  Our civil engineering desk is reviewing the submission for{' '}
                  <strong className="text-[#112587]">{submitted.organization}</strong> and will
                  respond within 24 hours.
                </p>
                <ActionButton onClick={() => setSubmitted(null)} className="mt-6">
                  Submit Another BOQ
                </ActionButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
                <div className="border-b border-[#e5e7eb] pb-3.5">
                  <p className="font-[var(--font-heading)] text-[17px] font-bold text-[#161b2a]">
                    Submit BOQ or Tender Specifications
                  </p>
                  <p className="mt-0.5 font-[var(--font-body)] text-[13px] text-[#64748b]">
                    Attach your Excel/PDF/CAD schedule for an itemized formal quotation.
                  </p>
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="rounded-[8px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-700"
                  >
                    {submitError}
                  </p>
                )}

                {/* Row 1: Contact Name & Organization */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput
                    id="boq-contactName"
                    type="text"
                    label="Contact Name"
                    requiredMark
                    placeholder="Eng. Robert Mukasa"
                    error={errors.contactName?.message}
                    {...register('contactName')}
                  />

                  <FormInput
                    id="boq-organization"
                    type="text"
                    label="Organization / Contractor"
                    requiredMark
                    placeholder="e.g. Dott Services Ltd"
                    error={errors.organization?.message}
                    {...register('organization')}
                  />
                </div>

                {/* Row 2: Corporate Email & Phone */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput
                    id="boq-email"
                    type="email"
                    label="Official Corporate Email"
                    requiredMark
                    placeholder="rmukasa@company.ug"
                    error={errors.email?.message}
                    {...register('email')}
                  />

                  <FormInput
                    id="boq-phone"
                    type="tel"
                    label="Phone Number / WhatsApp"
                    requiredMark
                    placeholder="+256 700 000 000"
                    error={errors.phone?.message}
                    {...register('phone')}
                  />
                </div>

                {/* Row 3: Procurement Scope & Project Delivery Location */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Controller
                    name="procurementScope"
                    control={control}
                    render={({ field }) => (
                      <SearchableDropdown
                        id="boq-scope"
                        label="Procurement Scope"
                        requiredMark
                        options={SCOPE_OPTIONS}
                        value={field.value}
                        onChange={field.onChange}
                        error={errors.procurementScope?.message}
                      />
                    )}
                  />

                  <FormInput
                    id="boq-location"
                    type="text"
                    label="Project Delivery Location"
                    placeholder="e.g. Kampala / Jinja Expressway"
                    {...register('deliveryLocation')}
                  />
                </div>

                {/* Row 4: Reusable Dashed BOQ File Upload Dropzone */}
                <FileUploadDropzone
                  id="boq-file-input"
                  label="Attach BOQ File, Drawings, or Equipment Spec (.xlsx, .pdf, .dwg)"
                  labelClassName="block font-[var(--font-body)] text-[11.5px] font-semibold text-[#1e293b]"
                  file={selectedFile}
                  onFileChange={setSelectedFile}
                  accept=".pdf,.xlsx,.xls,.doc,.docx,.dwg,.dxf,.zip"
                  maxSizeMB={25}
                  subtitle="PDF, Excel, Word, or CAD zip up to 25MB"
                />

                {/* Row 5: Additional Notes */}
                <FormTextarea
                  id="boq-notes"
                  label="Additional Notes or Tender Specifications"
                  rows={3}
                  placeholder="Specify required license seats, bitumen volume grades, or tender deadline..."
                  className="resize-none"
                  {...register('notes')}
                />

                {/* Submit Button */}
                <ActionButton
                  type="submit"
                  variant="navy"
                  icon={SendHorizontal}
                  fullWidth
                  isLoading={isSubmitting}
                  className="mt-1 rounded-full"
                >
                  Submit Specifications for Quotation
                </ActionButton>
              </form>
            )}
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
