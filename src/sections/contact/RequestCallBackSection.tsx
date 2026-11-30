import { useState } from 'react';
import { CheckCircle2, PhoneCall } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';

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
      className="bg-[#f8f9fd] pt-3 pb-12 sm:pt-4 sm:pb-16 lg:pt-5 lg:pb-20"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        <FadeInView className="relative overflow-hidden rounded-[16px] bg-[#0c1e68] p-5 sm:p-9 lg:p-12 shadow-[0_8px_30px_rgba(12,30,104,0.25)]">
          {/* Subtle Background Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 size-[360px] rounded-full bg-[#1b3cb0]/40 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Content (5 Cols) */}
            <div className="flex flex-col items-start lg:col-span-5">
              <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#e8c265]">
                FAST TURNAROUND
              </p>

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
            <div className="rounded-[12px] bg-white p-4.5 shadow-md sm:p-6 lg:p-7 lg:col-span-7">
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
                    <div>
                      <label
                        htmlFor="cb-name"
                        className="block font-[var(--font-body)] text-[12px] font-semibold text-[#1e293b]"
                      >
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="cb-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., David Mukasa"
                        className="mt-1 h-[40px] w-full rounded-[6px] border border-[#e2e8f4] bg-[#f4f6fc] px-3 font-[var(--font-body)] text-[13px] text-[#1e293b] placeholder:text-[#94a3b8] focus:border-[#0f2482] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cb-phone"
                        className="block font-[var(--font-body)] text-[12px] font-semibold text-[#1e293b]"
                      >
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="cb-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+256 700 000 000"
                        className="mt-1 h-[40px] w-full rounded-[6px] border border-[#e2e8f4] bg-[#f4f6fc] px-3 font-[var(--font-body)] text-[13px] text-[#1e293b] placeholder:text-[#94a3b8] focus:border-[#0f2482] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Row 2: Best Time to Call and Topic */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cb-time"
                        className="block font-[var(--font-body)] text-[12px] font-semibold text-[#1e293b]"
                      >
                        Best Time to Call
                      </label>
                      <select
                        id="cb-time"
                        value={timeWindow}
                        onChange={(e) => setTimeWindow(e.target.value)}
                        className="mt-1 h-[40px] w-full rounded-[6px] border border-[#e2e8f4] bg-[#f4f6fc] px-3 font-[var(--font-body)] text-[13px] text-[#1e293b] focus:border-[#0f2482] focus:bg-white focus:outline-none"
                      >
                        {TIME_WINDOWS.map((win) => (
                          <option key={win} value={win}>
                            {win}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="cb-topic"
                        className="block font-[var(--font-body)] text-[12px] font-semibold text-[#1e293b]"
                      >
                        Topic / Subject
                      </label>
                      <select
                        id="cb-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1 h-[40px] w-full rounded-[6px] border border-[#e2e8f4] bg-[#f4f6fc] px-3 font-[var(--font-body)] text-[13px] text-[#1e293b] focus:border-[#0f2482] focus:bg-white focus:outline-none"
                      >
                        {TOPIC_OPTIONS.map((top) => (
                          <option key={top} value={top}>
                            {top}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    className="mt-2 inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#e8c265] font-[var(--font-body)] text-[14px] font-bold text-[#251a00] shadow-xs transition-colors hover:bg-[#ddb552] active:scale-[0.99] cursor-pointer"
                  >
                    <PhoneCall className="size-4" />
                    <span>Call me back</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
