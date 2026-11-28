import teamExecAvatarIcon from '../../assets/icons/about/team-exec-avatar.svg';
import teamMemberAvatarIcon from '../../assets/icons/about/team-member-avatar.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { TEAM_DEPARTMENTS } from '../../constants/aboutData';

export function MeetTeamSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col items-center gap-8 px-4 sm:px-8">
        <FadeInView className="flex max-w-[768px] flex-col items-center text-center">
          <p className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
            HUMAN CAPITAL
          </p>
          <h2
            id="team-heading"
            className="pt-1 font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Meet the Aspirel Team
          </h2>
          <p className="pt-1 font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)]">
            An experienced, multidisciplinary team of engineers, commercial negotiators, and
            certified software educators stationed permanently in Kampala.
          </p>
        </FadeInView>

        <div className="flex w-full flex-col gap-10 pt-6">
          {TEAM_DEPARTMENTS.map((dept) => {
            const avatarSrc = dept.isExecutive ? teamExecAvatarIcon : teamMemberAvatarIcon;
            const avatarBoxSize = dept.isExecutive ? 'size-[96px]' : 'size-[80px]';
            const avatarIconSize = dept.isExecutive ? 'size-[32px]' : 'size-[26.67px]';
            const gridCols = dept.isExecutive
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              : dept.members.length === 5
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

            return (
              <div key={dept.id} className="flex flex-col gap-4">
                <div className="flex items-center gap-2 border-b border-[rgba(17,37,135,0.1)] pb-1.5">
                  <img
                    src={dept.badgeIcon}
                    alt=""
                    width={dept.badgeIconWidth}
                    height={dept.badgeIconHeight}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <h3 className="font-[var(--font-heading)] text-[20px] font-bold leading-[28px] text-[var(--color-primary)] sm:text-[22px] sm:leading-[30px]">
                    {dept.title}
                  </h3>
                </div>

                <div className={`grid gap-6 ${gridCols}`}>
                  {dept.members.map((member, index) => (
                    <FadeInView key={member.id} delay={index * 0.04} className="flex">
                      <article className="flex w-full flex-col items-center rounded-[8px] bg-[var(--color-surface)] p-4 text-center shadow-[var(--shadow-xs)] transition-shadow duration-200 hover:shadow-[var(--shadow-md)]">
                        <div
                          className={`mb-4 flex items-center justify-center rounded-[12px] bg-[var(--color-on-dark)] ${avatarBoxSize}`}
                        >
                          <img
                            src={avatarSrc}
                            alt=""
                            aria-hidden="true"
                            className={avatarIconSize}
                          />
                        </div>

                        <h4 className="font-[var(--font-body)] text-[16px] font-bold leading-[24px] tracking-[0.16px] text-[var(--color-ink-dark)]">
                          {member.name}
                        </h4>
                        <p className="font-[var(--font-body)] text-[14px] font-medium leading-[22px] text-[var(--color-eyebrow)]">
                          {member.role}
                        </p>
                        <p className="pt-1 font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                          {member.bio}
                        </p>
                      </article>
                    </FadeInView>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
