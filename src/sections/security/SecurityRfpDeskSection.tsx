import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import { FormInput, FormTextarea } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import { Button } from '../../components/ui/Button';
import {
  EQUIPMENT_REQUIREMENT_OPTIONS,
  PROCUREMENT_TIMELINE_OPTIONS,
} from '../../constants/securityData';
import { securityRfpSchema, type SecurityRfpFormValues } from '../../schemas/securityRfp';
import { submitInquiryForm } from '../../services/formSubmission';
import rfpBadgeIcon from '../../assets/icons/security/rfp-badge.svg';
import lockIcon from '../../assets/icons/security/rfp-lock.svg';
import submitIcon from '../../assets/icons/security/rfp-submit.svg';

export function SecurityRfpDeskSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SecurityRfpFormValues>({
    resolver: zodResolver(securityRfpSchema),
    defaultValues: {
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      equipmentRequirement: '',
      procurementTimeline: '',
      specifications: '',
    },
  });

  const onSubmit = async (data: SecurityRfpFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'security-rfp-boq',
      fields: {
        fullName: data.fullName,
        organization: data.organization,
        email: data.email,
        phone: data.phone,
        equipmentRequirement: data.equipmentRequirement,
        procurementTimeline: data.procurementTimeline,
        specifications: data.specifications,
      },
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit RFP request.');
      return;
    }
    setSubmitted(true);
    reset();
  };

  return (
    <section id="security-rfp" className="border-t border-slate-200 bg-[#f8fafc] py-10 sm:py-12 scroll-mt-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md lg:grid-cols-12">
            <div className="flex flex-col justify-between bg-slate-900 p-6 text-white sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#b8963e]/40 bg-[#b8963e]/15 px-3 py-1">
                  <img src={rfpBadgeIcon} alt="" className="h-3.5 w-3.5 brightness-0 invert" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[1px] text-[#e6c773]">
                    Tenders, BOQs &amp; Bulk Procurement
                  </span>
                </div>
                <h2 className="mt-4 font-[var(--font-heading)] text-[26px] sm:text-[32px] font-bold leading-[1.2] text-white">
                  Quick Security RFP &amp; BOQ Desk
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-slate-300">
                  Submit your equipment schedule or site requirements for an official proforma
                  invoice within 24 hours.
                </p>
              </div>

              <div className="mt-8 flex items-start gap-2.5 rounded-2xl border border-slate-700/80 bg-slate-800/70 p-4 text-[13px] leading-[1.5] text-slate-300">
                <img src={lockIcon} alt="" className="mt-0.5 h-4 w-4 shrink-0 brightness-0 invert" aria-hidden="true" />
                <span>Confidential tender &amp; BOQ handling under NDA upon request.</span>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <h3 className="mt-3 font-[var(--font-heading)] text-[20px] font-bold text-slate-900">
                    RFP / BOQ Request Received
                  </h3>
                  <p className="mt-2 text-[14.5px] text-slate-600">
                    Thank you. Our security and communications engineering desk in Kampala will review
                    your requirements and send a formal quotation shortly.
                  </p>
                  <div className="mt-6">
                    <Button
                      type="button"
                      variant="primary"
                      shape="pill"
                      onClick={() => setSubmitted(false)}
                      className="bg-[#1a2881] hover:bg-[#142068]"
                    >
                      Submit Another Request
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormInput
                    id="sec-fullName"
                    type="text"
                    variant="tinted"
                    fieldSize="md"
                    label="Full Name"
                    requiredMark
                    placeholder="e.g. Samuel Okello"
                    error={errors.fullName?.message}
                    {...register('fullName')}
                  />

                  <FormInput
                    id="sec-organization"
                    type="text"
                    variant="tinted"
                    fieldSize="md"
                    label="Company / Organization"
                    requiredMark
                    placeholder="e.g. Stanbic Bank / NGO / Site Contractor"
                    error={errors.organization?.message}
                    {...register('organization')}
                  />

                  <FormInput
                    id="sec-email"
                    type="email"
                    variant="tinted"
                    fieldSize="md"
                    label="Work Email Address"
                    requiredMark
                    placeholder="name@company.co.ug"
                    error={errors.email?.message}
                    {...register('email')}
                  />

                  <FormInput
                    id="sec-phone"
                    type="tel"
                    variant="tinted"
                    fieldSize="md"
                    label="Phone / WhatsApp Number"
                    requiredMark
                    placeholder="+256 7XX XXX XXX"
                    error={errors.phone?.message}
                    {...register('phone')}
                  />

                  <Controller
                    name="equipmentRequirement"
                    control={control}
                    render={({ field }) => (
                      <SearchableDropdown
                        id="sec-equipmentRequirement"
                        variant="tinted"
                        fieldSize="md"
                        label="Equipment Requirement"
                        requiredMark
                        placeholder="Select category..."
                        options={EQUIPMENT_REQUIREMENT_OPTIONS}
                        value={field.value}
                        onChange={field.onChange}
                        error={errors.equipmentRequirement?.message}
                      />
                    )}
                  />

                  <Controller
                    name="procurementTimeline"
                    control={control}
                    render={({ field }) => (
                      <SearchableDropdown
                        id="sec-procurementTimeline"
                        variant="tinted"
                        fieldSize="md"
                        label="Procurement Timeline"
                        placeholder="Select timeline..."
                        options={PROCUREMENT_TIMELINE_OPTIONS}
                        value={field.value ?? ''}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </div>

                <FormTextarea
                  id="sec-specifications"
                  variant="tinted"
                  rows={4}
                  label="Equipment Specifications / Quantity / Site Details"
                  placeholder="Specify camera counts, radio channels, satellite airtime needs, or delivery location..."
                  error={errors.specifications?.message}
                  {...register('specifications')}
                />

                {submitError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] text-red-700"
                  >
                    {submitError}
                  </p>
                )}

                <div className="flex justify-end pt-2">
                  <Button
                    type="submit"
                    variant="accent"
                    shape="pill"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto gap-2 bg-[#b8963e] text-white hover:bg-[#a68534] border-0 shadow-sm"
                  >
                    <img
                      src={submitIcon}
                      alt=""
                      className="h-4 w-4 brightness-0 invert"
                      aria-hidden="true"
                    />
                    <span>Submit for Quotation</span>
                  </Button>
                </div>
              </form>
            )}
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
