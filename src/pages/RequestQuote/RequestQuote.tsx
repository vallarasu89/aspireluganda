import { useRef, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, FileText, Mail, MapPin, Phone, Upload } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PageBanner } from '../../components/common/PageBanner';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';
import {
  COUNTRY_OPTIONS,
  CUSTOMER_TYPE_OPTIONS,
  INDUSTRY_OPTIONS,
  PRODUCT_SERVICE_INTEREST_OPTIONS,
} from '../../constants/requestQuoteData';
import {
  requestQuoteSchema,
  type RequestQuoteFormValues,
} from '../../schemas/requestQuote';
import { submitInquiryForm } from '../../services/formSubmission';

export default function RequestQuote() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedFileName, setSelectedFileName] = useState('');
  const [submittedOrg, setSubmittedOrg] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RequestQuoteFormValues>({
    resolver: zodResolver(requestQuoteSchema),
    defaultValues: {
      customerType: '',
      industry: '',
      country: 'Uganda',
      productServiceInterest: '',
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      requirementDetails: '',
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setSelectedFileName(file.name);
    }
  };

  const onSubmit = async (data: RequestQuoteFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'dedicated-request-quote',
      fields: {
        customerType: data.customerType,
        industry: data.industry,
        country: data.country,
        productServiceInterest: data.productServiceInterest,
        fullName: data.fullName,
        organization: data.organization,
        email: data.email,
        phone: data.phone,
        requirementDetails: data.requirementDetails,
      },
      attachment: selectedFile,
    });

    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit quotation request.');
      return;
    }

    setSubmittedOrg(data.organization);
    reset();
    setSelectedFile(null);
    setSelectedFileName('');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)] text-[var(--color-ink-dark)]">
      <Header />

      <main className="flex-1">
        <PageBanner
          id="hero"
          headingId="request-quote-hero-heading"
          sectionClassName="relative flex min-h-[340px] items-center overflow-hidden bg-[var(--color-primary)] text-[var(--color-white)]"
          containerClassName="relative z-10 mx-auto w-full max-w-[var(--container-width)] px-4 py-14 sm:px-8"
          backgroundOverlayStyle={{
            background:
              'linear-gradient(125deg, #112587 0%, rgba(46, 63, 158, 0.92) 60%, #112587 100%)',
          }}
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Request a Quote' }]}
          badge={{
            label: 'PROCUREMENT & QUOTATION DESK · KAMPALA',
            className:
              'inline-flex items-center gap-1.5 rounded-[12px] bg-white/10 px-4 py-1 backdrop-blur-[4px]',
            labelClassName:
              'font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-accent-light)]',
          }}
          title="Request a Formal Quotation"
          description="Submit your software licensing requirements, Bill of Quantities (BOQ), or multi-line corporate procurement schedule for an itemised UGX or USD pro-forma invoice."
          descriptionClassName="max-w-[672px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-on-dark)] sm:text-[17px]"
        />

        <section
          aria-labelledby="quote-form-heading"
          className="bg-[var(--color-background)] py-14 lg:py-20"
        >
          <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 gap-8 px-4 sm:px-8 lg:grid-cols-12">
            {/* Segmented Quote Form (8 Cols) */}
            <FadeInView className="lg:col-span-8">
              <div className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-sm)] sm:p-8">
                <div className="border-b border-[var(--color-border)] pb-5">
                  <p className="font-[var(--font-body)] text-[12px] font-bold uppercase tracking-[1px] text-[var(--color-primary)]">
                    SEGMENTED RFQ / BOQ INTAKE
                  </p>
                  <h2
                    id="quote-form-heading"
                    className="mt-1 font-[var(--font-heading)] text-[24px] font-bold text-[var(--color-ink-dark)] sm:text-[28px]"
                  >
                    Tell us about your organisation and requirements
                  </h2>
                </div>

                {submittedOrg ? (
                  <div className="mt-8 rounded-[10px] border border-emerald-200 bg-emerald-50 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                    <h3 className="mt-3 font-[var(--font-heading)] text-[20px] font-bold text-slate-900">
                      Quotation Request Received
                    </h3>
                    <p className="mt-2 font-[var(--font-body)] text-[15px] text-slate-700">
                      Thank you, <strong>{submittedOrg}</strong>. Our Kampala procurement desk has
                      received your request and will respond with an itemised pro-forma quotation.
                    </p>
                    <div className="mt-6">
                      <Button
                        type="button"
                        variant="primary"
                        onClick={() => setSubmittedOrg(null)}
                      >
                        Submit Another Request
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-6">
                    {/* Step 1: Organisation Segmentation */}
                    <div>
                      <h3 className="mb-3 font-[var(--font-heading)] text-[15px] font-semibold text-[var(--color-primary)]">
                        1. Organisation Profile
                      </h3>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="flex flex-col gap-1">
                          <label
                            htmlFor="rq-customerType"
                            className="font-[var(--font-body)] text-[12.5px] font-semibold text-[var(--color-ink-dark)]"
                          >
                            Customer Type *
                          </label>
                          <select
                            id="rq-customerType"
                            aria-invalid={Boolean(errors.customerType)}
                            {...register('customerType')}
                            className="h-[46px] rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-3 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] focus:border-[var(--color-primary)] focus:bg-white focus:outline-none"
                          >
                            <option value="">Select type...</option>
                            {CUSTOMER_TYPE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          {errors.customerType && (
                            <p role="alert" className="text-[12px] text-red-600">
                              {errors.customerType.message}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-1">
                          <label
                            htmlFor="rq-industry"
                            className="font-[var(--font-body)] text-[12.5px] font-semibold text-[var(--color-ink-dark)]"
                          >
                            Industry *
                          </label>
                          <select
                            id="rq-industry"
                            aria-invalid={Boolean(errors.industry)}
                            {...register('industry')}
                            className="h-[46px] rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-3 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] focus:border-[var(--color-primary)] focus:bg-white focus:outline-none"
                          >
                            <option value="">Select industry...</option>
                            {INDUSTRY_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          {errors.industry && (
                            <p role="alert" className="text-[12px] text-red-600">
                              {errors.industry.message}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-1">
                          <label
                            htmlFor="rq-country"
                            className="font-[var(--font-body)] text-[12.5px] font-semibold text-[var(--color-ink-dark)]"
                          >
                            Country *
                          </label>
                          <select
                            id="rq-country"
                            aria-invalid={Boolean(errors.country)}
                            {...register('country')}
                            className="h-[46px] rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-3 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] focus:border-[var(--color-primary)] focus:bg-white focus:outline-none"
                          >
                            {COUNTRY_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          {errors.country && (
                            <p role="alert" className="text-[12px] text-red-600">
                              {errors.country.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Step 2: Requirement */}
                    <div>
                      <h3 className="mb-3 font-[var(--font-heading)] text-[15px] font-semibold text-[var(--color-primary)]">
                        2. Product / Service Requirement
                      </h3>
                      <div className="space-y-4">
                        <div className="flex flex-col gap-1">
                          <label
                            htmlFor="rq-interest"
                            className="font-[var(--font-body)] text-[12.5px] font-semibold text-[var(--color-ink-dark)]"
                          >
                            Product or Service Interest *
                          </label>
                          <select
                            id="rq-interest"
                            aria-invalid={Boolean(errors.productServiceInterest)}
                            {...register('productServiceInterest')}
                            className="h-[46px] rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-3 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] focus:border-[var(--color-primary)] focus:bg-white focus:outline-none"
                          >
                            <option value="">Select product or service line...</option>
                            {PRODUCT_SERVICE_INTEREST_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          {errors.productServiceInterest && (
                            <p role="alert" className="text-[12px] text-red-600">
                              {errors.productServiceInterest.message}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-1">
                          <label
                            htmlFor="rq-details"
                            className="font-[var(--font-body)] text-[12.5px] font-semibold text-[var(--color-ink-dark)]"
                          >
                            Requirement Details (Items, Quantities, Delivery Site) *
                          </label>
                          <textarea
                            id="rq-details"
                            rows={4}
                            placeholder="List software seats, equipment part numbers, quantities, or site delivery location..."
                            aria-invalid={Boolean(errors.requirementDetails)}
                            {...register('requirementDetails')}
                            className="w-full rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-3.5 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)] focus:border-[var(--color-primary)] focus:bg-white focus:outline-none"
                          />
                          {errors.requirementDetails && (
                            <p role="alert" className="text-[12px] text-red-600">
                              {errors.requirementDetails.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <span className="mb-1.5 block font-[var(--font-body)] text-[12.5px] font-semibold text-[var(--color-ink-dark)]">
                            Optional File Attachment (BOQ, RFQ, or Specification PDF/Excel)
                          </span>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf,.xlsx,.xls,.doc,.docx,.csv"
                            onChange={handleFileChange}
                            className="sr-only"
                            aria-label="Attach optional BOQ or specification file"
                          />
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="flex w-full items-center justify-between gap-3 rounded-[8px] border-2 border-dashed border-[var(--color-border)] bg-[var(--color-surface-alt)] px-4 py-3 text-left transition-colors hover:border-[var(--color-primary)] cursor-pointer"
                          >
                            <span className="flex items-center gap-2.5 font-[var(--font-body)] text-[13.5px] text-[var(--color-ink-dark)]">
                              <Upload size={16} className="shrink-0 text-[var(--color-primary)]" />
                              <span>
                                {selectedFileName
                                  ? `Attached: ${selectedFileName}`
                                  : 'Click to attach PDF, Excel, Word, or CSV (Max 25MB)'}
                              </span>
                            </span>
                            <span className="rounded-[4px] bg-white px-2.5 py-1 text-[12px] font-semibold text-[var(--color-primary)] shadow-[var(--shadow-xs)]">
                              Browse
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Step 3: Contact Info */}
                    <div>
                      <h3 className="mb-3 font-[var(--font-heading)] text-[15px] font-semibold text-[var(--color-primary)]">
                        3. Contact Information
                      </h3>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="flex flex-col gap-1">
                          <label
                            htmlFor="rq-fullName"
                            className="font-[var(--font-body)] text-[12.5px] font-semibold text-[var(--color-ink-dark)]"
                          >
                            Full Name *
                          </label>
                          <input
                            id="rq-fullName"
                            type="text"
                            placeholder="e.g. Sarah Namukasa"
                            aria-invalid={Boolean(errors.fullName)}
                            {...register('fullName')}
                            className="h-[46px] rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-3.5 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] focus:border-[var(--color-primary)] focus:bg-white focus:outline-none"
                          />
                          {errors.fullName && (
                            <p role="alert" className="text-[12px] text-red-600">
                              {errors.fullName.message}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-1">
                          <label
                            htmlFor="rq-organization"
                            className="font-[var(--font-body)] text-[12.5px] font-semibold text-[var(--color-ink-dark)]"
                          >
                            Company / Organisation *
                          </label>
                          <input
                            id="rq-organization"
                            type="text"
                            placeholder="e.g. Kampala Civil Works Ltd"
                            aria-invalid={Boolean(errors.organization)}
                            {...register('organization')}
                            className="h-[46px] rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-3.5 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] focus:border-[var(--color-primary)] focus:bg-white focus:outline-none"
                          />
                          {errors.organization && (
                            <p role="alert" className="text-[12px] text-red-600">
                              {errors.organization.message}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-1">
                          <label
                            htmlFor="rq-email"
                            className="font-[var(--font-body)] text-[12.5px] font-semibold text-[var(--color-ink-dark)]"
                          >
                            Work Email *
                          </label>
                          <input
                            id="rq-email"
                            type="email"
                            placeholder="procurement@company.co.ug"
                            aria-invalid={Boolean(errors.email)}
                            {...register('email')}
                            className="h-[46px] rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-3.5 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] focus:border-[var(--color-primary)] focus:bg-white focus:outline-none"
                          />
                          {errors.email && (
                            <p role="alert" className="text-[12px] text-red-600">
                              {errors.email.message}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-1">
                          <label
                            htmlFor="rq-phone"
                            className="font-[var(--font-body)] text-[12.5px] font-semibold text-[var(--color-ink-dark)]"
                          >
                            Phone / WhatsApp Number *
                          </label>
                          <input
                            id="rq-phone"
                            type="tel"
                            placeholder="+256 7XX XXX XXX"
                            aria-invalid={Boolean(errors.phone)}
                            {...register('phone')}
                            className="h-[46px] rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-3.5 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] focus:border-[var(--color-primary)] focus:bg-white focus:outline-none"
                          />
                          {errors.phone && (
                            <p role="alert" className="text-[12px] text-red-600">
                              {errors.phone.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="rounded-[8px] border border-red-200 bg-red-50 px-4 py-3 font-[var(--font-body)] text-[13.5px] text-red-700"
                      >
                        {submitError}
                      </div>
                    )}

                    <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--color-border)] pt-5 sm:flex-row sm:items-center">
                      <p className="font-[var(--font-body)] text-[12.5px] text-[var(--color-muted)]">
                        TIN: 1002634611 · URA e-Invoicing &amp; PPDA Documentation Included
                      </p>
                      <Button
                        type="submit"
                        variant="accent"
                        disabled={isSubmitting}
                        className="!px-8 shadow-[var(--shadow-md)]"
                      >
                        <FileText size={16} aria-hidden="true" />
                        <span>{isSubmitting ? 'Submitting...' : 'Submit Quotation Request'}</span>
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </FadeInView>

            {/* Direct Channels Sidebar (4 Cols) */}
            <FadeInView delay={0.08} className="flex flex-col gap-6 lg:col-span-4">
              <div className="rounded-[12px] bg-[var(--color-primary)] p-6 text-white shadow-[var(--shadow-md)]">
                <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1px] text-[var(--color-accent-light)]">
                  DIRECT KAMPALA DESK
                </p>
                <h3 className="mt-2 font-[var(--font-heading)] text-[20px] font-bold">
                  Need immediate assistance?
                </h3>
                <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
                  Reach our procurement specialists directly for urgent tenders, renewals, or site
                  deliveries across Uganda.
                </p>

                <div className="mt-6 space-y-3">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="flex items-center gap-3 rounded-[8px] bg-white/10 p-3 transition-colors hover:bg-white/20"
                  >
                    <Phone size={18} className="shrink-0 text-[var(--color-accent-light)]" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.6px] text-[var(--color-on-dark)]">
                        Telephone
                      </p>
                      <p className="text-[14.5px] font-semibold text-white">
                        {CONTACT_INFO.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={CONTACT_INFO.emailHref}
                    className="flex items-center gap-3 rounded-[8px] bg-white/10 p-3 transition-colors hover:bg-white/20"
                  >
                    <Mail size={18} className="shrink-0 text-[var(--color-accent-light)]" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.6px] text-[var(--color-on-dark)]">
                        Email Desk
                      </p>
                      <p className="text-[14.5px] font-semibold text-white">
                        {CONTACT_INFO.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 rounded-[8px] bg-white/10 p-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-[var(--color-accent-light)]" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.6px] text-[var(--color-on-dark)]">
                        Office Address
                      </p>
                      <p className="text-[13px] leading-[19px] text-white/90">
                        {CONTACT_INFO.address}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <Button
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    className="w-full"
                  >
                    Chat on WhatsApp
                  </Button>
                </div>
              </div>
            </FadeInView>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
