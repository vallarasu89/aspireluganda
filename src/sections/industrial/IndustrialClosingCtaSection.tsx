import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import ctaBadgeIcon from '../../assets/icons/industrial/cta-badge.svg';
import ctaSubmitArrowIcon from '../../assets/icons/industrial/cta-submit-arrow.svg';
import { FileUploadDropzone } from '../../components/common/FileUploadDropzone';
import { FormInput, FormTextarea } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import { Button } from '../../components/ui/Button';
import { INDUSTRIAL_QUOTE_CATEGORIES } from '../../constants/industrialData';
import {
  industrialQuoteSchema,
  type IndustrialQuoteFormValues,
} from '../../schemas/industrialQuote';
import { submitInquiryForm } from '../../services/formSubmission';

export function IndustrialClosingCtaSection() {
<<<<<<< HEAD
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
=======
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedFileName, setSelectedFileName] = useState('');
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<IndustrialQuoteFormValues>({
    resolver: zodResolver(industrialQuoteSchema),
    defaultValues: {
      organization: '',
      email: '',
      phone: '',
      category: INDUSTRIAL_QUOTE_CATEGORIES[0],
      details: '',
    },
  });

<<<<<<< HEAD
  const onSubmit = (_data: IndustrialQuoteFormValues) => {
    setSubmitted(true);
    reset();
    setSelectedFile(null);
=======
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setSelectedFileName(file.name);
    }
  };

  const onSubmit = async (data: IndustrialQuoteFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'industrial-quote',
      fields: {
        organization: data.organization,
        email: data.email,
        phone: data.phone,
        category: data.category,
        details: data.details,
      },
      attachment: selectedFile,
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit quotation request.');
      return;
    }
    setSubmitted(true);
    reset();
    setSelectedFile(null);
    setSelectedFileName('');
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
  };

  return (
    <section
      id="get-a-quote"
      aria-labelledby="industrial-cta-heading"
      className="scroll-mt-36 bg-[var(--color-accent-light)] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Content */}
        <FadeInView className="flex flex-col items-start gap-4 lg:col-span-7">
          <div className="inline-flex items-center gap-1.5 rounded-[12px] bg-[var(--color-accent-text)]/10 px-4 py-1">
            <img
              src={ctaBadgeIcon}
              alt=""
              width={12}
              height={15}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-accent-text)]">
              FAST INSTITUTIONAL RESPONSE
            </span>
          </div>

          <h2
            id="industrial-cta-heading"
            className="font-[var(--font-heading)] text-[32px] font-bold leading-[40px] tracking-[-0.96px] text-[var(--color-accent-text)] sm:text-[42px] sm:leading-[52px] lg:text-[48px] lg:leading-[60px]"
          >
            Send us your list of industrial supplies.
          </h2>

          <p className="max-w-[576px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-accent-text)]/90 sm:text-[17px] sm:leading-[28px]">
            Whether you need a full Bill of Quantities (BOQ) priced, emergency replacement pumps,
            or recurring safety consumables for your field teams, our technical procurement
            officers provide itemized quotes within 24 hours.
          </p>

          <div className="grid w-full grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-accent-text)] font-[var(--font-body)] text-[14px] font-bold text-[var(--color-accent-light)]">
                1
              </span>
              <div className="flex flex-col">
                <span className="font-[var(--font-body)] text-[14px] font-bold leading-[20px] text-[var(--color-accent-text)]">
                  Submit Specs
                </span>
                <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-accent-text)]/80">
                  Upload BOQ or part numbers
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-accent-text)] font-[var(--font-body)] text-[14px] font-bold text-[var(--color-accent-light)]">
                2
              </span>
              <div className="flex flex-col">
                <span className="font-[var(--font-body)] text-[14px] font-bold leading-[20px] text-[var(--color-accent-text)]">
                  Technical Review
                </span>
                <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-accent-text)]/80">
                  OEM verification &amp; pricing
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-accent-text)] font-[var(--font-body)] text-[14px] font-bold text-[var(--color-accent-light)]">
                3
              </span>
              <div className="flex flex-col">
                <span className="font-[var(--font-body)] text-[14px] font-bold leading-[20px] text-[var(--color-accent-text)]">
                  Direct Delivery
                </span>
                <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-accent-text)]/80">
                  Delivered to site or warehouse
                </span>
              </div>
            </div>
          </div>
        </FadeInView>

        {/* Right Interactive Quote Form */}
        <FadeInView delay={0.1} className="lg:col-span-5">
          <div className="rounded-[16px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xl)] sm:p-8">
            <div className="mb-4 flex flex-col gap-0.5">
              <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-primary)]">
                Industrial Quote Request
              </h3>
              <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                Fill out the form or attach your requisition sheet.
              </p>
            </div>

            {submitted && (
              <div
                role="status"
                className="mb-4 rounded-[8px] border border-[var(--color-status-green)]/30 bg-[var(--color-status-green)]/10 px-3.5 py-2.5 font-[var(--font-body)] text-[13px] font-medium text-[var(--color-ink-dark)]"
              >
                Thank you. Your industrial quote request has been received; we will respond within
                24 hours.
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
              <FormInput
                id="ind-org"
                type="text"
                variant="tinted"
                fieldSize="md"
                label="Organization / Company Name"
                placeholder="e.g. Uganda Electricity Board / Construction Ltd"
                error={errors.organization?.message}
                {...register('organization')}
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FormInput
                  id="ind-email"
                  type="email"
                  variant="tinted"
                  fieldSize="md"
                  label="Work Email"
                  placeholder="procurement@org.com"
                  error={errors.email?.message}
                  {...register('email')}
                />

                <FormInput
                  id="ind-phone"
                  type="tel"
                  variant="tinted"
                  fieldSize="md"
                  label="Phone Number"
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
                    id="ind-category"
                    variant="tinted"
                    fieldSize="md"
                    label="Category of Requirement"
                    options={INDUSTRIAL_QUOTE_CATEGORIES}
                    value={field.value}
                    onChange={field.onChange}
                    error={errors.category?.message}
                  />
                )}
              />

              <FormTextarea
                id="ind-details"
                variant="tinted"
                rows={3}
                label="Item Description / Part Numbers / Quantity"
                placeholder="Describe specifications, models, or list items needed..."
                error={errors.details?.message}
                {...register('details')}
              />

              <FileUploadDropzone
                label="Upload BOQ / RFQ Sheet (Optional)"
                labelClassName="block font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                file={selectedFile}
                onFileChange={setSelectedFile}
                accept=".pdf,.xlsx,.xls,.doc,.docx,.csv,.zip"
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

              <Button type="submit" variant="primary" disabled={isSubmitting} className="mt-1 w-full">
                <span>{isSubmitting ? 'Submitting...' : 'Submit Quotation Request'}</span>
                <img
                  src={ctaSubmitArrowIcon}
                  alt=""
                  width={14.25}
                  height={12}
                  aria-hidden="true"
                />
              </Button>
            </form>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
