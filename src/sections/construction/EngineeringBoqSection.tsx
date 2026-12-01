import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  FileSpreadsheet,
  SendHorizontal,
  ShieldCheck,
  Timer,
  Truck,
} from 'lucide-react';
import { FileUploadDropzone } from '../../components/common/FileUploadDropzone';
import { FormInput, FormTextarea } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import {
  boqFastTrackSchema,
  type BoqFastTrackFormValues,
} from '../../schemas/boqFastTrack';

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

  const onSubmit = (data: BoqFastTrackFormValues) => {
    setSubmitted(data);
    reset();
    setSelectedFile(null);
  };

  return (
    <section
      id="boq-fast-track"
      aria-labelledby="boq-fast-track-heading"
      className="bg-[#f4f4fc] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        <FadeInView className="rounded-[16px] border border-[#e2e8f5] bg-white p-5 shadow-[0_8px_32px_rgba(17,37,135,0.06)] sm:p-8 lg:p-11">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Info Column (5 cols) */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                {/* Top Pill Badge */}
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e8ebf5] px-3 py-1 font-[var(--font-body)] text-[11px] font-semibold text-[#112587]">
                  <FileSpreadsheet className="size-3.5 shrink-0 text-[#112587]" />
                  <span>Fast Project Quotation Engine</span>
                </div>

                {/* Main Heading */}
                <h2
                  id="boq-fast-track-heading"
                  className="mt-4 font-[var(--font-heading)] text-[26px] font-bold leading-tight tracking-[-0.4px] text-[#0f172a] xs:text-[28px] sm:text-[32px]"
                >
                  BOQ &amp; RFP Fast Track
                </h2>

                {/* Description */}
                <p className="mt-3 font-[var(--font-body)] text-[13.5px] leading-[22px] text-[#555b6e] sm:text-[14px] sm:leading-[23px]">
                  Upload your Bill of Quantities (Excel, PDF, or CAD schedules). Our civil
                  procurement engineers will itemize costs, verify technical compliance, and return a
                  comprehensive quotation.
                </p>

                {/* 3 Key Highlights */}
                <div className="mt-7 space-y-5">
                  {HIGHLIGHTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.id} className="flex items-start gap-3">
                        <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center text-[#112587]">
                          <Icon className="size-4.5" strokeWidth={2} />
                        </div>
                        <div>
                          <h3 className="font-[var(--font-heading)] text-[13.5px] font-bold leading-[19px] text-[#0f172a] sm:text-[14px]">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 font-[var(--font-body)] text-[12px] leading-[18px] text-[#555b6e] sm:text-[12.5px]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Partner Strip */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-[#eef1f8] bg-[#f8f9ff] px-3.5 py-2.5">
                <div className="flex items-center gap-2 font-[var(--font-body)] text-[12px] font-semibold text-[#1e293b]">
                  <CheckCircle2 className="size-4 shrink-0 text-[#059669]" />
                  <span>Official Partner: Autodesk &amp; Topcon</span>
                </div>
                <span className="font-[var(--font-body)] text-[11.5px] font-medium text-[#64748b]">
                  Kampala HQ
                </span>
              </div>
            </div>

            {/* Right Form Container (7 cols) */}
            <div className="rounded-[12px] border border-[#e7ebf6] bg-[#f4f5fc] p-4.5 sm:p-6 lg:col-span-7 lg:p-7">
              {submitted ? (
                <div className="flex h-full min-h-[380px] flex-col items-center justify-center py-8 text-center">
                  <div className="flex size-14 items-center justify-center rounded-full bg-[#ecfdf5] text-[#059669]">
                    <CheckCircle2 className="size-8" />
                  </div>
                  <h3 className="mt-4 font-[var(--font-heading)] text-[20px] font-bold text-[#0f2482]">
                    BOQ &amp; Specifications Received
                  </h3>
                  <p className="mt-2 max-w-[440px] font-[var(--font-body)] text-[13.5px] leading-[22px] text-[#555b6e]">
                    Thank you, <strong className="text-[#0f2482]">{submitted.contactName}</strong>.
                    Our civil engineering desk is reviewing the submission for{' '}
                    <strong className="text-[#0f2482]">{submitted.organization}</strong> and will
                    respond within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="mt-6 rounded-[8px] bg-[#17227c] px-5 py-2.5 font-[var(--font-body)] text-[13px] font-bold text-white transition-colors hover:bg-[#111b63] cursor-pointer"
                  >
                    Submit Another BOQ
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3.5" noValidate>
                  {/* Row 1: Contact Name & Organization */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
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
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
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
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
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
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-1 inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#17227c] px-5 font-[var(--font-body)] text-[13.5px] font-bold text-white shadow-xs transition-colors hover:bg-[#111b63] active:scale-[0.99] disabled:opacity-70 cursor-pointer"
                  >
                    <SendHorizontal className="size-4" />
                    <span>Submit Specifications for Quotation</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
