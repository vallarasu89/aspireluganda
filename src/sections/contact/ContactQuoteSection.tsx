import { zodResolver } from '@hookform/resolvers/zod';
import { Clock, FileText, Lock, Send, Upload, Zap } from 'lucide-react';
import { useState, type ChangeEvent } from 'react';
import { useForm } from 'react-hook-form';
import deskClock from '../../assets/icons/contact/desk-clock.svg';
import deskEmail from '../../assets/icons/contact/desk-email.svg';
import deskPhone from '../../assets/icons/contact/desk-phone.svg';
import deskPin from '../../assets/icons/contact/desk-pin.svg';
import deskWhatsapp from '../../assets/icons/contact/desk-whatsapp.svg';
import goldPartnerIcon from '../../assets/icons/contact/gold-partner.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CONTACT_INFO } from '../../constants/navigation';
import {
  COUNTRY_OPTIONS,
  CUSTOMER_TYPE_OPTIONS,
  INDUSTRY_OPTIONS,
} from '../../constants/requestQuoteData';
import {
  contactQuoteSchema,
  QUOTE_CATEGORY_OPTIONS,
  type ContactQuoteFormData,
} from '../../schemas/contactSchemas';
import { submitInquiryForm } from '../../services/formSubmission';

export function ContactQuoteSection() {
  const [attachment, setAttachment] = useState<File | null>(null);
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'error';
    message?: string;
  }>({ status: 'idle' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactQuoteFormData>({
    resolver: zodResolver(contactQuoteSchema),
    defaultValues: {
      customerType: '',
      industry: '',
      country: 'Uganda',
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      category: '',
      deliveryLocation: '',
      requirements: '',
      consent: false,
    },
  });

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setAttachment(file);
  };

  const onSubmit = async (data: ContactQuoteFormData) => {
    setSubmitState({ status: 'submitting' });
    const result = await submitInquiryForm({
      formType: 'contact-formal-quotation',
      fields: {
        customerType: data.customerType,
        industry: data.industry,
        country: data.country,
        fullName: data.fullName,
        organization: data.organization,
        email: data.email,
        phone: data.phone,
        category: data.category,
        deliveryLocation: data.deliveryLocation,
        requirements: data.requirements,
      },
      attachment,
    });

    if (result.ok) {
      setSubmitState({
        status: 'success',
        message:
          'Your formal quotation request has been received. Our procurement desk will respond within 24 business hours.',
      });
      setAttachment(null);
      reset();
      return;
    }

    setSubmitState({
      status: 'error',
      message:
        result.error ??
        'Unable to submit your quotation request right now. Please contact info@aspireluganda.com.',
    });
  };

  return (
    <section
      id="contact-quote"
      aria-labelledby="formal-quote-heading"
      className="scroll-mt-24 bg-white py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left 8/12: Quotation Form */}
          <FadeInView className="lg:col-span-8">
            <div className="rounded-[8px] border border-[#eaedff] bg-white p-6 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.08),0_8px_10px_-6px_rgba(0,0,0,0.06)] sm:p-8">
              <div className="flex flex-col items-center gap-3 border-b border-slate-100 pb-6 text-center">
                <div>
                  <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold tracking-[0.6px] text-[#555b6e] uppercase">
                    <span>PROCUREMENT INQUIRIES</span>
                    <span className="text-[#cbd5e1]">•</span>
                    <span className="inline-flex items-center gap-1 font-medium normal-case tracking-[0.48px] text-[#1e8e5a]">
                      <Zap size={13} aria-hidden="true" />
                      Instant Desk Routing
                    </span>
                  </div>
                  <h2
                    id="formal-quote-heading"
                    className="mt-1.5 font-['Poppins'] text-2xl font-bold leading-tight tracking-[-0.36px] text-[#112587] sm:text-[36px] sm:leading-[44px]"
                  >
                    Request a Formal Quotation
                  </h2>
                </div>

                <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-[12px] border border-[#eaedff] bg-[#f2f3ff] px-4 py-2 text-xs font-semibold tracking-[0.48px] text-[#555b6e]">
                  <Lock size={14} aria-hidden="true" className="text-[#112587]" />
                  <span>SSL Encrypted Transmission</span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-[4px] border border-[#eaedff] bg-[#f2f3ff] px-4 py-2.5 text-xs sm:text-sm">
                <span className="inline-flex items-center gap-2 text-[#555b6e]">
                  <FileText size={15} aria-hidden="true" className="shrink-0 text-[#112587]" />
                  <span>Direct BOQ, RFQ &amp; Multi-Line Tender Intake</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.48px] text-[#112587]">
                  <Clock size={13} aria-hidden="true" />
                  <span>24h Response SLA</span>
                </span>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="contact-customer-type"
                      className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                    >
                      Customer Type <span className="text-[#c62828]">*</span>
                    </label>
                    <select
                      id="contact-customer-type"
                      {...register('customerType')}
                      className="h-12 w-full rounded-[4px] bg-[#f2f3ff] px-3.5 text-sm text-[#161b2a] shadow-xs focus:outline-2 focus:outline-[#112587]"
                    >
                      <option value="">Select Type</option>
                      {CUSTOMER_TYPE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.customerType && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.customerType.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-industry"
                      className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                    >
                      Industry <span className="text-[#c62828]">*</span>
                    </label>
                    <select
                      id="contact-industry"
                      {...register('industry')}
                      className="h-12 w-full rounded-[4px] bg-[#f2f3ff] px-3.5 text-sm text-[#161b2a] shadow-xs focus:outline-2 focus:outline-[#112587]"
                    >
                      <option value="">Select Industry</option>
                      {INDUSTRY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.industry && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.industry.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-country"
                      className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                    >
                      Country <span className="text-[#c62828]">*</span>
                    </label>
                    <select
                      id="contact-country"
                      {...register('country')}
                      className="h-12 w-full rounded-[4px] bg-[#f2f3ff] px-3.5 text-sm text-[#161b2a] shadow-xs focus:outline-2 focus:outline-[#112587]"
                    >
                      {COUNTRY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.country && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.country.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                    >
                      Full Name <span className="text-[#c62828]">*</span>
                    </label>
                    <input
                      id="contact-full-name"
                      type="text"
                      placeholder="e.g., Eng. Sarah Namukasa"
                      {...register('fullName')}
                      className="h-12 w-full rounded-[4px] bg-[#f2f3ff] px-4 text-sm text-[#161b2a] placeholder:text-[#9ca3af] shadow-xs focus:outline-2 focus:outline-[#112587]"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-organization"
                      className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                    >
                      Organization / Company Name <span className="text-[#c62828]">*</span>
                    </label>
                    <input
                      id="contact-organization"
                      type="text"
                      placeholder="e.g., Kampala Infrastructure Authority Ltd."
                      {...register('organization')}
                      className="h-12 w-full rounded-[4px] bg-[#f2f3ff] px-4 text-sm text-[#161b2a] placeholder:text-[#9ca3af] shadow-xs focus:outline-2 focus:outline-[#112587]"
                    />
                    {errors.organization && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.organization.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                    >
                      Official Email Address <span className="text-[#c62828]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="name@organization.or.ug"
                      {...register('email')}
                      className="h-12 w-full rounded-[4px] bg-[#f2f3ff] px-4 text-sm text-[#161b2a] placeholder:text-[#9ca3af] shadow-xs focus:outline-2 focus:outline-[#112587]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                    >
                      Phone / WhatsApp Number <span className="text-[#c62828]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+256 700 000 000"
                      {...register('phone')}
                      className="h-12 w-full rounded-[4px] bg-[#f2f3ff] px-4 text-sm text-[#161b2a] placeholder:text-[#9ca3af] shadow-xs focus:outline-2 focus:outline-[#112587]"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-category"
                      className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                    >
                      Primary Product / Service Category <span className="text-[#c62828]">*</span>
                    </label>
                    <select
                      id="contact-category"
                      {...register('category')}
                      className="h-12 w-full rounded-[4px] bg-[#f2f3ff] px-4 text-sm text-[#161b2a] shadow-xs focus:outline-2 focus:outline-[#112587]"
                    >
                      <option value="">Select Category</option>
                      {QUOTE_CATEGORY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.category.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-location"
                      className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                    >
                      Project / Delivery Location <span className="text-[#c62828]">*</span>
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      placeholder="e.g., Kampala Central, Jinja, or Gulu"
                      {...register('deliveryLocation')}
                      className="h-12 w-full rounded-[4px] bg-[#f2f3ff] px-4 text-sm text-[#161b2a] placeholder:text-[#9ca3af] shadow-xs focus:outline-2 focus:outline-[#112587]"
                    />
                    {errors.deliveryLocation && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.deliveryLocation.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-requirements"
                    className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                  >
                    Quotation Details / Item Requirements <span className="text-[#c62828]">*</span>
                  </label>
                  <textarea
                    id="contact-requirements"
                    rows={4}
                    placeholder="Describe items required, estimated quantities, software seat counts, target delivery timeline, or tender reference numbers..."
                    {...register('requirements')}
                    className="w-full rounded-[4px] bg-[#f2f3ff] p-4 text-sm text-[#161b2a] placeholder:text-[#9ca3af] shadow-xs focus:outline-2 focus:outline-[#112587]"
                  />
                  {errors.requirements && (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {errors.requirements.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-boq-file"
                    className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                  >
                    Document Upload (BOQ, RFQ, or Specification Dossier)
                  </label>
                  <label
                    htmlFor="contact-boq-file"
                    className="flex cursor-pointer items-center justify-center gap-4 rounded-[8px] border border-[#eaedff] bg-[#f2f3ff] p-4 transition-colors hover:border-[#112587]/35"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-white text-[#112587] shadow-xs">
                      <Upload size={18} aria-hidden="true" />
                    </span>
                    <span className="text-left">
                      <span className="block text-sm font-medium text-[#161b2a]">
                        {attachment ? attachment.name : 'Choose file or drag & drop here'}
                      </span>
                      <span className="block text-xs text-[#555b6e]">
                        PDF, Excel (XLSX), Word (DOCX) or ZIP • Max 10MB
                      </span>
                    </span>
                    <input
                      id="contact-boq-file"
                      type="file"
                      accept=".pdf,.xlsx,.xls,.doc,.docx,.zip"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div>
                  <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-[22px] text-[#555b6e]">
                    <input
                      type="checkbox"
                      {...register('consent')}
                      className="mt-1 size-4 shrink-0 rounded border-[#767676] accent-[#112587]"
                    />
                    <span>
                      I consent to Aspirel Uganda Limited collecting and processing this request
                      solely for formal tender generation and procurement fulfillment in
                      compliance with the Uganda Data Protection and Privacy Act.
                    </span>
                  </label>
                  {errors.consent && (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {errors.consent.message}
                    </p>
                  )}
                </div>

                {submitState.status === 'error' && submitState.message && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                  >
                    {submitState.message}
                  </div>
                )}

                {submitState.status === 'success' && submitState.message && (
                  <div
                    role="status"
                    className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                  >
                    {submitState.message}
                  </div>
                )}

                <div className="flex flex-col gap-3 border-t border-[#eaedff] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#e8c265] px-8 text-base font-semibold tracking-[0.16px] text-[#251a00] shadow-md transition-colors hover:bg-[#dfb54d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>
                      {submitState.status === 'submitting'
                        ? 'Submitting Request...'
                        : 'Submit Quotation Request'}
                    </span>
                    <Send size={15} aria-hidden="true" />
                  </button>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.48px] text-[#555b6e]">
                    <Clock size={13} aria-hidden="true" className="text-[#112587]" />
                    <span>Typical formal quotation issued within 24 business hours</span>
                  </span>
                </div>
              </form>
            </div>
          </FadeInView>

          {/* Right 4/12: Sticky Procurement Desk & Credentials */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4">
            <div className="rounded-[8px] bg-[#112587] p-7 text-white shadow-[0_20px_25px_-5px_rgba(0,0,0,0.12)] sm:p-8">
              <p className="text-xs font-semibold tracking-[0.6px] text-[#ffdf96] uppercase">
                Immediate Assistance
              </p>
              <h3 className="mt-1 font-['Poppins'] text-[22px] font-bold leading-[30px] text-white">
                Procurement Desk
              </h3>
              <p className="mt-1.5 text-sm leading-[22px] text-[#e3e7fc]">
                Direct corporate channels for engineering bids and urgent requisitions.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-3.5 rounded-[4px] bg-[#2e3f9e]/45 p-2.5 transition-colors hover:bg-[#2e3f9e]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-white">
                    <img src={deskPhone} alt="" aria-hidden="true" className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-[#e3e7fc]">
                      Headquarters Switchboard
                    </span>
                    <span className="block text-base font-bold text-white">
                      {CONTACT_INFO.phone}
                    </span>
                  </span>
                </a>

                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-[4px] bg-[#25d366]/20 p-2.5 transition-colors hover:bg-[#25d366]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-[#25d366]">
                    <img src={deskWhatsapp} alt="" aria-hidden="true" className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-[#e3e7fc]">
                      Official WhatsApp Desk
                    </span>
                    <span className="block text-base font-bold text-white">+256 782 726 275</span>
                  </span>
                </a>

                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-center gap-3.5 rounded-[4px] bg-[#2e3f9e]/45 p-2.5 transition-colors hover:bg-[#2e3f9e]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-white">
                    <img src={deskEmail} alt="" aria-hidden="true" className="h-3.5 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-[#e3e7fc]">
                      Tender Submissions Email
                    </span>
                    <span className="block truncate text-base font-bold text-white">
                      {CONTACT_INFO.email}
                    </span>
                  </span>
                </a>
              </div>

              <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm text-[#e3e7fc]">
                <div className="flex items-start gap-2.5">
                  <img src={deskPin} alt="" aria-hidden="true" className="mt-1 h-4 w-3.5 shrink-0" />
                  <p className="leading-[22px]">
                    Plot 14/16 Jinja Road, Kampala, Uganda · Commercial District
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <img src={deskClock} alt="" aria-hidden="true" className="mt-1 size-4 shrink-0" />
                  <div>
                    <p className="font-medium text-white">
                      Monday – Friday: 8:00 AM – 5:30 PM EAT
                    </p>
                    <p className="text-xs font-semibold text-[#e3e7fc]">
                      Saturday: 9:00 AM – 1:00 PM • Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-[8px] bg-[#f4f5fc] p-4 shadow-xs">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-[4px] bg-[#e3e7fc]">
                <img src={goldPartnerIcon} alt="" aria-hidden="true" className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#161b2a]">Authorized Autodesk Reseller</p>
                <p className="text-xs leading-[18px] text-[#555b6e]">
                  Certified Enterprise Implementation in East Africa
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
