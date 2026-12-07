import step1MetaIcon from '../../assets/icons/contact/step-1-meta.svg';
import step2MetaIcon from '../../assets/icons/contact/step-2-meta.svg';
import step3MetaIcon from '../../assets/icons/contact/step-3-meta.svg';
import { TimelineStepsSection } from '../../components/common/TimelineStepsSection';
import { CONTACT_STEPS } from '../../constants/contactData';
import type { ContactStepItem } from '../../types/contact';

const META_ICON_MAP: Record<ContactStepItem['metaIconKey'], string> = {
  meta1: step1MetaIcon,
  meta2: step2MetaIcon,
  meta3: step3MetaIcon,
};

export function WhatHappensNextSection() {
  return (
    <TimelineStepsSection
      id="what-happens-next"
      headingId="what-happens-next-heading"
      eyebrow="Standard Operating Procedure"
      title="What Happens Next?"
      description="Our institutional workflow ensures complete transparency from receipt of specification to formal contract execution."
      steps={CONTACT_STEPS.map((item) => ({
        key: item.step,
        step: item.step,
        title: item.title,
        description: item.description,
        badgeLabel: item.metaLabel,
        badgeIcon: META_ICON_MAP[item.metaIconKey],
      }))}
    />
  );
}
