import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  FileCheck2,
  Lock,
  MessageCircle,
  SendHorizontal,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ActionButton } from '../../components/common/ActionButton';
import { FormInput, FormTextarea } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import { CONTACT_INFO } from '../../constants/navigation';
import {
  clientReferenceRequestSchema,
  type ClientReferenceRequestFormValues,
} from '../../schemas/clientReferenceRequest';
import { submitInquiryForm } from '../../services/formSubmission';

const SECTOR_DOSSIER_OPTIONS = [
  'Energy, Power & Utilities References',
  'Civil Works & Highway Contractors',
  'Engineering & Architectural Consultancies',
  'Manufacturing & Industrial Plants',
  'Government Ministries & Public Institutions',
  'Complete Multi-Sector Reference Packet',
];

const TRUST_POINTS = [
  {
    id: 'dossiers',
    icon: FileCheck2,
    title: 'Formal Certificate Dossiers',
    description:
      'Includes certified copies of Completion Certificates, Purchase Orders, and End-User Acceptance sign-offs across Uganda.',
  },
  {
    id: 'response',
    icon: Timer,
    title: '24-Hour Expedited Response',
    description:
      'Our compliance officer immediately reviews pre-qualification packets to align with statutory procurement deadlines.',
  },
  {
    id: 'nda',
    icon: ShieldCheck,
    title: 'Client NDA & Consent Adherence',
    description:
      'References are shared in full accordance with national privacy laws and institutional nondisclosure commitments.',
  },
];

export function ClientsReferencesDeskSection() {
  const [submitted, setSubmitted] = useState<ClientReferenceRequestFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ClientReferenceRequestFormValues>({
    resolver: zodResolver(clientReferenceRequestSchema),
    defaultValues: {
      fullName: '',
      organization: '',
      email: '',
      tenderReference: '',
      targetSector: SECTOR_DOSSIER_OPTIONS[0],
      requirements: '',
    },
  });

  const onSubmit = async (data: ClientReferenceRequestFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'client-reference-request',
      fields: {
        fullName: data.fullName,
        organization: data.organization,
        email: data.email,
        tenderReference: data.tenderReference ?? '',
        targetSector: data.targetSector,
        requirements: data.requirements ?? '',
      },
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit reference request.');
      return;
    }
    setSubmitted(data);
    reset();
  };

  return (
    <section
      id="references-desk"
      aria-labelledby="clients-references-heading"
      className="border-b border-[#e5e7eb] bg-[#f4f5fc] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Context & Trust Points */}
          <FadeInView className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
                <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                  PROCUREMENT SUPPORT &amp; DUE DILIGENCE
                </p>
              </div>
              <h2
                id="clients-references-heading"
                className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
              >
                Audit-Ready References &amp; Pre-Qualification Support
              </h2>
              <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
                Preparing a formal tender submission, vendor pre-qualification, or institutional
                due diligence? We provide verifiable client reference letters, past performance
                certificates, and contract clearance dossiers on request, subject to client consent.
              </p>

              <div className="mt-6 space-y-4">
                {TRUST_POINTS.map((point) => {
                  const Icon = point.icon;
                  return (
                    <div
                      key={point.id}
                      className="flex items-start gap-4 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-xs"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#2e3f9e] text-white">
                        <Icon size={18} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-[var(--font-heading)] text-[15.5px] font-bold text-[#161b2a]">
                          {point.title}
                        </h3>
                        <p className="mt-0.5 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#555b6e]">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-[#dbe0ff] bg-[#eaedff] p-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white">
                  <MessageCircle size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.06em] text-[#555b6e]">
                    DIRECT COMPLIANCE HOTLINE
                  </p>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="font-[var(--font-heading)] text-[16px] font-bold text-[#161b2a] hover:text-[#112587]"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[8px] bg-white px-4 py-2 font-[var(--font-body)] text-[13.5px] font-semibold text-[#112587] shadow-xs transition-colors hover:bg-[#112587] hover:text-white"
              >
                WhatsApp Desk
              </a>
            </div>
          </FadeInView>

          {/* Right Form Card */}
          <FadeInView delay={0.08} className="rounded-[16px] border border-[#e5e7eb] bg-white p-6 shadow-md sm:p-8 lg:col-span-6">
            <div className="mb-6">
              <h3 className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[#161b2a]">
                Request Formal Reference Dossier
              </h3>
              <p className="mt-1 font-[var(--font-body)] text-[14px] leading-[22px] text-[#555b6e]">
                Please submit your procurement evaluation details to receive verified client
                reference packets.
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
                  Reference Request Logged
                </h4>
                <p className="mt-2 max-w-[420px] font-[var(--font-body)] text-[15px] leading-[24px] text-[#166534]">
                  Thank you, <span className="font-semibold">{submitted.fullName}</span> (
                  {submitted.organization}). Our compliance officer will prepare your{' '}
                  <span className="font-semibold">{submitted.targetSector}</span> packet and respond
                  to <span className="font-semibold">{submitted.email}</span> within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-6 rounded-full border border-[#16a34a] px-5 py-2 font-[var(--font-body)] text-[13.5px] font-semibold text-[#15803d] transition-colors hover:bg-[#dcfce7]"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput
                    id="ref-full-name"
                    label="Full Name"
                    requiredMark
                    placeholder="e.g. Eng. David Mugerwa"
                    error={errors.fullName?.message}
                    {...register('fullName')}
                  />
                  <FormInput
                    id="ref-organization"
                    label="Organization / Agency"
                    requiredMark
                    placeholder="e.g. Ministry of Works & Transport"
                    error={errors.organization?.message}
                    {...register('organization')}
                  />
                </div>

                <FormInput
                  id="ref-email"
                  type="email"
                  label="Official Business Email"
                  requiredMark
                  placeholder="name@agency.go.ug or name@company.com"
                  error={errors.email?.message}
                  {...register('email')}
                />

                <FormInput
                  id="ref-tender-title"
                  label="Tender / Procurement Reference / Project Title"
                  placeholder="e.g. UETCL/SRV/2024/0014 Substations Maintenance"
                  error={errors.tenderReference?.message}
                  {...register('tenderReference')}
                />

                <Controller
                  name="targetSector"
                  control={control}
                  render={({ field }) => (
                    <SearchableDropdown
                      id="ref-sector"
                      label="Required Sector References"
                      requiredMark
                      options={SECTOR_DOSSIER_OPTIONS}
                      value={field.value}
                      onChange={field.onChange}
                      error={errors.targetSector?.message}
                    />
                  )}
                />

                <FormTextarea
                  id="ref-requirements"
                  label="Specific Submission Requirements (Optional)"
                  rows={3}
                  placeholder="Specify if notarized letters, supplier qualification forms, or specific contact persons are needed..."
                  className="resize-none"
                  {...register('requirements')}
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
                  {isSubmitting
                    ? 'Submitting Reference Request...'
                    : 'Request Formal Reference Dossier'}
                </ActionButton>

                <p className="flex items-center justify-center gap-1.5 pt-1 text-center font-[var(--font-body)] text-[12px] text-[#555b6e]">
                  <Lock size={12} aria-hidden="true" className="shrink-0 text-[#112587]" />
                  <span>Submissions handled under strict institutional confidentiality.</span>
                </p>
              </form>
            )}
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
