import supCheckIcon from '../../assets/icons/software-licensing/sup-check.svg';
import supClockIcon from '../../assets/icons/software-licensing/sup-clock.svg';
import supEmailIcon from '../../assets/icons/software-licensing/sup-email.svg';
import supHeadsetIcon from '../../assets/icons/software-licensing/sup-headset.svg';
import supPhoneIcon from '../../assets/icons/software-licensing/sup-phone.svg';
import supTeamIcon from '../../assets/icons/software-licensing/sup-team.svg';
import { CheckCircle2, Clock, Headset, Mail, MessageCircle, Phone, Users, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';
import supToolsIcon from '../../assets/icons/software-licensing/sup-tools.svg';
import supWhatsappBadgeIcon from '../../assets/icons/software-licensing/sup-whatsapp-badge.svg';
import supWhatsappWhiteIcon from '../../assets/icons/software-licensing/sup-whatsapp-white.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CONTACT_INFO } from '../../constants/navigation';
import {
  SUPPORT_SCOPE_ITEMS,
  SUPPORT_TEAM_MEMBERS,
} from '../../constants/softwareLicensingData';

export function LicensingSupportSection() {
  return (
    <section
      id="technical-support"
      aria-labelledby="licensing-support-heading"
      className="scroll-mt-36 bg-[var(--color-surface-alt)] py-10 lg:py-12"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="mx-auto flex max-w-[768px] flex-col items-center gap-1.5 text-center">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
            FAST ESCALATION &amp; DEDICATED SPECIALISTS
          </p>
          <h2
            id="licensing-support-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Technical and customer support
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Our technical team helps you install, activate and use the software and equipment you
            buy from us, and solves problems quickly when they arise. Existing customers can also
            reach our Customer Success Officer for any question about their account or order.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 1: What we support */}
          <FadeInView className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div>
              <div className="flex items-center gap-3 bg-[#112587] px-6 py-4 text-white">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#e8c265]">
                  <Wrench size={20} strokeWidth={1.9} aria-hidden="true" />
                </div>
                <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-white">
                  What we support
                </h3>
              </div>

              <ul className="flex flex-col gap-2.5 p-6">
                {SUPPORT_SCOPE_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-[#f8f9fb] px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#112587]/30 hover:bg-white hover:shadow-sm"
                  >
                    <img
                      src={supCheckIcon}
                      alt=""
                      width={15}
                      height={17}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0"
                    />
                    <span className="font-[var(--font-body)] text-[13.5px] leading-[20px] text-[var(--color-body)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="px-6 pb-6">
              <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5">
                <img src={supClockIcon} alt="" width={14} height={14} aria-hidden="true" />
                <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.3px] text-emerald-800">
                  Average initial response under 45 minutes
                </span>
              </div>
            </div>
          </FadeInView>

          {/* Card 2: How to reach us */}
          <FadeInView
            delay={0.06}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div>
              <div className="flex items-center gap-3 bg-[#112587] px-6 py-4 text-white">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#e8c265]">
                  <Headset size={20} strokeWidth={1.9} aria-hidden="true" />
                </div>
                <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-white">
                  How to reach us
                </h3>
              </div>

              <div className="flex flex-col gap-4 p-6">
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  Direct channels reserved for our enterprise, institutional, and SME software
                  licensees across Uganda:
                </p>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-[#f8f9fb] p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#112587]/30 hover:bg-white hover:shadow-sm"
                  >
                    <img src={supPhoneIcon} alt="" width={15} height={15} aria-hidden="true" />
                    <div>
                      <p className="font-[var(--font-body)] text-[11.5px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                        Telephone Helpdesk
                      </p>
                      <p className="font-[var(--font-body)] text-[15px] font-semibold leading-[22px] tracking-[0.16px] text-[var(--color-ink-dark)]">
                        {CONTACT_INFO.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-[#f8f9fb] p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#112587]/30 hover:bg-white hover:shadow-sm"
                  >
                    <img
                      src={supWhatsappBadgeIcon}
                      alt=""
                      width={17}
                      height={17}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-[var(--font-body)] text-[11.5px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                        Rapid WhatsApp Escalation
                      </p>
                      <p className="font-[var(--font-body)] text-[15px] font-semibold leading-[22px] tracking-[0.16px] text-[var(--color-ink-dark)]">
                        +256 782 726 275
                      </p>
                    </div>
                  </a>

                  <a
                    href={CONTACT_INFO.emailHref}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-[#f8f9fb] p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#112587]/30 hover:bg-white hover:shadow-sm"
                  >
                    <img src={supEmailIcon} alt="" width={17} height={14} aria-hidden="true" />
                    <div>
                      <p className="font-[var(--font-body)] text-[11.5px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                        Direct Email Ticket
                      </p>
                      <p className="font-[var(--font-body)] text-[15px] font-semibold leading-[22px] tracking-[0.16px] text-[var(--color-ink-dark)]">
                        {CONTACT_INFO.email}
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 px-6 pb-6">
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full sm:w-auto sm:flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--color-whatsapp)] px-4 font-[var(--font-heading)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-white)] transition-colors hover:bg-[var(--color-whatsapp-hover)]"
              >
                <img src={supWhatsappWhiteIcon} alt="" width={15} height={15} aria-hidden="true" />
                <span>WhatsApp support</span>
              </a>
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-full bg-[#eef1fb] px-4 font-[var(--font-heading)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-colors hover:bg-[var(--color-border)]"
              >
                Email support
              </a>
            </div>
          </FadeInView>

          {/* Card 3: Your support team */}
          <FadeInView
            delay={0.12}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div>
              <div className="flex items-center gap-3 bg-[#112587] px-6 py-4 text-white">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#e8c265]">
                  <Users size={20} strokeWidth={1.9} aria-hidden="true" />
                </div>
                <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-white">
                  Your support team
                </h3>
              </div>

              <div className="flex flex-col gap-4 p-6">
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  Experienced professionals committed to ensuring seamless software continuity:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SUPPORT_TEAM_MEMBERS.map((member) => (
                    <motion.div
                      key={member.id}
                      whileHover={{ y: -6, scale: 1.02 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="group flex flex-col items-center rounded-xl border border-slate-100 bg-[#f8f9fb] p-3.5 text-center transition-colors hover:border-[#112587]/30 hover:bg-white hover:shadow-md"
                    >
                      <div className="mb-2.5 size-20 overflow-hidden rounded-xl shadow-xs">
                        <img
                          src={member.avatar}
                          alt={member.name}
                          width={80}
                          height={80}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="font-[var(--font-body)] text-[13.5px] font-bold leading-[19px] tracking-[0.2px] text-[var(--color-ink-dark)]">
                        {member.name}
                      </p>
                      <p className="font-[var(--font-body)] text-[13px] font-medium leading-[20px] text-[var(--color-primary)]">
                        {member.role}
                      </p>
                      <p className="mt-1 font-[var(--font-body)] text-[11px] leading-[16px] text-[var(--color-muted)]">
                        {member.focus}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 pb-6">
              <p className="rounded-xl border border-slate-100 bg-[#f8f9fb] px-3.5 py-2.5 text-center font-[var(--font-body)] text-[12.5px] font-medium leading-[18px] text-[var(--color-muted)]">
                Plot 14/16 Jinja Road, Kampala escalation desk
              </p>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
