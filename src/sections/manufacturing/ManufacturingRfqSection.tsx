import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, FileSpreadsheet, Receipt, SendHorizontal, Timer } from 'lucide-react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import heroManufacturingImg from '../../assets/images/manufacturing/hero-manufacturing.png';
import { ActionButton } from '../../components/common/ActionButton';
import { FileUploadDropzone } from '../../components/common/FileUploadDropzone';
import { FormInput, FormTextarea } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import { CONTACT_INFO } from '../../constants/navigation';
import {
  manufacturingRfqSchema,
  type ManufacturingRfqFormValues,
} from '../../schemas/manufacturingRfq';
import { submitInquiryForm } from '../../services/formSubmission';

const CATEGORY_OPTIONS = [
  'Autodesk PDMC & CAD/CAM Software',
  'Industrial PPE & Plant Safety Gear',
  'Engineering Parts, Pumps & Valves',
  'Electrical Switchgear & Critical Power',
  'Cleaning Chemicals & QC Lab Equipment',
  'MRO Annual Supply Framework',
];

const HIGHLIGHTS = [
  {
    id: 'intake',
    icon: FileSpreadsheet,
    title: 'Flexible Format Intake',
    description: 'Upload spreadsheets, OEM part scans, or procurement purchase orders directly.',
  },
  {
    id: 'invoicing',
    icon: Receipt,
    title: 'Institutional Invoicing',
    description: 'Full URA EFRIS compliance with domestic electronic fiscal receipts.',
  },
];

export function ManufacturingRfqSection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState<ManufacturingRfqFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ManufacturingRfqFormValues>({
    resolver: zodResolver(manufacturingRfqSchema),
    defaultValues: {
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      category: CATEGORY_OPTIONS[0],
      specifications: '',
    },
  });

  const onSubmit = async (data: ManufacturingRfqFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'manufacturing-rfq',
      fields: {
        fullName: data.fullName,
        companyName: data.companyName,
        email: data.email,
        phone: data.phone,
        category: data.category,
        specifications: data.specifications,
      },
      attachment: selectedFile,
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit RFQ.');
      return;
    }
    setSubmitted(data);
    reset();
    setSelectedFile(null);
  };

  return (
    <section
      id="quote-desk"
      aria-labelledby="manufacturing-rfq-heading"
      className="scroll-mt-24 border-b border-[#e5e7eb] bg-[#f8f9fb] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-[8px] border border-[#e5e7eb] bg-white lg:grid-cols-12">
          {/* Left Photography-Backed Dark Navy Column (Home FinalCtaSection Style) */}
          <FadeInView className="relative flex flex-col justify-between overflow-hidden bg-[#0f172a] p-8 text-white sm:p-10 lg:col-span-5 lg:p-11">
            <img
              src={heroManufacturingImg}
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
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e8c265]/15 px-3 py-1 font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.2px] text-[#e8c265]">
                <Timer size={13} aria-hidden="true" />
                <span>24-Hour Quotation Guarantee</span>
              </div>

              <h2
                id="manufacturing-rfq-heading"
                className="mt-4 font-[var(--font-heading)] text-[28px] font-bold leading-[1.22] tracking-[-0.02em] text-white sm:text-[34px]"
              >
                Plant Maintenance RFQ Desk
              </h2>

              <p className="mt-3.5 font-[var(--font-body)] text-[15px] leading-[24px] text-[#e2e8f0]">
                Submit your bills of materials, machinery part numbers, CAD seat needs, or
                recurring safety consumables. Our industrial engineers provide precise line-item
                costings with verified availability.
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

            <div className="relative z-10 mt-8 border-t border-white/15 pt-5 font-[var(--font-body)] text-[13.5px] text-[#e2e8f0]">
              <span>Direct Desk Support: </span>
              <a
                href={CONTACT_INFO.phoneHref}
                className="font-semibold text-[#e8c265] transition-colors hover:text-white"
              >
                {CONTACT_INFO.phone}
              </a>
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
                  Industrial RFQ Submitted
                </h3>
                <p className="mt-2 max-w-[440px] font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                  Thank you, <strong className="text-[#112587]">{submitted.fullName}</strong>. Our
                  industrial engineering desk is preparing a formal quotation for{' '}
                  <strong className="text-[#112587]">{submitted.companyName}</strong> within 24
                  hours.
                </p>
                <ActionButton onClick={() => setSubmitted(null)} className="mt-6">
                  Submit Another RFQ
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
                    id="mfg-fullName"
                    type="text"
                    label="Full Name"
                    requiredMark
                    placeholder="Plant Manager / Engineer"
                    error={errors.fullName?.message}
                    {...register('fullName')}
                  />

                  <FormInput
                    id="mfg-companyName"
                    type="text"
                    label="Company / Factory Name"
                    requiredMark
                    placeholder="e.g., Kampala Steel Rolling Mills"
                    error={errors.companyName?.message}
                    {...register('companyName')}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput
                    id="mfg-email"
                    type="email"
                    label="Work Email Address"
                    requiredMark
                    placeholder="procurement@company.co.ug"
                    error={errors.email?.message}
                    {...register('email')}
                  />

                  <FormInput
                    id="mfg-phone"
                    type="tel"
                    label="Direct Phone / WhatsApp"
                    requiredMark
                    placeholder="+256 7XX XXX XXX"
                    error={errors.phone?.message}
                    {...register('phone')}
                  />
                </div>

                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <SearchableDropdown
                      id="mfg-category"
                      label="Primary Category Needed"
                      requiredMark
                      options={CATEGORY_OPTIONS}
                      value={field.value}
                      onChange={field.onChange}
                      error={errors.category?.message}
                    />
                  )}
                />

                <FormTextarea
                  id="mfg-specifications"
                  label="Detailed Specifications, OEM Part Numbers or Requirements"
                  requiredMark
                  rows={3}
                  placeholder="Provide valve diameters, bearing model designations (e.g. SKF 6205), switchgear amperages, or software seat count..."
                  className="resize-none"
                  error={errors.specifications?.message}
                  {...register('specifications')}
                />

                <FileUploadDropzone
                  id="mfg-bom-input"
                  label="Upload BOM / Spec Sheet (Optional)"
                  labelClassName="block font-[var(--font-body)] text-[11.5px] font-semibold text-[#1e293b]"
                  file={selectedFile}
                  onFileChange={setSelectedFile}
                  accept=".pdf,.xlsx,.xls,.csv,.doc,.docx"
                  maxSizeMB={15}
                  subtitle="Drag and drop PDF, Excel, or CSV list (Max 15MB)"
                />

                <ActionButton
                  type="submit"
                  variant="navy"
                  icon={SendHorizontal}
                  fullWidth
                  isLoading={isSubmitting}
                  className="mt-1 rounded-full"
                >
                  Submit RFQ to Engineering Desk
                </ActionButton>
              </form>
            )}
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
