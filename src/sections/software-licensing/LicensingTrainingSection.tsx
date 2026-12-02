import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import trnCertifiedIcon from '../../assets/icons/software-licensing/trn-certified.svg';
import trnCtaIcon from '../../assets/icons/software-licensing/trn-cta.svg';
import trnWorkflowIcon from '../../assets/icons/software-licensing/trn-workflow.svg';
import trainingOnboardingImg from '../../assets/images/software-licensing/training-onboarding.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import {
  trainingRequestSchema,
  type TrainingRequestValues,
} from '../../schemas/trainingRequest';
import { submitInquiryForm } from '../../services/formSubmission';

export function LicensingTrainingSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TrainingRequestValues>({
    resolver: zodResolver(trainingRequestSchema),
    defaultValues: {
      organization: '',
      softwareModule: '',
      expectedUsers: '',
    },
  });

  const onSubmit = async (data: TrainingRequestValues) => {
    setSubmitError(null);
    const result = await submitInquiryForm({
      formType: 'software-training-request',
      fields: {
        organization: data.organization,
        softwareModule: data.softwareModule,
        expectedUsers: data.expectedUsers,
      },
    });
    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to send training request.');
      return;
    }
    setSubmitted(true);
    reset();
  };

  return (
    <section
      id="customer-training"
      aria-labelledby="licensing-training-heading"
      className="scroll-mt-36 bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left 7 Cols */}
          <FadeInView className="flex flex-col items-start gap-4 lg:col-span-7">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
              CLIENT ENABLEMENT PROGRAMME
            </p>
            <h2
              id="licensing-training-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[45px]"
            >
              Training for our software customers
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
              When you buy your software through Aspirel, you can request training for your team, so
              new users become productive faster. Training is offered on request to Aspirel software
              customers and is not sold as a separate course. It is delivered by our certified
              Autodesk trainers, Eng. Tom Mwanje and Eng. Kateregga David.
            </p>

            <div className="grid w-full grid-cols-1 gap-4 py-1 sm:grid-cols-2">
              <div className="flex items-start gap-2.5 rounded-[8px] bg-[var(--color-on-dark)] p-4">
                <img
                  src={trnCertifiedIcon}
                  alt=""
                  width={16}
                  height={21}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
                <div>
                  <h3 className="font-[var(--font-body)] text-[16px] font-bold leading-[24px] tracking-[0.16px] text-[var(--color-ink-dark)]">
                    Autodesk Certified
                  </h3>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    Delivered by Eng. Tom Mwanje &amp; Eng. Kateregga David.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-[8px] bg-[var(--color-on-dark)] p-4">
                <img
                  src={trnWorkflowIcon}
                  alt=""
                  width={22}
                  height={21}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
                <div>
                  <h3 className="font-[var(--font-body)] text-[16px] font-bold leading-[24px] tracking-[0.16px] text-[var(--color-ink-dark)]">
                    Tailored To Workflow
                  </h3>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    Focused directly on active projects, standards and files.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Button href="#training-request-form" variant="accent" className="!px-8">
                <img src={trnCtaIcon} alt="" width={18} height={16} aria-hidden="true" />
                <span>Request customer training</span>
              </Button>
            </div>
          </FadeInView>

          {/* Right 5 Cols 16:9 Image */}
          <FadeInView delay={0.08} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[8px] shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]">
              <img
                src={trainingOnboardingImg}
                alt="Hands-on technical onboarding training session"
                width={500}
                height={277}
                className="aspect-[16/10] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(17,37,135,0.9)] via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-[var(--font-body)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-white">
                  Hands-on technical onboarding
                </p>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
                  Accelerate BIM adoption for your firm&apos;s engineers
                </p>
              </div>
            </div>
          </FadeInView>
        </div>

        {/* Inline Customer Training Request Box */}
        <div id="training-request-form" className="scroll-mt-36">
          <FadeInView className="rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)] sm:p-8">
          <div className="max-w-[672px]">
            <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-ink-dark)]">
              Submit a training request
            </h3>
            <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
              Exclusive to licensed Aspirel customers. Let us know your preferred software focus and
              cohort size.
            </p>
          </div>

          {submitted ? (
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-[8px] border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
                <p className="font-[var(--font-body)] text-[14px] text-slate-800">
                  Training request received. Our certified training desk will reach out to schedule
                  your cohort.
                </p>
              </div>
              <Button
                type="button"
                variant="primary"
                onClick={() => setSubmitted(false)}
                className="!h-10 !px-4 !text-[14px]"
              >
                New Request
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end"
            >
              <div className="flex flex-col gap-1 lg:col-span-4">
                <label
                  htmlFor="trn-org"
                  className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]"
                >
                  Company / Institution Name
                </label>
                <input
                  id="trn-org"
                  type="text"
                  placeholder="e.g. Roko Construction / UNRA"
                  {...register('organization')}
                  className="h-[48px] w-full rounded-[8px] bg-[var(--color-surface-alt)] px-4 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
                />
                {errors.organization && (
                  <p className="text-[12px] text-red-600">{errors.organization.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-1 lg:col-span-4">
                <label
                  htmlFor="trn-module"
                  className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]"
                >
                  Software Title &amp; Module
                </label>
                <input
                  id="trn-module"
                  type="text"
                  placeholder="e.g. Autodesk Revit, Civil 3D"
                  {...register('softwareModule')}
                  className="h-[48px] w-full rounded-[8px] bg-[var(--color-surface-alt)] px-4 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
                />
                {errors.softwareModule && (
                  <p className="text-[12px] text-red-600">{errors.softwareModule.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-1 lg:col-span-4">
                <label
                  htmlFor="trn-users"
                  className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]"
                >
                  Expected Users to Train
                </label>
                <div className="flex gap-2">
                  <input
                    id="trn-users"
                    type="text"
                    placeholder="e.g. 5"
                    {...register('expectedUsers')}
                    className="h-[48px] min-w-0 flex-1 rounded-[8px] bg-[var(--color-surface-alt)] px-4 font-[var(--font-body)] text-[14px] text-[var(--color-ink-dark)] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="shrink-0 !px-6 !text-[14px]"
                  >
                    Send Request
                  </Button>
                </div>
                {errors.expectedUsers && (
                  <p className="text-[12px] text-red-600">{errors.expectedUsers.message}</p>
                )}
              </div>
              {submitError && (
                <p
                  role="alert"
                  className="lg:col-span-12 rounded-[8px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700"
                >
                  {submitError}
                </p>
              )}
            </form>
          )}
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
