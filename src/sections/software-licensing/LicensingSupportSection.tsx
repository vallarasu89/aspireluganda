import supCheckIcon from '../../assets/icons/software-licensing/sup-check.svg';
import supClockIcon from '../../assets/icons/software-licensing/sup-clock.svg';
import supEmailIcon from '../../assets/icons/software-licensing/sup-email.svg';
import supHeadsetIcon from '../../assets/icons/software-licensing/sup-headset.svg';
import supPhoneIcon from '../../assets/icons/software-licensing/sup-phone.svg';
import supTeamIcon from '../../assets/icons/software-licensing/sup-team.svg';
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
          <FadeInView className="flex flex-col justify-between gap-8 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-[4px] bg-[var(--color-surface-tint)]">
                  <img src={supToolsIcon} alt="" width={18} height={18} aria-hidden="true" />
                </div>
                <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                  What we support
                </h3>
              </div>

              <ul className="flex flex-col gap-2.5">
                {SUPPORT_SCOPE_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <img
                      src={supCheckIcon}
                      alt=""
                      width={15}
                      height={17}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0"
                    />
                    <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-body)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-2 rounded-[4px] bg-[var(--color-on-dark)] p-2.5">
              <img src={supClockIcon} alt="" width={14} height={14} aria-hidden="true" />
              <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                Average initial response under 45 minutes
              </span>
            </div>
          </FadeInView>

          {/* Card 2: How to reach us */}
          <FadeInView
            delay={0.06}
            className="flex flex-col justify-between gap-6 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-[4px] bg-[var(--color-surface-tint)]">
                  <img src={supHeadsetIcon} alt="" width={22} height={16.5} aria-hidden="true" />
                </div>
                <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                  How to reach us
                </h3>
              </div>

              <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                Direct channels reserved for our enterprise, institutional, and SME software
                licensees across Uganda:
              </p>

              <div className="flex flex-col gap-2">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-2.5 rounded-[4px] bg-[var(--color-on-dark)] p-2.5 transition-colors hover:bg-[var(--color-surface-tint)]"
                >
                  <img src={supPhoneIcon} alt="" width={15} height={15} aria-hidden="true" />
                  <div>
                    <p className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                      Telephone Helpdesk
                    </p>
                    <p className="font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] text-[var(--color-ink-dark)]">
                      {CONTACT_INFO.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-[4px] bg-[var(--color-on-dark)] p-2.5 transition-colors hover:bg-[var(--color-surface-tint)]"
                >
                  <img
                    src={supWhatsappBadgeIcon}
                    alt=""
                    width={17}
                    height={17}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                      Rapid WhatsApp Escalation
                    </p>
                    <p className="font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] text-[var(--color-ink-dark)]">
                      +256 782 726 275
                    </p>
                  </div>
                </a>

                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-center gap-2.5 rounded-[4px] bg-[var(--color-on-dark)] p-2.5 transition-colors hover:bg-[var(--color-surface-tint)]"
                >
                  <img src={supEmailIcon} alt="" width={17} height={14} aria-hidden="true" />
                  <div>
                    <p className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                      Direct Email Ticket
                    </p>
                    <p className="font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] text-[var(--color-ink-dark)]">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[48px] flex-1 items-center justify-center gap-1.5 rounded-[8px] bg-[var(--color-whatsapp)] px-4 font-[var(--font-heading)] text-[14px] font-normal leading-[20px] tracking-[0.28px] text-[var(--color-white)] transition-colors hover:bg-[var(--color-whatsapp-hover)]"
              >
                <img src={supWhatsappWhiteIcon} alt="" width={15} height={15} aria-hidden="true" />
                <span>WhatsApp support</span>
              </a>
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex h-[48px] items-center justify-center rounded-[8px] bg-[var(--color-surface-tint)] px-4 font-[var(--font-heading)] text-[14px] font-normal leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-colors hover:bg-[var(--color-border)]"
              >
                Email support
              </a>
            </div>
          </FadeInView>

          {/* Card 3: Your support team */}
          <FadeInView
            delay={0.12}
            className="flex flex-col justify-between gap-8 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-[4px] bg-[var(--color-surface-tint)]">
                  <img src={supTeamIcon} alt="" width={22} height={11} aria-hidden="true" />
                </div>
                <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                  Your support team
                </h3>
              </div>

              <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                Experienced professionals committed to ensuring seamless software continuity:
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                {SUPPORT_TEAM_MEMBERS.map((member) => (
                  <div
                    key={member.id}
                    className="flex flex-col items-center rounded-[8px] bg-[var(--color-on-dark)] p-3 text-center"
                  >
                    <div className="mb-2 size-20 overflow-hidden rounded-[12px] shadow-[var(--shadow-xs)]">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        width={80}
                        height={80}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="font-[var(--font-body)] text-[14px] font-bold leading-[20px] tracking-[0.28px] text-[var(--color-ink-dark)]">
                      {member.name}
                    </p>
                    <p className="font-[var(--font-body)] text-[14px] font-medium leading-[22px] text-[var(--color-primary)]">
                      {member.role}
                    </p>
                    <p className="mt-1 font-[var(--font-body)] text-[11px] leading-[16.5px] text-[var(--color-muted)]">
                      {member.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="pt-2 text-center font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
              Plot 14/16 Jinja Road, Kampala escalation desk
            </p>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
