import { FileText, MessageSquareText } from 'lucide-react';
import { ActionButton } from '../../components/common/ActionButton';
import { GoldCtaBanner } from '../../components/common/GoldCtaBanner';
import { CONTACT_INFO } from '../../constants/navigation';

export function EngineeringClosingBannerSection() {
  return (
    <GoldCtaBanner
      id="planning-project-cta"
      headingId="planning-project-heading"
      eyebrow="FAST TURNAROUND QUOTATIONS"
      title="Planning your next project?"
      description="Send your drawings, BOQ or software requirements and we will prepare a quotation tailored to your project schedule and tender guidelines."
      actions={
        <>
          <ActionButton
            href="#boq-fast-track"
            variant="navy"
            icon={FileText}
            className="w-full bg-[#112587] px-5 hover:bg-[#0d1d6b] sm:w-auto sm:px-6"
          >
            Request a Quote
          </ActionButton>

          <ActionButton
            href={CONTACT_INFO.whatsappHref}
            variant="whatsapp"
            icon={MessageSquareText}
            className="w-full px-5 sm:w-auto sm:px-6"
          >
            WhatsApp Instant Chat
          </ActionButton>
        </>
      }
    />
  );
}
