import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  Lock,
  Phone,
  SendHorizontal,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import heroOilGasImg from '../../assets/images/oil-gas-energy/hero-oil-gas.png';
import { ActionButton } from '../../components/common/ActionButton';
import { FileUploadDropzone } from '../../components/common/FileUploadDropzone';
import { FormInput, FormTextarea } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import { CONTACT_INFO } from '../../constants/navigation';
import { oilGasRfqSchema, type OilGasRfqFormValues } from '../../schemas/oilGasRfq';
import { submitInquiryForm } from '../../services/formSubmission';

const STAGING_SITES = [
  'Kampala Central Hub',
  'Hoima Forward Staging Depot',
  'Buliisa Tilenga Corridor',
  'Kingfisher Development Area',
  'EACOP Pipeline Right-of-Way',
];

const SUPPLY_CATEGORIES = [
  'PPE, Lifting & Spill Containment',
  'Engineering Parts, Pumps & Flowlines',
  'Hazardous Area Electrical & Lighting',
  'Topcon Surveying & Drone Systems',
  'Field Communications & Telemetry',
  'Multi-Category EPC Schedule',
];

const HIGHLIGHTS = [
  {
    id: 'turnaround',
    icon: Timer,
    title: 'Guaranteed 24-Hour RFQ Turnaround',
    description:
      'Dedicated commercial engineers assemble verified manufacturer quotes and staging timelines rapidly.',
  },
  {
    id: 'mtc',
    icon: ShieldCheck,
    title: 'Full Mill Test Certification (MTC)',
    description:
      'All materials comply with EN 10204 3.1/3.2 traceability, API standards, and DNV approvals.',
  },
  {
    id: 'nda',
    icon: Lock,
    title: 'Strict NDA & Joint-Venture Compliance',
    description:
      'Tender confidentiality assured under institutional procurement protocols and international compliance standards.',
  },
];

export function OilGasRfqSection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState<OilGasRfqFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<OilGasRfqFormValues>({
    resolver: zodResolver(oilGasRfqSchema),
    defaultValues: {
      contactOfficer: '',
      companyName: '',
      email: '',
      phone: '',
      stagingSite: STAGING_SITES[0],
      supplyCategory: SUPPLY_CATEGORIES[0],
      details: '',
    },
  });

  const onSubmit = async (data: OilGasRfqFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'oil-gas-rfq',
      fields: {
        contactOfficer: data.contactOfficer,
        companyName: data.companyName,
        email: data.email,
        phone: data.phone,
        stagingSite: data.stagingSite,
        supplyCategory: data.supplyCategory,
        details: data.details ?? '',
      },
      attachment: selectedFile,
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to transmit RFQ schedule.');
      return;
    }
    setSubmitted(data);
    reset();
    setSelectedFile(null);
  };

  return (
    <section
      id="sector-rfq"
      aria-labelledby="oil-gas-rfq-heading"
      className="relative overflow-hidden bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-8 overflow-hidden rounded-[20px] border border-[#e5e7eb] bg-[#f8fafc] shadow-lg lg:grid-cols-12">
          {/* Left Context Column with Hero Backdrop */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#112587] p-8 text-white sm:p-10 lg:col-span-5">
            <img
              src={heroOilGasImg}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0f172a]/95 via-[#112587]/90 to-[#112587]/80"
            />

            <div className="relative z-10">
              <span className="inline-block rounded-[4px] bg-[#e8c265] px-3 py-1 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#251a00]">
                DIRECT ENERGY PROCUREMENT
              </span>
              <h2
                id="oil-gas-rfq-heading"
                className="mt-4 font-[var(--font-heading)] text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[34px]"
              >
                Have an Oil &amp; Gas Tender or Equipment Schedule?
              </h2>
              <p className="mt-3 font-[var(--font-body)] text-[15px] leading-[24px] text-[#e2e8f0]">
                Our specialized energy engineering desk handles complex Bills of Quantities (BOQs),
                hazardous zone equipment specifications, and urgent project requests across Uganda
                and East Africa.
              </p>

              <div className="mt-8 space-y-5">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.id} className="flex items-start gap-3.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-white/10 text-[#e8c265]">
                        <Icon size={18} aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-[var(--font-heading)] text-[14.5px] font-semibold text-white">
                          {item.title}
                        </p>
                        <p className="mt-0.5 font-[var(--font-body)] text-[13px] leading-[20px] text-[#cbd5e1]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-white/15 bg-white/10 px-4 py-3.5 backdrop-blur-sm">
              <span className="flex items-center gap-2 font-[var(--font-body)] text-[13.5px] font-semibold text-[#e8c265]">
                <Phone size={15} aria-hidden="true" />
                <span>Direct Desk Hotline:</span>
              </span>
              <a
                href={CONTACT_INFO.phoneHref}
                className="font-[var(--font-body)] text-[14px] font-bold text-white hover:underline"
              >
                {CONTACT_INFO.phone}
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <FadeInView className="bg-white p-6 sm:p-10 lg:col-span-7">
            <div className="mb-6">
              <h3 className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[#112587]">
                Submit Tender or Procurement BOQ
              </h3>
              <p className="mt-1 font-[var(--font-body)] text-[14px] leading-[22px] text-[#555b6e]">
                Fill out your project requirements below to receive a formal commercial proposal
                from our energy team.
              </p>
            </div>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-center justify-center rounded-[14px] border border-[#bbf7d0] bg-[#f0fdf4] p-8 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#16a34a] text-white">
                  <CheckCircle2 size={28} aria-hidden="true" />
                </div>
                <h4 className="mt-4 font-[var(--font-heading)] text-[22px] font-bold text-[#14532d]">
                  Sector BOQ Received
                </h4>
                <p className="mt-2 max-w-[440px] font-[var(--font-body)] text-[15px] leading-[24px] text-[#166534]">
                  Thank you, <span className="font-semibold">{submitted.contactOfficer}</span> (
                  {submitted.companyName}). Our Energy Engineering Desk will return your commercial
                  proposal for <span className="font-semibold">{submitted.stagingSite}</span> to{' '}
                  <span className="font-semibold">{submitted.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-6 rounded-full border border-[#16a34a] px-5 py-2 font-[var(--font-body)] text-[13.5px] font-semibold text-[#15803d] transition-colors hover:bg-[#dcfce7]"
                >
                  Submit Another Schedule
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput
                    id="oil-gas-officer"
                    label="Contact Officer Name *"
                    placeholder="e.g., Eng. Ronald Kato"
                    error={errors.contactOfficer?.message}
                    {...register('contactOfficer')}
                  />
                  <FormInput
                    id="oil-gas-company"
                    label="Company / JV Contractor *"
                    placeholder="e.g., Tilenga EPC Partner"
                    error={errors.companyName?.message}
                    {...register('companyName')}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput
                    id="oil-gas-email"
                    type="email"
                    label="Official Corporate Email *"
                    placeholder="procurement@company.com"
                    error={errors.email?.message}
                    {...register('email')}
                  />
                  <FormInput
                    id="oil-gas-phone"
                    type="tel"
                    label="Direct Phone / WhatsApp *"
                    placeholder="+256 700 000 000"
                    error={errors.phone?.message}
                    {...register('phone')}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Controller
                    name="stagingSite"
                    control={control}
                    render={({ field }) => (
                      <SearchableDropdown
                        id="oil-gas-staging"
                        label="Delivery / Staging Site *"
                        options={STAGING_SITES}
                        value={field.value}
                        onChange={field.onChange}
                        error={errors.stagingSite?.message}
                      />
                    )}
                  />
                  <Controller
                    name="supplyCategory"
                    control={control}
                    render={({ field }) => (
                      <SearchableDropdown
                        id="oil-gas-category"
                        label="Primary Supply Category *"
                        options={SUPPLY_CATEGORIES}
                        value={field.value}
                        onChange={field.onChange}
                        error={errors.supplyCategory?.message}
                      />
                    )}
                  />
                </div>

                <FormTextarea
                  id="oil-gas-details"
                  label="Specification Details / Schedule Breakdown"
                  rows={3}
                  placeholder="Provide part numbers, pressure classes, API ratings, or delivery deadline requirements..."
                  className="resize-none"
                  {...register('details')}
                />

                <FileUploadDropzone
                  id="oil-gas-boq-file"
                  label="Attach BOQ / Technical Schedule (PDF, XLSX, ZIP up to 25MB)"
                  file={selectedFile}
                  onFileChange={setSelectedFile}
                  accept=".pdf,.xlsx,.xls,.doc,.docx,.zip"
                  maxSizeMB={25}
                  subtitle="Automated virus scan on receipt (PDF, XLSX, ZIP up to 25MB)"
                />

                {submitError ? (
                  <p
                    role="alert"
                    className="rounded-[8px] border border-[#fecaca] bg-[#fef2f2] px-4 py-2.5 text-[13.5px] font-medium text-[#b91c1c]"
                  >
                    {submitError}
                  </p>
                ) : null}

                <ActionButton
                  type="submit"
                  variant="navy"
                  icon={SendHorizontal}
                  fullWidth
                  isLoading={isSubmitting}
                  className="mt-1 rounded-full"
                >
                  {isSubmitting ? 'Transmitting BOQ Schedule...' : 'Submit Sector RFQ Schedule'}
                </ActionButton>
              </form>
            )}
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
