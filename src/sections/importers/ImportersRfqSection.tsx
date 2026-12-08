import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Zap } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { FileUploadDropzone } from '../../components/common/FileUploadDropzone';
import { FormInput, FormTextarea } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import { CONTACT_INFO } from '../../constants/navigation';
import { submitInquiryForm } from '../../services/formSubmission';

const MARKETS = [
  'Uganda (Kampala & Upcountry)',
  'Kenya (Nairobi / Mombasa)',
  'Tanzania (Dar es Salaam / Arusha)',
  'Rwanda (Kigali)',
  'South Sudan (Juba)',
  'DRC (Eastern Provinces)',
];

const CATEGORIES = [
  'Electrical & Lighting Equipment',
  'PPE & Industrial Safety Gear',
  'Construction & Hardware Supplies',
  'Pumps, Valves & Engineering Parts',
  'Corporate IT & Office Equipment',
  'Security & Communications Gear',
  'Multi-Category Consolidation',
];

const importersRfqSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  companyName: z.string().trim().min(2, 'Please enter your company or trading name.'),
  targetMarket: z.string().min(1, 'Please select a destination market.'),
  email: z.string().trim().email('Please enter a valid official email.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone or WhatsApp number.'),
  productCategory: z.string().min(1, 'Please select a primary category.'),
  details: z.string().trim().min(10, 'Please provide volume and specification details.'),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please confirm this is a commercial B2B inquiry.',
  }),
});

type ImportersRfqValues = z.infer<typeof importersRfqSchema>;

export function ImportersRfqSection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ImportersRfqValues>({
    resolver: zodResolver(importersRfqSchema),
    defaultValues: {
      fullName: '',
      companyName: '',
      targetMarket: '',
      email: '',
      phone: '',
      productCategory: '',
      details: '',
      consent: false,
    },
  });

  const targetMarket = watch('targetMarket');
  const productCategory = watch('productCategory');

  const onSubmit = async (data: ImportersRfqValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'importers-wholesale-rfq',
      fields: {
        fullName: data.fullName,
        companyName: data.companyName,
        targetMarket: data.targetMarket,
        email: data.email,
        phone: data.phone,
        productCategory: data.productCategory,
        details: data.details,
      },
      attachment: selectedFile,
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit wholesale inquiry.');
      return;
    }
    setSubmitted(true);
    reset();
    setSelectedFile(null);
  };

  return (
    <section
      id="get-a-quote"
      aria-labelledby="importers-rfq-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-16 lg:py-20"
    >
      <div id="dispatch" className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[600px] text-center">
          <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.4px] text-[#112587]">
            PROCUREMENT DESK
          </p>
          <h2
            id="importers-rfq-heading"
            className="mt-2 font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[34px]"
          >
            Wholesale &amp; Trader RFQ Desk
          </h2>
        </FadeInView>

        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Form Card */}
          <div className="rounded-[12px] border border-[#e5e7eb] bg-white p-6 shadow-xs sm:p-8 lg:col-span-8">
            {submitted ? (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ecfdf5] text-[#059669]">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="mt-3 font-[var(--font-heading)] text-[19px] font-bold text-[#161b2a]">
                  Wholesale Inquiry Received
                </h3>
                <p className="mt-1.5 max-w-[420px] font-[var(--font-body)] text-[14px] text-[#555b6e]">
                  Our Kampala wholesale &amp; regional export desk will respond with a consolidated
                  proforma quotation within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 font-[var(--font-body)] text-[13px] font-semibold text-[#112587] underline"
                >
                  Submit another wholesale inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput
                    id="imp-name"
                    type="text"
                    requiredMark
                    label="Full Name"
                    placeholder="e.g. Samuel Okello"
                    error={errors.fullName?.message}
                    {...register('fullName')}
                  />
                  <FormInput
                    id="imp-company"
                    type="text"
                    requiredMark
                    label="Company / Trading Name"
                    placeholder="e.g. Great Lakes Hardware Ltd"
                    error={errors.companyName?.message}
                    {...register('companyName')}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <SearchableDropdown
                    id="imp-market"
                    requiredMark
                    label="Target Market / Region"
                    placeholder="Select destination market"
                    value={targetMarket}
                    onChange={(val) => setValue('targetMarket', val, { shouldValidate: true })}
                    options={MARKETS}
                    error={errors.targetMarket?.message}
                  />
                  <FormInput
                    id="imp-email"
                    type="email"
                    requiredMark
                    label="Official Email"
                    placeholder="procurement@company.com"
                    error={errors.email?.message}
                    {...register('email')}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput
                    id="imp-phone"
                    type="tel"
                    requiredMark
                    label="Phone / WhatsApp"
                    placeholder="+256 7XX XXX XXX"
                    error={errors.phone?.message}
                    {...register('phone')}
                  />
                  <SearchableDropdown
                    id="imp-category"
                    requiredMark
                    label="Product Categories of Interest"
                    placeholder="Select primary category"
                    value={productCategory}
                    onChange={(val) => setValue('productCategory', val, { shouldValidate: true })}
                    options={CATEGORIES}
                    error={errors.productCategory?.message}
                  />
                </div>

                <FormTextarea
                  id="imp-details"
                  requiredMark
                  rows={4}
                  label="Volume & Specification Details"
                  placeholder="List required SKUs, approximate quantities, preferred brands, or delivery timelines..."
                  error={errors.details?.message}
                  {...register('details')}
                />

                <FileUploadDropzone
                  label="File Upload (Stock List / BOQ)"
                  accept=".xlsx,.xls,.csv,.pdf"
                  file={selectedFile}
                  onFileChange={setSelectedFile}
                />

                <div>
                  <label className="flex items-start gap-2.5 text-[12.5px] leading-[19px] text-[#555b6e]">
                    <input
                      type="checkbox"
                      className="mt-0.5 h-4 w-4 rounded border-[#d1d5db] text-[#112587]"
                      {...register('consent')}
                    />
                    <span>
                      I confirm this is a commercial B2B inquiry and consent to Aspirel Uganda
                      Limited processing these details to prepare a wholesale quotation.
                    </span>
                  </label>
                  {errors.consent?.message && (
                    <p className="mt-1 text-[12px] font-medium text-red-600">
                      {errors.consent.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <p className="text-[13px] font-medium text-red-600">{submitError}</p>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex h-11 items-center justify-center rounded-[8px] bg-[#e8c265] px-6 font-[var(--font-body)] text-[14px] font-bold text-[#161b2a] transition-colors hover:bg-[#dfb54d] disabled:opacity-60"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Wholesale Inquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Direct Trade Desk Card */}
          <aside className="rounded-[14px] border border-[#112587] bg-[#112587] p-6 text-white shadow-md lg:col-span-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e8c265]/40 bg-[#e8c265]/15 px-3 py-1 font-[var(--font-body)] text-[11.5px] font-bold text-[#e8c265]">
              <Zap size={13} aria-hidden="true" />
              <span>24-Hour Quotation SLA</span>
            </span>

            <h3 className="mt-4 font-[var(--font-heading)] text-[19px] font-bold text-white">
              Direct Trade Desk
            </h3>
            <p className="mt-1 font-[var(--font-body)] text-[13.5px] leading-[20px] text-slate-300">
              Speak directly with our Kampala wholesale &amp; regional export coordinators.
            </p>

            <div className="mt-5 space-y-3 border-t border-white/15 pt-5">
              <div className="flex items-start gap-3 rounded-[10px] border border-white/10 bg-white/[0.06] p-3">
                <MapPin size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-[#e8c265]" />
                <div>
                  <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[0.5px] text-[#e8c265]">
                    Head Office &amp; Warehouse
                  </p>
                  <p className="mt-0.5 font-[var(--font-body)] text-[13px] leading-[19px] text-slate-200">
                    {CONTACT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-[10px] border border-white/10 bg-white/[0.06] p-3">
                <Phone size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-[#e8c265]" />
                <div>
                  <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[0.5px] text-[#e8c265]">
                    Telephone
                  </p>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="mt-0.5 inline-block font-[var(--font-body)] text-[13.5px] font-semibold text-white hover:text-[#e8c265]"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-[10px] border border-white/10 bg-white/[0.06] p-3">
                <MessageCircle
                  size={16}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#25d366]"
                />
                <div>
                  <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[0.5px] text-[#e8c265]">
                    WhatsApp Trade Line
                  </p>
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block font-[var(--font-body)] text-[13.5px] font-semibold text-white hover:text-[#e8c265]"
                  >
                    +256 782 726 275
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-[10px] border border-white/10 bg-white/[0.06] p-3">
                <Mail size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-[#e8c265]" />
                <div>
                  <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[0.5px] text-[#e8c265]">
                    Procurement Email
                  </p>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="mt-0.5 inline-block font-[var(--font-body)] text-[13.5px] font-semibold text-white hover:text-[#e8c265]"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
