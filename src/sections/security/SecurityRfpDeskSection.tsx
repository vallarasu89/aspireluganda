import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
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
    <section id="security-rfp" className="border-t border-slate-200 bg-[#f8fafc] py-16 sm:py-20 scroll-mt-24">
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#eef1fb] px-3 py-1">
                  <img src={rfpBadgeIcon} alt="" className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[1px] text-[#1a2881]">
                    Tenders, BOQs &amp; Bulk Procurement
                  </span>
                </div>
                <h2 className="mt-3 font-[var(--font-heading)] text-[24px] sm:text-[30px] font-bold text-slate-900">
                  Quick Security RFP &amp; BOQ Desk
                </h2>
                <p className="mt-1.5 text-[14.5px] text-slate-600">
                  Submit your equipment schedule or site requirements for an official proforma
                  invoice within 24 hours.
                </p>
              </div>
            </div>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8 text-center">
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
                    onClick={() => setSubmitted(false)}
                    className="bg-[#1a2881] hover:bg-[#142068]"
                  >
                    Submit Another Request
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="sec-fullName"
                      className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                    >
                      Full Name *
                    </label>
                    <input
                      id="sec-fullName"
                      type="text"
                      placeholder="e.g. Samuel Okello"
                      {...register('fullName')}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-[#1a2881] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1a2881]/15"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[12px] text-red-600">{errors.fullName.message}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="sec-organization"
                      className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                    >
                      Company / Organization *
                    </label>
                    <input
                      id="sec-organization"
                      type="text"
                      placeholder="e.g. Stanbic Bank / NGO / Site Contractor"
                      {...register('organization')}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-[#1a2881] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1a2881]/15"
                    />
                    {errors.organization && (
                      <p className="mt-1 text-[12px] text-red-600">
                        {errors.organization.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="sec-email"
                      className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                    >
                      Work Email Address *
                    </label>
                    <input
                      id="sec-email"
                      type="email"
                      placeholder="name@company.co.ug"
                      {...register('email')}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-[#1a2881] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1a2881]/15"
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="sec-phone"
                      className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="sec-phone"
                      type="tel"
                      placeholder="+256 7XX XXX XXX"
                      {...register('phone')}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-[#1a2881] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1a2881]/15"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[12px] text-red-600">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="sec-equipmentRequirement"
                      className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                    >
                      Equipment Requirement *
                    </label>
                    <select
                      id="sec-equipmentRequirement"
                      {...register('equipmentRequirement')}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-[14px] text-slate-900 focus:border-[#1a2881] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1a2881]/15"
                    >
                      <option value="">Select category...</option>
                      {EQUIPMENT_REQUIREMENT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.equipmentRequirement && (
                      <p className="mt-1 text-[12px] text-red-600">
                        {errors.equipmentRequirement.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="sec-procurementTimeline"
                      className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                    >
                      Procurement Timeline
                    </label>
                    <select
                      id="sec-procurementTimeline"
                      {...register('procurementTimeline')}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-[14px] text-slate-900 focus:border-[#1a2881] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1a2881]/15"
                    >
                      <option value="">Select timeline...</option>
                      {PROCUREMENT_TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="sec-specifications"
                    className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                  >
                    Equipment Specifications / Quantity / Site Details
                  </label>
                  <textarea
                    id="sec-specifications"
                    rows={4}
                    placeholder="Specify camera counts, radio channels, satellite airtime needs, or delivery location..."
                    {...register('specifications')}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-[#1a2881] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1a2881]/15"
                  />
                  {errors.specifications && (
                    <p className="mt-1 text-[12px] text-red-600">
                      {errors.specifications.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] text-red-700"
                  >
                    {submitError}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                  <div className="flex items-center gap-2 text-[12.5px] text-slate-500">
                    <img src={lockIcon} alt="" className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Confidential tender &amp; BOQ handling under NDA upon request.</span>
                  </div>

                  <Button
                    type="submit"
                    variant="accent"
                    disabled={isSubmitting}
                    className="gap-2 bg-[#b8963e] text-white hover:bg-[#a68534] border-0 shadow-sm"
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
        </FadeInView>
      </div>
    </section>
  );
}
