import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import trnCertifiedIcon from '../../assets/icons/software-licensing/trn-certified.svg';
import trnCtaIcon from '../../assets/icons/software-licensing/trn-cta.svg';
import trnWorkflowIcon from '../../assets/icons/software-licensing/trn-workflow.svg';
import trainingOnboardingImg from '../../assets/images/software-licensing/training-onboarding.png';
import { FormInput } from '../../components/common/FormField';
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
      className="scroll-mt-36 bg-[var(--color-background)] py-10 lg:py-12"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8">
        <FadeInView className="overflow-hidden rounded-3xl border border-slate-200 bg-[#eef1fb] text-slate-900 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 7 Cols */}
            <div className="flex flex-col justify-center gap-5 p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                <span className="inline-block rounded-full border border-[#112587]/15 bg-white px-3 py-1 font-[var(--font-body)] text-[11px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[#112587] shadow-xs">
                  CLIENT ENABLEMENT PROGRAMME
                </span>
                <h2
                  id="licensing-training-heading"
                  className="mt-3 font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-slate-900 sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[45px]"
                >
                  Training for our software customers
                </h2>
                <p className="mt-3 font-[var(--font-body)] text-[15.5px] leading-[25px] text-slate-600">
                  When you buy your software through Aspirel, you can request training for your team, so
                  new users become productive faster. Training is offered on request to Aspirel software
                  customers and is not sold as a separate course. It is delivered by our certified
                  Autodesk trainers, Eng. Tom Mwanje and Eng. Kateregga David.
                </p>
              </div>

              <div className="grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4 shadow-xs">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#eef1fb]">
                    <img
                      src={trnCertifiedIcon}
                      alt=""
                      width={16}
                      height={21}
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-[var(--font-body)] text-[15.5px] font-bold leading-[22px] text-slate-900">
                      Autodesk Certified
                    </h3>
                    <p className="mt-0.5 font-[var(--font-body)] text-[13.5px] leading-[20px] text-slate-600">
                      Delivered by Eng. Tom Mwanje &amp; Eng. Kateregga David.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4 shadow-xs">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#eef1fb]">
                    <img
                      src={trnWorkflowIcon}
                      alt=""
                      width={22}
                      height={21}
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-[var(--font-body)] text-[15.5px] font-bold leading-[22px] text-slate-900">
                      Tailored To Workflow
                    </h3>
                    <p className="mt-0.5 font-[var(--font-body)] text-[13.5px] leading-[20px] text-slate-600">
                      Focused directly on active projects, standards and files.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <Button href="#training-request-form" variant="accent" className="w-full sm:w-auto !rounded-full !px-8">
                  <img src={trnCtaIcon} alt="" width={18} height={16} aria-hidden="true" />
                  <span>Request customer training</span>
                </Button>
              </div>
            </div>

            {/* Right 5 Cols Full-Height Image */}
            <div className="relative min-h-[260px] lg:col-span-5">
              <img
                src={trainingOnboardingImg}
                alt="Hands-on technical onboarding training session"
                width={500}
                height={277}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-[var(--font-body)] text-[15px] font-semibold leading-[22px] tracking-[0.28px] text-white">
                  Hands-on technical onboarding
                </p>
                <p className="mt-0.5 font-[var(--font-body)] text-[13.5px] leading-[20px] text-slate-200">
                  Accelerate BIM adoption for your firm&apos;s engineers
                </p>
              </div>
            </div>
          </div>
        </FadeInView>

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
              <FormInput
                id="trn-org"
                type="text"
                variant="tinted"
                fieldSize="md"
                containerClassName="lg:col-span-4"
                label="Company / Institution Name"
                placeholder="e.g. Roko Construction / UNRA"
                error={errors.organization?.message}
                {...register('organization')}
              />

              <FormInput
                id="trn-module"
                type="text"
                variant="tinted"
                fieldSize="md"
                containerClassName="lg:col-span-4"
                label="Software Title & Module"
                placeholder="e.g. Autodesk Revit, Civil 3D"
                error={errors.softwareModule?.message}
                {...register('softwareModule')}
              />

              <div className="flex flex-col gap-1 lg:col-span-4">
                <label
                  htmlFor="trn-users"
                  className="block font-[var(--font-body)] text-[12px] font-semibold text-[#1e293b] sm:text-[12.5px]"
                >
                  Expected Users to Train
                </label>
                <div className="flex gap-2">
                  <FormInput
                    id="trn-users"
                    type="text"
                    variant="tinted"
                    fieldSize="md"
                    containerClassName="min-w-0 flex-1"
                    placeholder="e.g. 5"
                    error={errors.expectedUsers?.message}
                    {...register('expectedUsers')}
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="shrink-0 !h-[46px] !px-6 !text-[14px]"
                  >
                    Send Request
                  </Button>
                </div>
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
