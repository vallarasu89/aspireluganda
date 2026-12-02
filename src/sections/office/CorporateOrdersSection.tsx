import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import corpBadgeIcon from '../../assets/icons/office/corp-badge.svg';
import corpCheckIcon from '../../assets/icons/office/corp-check.svg';
import corpRfqIcon from '../../assets/icons/office/corp-rfq-icon.svg';
import corpSendIcon from '../../assets/icons/office/corp-send.svg';
import corporateOrdersImg from '../../assets/images/office/corporate-orders.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import {
  CORPORATE_ORDER_BENEFITS,
  CORPORATE_RFQ_CATEGORIES,
} from '../../constants/officeEventData';
import {
  officeEventRfqSchema,
  type OfficeEventRfqFormValues,
} from '../../schemas/officeEventRfq';
import { submitInquiryForm } from '../../services/formSubmission';

export function CorporateOrdersSection() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'Stationery Consumables',
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<OfficeEventRfqFormValues>({
    resolver: zodResolver(officeEventRfqSchema),
    defaultValues: {
      organization: '',
      contactOfficer: '',
      email: '',
      phone: '',
      categories: ['Stationery Consumables'],
      specifications: '',
    },
  });

  const toggleCategory = (category: string) => {
    const next = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category];
    setSelectedCategories(next);
    setValue('categories', next, { shouldValidate: true });
  };

  const onSubmit = async (data: OfficeEventRfqFormValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'office-event-rfq',
      fields: {
        organization: data.organization,
        contactOfficer: data.contactOfficer,
        email: data.email,
        phone: data.phone,
        categories: data.categories,
        specifications: data.specifications,
      },
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to send your list.');
      return;
    }
    setSubmitted(true);
    reset();
    setSelectedCategories(['Stationery Consumables']);
  };

  return (
    <section
      id="corporate-orders"
      aria-labelledby="corporate-orders-heading"
      className="scroll-mt-36 bg-[var(--color-surface-tint-soft)] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-start gap-8 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Explanatory Column */}
        <FadeInView className="flex flex-col items-start gap-4 lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-[12px] bg-[var(--color-surface-tint)] px-3 py-1">
            <img
              src={corpBadgeIcon}
              alt=""
              width={13.33}
              height={12}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-primary)]">
              Multi-Department Consolidations
            </span>
          </div>

          <h2
            id="corporate-orders-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-primary)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Bulk and corporate orders
          </h2>

          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)] sm:text-[17px] sm:leading-[27.63px]">
            Furnishing a new office or supplying several branches? Send one list and we will combine
            furniture, stationery, IT and power backup into a single quotation.
          </p>

          <div className="w-full overflow-hidden rounded-[8px] bg-[var(--color-surface-tint)] shadow-[var(--shadow-md)]">
            <img
              src={corporateOrdersImg}
              alt="Institutional bulk supply delivery warehouse"
              className="aspect-[480/277] w-full object-cover"
            />
          </div>

          <ul className="flex flex-col gap-3 pt-2">
            {CORPORATE_ORDER_BENEFITS.map((benefit) => (
              <li key={benefit.id} className="flex items-start gap-3">
                <img
                  src={corpCheckIcon}
                  alt=""
                  width={18.33}
                  height={18.33}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
                <div className="flex flex-col">
                  <span className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-ink-dark)]">
                    {benefit.title}
                  </span>
                  <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {benefit.description}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </FadeInView>

        {/* Right Quick RFQ Form Card */}
        <FadeInView delay={0.1} className="lg:col-span-7">
          <div className="rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-lg)] sm:p-8">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <h3 className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-primary)]">
                  Quick RFQ Submission
                </h3>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  Upload or paste your bill of quantities for instant pricing review
                </p>
              </div>
              <img
                src={corpRfqIcon}
                alt=""
                width={24}
                height={26.67}
                aria-hidden="true"
                className="shrink-0"
              />
            </div>

            {submitted && (
              <div
                role="status"
                className="mb-5 rounded-[8px] border border-[var(--color-status-green)]/30 bg-[var(--color-status-green)]/10 px-4 py-3 font-[var(--font-body)] text-[14px] font-medium text-[var(--color-ink-dark)]"
              >
                Thank you. Your Quick RFQ has been submitted; our Kampala desk will respond within
                4 business hours.
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="rfq-org"
                    className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="rfq-org"
                    type="text"
                    placeholder="e.g. Stanbic Bank Uganda / NGO Mission"
                    {...register('organization')}
                    className="h-12 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 font-[var(--font-body)] text-[15px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)] shadow-[var(--shadow-sm)] outline-none focus:border-[var(--color-primary)]"
                  />
                  {errors.organization && (
                    <span className="text-[12px] text-red-600">{errors.organization.message}</span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="rfq-officer"
                    className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                  >
                    Contact Officer Name
                  </label>
                  <input
                    id="rfq-officer"
                    type="text"
                    placeholder="Full Name"
                    {...register('contactOfficer')}
                    className="h-12 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 font-[var(--font-body)] text-[15px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)] shadow-[var(--shadow-sm)] outline-none focus:border-[var(--color-primary)]"
                  />
                  {errors.contactOfficer && (
                    <span className="text-[12px] text-red-600">
                      {errors.contactOfficer.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="rfq-email"
                    className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                  >
                    Official Email Address
                  </label>
                  <input
                    id="rfq-email"
                    type="email"
                    placeholder="name@company.co.ug"
                    {...register('email')}
                    className="h-12 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 font-[var(--font-body)] text-[15px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)] shadow-[var(--shadow-sm)] outline-none focus:border-[var(--color-primary)]"
                  />
                  {errors.email && (
                    <span className="text-[12px] text-red-600">{errors.email.message}</span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="rfq-phone"
                    className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="rfq-phone"
                    type="tel"
                    placeholder="+256 700 000 000"
                    {...register('phone')}
                    className="h-12 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 font-[var(--font-body)] text-[15px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)] shadow-[var(--shadow-sm)] outline-none focus:border-[var(--color-primary)]"
                  />
                  {errors.phone && (
                    <span className="text-[12px] text-red-600">{errors.phone.message}</span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]">
                  Required Categories (Check all that apply)
                </span>
                <div className="grid grid-cols-1 gap-2 rounded-[4px] bg-[var(--color-surface-alt)] p-3 sm:grid-cols-3">
                  {CORPORATE_RFQ_CATEGORIES.map((category) => {
                    const checked = selectedCategories.includes(category);
                    return (
                      <label
                        key={category}
                        className="flex cursor-pointer items-center gap-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-ink-dark)]"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCategory(category)}
                          className="size-3.5 accent-[var(--color-primary)]"
                        />
                        <span>{category}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.categories && (
                  <span className="text-[12px] text-red-600">{errors.categories.message}</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="rfq-specs"
                  className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-muted)]"
                >
                  Items List &amp; Specifications
                </label>
                <textarea
                  id="rfq-specs"
                  rows={4}
                  placeholder="Paste item codes, ream quantities, desk specs, or event date/guest numbers here..."
                  {...register('specifications')}
                  className="rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-ink-dark)] placeholder:text-[var(--color-placeholder)] shadow-[var(--shadow-sm)] outline-none focus:border-[var(--color-primary)]"
                />
                {errors.specifications && (
                  <span className="text-[12px] text-red-600">{errors.specifications.message}</span>
                )}
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="rounded-[4px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700"
                >
                  {submitError}
                </p>
              )}

              <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  Turnaround: Under 4 business hours
                </span>

                <Button type="submit" variant="primary" disabled={isSubmitting}>
                  <img
                    src={corpSendIcon}
                    alt=""
                    width={15.83}
                    height={13.33}
                    aria-hidden="true"
                  />
                  <span>Send your list</span>
                </Button>
              </div>
            </form>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
