import { useState } from 'react';
import { CheckCircle2, PhoneCall } from 'lucide-react';
import { ActionButton } from '../../components/common/ActionButton';
import { FormInput } from '../../components/common/FormField';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SearchableDropdown } from '../../components/common/SearchableDropdown';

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

export function RequestCallBackSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);
  const [topic, setTopic] = useState(TOPIC_OPTIONS[0]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && phone.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section
      id="request-callback"
      aria-labelledby="callback-heading"
      className="bg-[#f8f9fb] py-6 lg:py-8"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        <FadeInView className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Content (5 Cols) */}
            <div className="flex flex-col justify-center bg-[#112587] p-6 text-white sm:p-8 lg:col-span-5 lg:p-10">
              <span className="inline-block w-fit rounded-full border border-[#e8c265]/40 bg-[#e8c265]/15 px-3 py-1 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#e8c265]">
                FAST TURNAROUND
              </span>

              <h2
                id="callback-heading"
                className="mt-2 font-[var(--font-heading)] text-[22px] font-bold leading-tight text-white xs:text-[26px] sm:text-[32px] lg:text-[36px]"
              >
                Request a Call Back
              </h2>

              <p className="mt-2.5 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#c2d0fa] sm:mt-3 sm:text-[14.5px] sm:leading-[22px]">
                Tight deadline? Leave your contact info and our technical director will ring you
                directly during your preferred window today.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 sm:mt-6 sm:gap-5 font-[var(--font-body)] text-[12.5px] sm:text-[13px] text-white">
                <div className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="size-4 shrink-0 text-[#e8c265]" />
                  <span>No obligation</span>
                </div>

                <div className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="size-4 shrink-0 text-[#e8c265]" />
                  <span>Engineering experts</span>
                </div>
              </div>
            </div>

            {/* Right Form Card (7 Cols) */}
            <div className="bg-white p-6 sm:p-8 lg:col-span-7 lg:p-10">
              {submitted ? (
                <div className="flex flex-col items-center py-6 text-center font-[var(--font-body)]">
                  <div className="flex size-12 items-center justify-center rounded-full bg-[#ecfdf5] text-[#059669]">
                    <CheckCircle2 className="size-8" />
                  </div>
                  <h3 className="mt-3 font-[var(--font-heading)] text-[18px] font-bold text-[#0f2482]">
                    Call Back Requested!
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#555b6e]">
                    Our technical lead will call you at <strong className="text-[#0f2482]">{phone}</strong> during the {timeWindow} window.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                    }}
                    className="mt-4 text-[12.5px] font-semibold text-[#0f2482] underline"
                  >
                    Request another call
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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

                  {/* Submit CTA */}
                  <ActionButton
                    type="submit"
                    variant="gold"
                    icon={PhoneCall}
                    fullWidth
                    className="mt-2 !rounded-[6px]"
                  >
                    Call me back
                  </ActionButton>
                </form>
              )}
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
