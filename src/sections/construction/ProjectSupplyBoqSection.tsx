import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import boqCheckIcon from '../../assets/icons/construction/boq-check.svg';
import boqFormatsIcon from '../../assets/icons/construction/boq-formats.svg';
import boqSubmitMailIcon from '../../assets/icons/construction/boq-submit-mail.svg';
import boqUploadCloudIcon from '../../assets/icons/construction/boq-upload-cloud.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import {
  BOQ_BENEFITS,
  BOQ_CATEGORY_OPTIONS,
} from '../../constants/constructionData';
import {
  constructionBoqSchema,
  type ConstructionBoqFormValues,
} from '../../schemas/constructionBoq';
import { submitInquiryForm } from '../../services/formSubmission';

export function ProjectSupplyBoqSection() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string>('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'Road Signs',
    'Bitumen',
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ConstructionBoqFormValues>({
    resolver: zodResolver(constructionBoqSchema),
    defaultValues: {
      companyName: '',
      contactPerson: '',
      email: '',
      phone: '',
      location: '',
      categories: ['Road Signs', 'Bitumen'],
    },
  });

  const toggleCategory = (category: string) => {
    const next = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category];
    setSelectedCategories(next);
    setValue('categories', next, { shouldValidate: true });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setSelectedFileName(file.name);
    }
  };

  const onSubmit = async (data: ConstructionBoqFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'construction-boq',
      fields: {
        companyName: data.companyName,
        contactPerson: data.contactPerson,
        phone: data.phone,
        email: data.email,
        location: data.location,
        categories: data.categories,
      },
      attachment: selectedFile,
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit BOQ request.');
      return;
    }
    setSubmitted(true);
    reset();
    setSelectedCategories(['Road Signs', 'Bitumen']);
    setSelectedFile(null);
    setSelectedFileName('');
  };

  return (
    <section
      id="project-supply"
      aria-labelledby="project-supply-heading"
      className="scroll-mt-24 border-b border-[#1e293b] bg-gradient-to-br from-[#0f172a] via-[#111c3d] to-[#0b1644] py-20 text-[var(--color-white)] lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-start gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Value Proposition */}
        <FadeInView x={-24} y={20} duration={0.68} className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
                CONSOLIDATED PROCUREMENT
              </p>
            </div>
            <h2
              id="project-supply-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[34px] lg:text-[38px]"
            >
              Supplying Your Project from One Quotation
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-on-dark)]">
              Eliminate multi-vendor fragmentation. Send us your complete project Bill of
              Quantities (BOQ) and let our engineering desk bundle signage, bitumen, gabions,
              guardrails, piping, and surveying tools into a single consolidated pro-forma.
            </p>
          </div>

          <ul className="flex flex-col gap-4">
            {BOQ_BENEFITS.map((benefit) => (
              <li key={benefit.id} className="flex items-start gap-3">
                <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#e8c265]/20">
                  <img
                    src={boqCheckIcon}
                    alt=""
                    width={12}
                    height={10}
                    aria-hidden="true"
                    className="brightness-0 invert"
                  />
                </span>
                <p className="font-[var(--font-body)] text-[15px] leading-[24px] text-[var(--color-on-dark)]">
                  <strong className="font-semibold text-[var(--color-white)]">
                    {benefit.title}
                  </strong>{' '}
                  {benefit.description}
                </p>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 rounded-[12px] border border-[var(--color-white)]/15 bg-[var(--color-white)]/10 p-4">
            <img
              src={boqFormatsIcon}
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
              className="shrink-0 brightness-0 invert"
            />
            <span className="font-[var(--font-body)] text-[14px] leading-[20px] text-[var(--color-on-dark)]">
              Accepted BOQ formats: Excel (.xlsx, .xls), PDF, or CSV schedules
            </span>
          </div>
        </FadeInView>

        {/* Right Consolidated BOQ Upload Desk Card */}
        <FadeInView delay={0.1} className="lg:col-span-7">
          <div className="rounded-[20px] bg-[var(--color-surface)] p-6 text-[var(--color-ink-dark)] shadow-[var(--shadow-lg)] sm:p-8">
            <div className="mb-6 flex flex-col gap-1">
              <h3 className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-ink-dark)]">
                Consolidated BOQ Upload Desk
              </h3>
              <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                Submit project requirements for a 24-hour bundled supply quotation.
              </p>
            </div>

            {submitted && (
              <div
                role="status"
                className="mb-6 rounded-[12px] border border-[var(--color-emerald)]/30 bg-[var(--color-emerald)]/10 px-4 py-3 font-[var(--font-body)] text-[14px] font-medium text-[var(--color-ink-dark)]"
              >
                Thank you. Your project BOQ request has been received by our Kampala engineering
                desk. We will respond within 24 hours.
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="boq-company"
                    className="font-[var(--font-body)] text-[13px] font-semibold text-[var(--color-ink-dark)]"
                  >
                    Company / Contractor Name *
                  </label>
                  <input
                    id="boq-company"
                    type="text"
                    placeholder="e.g. Nile Civil Works Ltd"
                    {...register('companyName')}
                    className="h-11 rounded-[10px] border border-[var(--color-surface-tint)] bg-[var(--color-surface-alt)] px-3.5 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] outline-none transition-colors focus:border-[var(--color-primary)]"
                  />
                  {errors.companyName && (
                    <span className="text-[12px] text-red-600">{errors.companyName.message}</span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="boq-contact"
                    className="font-[var(--font-body)] text-[13px] font-semibold text-[var(--color-ink-dark)]"
                  >
                    Contact Person *
                  </label>
                  <input
                    id="boq-contact"
                    type="text"
                    placeholder="e.g. Eng. Samuel Kato"
                    {...register('contactPerson')}
                    className="h-11 rounded-[10px] border border-[var(--color-surface-tint)] bg-[var(--color-surface-alt)] px-3.5 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] outline-none transition-colors focus:border-[var(--color-primary)]"
                  />
                  {errors.contactPerson && (
                    <span className="text-[12px] text-red-600">
                      {errors.contactPerson.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="boq-email"
                    className="font-[var(--font-body)] text-[13px] font-semibold text-[var(--color-ink-dark)]"
                  >
                    Work Email *
                  </label>
                  <input
                    id="boq-email"
                    type="email"
                    placeholder="procurement@company.ug"
                    {...register('email')}
                    className="h-11 rounded-[10px] border border-[var(--color-surface-tint)] bg-[var(--color-surface-alt)] px-3.5 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] outline-none transition-colors focus:border-[var(--color-primary)]"
                  />
                  {errors.email && (
                    <span className="text-[12px] text-red-600">{errors.email.message}</span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="boq-phone"
                    className="font-[var(--font-body)] text-[13px] font-semibold text-[var(--color-ink-dark)]"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="boq-phone"
                    type="tel"
                    placeholder="+256 7XX XXX XXX"
                    {...register('phone')}
                    className="h-11 rounded-[10px] border border-[var(--color-surface-tint)] bg-[var(--color-surface-alt)] px-3.5 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] outline-none transition-colors focus:border-[var(--color-primary)]"
                  />
                  {errors.phone && (
                    <span className="text-[12px] text-red-600">{errors.phone.message}</span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="boq-location"
                  className="font-[var(--font-body)] text-[13px] font-semibold text-[var(--color-ink-dark)]"
                >
                  Project Site Location *
                </label>
                <input
                  id="boq-location"
                  type="text"
                  placeholder="e.g. Kampala-Jinja Corridor / Hoima"
                  {...register('location')}
                  className="h-11 rounded-[10px] border border-[var(--color-surface-tint)] bg-[var(--color-surface-alt)] px-3.5 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] outline-none transition-colors focus:border-[var(--color-primary)]"
                />
                {errors.location && (
                  <span className="text-[12px] text-red-600">{errors.location.message}</span>
                )}
              </div>

              {/* Category Checkboxes */}
              <div className="flex flex-col gap-2">
                <span className="font-[var(--font-body)] text-[13px] font-semibold text-[var(--color-ink-dark)]">
                  Required Material Categories *
                </span>
                <div className="flex flex-wrap gap-2">
                  {BOQ_CATEGORY_OPTIONS.map((category) => {
                    const checked = selectedCategories.includes(category);
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => toggleCategory(category)}
                        aria-pressed={checked}
                        className={`rounded-[8px] border px-3 py-1.5 font-[var(--font-body)] text-[13px] font-medium transition-colors ${
                          checked
                            ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-white)]'
                            : 'border-[var(--color-surface-tint)] bg-[var(--color-surface-alt)] text-[var(--color-body)] hover:border-[var(--color-primary)]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
                {errors.categories && (
                  <span className="text-[12px] text-red-600">{errors.categories.message}</span>
                )}
              </div>

              {/* BOQ File Upload Box */}
              <div className="flex flex-col gap-1.5">
                <span className="font-[var(--font-body)] text-[13px] font-semibold text-[var(--color-ink-dark)]">
                  Attach BOQ Document (Optional)
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".xlsx,.xls,.pdf,.csv"
                  onChange={handleFileChange}
                  className="sr-only"
                  aria-label="Upload BOQ file"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-2 rounded-[12px] border border-dashed border-[var(--color-primary)]/40 bg-[var(--color-surface-alt)] px-4 py-5 text-center transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-tint)]/50"
                >
                  <img
                    src={boqUploadCloudIcon}
                    alt=""
                    width={28}
                    height={22}
                    aria-hidden="true"
                  />
                  <span className="font-[var(--font-body)] text-[14px] font-medium text-[var(--color-ink-dark)]">
                    {selectedFileName
                      ? `Selected: ${selectedFileName}`
                      : 'Click to attach Excel, PDF, or CSV BOQ schedule'}
                  </span>
                  <span className="font-[var(--font-body)] text-[12px] text-[var(--color-muted)]">
                    Max file size 25MB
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
                shape="pill"
                disabled={isSubmitting}
                className="mt-2 w-full gap-2.5"
              >
                <img
                  src={boqSubmitMailIcon}
                  alt=""
                  width={16}
                  height={14}
                  aria-hidden="true"
                  className="brightness-0 invert"
                />
                <span>{isSubmitting ? 'Submitting...' : 'Submit Consolidated BOQ Request'}</span>
              </Button>
            </form>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
