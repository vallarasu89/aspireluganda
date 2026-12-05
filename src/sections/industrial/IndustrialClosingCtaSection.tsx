import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import ctaBadgeIcon from '../../assets/icons/industrial/cta-badge.svg';
import ctaSubmitArrowIcon from '../../assets/icons/industrial/cta-submit-arrow.svg';
import ctaUploadIcon from '../../assets/icons/industrial/cta-upload.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { INDUSTRIAL_QUOTE_CATEGORIES } from '../../constants/industrialData';
import {
  industrialQuoteSchema,
  type IndustrialQuoteFormValues,
} from '../../schemas/industrialQuote';
import { submitInquiryForm } from '../../services/formSubmission';

export function IndustrialClosingCtaSection() {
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
  };

  return (
    <section
      id="get-a-quote"
      aria-labelledby="industrial-cta-heading"
      className="scroll-mt-24 border-b border-[#1e293b] bg-gradient-to-br from-[#0f172a] via-[#111c3d] to-[#0b1644] py-20 text-white lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Content */}
        <FadeInView x={-24} y={20} duration={0.68} className="flex flex-col items-start gap-5 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e8c265]/35 bg-[#e8c265]/15 px-4 py-1.5">
            <img
              src={ctaBadgeIcon}
              alt=""
              width={12}
              height={15}
              aria-hidden="true"
              className="shrink-0 brightness-0 invert"
            />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.2px] text-[#e8c265]">
              FAST INSTITUTIONAL RESPONSE
            </span>
          </div>

          <h2
            id="industrial-cta-heading"
            className="font-[var(--font-heading)] text-[32px] font-bold leading-[1.14] tracking-[-0.025em] text-white sm:text-[40px] lg:text-[44px]"
          >
            Send us your list of industrial supplies.
          </h2>

          <p className="max-w-[576px] font-[var(--font-body)] text-[16px] leading-[26px] text-[#cbd5e1] sm:text-[17px] sm:leading-[28px]">
            Whether you need a full Bill of Quantities (BOQ) priced, emergency replacement pumps,
            or recurring safety consumables for your field teams, our technical procurement
            officers provide itemized quotes within 24 hours.
          </p>

          <div className="grid w-full grid-cols-1 gap-4 pt-3 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-[14px] border border-white/10 bg-white/[0.04] p-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e8c265] font-[var(--font-heading)] text-[13px] font-bold text-[#0f172a]">
                1
              </span>
              <div className="flex flex-col">
                <span className="font-[var(--font-heading)] text-[14px] font-bold text-white">
                  Submit Specs
                </span>
                <span className="mt-0.5 font-[var(--font-body)] text-[13px] leading-[19px] text-[#94a3b8]">
                  Upload BOQ or part numbers
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-[14px] border border-white/10 bg-white/[0.04] p-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e8c265] font-[var(--font-heading)] text-[13px] font-bold text-[#0f172a]">
                2
              </span>
              <div className="flex flex-col">
                <span className="font-[var(--font-heading)] text-[14px] font-bold text-white">
                  Technical Review
                </span>
                <span className="mt-0.5 font-[var(--font-body)] text-[13px] leading-[19px] text-[#94a3b8]">
                  OEM verification &amp; pricing
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-[14px] border border-white/10 bg-white/[0.04] p-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e8c265] font-[var(--font-heading)] text-[13px] font-bold text-[#0f172a]">
                3
              </span>
              <div className="flex flex-col">
                <span className="font-[var(--font-heading)] text-[14px] font-bold text-white">
                  Direct Delivery
                </span>
                <span className="mt-0.5 font-[var(--font-body)] text-[13px] leading-[19px] text-[#94a3b8]">
                  Delivered to site or warehouse
                </span>
              </div>
            </div>
          </div>
        </FadeInView>

        {/* Right Interactive Quote Form */}
        <FadeInView delay={0.1} className="lg:col-span-5">
          <div className="rounded-[20px] bg-[var(--color-surface)] p-6 text-[#0f172a] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] sm:p-8">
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
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="ind-org"
                  className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                >
                  Organization / Company Name
                </label>
                <input
                  id="ind-org"
                  type="text"
                  placeholder="e.g. Uganda Electricity Board / Construction Ltd"
                  {...register('organization')}
                  className="h-12 rounded-[8px] bg-[var(--color-surface-alt)] px-4 font-[var(--font-body)] text-[15px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)] outline-none ring-1 ring-transparent transition-shadow focus:ring-[var(--color-primary)]"
                />
                {errors.organization && (
                  <span className="text-[12px] text-red-600">{errors.organization.message}</span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="ind-email"
                    className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                  >
                    Work Email
                  </label>
                  <input
                    id="ind-email"
                    type="email"
                    placeholder="procurement@org.com"
                    {...register('email')}
                    className="h-12 rounded-[8px] bg-[var(--color-surface-alt)] px-4 font-[var(--font-body)] text-[15px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)] outline-none ring-1 ring-transparent transition-shadow focus:ring-[var(--color-primary)]"
                  />
                  {errors.email && (
                    <span className="text-[12px] text-red-600">{errors.email.message}</span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="ind-phone"
                    className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="ind-phone"
                    type="tel"
                    placeholder="+256 700 000 000"
                    {...register('phone')}
                    className="h-12 rounded-[8px] bg-[var(--color-surface-alt)] px-4 font-[var(--font-body)] text-[15px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)] outline-none ring-1 ring-transparent transition-shadow focus:ring-[var(--color-primary)]"
                  />
                  {errors.phone && (
                    <span className="text-[12px] text-red-600">{errors.phone.message}</span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="ind-category"
                  className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                >
                  Category of Requirement
                </label>
                <select
                  id="ind-category"
                  {...register('category')}
                  className="h-12 rounded-[8px] bg-[var(--color-surface-alt)] px-4 font-[var(--font-body)] text-[15px] text-[var(--color-ink-dark)] outline-none ring-1 ring-transparent transition-shadow focus:ring-[var(--color-primary)]"
                >
                  {INDUSTRIAL_QUOTE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <span className="text-[12px] text-red-600">{errors.category.message}</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="ind-details"
                  className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                >
                  Item Description / Part Numbers / Quantity
                </label>
                <textarea
                  id="ind-details"
                  rows={3}
                  placeholder="Describe specifications, models, or list items needed..."
                  {...register('details')}
                  className="rounded-[8px] bg-[var(--color-surface-alt)] p-4 font-[var(--font-body)] text-[15px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)] outline-none ring-1 ring-transparent transition-shadow focus:ring-[var(--color-primary)]"
                />
                {errors.details && (
                  <span className="text-[12px] text-red-600">{errors.details.message}</span>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.xlsx,.xls,.doc,.docx,.csv"
                onChange={handleFileChange}
                className="sr-only"
                aria-label="Upload BOQ or RFQ sheet"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-between gap-3 rounded-[8px] border-2 border-dashed border-[#c6c5d4] bg-[var(--color-surface-alt)] p-3 text-left transition-colors hover:border-[var(--color-primary)] cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <img
                    src={ctaUploadIcon}
                    alt=""
                    width={12.5}
                    height={20}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-ink-dark)]">
                      {selectedFileName ? `Selected: ${selectedFileName}` : 'Upload BOQ / RFQ Sheet'}
                    </span>
                    <span className="font-[var(--font-body)] text-[12px] leading-[18px] text-[var(--color-muted)]">
                      PDF, Excel, Word (Max 25MB)
                    </span>
                  </div>
                </div>
                <span className="rounded-[2px] bg-[var(--color-surface)] px-2 py-1 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-primary)] shadow-[var(--shadow-xs)]">
                  Browse
                </span>
              </button>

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
                shape="pill"
                disabled={isSubmitting}
                className="mt-1 w-full"
              >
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
