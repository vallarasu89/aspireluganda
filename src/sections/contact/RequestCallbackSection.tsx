import { useState } from 'react';
import { CheckCircle2, Clock, PhoneCall, ShieldCheck, Sparkles } from 'lucide-react';
import { ActionButton } from '../../components/common/ActionButton';
import { FormInput } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';
import { submitInquiryForm } from '../../services/formSubmission';

const TIME_WINDOWS = [
  'Morning (09:00 - 12:00 EAT)',
  'Afternoon (12:00 - 15:00 EAT)',
  'Late Afternoon (15:00 - 17:30 EAT)',
];

const TOPIC_OPTIONS = [
  'Autodesk Licensing & Upgrades',
  'Civil & Road Project Supplies',
  'Hardware & Network Requisitions',
  'Tender Specification Review',
  'General Procurement Inquiry',
];

const ASSURANCES = [
  {
    icon: Clock,
    title: 'Same-Day EAT Callback',
    detail: 'Guaranteed ring within your chosen window.',
  },
  {
    icon: ShieldCheck,
    title: 'Senior Technical Desk',
    detail: 'Speak directly with engineering & procurement leads.',
  },
];

export function RequestCallBackSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);
  const [topic, setTopic] = useState(TOPIC_OPTIONS[0]);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'contact-callback-request',
      fields: {
        name: name.trim(),
        phone: phone.trim(),
        timeWindow,
        topic,
      },
    });
    setIsSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to submit callback request.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section
      id="request-callback"
      aria-labelledby="callback-heading"
      className="bg-[#f8f9fd] pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-8 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        <FadeInView className="overflow-hidden rounded-[22px] border border-[#dce3f5] bg-white shadow-[0_20px_50px_rgba(12,30,104,0.10)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Architectural Navy Panel (5 Cols) */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#081548] via-[#0e2378] to-[#1635a6] p-6 text-white sm:p-9 lg:col-span-5 lg:p-11">
              {/* Subtle Architectural Grid & Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-24 size-[300px] rounded-full bg-[#e8c265]/20 blur-3xl"
              />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 backdrop-blur-xs">
                  <span className="size-2 rounded-full bg-[#e8c265]" />
                  <span className="font-[var(--font-body)] text-[10.5px] font-bold uppercase tracking-[1.3px] text-[#f3d98b]">
                    Fast Turnaround · Direct Line
                  </span>
                </div>

                <h2
                  id="callback-heading"
                  className="mt-4 font-[var(--font-heading)] text-[24px] font-bold leading-[1.15] text-white sm:text-[32px] lg:text-[36px]"
                >
                  Request a Call Back
                </h2>

                <p className="mt-3 font-[var(--font-body)] text-[14px] leading-[22px] text-[#c7d4fb] sm:text-[15px] sm:leading-[24px]">
                  Tight project deadline? Leave your number and our technical director will ring you
                  directly during your preferred window today.
                </p>
              </div>

              <div className="relative z-10 mt-8 space-y-3 border-t border-white/15 pt-6">
                {ASSURANCES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-[12px] border border-white/10 bg-white/[0.06] px-3.5 py-3 backdrop-blur-xs"
                    >
                      <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-[#e8c265]/15 text-[#e8c265]">
                        <Icon className="size-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-[var(--font-heading)] text-[13.5px] font-semibold text-white">
                          {item.title}
                        </p>
                        <p className="mt-0.5 font-[var(--font-body)] text-[12.5px] leading-[18px] text-[#b9c8f6]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Clean Form Panel (7 Cols) */}
            <div className="flex flex-col justify-center bg-white p-6 sm:p-9 lg:col-span-7 lg:p-11">
              {submitted ? (
                <div className="flex flex-col items-center py-6 text-center font-[var(--font-body)]">
                  <div className="flex size-14 items-center justify-center rounded-full bg-[#ecfdf5] text-[#059669] ring-4 ring-[#ecfdf5]/70">
                    <CheckCircle2 className="size-8" />
                  </div>
                  <h3 className="mt-4 font-[var(--font-heading)] text-[20px] font-bold text-[#0f2482]">
                    Call Back Scheduled
                  </h3>
                  <p className="mt-1.5 max-w-[440px] text-[14px] leading-[21px] text-[#555b6e]">
                    Thank you, <strong className="text-[#0f2482]">{name}</strong>. Our technical
                    lead will call <strong className="text-[#0f2482]">{phone}</strong> during your
                    selected window.
                  </p>

                  <div className="mt-5 grid w-full max-w-[460px] grid-cols-1 gap-2.5 rounded-[12px] border border-[#e5e9f5] bg-[#f8f9fd] p-4 text-left sm:grid-cols-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#6d748c]">
                        Time Window
                      </p>
                      <p className="mt-0.5 text-[13px] font-semibold text-[#161b2a]">
                        {timeWindow}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#6d748c]">
                        Topic
                      </p>
                      <p className="mt-0.5 text-[13px] font-semibold text-[#161b2a]">{topic}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                    }}
                    className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f2482] underline underline-offset-4 hover:text-[#1b3cb0]"
                  >
                    Request another call
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#edf0f8] pb-4">
                    <div>
                      <h3 className="font-[var(--font-heading)] text-[18px] font-bold text-[#161b2a]">
                        Schedule Your Call
                      </h3>
                      <p className="mt-0.5 font-[var(--font-body)] text-[13px] text-[#5c637a]">
                        Choose a convenient EAT time slot and subject below.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f6fc] px-3 py-1 font-[var(--font-body)] text-[11.5px] font-semibold text-[#112587]">
                      <Sparkles className="size-3.5 text-[#c79a2b]" aria-hidden="true" />
                      No obligation
                    </span>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4.5">
                    {/* Row 1: Name and Phone */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <FormInput
                        id="cb-name"
                        type="text"
                        variant="tinted"
                        required
                        requiredMark
                        asteriskTone="red"
                        label="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., David Mukasa"
                      />

                      <FormInput
                        id="cb-phone"
                        type="tel"
                        variant="tinted"
                        required
                        requiredMark
                        asteriskTone="red"
                        label="Phone Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+256 700 000 000"
                      />
                    </div>

                    {/* Row 2: Best Time to Call and Topic */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <SearchableDropdown
                        id="cb-time"
                        variant="tinted"
                        label="Best Time to Call"
                        value={timeWindow}
                        onChange={setTimeWindow}
                        options={TIME_WINDOWS}
                      />

                      <SearchableDropdown
                        id="cb-topic"
                        variant="tinted"
                        label="Topic / Subject"
                        value={topic}
                        onChange={setTopic}
                        options={TOPIC_OPTIONS}
                      />
                    </div>

                    {submitError && (
                      <p role="alert" className="text-xs font-medium text-red-600">
                        {submitError}
                      </p>
                    )}

                    {/* Submit CTA */}
                    <div className="mt-2 flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                      <ActionButton
                        type="submit"
                        variant="gold"
                        icon={PhoneCall}
                        isLoading={isSubmitting}
                        className="w-full !rounded-[8px] sm:w-auto sm:min-w-[210px]"
                      >
                        {isSubmitting ? 'Sending...' : 'Call me back'}
                      </ActionButton>
                      <p className="text-center font-[var(--font-body)] text-[12px] text-[#6d748c] sm:text-right">
                        Direct response from our Kampala engineering desk.
                      </p>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
