import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Play,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { ActionButton } from '../../components/common/ActionButton';
import { FileUploadDropzone } from '../../components/common/FileUploadDropzone';
import { FormInput, FormTextarea } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import { CONTACT_INFO } from '../../constants/navigation';
import { submitInquiryForm } from '../../services/formSubmission';
import {
  formalQuotationSchema,
  type FormalQuotationFormValues,
} from '../../schemas/formalQuotation';

const CATEGORY_OPTIONS = [
  'Autodesk Software & Engineering Licensing',
  'Technology Solutions & IT Hardware',
  'Civil & Road Infrastructure Supplies',
  'Corporate & Institutional Procurement',
  'Industrial & Heavy Machinery Supplies',
  'Surveying, Drones & Positioning Tools',
  'Consolidated Multi-Category Project Requisition',
];

export function ContactQuotationFormSection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState<FormalQuotationFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormalQuotationFormValues>({
    resolver: zodResolver(formalQuotationSchema),
    defaultValues: {
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      category: '',
      location: '',
      requirements: '',
      consent: false,
    },
  });

  const onSubmit = async (data: FormalQuotationFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'contact-formal-quotation',
      fields: {
        fullName: data.fullName,
        organization: data.organization,
        email: data.email,
        phone: data.phone,
        category: data.category,
        location: data.location,
        requirements: data.requirements,
      },
      attachment: selectedFile,
    });

    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit quotation request.');
      return;
    }

    setSubmitted(data);
    reset();
    setSelectedFile(null);
  };

  return (
    <section
      id="quotation-form-section"
      aria-labelledby="quotation-heading"
      className="bg-[#f8f9fd] pt-8 pb-3 sm:pt-12 sm:pb-4 lg:pt-14 lg:pb-5"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Form Card (8 Cols) */}
          <FadeInView className="lg:col-span-8">
            <div className="rounded-[14px] border border-[#e2e8f5] bg-[#ffffff] p-4.5 sm:p-7 lg:p-10 shadow-[0_4px_24px_rgba(17,37,135,0.05)]">
              {submitted ? (
                <div className="flex flex-col items-center py-8 text-center sm:py-10">
                  <div className="flex size-14 items-center justify-center rounded-full bg-[#ecfdf5] text-[#059669] sm:size-16">
                    <CheckCircle2 className="size-8 sm:size-10" />
                  </div>
                  <h3 className="mt-4 font-[var(--font-heading)] text-[20px] font-bold text-[#0f2482] sm:text-[24px]">
                    Quotation Request Submitted
                  </h3>
                  <p className="mt-2 max-w-[500px] font-[var(--font-body)] text-[14px] leading-[22px] text-[#475569] sm:text-[15px] sm:leading-[24px]">
                    Thank you, <strong className="text-[#0f2482]">{submitted.fullName}</strong>. Your request for{' '}
                    <strong className="text-[#0f2482]">{submitted.organization}</strong> has been received. Our Kampala desk will issue your official quotation within 24 business hours.
                  </p>
                  <ActionButton
                    variant="gold"
                    onClick={() => setSubmitted(null)}
                    className="mt-6 !rounded-[6px] px-6"
                  >
                    Submit Another Request
                  </ActionButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 sm:gap-5" noValidate>
                  {/* Top Eyebrows */}
                  <div className="flex flex-col gap-2 xs:flex-row xs:items-center xs:justify-between">
                    <div className="flex flex-wrap items-center gap-1.5 font-[var(--font-body)] text-[10.5px] font-bold tracking-[0.5px] sm:text-[11px]">
                      <span className="text-[#64748b]">PROCUREMENT INQUIRIES</span>
                      <span className="text-[#94a3b8]">•</span>
                      <span className="inline-flex items-center gap-1 text-[#059669]">
                        <span className="size-1.5 rounded-full bg-[#10b981]" />
                        Instant Desk Routing
                      </span>
                    </div>

                    <div className="inline-flex w-fit items-center gap-1.5 rounded-[6px] bg-[#edf2fc] px-2.5 py-1 text-[#475569]">
                      <Lock className="size-3 text-[#10b981]" />
                      <span className="font-[var(--font-body)] text-[10.5px] font-medium leading-tight sm:text-[11px]">
                        SSL Encrypted Transmission
                      </span>
                    </div>
                  </div>

                  {/* Heading */}
                  <div>
                    <h2
                      id="quotation-heading"
                      className="font-[var(--font-heading)] text-[22px] font-bold leading-tight tracking-[-0.5px] text-[#0f2482] xs:text-[25px] sm:text-[30px] lg:text-[32px] sm:tracking-[-0.6px]"
                    >
                      Request a Formal Quotation
                    </h2>
                  </div>

                  {/* Format Notice Strip */}
                  <div className="flex flex-col gap-2 rounded-[6px] bg-[#edf2fc] p-2.5 font-[var(--font-body)] text-[11.5px] sm:flex-row sm:items-center sm:justify-between sm:px-3.5 sm:py-2 sm:text-[12px]">
                    <div className="flex items-center gap-2 text-[#475569]">
                      <FileText className="size-4 shrink-0 text-[#4c63b6]" />
                      <span className="font-medium">
                        Standard Form Format: Compatible with WPForms, Fluent Forms &amp; Forminator
                      </span>
                    </div>

                    <div className="flex items-center gap-1 font-bold text-[#0f2482] shrink-0">
                      <Zap className="size-3.5 text-[#0f2482]" />
                      <span>24h Response SLA</span>
                    </div>
                  </div>

                  {/* Row 1: Full Name & Organization */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormInput
                      id="fullName"
                      type="text"
                      variant="tinted"
                      fieldSize="md"
                      label="Full Name"
                      requiredMark
                      asteriskTone="red"
                      placeholder="e.g., Eng. Sarah Namukasa"
                      error={errors.fullName?.message}
                      {...register('fullName')}
                    />

                    <FormInput
                      id="organization"
                      type="text"
                      variant="tinted"
                      fieldSize="md"
                      label="Organization / Company Name"
                      requiredMark
                      asteriskTone="red"
                      placeholder="e.g., Kampala Infrastructure Authority Ltd."
                      error={errors.organization?.message}
                      {...register('organization')}
                    />
                  </div>

                  {/* Row 2: Official Email & Phone */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormInput
                      id="email"
                      type="email"
                      variant="tinted"
                      fieldSize="md"
                      label="Official Email Address"
                      requiredMark
                      asteriskTone="red"
                      placeholder="name@organization.or.ug"
                      error={errors.email?.message}
                      {...register('email')}
                    />

                    <FormInput
                      id="phone"
                      type="tel"
                      variant="tinted"
                      fieldSize="md"
                      label="Phone / WhatsApp Number"
                      requiredMark
                      asteriskTone="red"
                      placeholder="+256 700 000 000"
                      error={errors.phone?.message}
                      {...register('phone')}
                    />
                  </div>

                  {/* Row 3: Product Category & Location */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Controller
                      name="category"
                      control={control}
                      render={({ field }) => (
                        <SearchableDropdown
                          id="category"
                          variant="tinted"
                          fieldSize="md"
                          label="Primary Product / Service Category"
                          requiredMark
                          asteriskTone="red"
                          placeholder="Select Category"
                          options={CATEGORY_OPTIONS}
                          value={field.value}
                          onChange={field.onChange}
                          error={errors.category?.message}
                        />
                      )}
                    />

                    <FormInput
                      id="location"
                      type="text"
                      variant="tinted"
                      fieldSize="md"
                      label="Project / Delivery Location"
                      placeholder="e.g., Kampala Central, Jinja, or Gulu"
                      {...register('location')}
                    />
                  </div>

                  {/* Row 4: Quotation Details / Requirements */}
                  <FormTextarea
                    id="requirements"
                    variant="tinted"
                    rows={4}
                    label="Quotation Details / Item Requirements"
                    requiredMark
                    asteriskTone="red"
                    placeholder="Describe items required, estimated quantities, software seat counts, target delivery timeline, or tender reference numbers..."
                    error={errors.requirements?.message}
                    {...register('requirements')}
                  />

                  {/* Row 5: Document Upload */}
                  <FileUploadDropzone
                    id="formal-boq-upload"
                    label="Document Upload (BOQ, RFQ, or Specification Dossier)"
                    labelClassName="block font-[var(--font-body)] text-[13px] font-semibold text-[#1e293b]"
                    file={selectedFile}
                    onFileChange={setSelectedFile}
                    accept=".xlsx,.xls,.pdf,.doc,.docx,.dwg,.dxf,.zip"
                    maxSizeMB={25}
                    subtitle="PDF, Excel, Word, or CAD zip up to 25MB"
                  />

                  {/* Row 6: Consent Checkbox */}
                  <div>
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        {...register('consent')}
                        className="mt-0.5 size-4 rounded border-[#cbd5e1] text-[#0f2482] focus:ring-[#0f2482]"
                      />
                      <span className="font-[var(--font-body)] text-[11.5px] leading-[17px] text-[#64748b]">
                        I consent to Aspirel Uganda Limited collecting and processing this request solely for formal
                        tender generation and procurement fulfillment in compliance with the Uganda Data Protection and
                        Privacy Act.
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1 font-[var(--font-body)] text-[11.5px] text-red-600">
                        {errors.consent.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p role="alert" className="font-[var(--font-body)] text-[12.5px] font-medium text-red-600">
                      {submitError}
                    </p>
                  )}

                  {/* Row 7: Submit CTA & SLA */}
                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:gap-4">
                    <ActionButton
                      type="submit"
                      variant="gold"
                      icon={Play}
                      iconPosition="right"
                      iconClassName="size-3 shrink-0 fill-[#251a00] text-[#251a00]"
                      isLoading={isSubmitting}
                      className="w-full !rounded-[6px] px-6 sm:w-auto"
                    >
                      Submit Quotation Request
                    </ActionButton>

                    <div className="flex items-center justify-center gap-1 font-[var(--font-body)] text-[11.5px] text-[#64748b] sm:justify-start sm:text-[12px]">
                      <Zap className="size-3.5 shrink-0 text-[#0f2482]" />
                      <span>Typical formal quotation issued within 24 business hours</span>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </FadeInView>

          {/* Right Column: Procurement Desk & Autodesk Partner Cards (4 Cols) */}
          <FadeInView delay={0.1} className="flex flex-col gap-4 lg:col-span-4">
            {/* Procurement Desk Navy Card */}
            <div className="rounded-[14px] bg-[#0c1e68] p-5 text-white shadow-md sm:p-7">
              <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1px] text-[#8ea5f3]">
                IMMEDIATE ASSISTANCE
              </p>

              <h3 className="mt-1 font-[var(--font-heading)] text-[20px] font-bold leading-tight text-white sm:text-[22px]">
                Procurement Desk
              </h3>

              <p className="mt-1.5 font-[var(--font-body)] text-[12.5px] leading-[19px] text-[#c2d0fa] sm:text-[13px] sm:leading-[20px]">
                Direct corporate channels for engineering bids and urgent requisitions.
              </p>

              {/* Direct Channel Rows */}
              <div className="mt-5 flex flex-col gap-2.5">
                {/* Headquarters Switchboard */}
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-3 rounded-[8px] bg-[#132670] p-3 transition-colors hover:bg-[#1a3188]"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0c1e68]">
                    <Phone className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-[var(--font-body)] text-[11px] text-[#9bb3f7]">
                      Headquarters Switchboard
                    </p>
                    <p className="truncate font-[var(--font-body)] text-[13.5px] font-bold text-white sm:text-[14px]">
                      {CONTACT_INFO.phone}
                    </p>
                  </div>
                </a>

                {/* Official WhatsApp Desk */}
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-[8px] bg-[#0e9f6e] p-3 transition-colors hover:bg-[#0b865d]"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0e9f6e]">
                    <MessageSquare className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-[var(--font-body)] text-[11px] text-white/90">
                      Official WhatsApp Desk
                    </p>
                    <p className="truncate font-[var(--font-body)] text-[13.5px] font-bold text-white sm:text-[14px]">
                      +256 782 726 275
                    </p>
                  </div>
                </a>

                {/* Tender Submissions Email */}
                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-center gap-3 rounded-[8px] bg-[#132670] p-3 transition-colors hover:bg-[#1a3188]"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0c1e68]">
                    <Mail className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-[var(--font-body)] text-[11px] text-[#9bb3f7]">
                      Tender Submissions Email
                    </p>
                    <p className="truncate font-[var(--font-body)] text-[13.5px] font-bold text-white sm:text-[14px]">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </a>
              </div>

              {/* Location & Hours */}
              <div className="mt-5 flex flex-col gap-2.5 border-t border-[#1d3285] pt-4 font-[var(--font-body)] sm:mt-6 sm:gap-3">
                <div className="flex items-start gap-2 text-[11.5px] text-[#c2d0fa] sm:text-[12px]">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#8ea5f3]" />
                  <span>Plot 14/16 Jinja Road, Kampala, Uganda • Commercial District</span>
                </div>

                <div className="flex items-start gap-2 text-[11px] text-[#9bb3f7] sm:text-[11.5px]">
                  <Clock className="mt-0.5 size-3.5 shrink-0 text-[#8ea5f3]" />
                  <div>
                    <p>Monday – Friday: 8:00 AM – 5:30 PM EAT</p>
                    <p className="text-[10.5px] text-[#7d9af0] sm:text-[11px]">
                      Saturday: 9:00 AM – 1:00 PM • Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Autodesk Gold Partner Card */}
            <div className="flex items-center gap-3 rounded-[12px] border border-[#d6e0f8] bg-[#edf2fc] p-3.5 sm:gap-3.5 sm:p-4.5">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white shadow-xs text-[#0f2482] sm:size-10">
                <ShieldCheck className="size-5 text-[#1546cb] sm:size-6" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-[var(--font-heading)] text-[13px] font-bold text-[#0f2482] sm:text-[13.5px]">
                  Autodesk Gold Partner
                </p>
                <p className="font-[var(--font-body)] text-[11px] text-[#475569] sm:text-[11.5px]">
                  Certified Enterprise Implementation in East Africa
                </p>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
