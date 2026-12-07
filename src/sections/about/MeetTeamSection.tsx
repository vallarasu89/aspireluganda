import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { UserRound } from 'lucide-react';
import { useState } from 'react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { TEAM_DEPARTMENTS } from '../../constants/aboutData';

export function MeetTeamSection() {
  const [activeDept, setActiveDept] = useState<string>('all');
  const prefersReducedMotion = useReducedMotion();

  const executiveDept = TEAM_DEPARTMENTS.find((dept) => dept.isExecutive);
  const operationalDepts = TEAM_DEPARTMENTS.filter((dept) => !dept.isExecutive);

  const visibleOperationalDepts =
    activeDept === 'all'
      ? operationalDepts
      : operationalDepts.filter((dept) => dept.id === activeDept);

  const showExecutive = activeDept === 'all' || activeDept === executiveDept?.id;

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="border-b border-[#e5e7eb] bg-white/85 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        {/* Section Header + Clean Underline Department Tabs */}
        <FadeInView
          y={34}
          duration={0.68}
          className="flex flex-col justify-between gap-6 border-b border-[#e5e7eb] pb-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-[600px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                HUMAN CAPITAL
              </p>
            </div>
            <h2
              id="team-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[34px] lg:text-[38px]"
            >
              Meet the Aspirel Team
            </h2>
            <p className="mt-2.5 font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#4b5563]">
              An experienced, multidisciplinary team of engineers, commercial negotiators, and
              certified software educators stationed permanently in Kampala.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter team by department"
            className="flex flex-wrap gap-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeDept === 'all'}
              onClick={() => setActiveDept('all')}
              className={`relative cursor-pointer pb-2.5 font-[var(--font-heading)] text-[13.5px] font-semibold transition-colors ${
                activeDept === 'all'
                  ? 'text-[#112587]'
                  : 'text-[#64748b] hover:text-[#161b2a]'
              }`}
            >
              All Departments
              {activeDept === 'all' && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#112587]"
                />
              )}
            </button>
            {TEAM_DEPARTMENTS.map((dept) => (
              <button
                key={dept.id}
                type="button"
                role="tab"
                aria-selected={activeDept === dept.id}
                onClick={() => setActiveDept(dept.id)}
                className={`relative cursor-pointer pb-2.5 font-[var(--font-heading)] text-[13.5px] font-semibold transition-colors ${
                  activeDept === dept.id
                    ? 'text-[#112587]'
                    : 'text-[#64748b] hover:text-[#161b2a]'
                }`}
              >
                {dept.title}
                {activeDept === dept.id && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#112587]"
                  />
                )}
              </button>
            ))}
          </div>
        </FadeInView>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeDept}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="flex w-full flex-col gap-14"
          >
            {/* Executive Leadership: Contrasting 2-Column Editorial Split with Portraits */}
            {showExecutive && executiveDept && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={executiveDept.badgeIcon}
                      alt=""
                      width={executiveDept.badgeIconWidth}
                      height={executiveDept.badgeIconHeight}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                    <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.2px] text-[#112587]">
                      01 / LEADERSHIP
                    </span>
                  </div>
                  <h3 className="mt-2 font-[var(--font-heading)] text-[22px] font-bold text-[#161b2a]">
                    {executiveDept.title}
                  </h3>
                  <p className="mt-2 font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                    Directing institutional partnerships, regulatory compliance, and long-term
                    service delivery across Uganda.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
                  {executiveDept.members.map((member, index) => {
                    const isDark = index === 0;
                    return (
                      <motion.article
                        key={member.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 36, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.15 }}
                        whileHover={prefersReducedMotion ? undefined : { y: -7, scale: 1.015 }}
                        transition={{
                          duration: 0.62,
                          delay: index * 0.1,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`flex flex-col justify-between rounded-[12px] p-6 transition-shadow duration-300 hover:shadow-[0_20px_38px_-16px_rgba(15,23,42,0.22)] ${
                          isDark
                            ? 'border-l-4 border-l-[#e8c265] bg-[#0f172a] text-white'
                            : 'border border-[#e5e7eb] border-l-4 border-l-[#112587] bg-[#f8f9fb] text-[#161b2a]'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            aria-hidden="true"
                            className={`flex size-14 shrink-0 items-center justify-center rounded-[12px] ${
                              isDark
                                ? 'bg-[#e8c265]/15 text-[#e8c265] ring-1 ring-[#e8c265]/30'
                                : 'bg-[#112587]/8 text-[#112587] ring-1 ring-[#112587]/15'
                            }`}
                          >
                            <UserRound size={26} strokeWidth={1.8} />
                          </div>
                          <div className="min-w-0">
                            <p
                              className={`font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.3px] ${
                                isDark ? 'text-[#e8c265]' : 'text-[#112587]'
                              }`}
                            >
                              {member.role}
                            </p>
                            <h4
                              className={`mt-1.5 font-[var(--font-heading)] text-[20px] font-bold leading-snug tracking-[-0.01em] ${
                                isDark ? 'text-white' : 'text-[#161b2a]'
                              }`}
                            >
                              {member.name}
                            </h4>
                          </div>
                        </div>

                        <p
                          className={`mt-4 font-[var(--font-body)] text-[14.5px] leading-[23px] ${
                            isDark ? 'text-white/80' : 'text-[#4b5563]'
                          }`}
                        >
                          {member.bio}
                        </p>

                        <div
                          className={`mt-5 border-t pt-3 font-[var(--font-body)] text-[12px] font-medium ${
                            isDark
                              ? 'border-white/10 text-white/55'
                              : 'border-[#e5e7eb] text-[#64748b]'
                          }`}
                        >
                          Kampala Headquarters
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Operational & Technical Departments: Clean Editorial Roster with Individual Portraits */}
            {visibleOperationalDepts.map((dept, deptIdx) => {
              const sectionNumber = String(deptIdx + (showExecutive ? 2 : 1)).padStart(2, '0');
              return (
                <div
                  key={dept.id}
                  className="grid grid-cols-1 gap-6 border-t border-[#e5e7eb] pt-10 lg:grid-cols-12 lg:items-start"
                >
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={dept.badgeIcon}
                        alt=""
                        width={dept.badgeIconWidth}
                        height={dept.badgeIconHeight}
                        aria-hidden="true"
                        className="shrink-0"
                      />
                      <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.2px] text-[#112587]">
                        {sectionNumber} / {dept.members.length} MEMBERS
                      </span>
                    </div>
                    <h3 className="mt-2 font-[var(--font-heading)] text-[22px] font-bold text-[#161b2a]">
                      {dept.title}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 border-t border-[#e5e7eb] sm:grid-cols-2 lg:col-span-8">
                    {dept.members.map((member, memberIdx) => (
                      <motion.article
                        key={member.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.12 }}
                        whileHover={prefersReducedMotion ? undefined : { x: 4, y: -3 }}
                        transition={{
                          duration: 0.55,
                          delay: memberIdx * 0.06,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`group flex items-start gap-4 border-b border-[#e5e7eb] p-5 transition-colors hover:bg-[#f8f9fb] ${
                          memberIdx % 2 === 0 ? 'sm:border-r sm:border-[#e5e7eb]' : ''
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 text-[#112587] transition-colors duration-300 group-hover:bg-[#112587] group-hover:text-white"
                        >
                          <UserRound size={20} strokeWidth={1.9} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <h4 className="font-[var(--font-heading)] text-[16.5px] font-bold text-[#161b2a] transition-colors group-hover:text-[#112587]">
                              {member.name}
                            </h4>
                            <span className="font-[var(--font-body)] text-[11px] font-semibold tabular-nums text-[#94a3b8]">
                              {String(memberIdx + 1).padStart(2, '0')}
                            </span>
                          </div>
                          <p className="mt-0.5 font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[0.8px] text-[#112587]">
                            {member.role}
                          </p>
                          <p className="mt-2 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#4b5563]">
                            {member.bio}
                          </p>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
