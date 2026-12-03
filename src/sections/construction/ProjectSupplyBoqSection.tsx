import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import boqCheckIcon from '../../assets/icons/construction/boq-check.svg';
import boqFormatsIcon from '../../assets/icons/construction/boq-formats.svg';
import boqSubmitMailIcon from '../../assets/icons/construction/boq-submit-mail.svg';
import { FileUploadDropzone } from '../../components/common/FileUploadDropzone';
import { FormInput } from '../../components/common/FormField';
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
<<<<<<< HEAD
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
=======
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string>('');
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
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

<<<<<<< HEAD
  const onSubmit = (_data: ConstructionBoqFormValues) => {
=======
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
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
    setSubmitted(true);
    reset();
    setSelectedCategories(['Road Signs', 'Bitumen']);
    setSelectedFile(null);
<<<<<<< HEAD
=======
    setSelectedFileName('');
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
  };

  return (
    <section
      id="project-supply"
      aria-labelledby="project-supply-heading"
      className="scroll-mt-36 bg-[var(--color-primary)] py-16 text-[var(--color-white)] lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-start gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Value Proposition */}
        <FadeInView className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <p className="font-[var(--font-body)] text-[14px] font-semibold uppercase leading-[20px] tracking-[0.8px] text-[var(--color-accent)]">
              CONSOLIDATED PROCUREMENT
            </p>
            <h2
              id="project-supply-heading"
              className="font-[var(--font-heading)] text-[30px] font-bold leading-[38px] tracking-[-0.36px] text-[var(--color-white)] sm:text-[36px] sm:leading-[44px]"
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
                <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/20">
                  <img
                    src={boqCheckIcon}
                    alt=""
                    width={12}
                    height={10}
                    aria-hidden="true"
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
              className="shrink-0"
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
                <FormInput
                  id="boq-company"
                  type="text"
                  variant="tinted"
                  fieldSize="md"
                  label="Company / Contractor Name"
                  requiredMark
                  placeholder="e.g. Nile Civil Works Ltd"
                  error={errors.companyName?.message}
                  {...register('companyName')}
                />

                <FormInput
                  id="boq-contact"
                  type="text"
                  variant="tinted"
                  fieldSize="md"
                  label="Contact Person"
                  requiredMark
                  placeholder="e.g. Eng. Samuel Kato"
                  error={errors.contactPerson?.message}
                  {...register('contactPerson')}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormInput
                  id="boq-email"
                  type="email"
                  variant="tinted"
                  fieldSize="md"
                  label="Work Email"
                  requiredMark
                  placeholder="procurement@company.ug"
                  error={errors.email?.message}
                  {...register('email')}
                />

                <FormInput
                  id="boq-phone"
                  type="tel"
                  variant="tinted"
                  fieldSize="md"
                  label="Phone / WhatsApp"
                  requiredMark
                  placeholder="+256 7XX XXX XXX"
                  error={errors.phone?.message}
                  {...register('phone')}
                />
              </div>

              <FormInput
                id="boq-location"
                type="text"
                variant="tinted"
                fieldSize="md"
                label="Project Site Location"
                requiredMark
                placeholder="e.g. Kampala-Jinja Corridor / Hoima"
                error={errors.location?.message}
                {...register('location')}
              />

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
              <FileUploadDropzone
                label="Attach BOQ Document (Optional)"
                labelClassName="block font-[var(--font-body)] text-[13px] font-semibold text-[var(--color-ink-dark)]"
                file={selectedFile}
                onFileChange={setSelectedFile}
                accept=".xlsx,.xls,.pdf,.csv,.doc,.docx,.dwg,.dxf,.zip"
                maxSizeMB={25}
                subtitle="PDF, Excel, Word, or CAD zip up to 25MB"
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
                className="mt-2 w-full gap-2.5"
              >
                <img
                  src={boqSubmitMailIcon}
                  alt=""
                  width={16}
                  height={14}
                  aria-hidden="true"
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
