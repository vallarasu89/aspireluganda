import { Clock, Contact, FileCheck, FileText, ShieldCheck } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { StepCard } from '../../components/common/StepCard';

const SOP_STEPS = [
  {
    step: '1',
    title: 'We Review',
    description:
      'Our engineering and supply teams immediately analyze your BOQ or specifications to verify item compatibility, stock availability, and manufacturer warranty clearances.',
    tagIcon: Clock,
    tagText: 'Average review: 2-4 Hours',
    cornerIcon: FileCheck,
  },
  {
    step: '2',
    title: 'We Confirm Details',
    description:
      'If there are technical options, alternatives, or quantity discounts, an Aspirel account executive contacts you via phone or WhatsApp to fine-tune your exact requirements.',
    tagIcon: ShieldCheck,
    tagText: 'Direct Project Specialist',
    cornerIcon: Contact,
  },
  {
    step: '3',
    title: 'You Receive Quotation',
    description:
      'A comprehensive, tax-compliant quotation (UGX / USD) is delivered to your inbox with transparent delivery schedules, payment options, and compliance certificates attached.',
    tagIcon: FileText,
    tagText: 'Valid for 30 Calendar Days',
    cornerIcon: FileText,
  },
];

export function WhatHappensNextSection() {
  return (
    <section
      id="what-happens-next"
      aria-labelledby="sop-heading"
      className="bg-[#f2f4fc] pt-4 pb-12 sm:pt-6 sm:pb-16 lg:pt-8 lg:pb-20"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeInView className="flex flex-col items-center text-center">
          <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#2b4cc4] sm:text-[12px]">
            STANDARD OPERATING PROCEDURE
          </p>

          <h2
            id="sop-heading"
            className="mt-2 font-[var(--font-heading)] text-[24px] font-bold leading-tight text-[#0f2482] xs:text-[28px] sm:text-[34px] lg:text-[40px]"
          >
            What Happens Next?
          </h2>

          <p className="mt-2 max-w-[650px] font-[var(--font-body)] text-[13.5px] leading-[22px] text-[#555b6e] sm:mt-3 sm:text-[15px] sm:leading-[24px] lg:text-[16px]">
            Our institutional workflow ensures complete transparency from receipt of specification
            to formal contract execution.
          </p>
        </FadeInView>

        {/* 3 Step Cards using reusable StepCard component */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-3">
          {SOP_STEPS.map((item, index) => (
            <StepCard
              key={item.step}
              step={item.step}
              title={item.title}
              description={item.description}
              tagText={item.tagText}
              tagIcon={item.tagIcon}
              cornerIcon={item.cornerIcon}
              delay={index * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
