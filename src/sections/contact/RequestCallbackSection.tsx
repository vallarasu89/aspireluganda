import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import callbackCheck from '../../assets/icons/contact/callback-check.svg';
import callbackPhone from '../../assets/icons/contact/callback-phone.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import {
  CALLBACK_TIME_OPTIONS,
  CALLBACK_TOPIC_OPTIONS,
  callbackRequestSchema,
  type CallbackRequestFormData,
} from '../../schemas/contactSchemas';
import { submitInquiryForm } from '../../services/formSubmission';

export function RequestCallbackSection() {
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'error';
    message?: string;
  }>({ status: 'idle' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CallbackRequestFormData>({
    resolver: zodResolver(callbackRequestSchema),
    defaultValues: {
      name: '',
      phone: '',
      bestTime: CALLBACK_TIME_OPTIONS[0],
      topic: CALLBACK_TOPIC_OPTIONS[0],
    },
  });

  const onSubmit = async (data: CallbackRequestFormData) => {
    setSubmitState({ status: 'submitting' });
    const result = await submitInquiryForm({
      formType: 'contact-callback-request',
      fields: {
        name: data.name,
        phone: data.phone,
        bestTime: data.bestTime,
        topic: data.topic,
      },
    });

    if (result.ok) {
      setSubmitState({
        status: 'success',
        message: 'Callback scheduled. Our technical director will reach out during your selected window.',
      });
      reset();
      return;
    }

    setSubmitState({
      status: 'error',
      message:
        result.error ??
        'Unable to schedule callback right now. Please call +256 414 580 857 directly.',
    });
  };

  return (
    <section
      id="callback"
      aria-labelledby="callback-heading"
      className="bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <FadeInView>
          <div className="relative overflow-hidden rounded-[16px] bg-[#112587] p-6 shadow-xl sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -right-20 size-80 rounded-[12px] bg-[#2e3f9e]/40"
            />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="text-white lg:col-span-5">
                <p className="text-xs font-bold tracking-[0.6px] text-[#ffdf96] uppercase">
                  Fast Turnaround
                </p>
                <h2
                  id="callback-heading"
                  className="mt-1.5 font-['Poppins'] text-3xl font-bold tracking-[-0.36px] text-white sm:text-[36px] sm:leading-[44px]"
                >
                  Request a Call Back
                </h2>
                <p className="mt-3 text-base leading-[26px] text-[#e3e7fc]">
                  Tight deadline? Leave your contact info and our technical director will ring you
                  directly during your preferred window today.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-semibold tracking-[0.48px] text-[#ffdf96]">
                  <span className="inline-flex items-center gap-1.5">
                    <img src={callbackCheck} alt="" aria-hidden="true" className="size-3.5" />
                    <span>No obligation</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <img src={callbackCheck} alt="" aria-hidden="true" className="size-3.5" />
                    <span>Engineering experts</span>
                  </span>
                </div>
              </div>

              <div className="rounded-[8px] bg-white p-6 shadow-lg sm:p-8 lg:col-span-7">
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="callback-name"
                        className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                      >
                        Your Name <span className="text-[#c62828]">*</span>
                      </label>
                      <input
                        id="callback-name"
                        type="text"
                        placeholder="e.g., David Mukasa"
                        {...register('name')}
                        className="h-12 w-full rounded-[4px] bg-[#f2f3ff] px-4 text-sm text-[#161b2a] placeholder:text-[#9ca3af] focus:outline-2 focus:outline-[#112587]"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1 text-xs text-red-600">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="callback-phone"
                        className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                      >
                        Phone Number <span className="text-[#c62828]">*</span>
                      </label>
                      <input
                        id="callback-phone"
                        type="tel"
                        placeholder="+256 700 000 000"
                        {...register('phone')}
                        className="h-12 w-full rounded-[4px] bg-[#f2f3ff] px-4 text-sm text-[#161b2a] placeholder:text-[#9ca3af] focus:outline-2 focus:outline-[#112587]"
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
                        htmlFor="callback-time"
                        className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                      >
                        Best Time to Call
                      </label>
                      <select
                        id="callback-time"
                        {...register('bestTime')}
                        className="h-12 w-full rounded-[4px] bg-[#f2f3ff] px-4 text-sm text-[#161b2a] focus:outline-2 focus:outline-[#112587]"
                      >
                        {CALLBACK_TIME_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="callback-topic"
                        className="mb-1.5 block text-sm font-medium tracking-[0.28px] text-[#454652]"
                      >
                        Topic / Subject
                      </label>
                      <select
                        id="callback-topic"
                        {...register('topic')}
                        className="h-12 w-full rounded-[4px] bg-[#f2f3ff] px-4 text-sm text-[#161b2a] focus:outline-2 focus:outline-[#112587]"
                      >
                        {CALLBACK_TOPIC_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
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

                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#e8c265] px-6 text-base font-semibold tracking-[0.16px] text-[#251a00] shadow-md transition-colors hover:bg-[#dfb54d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <img src={callbackPhone} alt="" aria-hidden="true" className="size-4" />
                    <span>
                      {submitState.status === 'submitting' ? 'Scheduling...' : 'Call me back'}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
