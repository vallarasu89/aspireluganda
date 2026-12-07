import { Award, Building2, FileSpreadsheet, ShieldCheck } from 'lucide-react';
import docCheckIcon from '../../assets/icons/procurement/doc-check.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PROCUREMENT_DOC_ITEMS } from '../../constants/procurementData';

const DOC_ICONS = [FileSpreadsheet, Award, Building2, ShieldCheck];

export function DocumentationBuyersSection() {
  return (
    <section
      id="documentation"
      aria-labelledby="documentation-heading"
      className="scroll-mt-36 bg-[var(--color-background)] py-6 lg:py-8"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[768px] flex-col items-center gap-2 text-center">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
            INSTITUTIONAL COMPLIANCE
          </p>
          <h2
            id="documentation-heading"
            className="font-[var(--font-heading)] text-[28px] font-semibold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Documentation for Public &amp; Donor-Funded Buyers
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            We understand that institutional procurement decisions stand or fall on transparent
            audit documentation. Every quotation and delivery packet includes comprehensive
            governance packages.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PROCUREMENT_DOC_ITEMS.map((doc, idx) => {
            const Icon = DOC_ICONS[idx % DOC_ICONS.length];
            return (
              <FadeInView
                key={doc.id}
                delay={idx * 0.05}
                className="group flex flex-col justify-between gap-4 rounded-r-2xl rounded-l-md border border-slate-200 border-l-4 border-l-[#112587] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-l-[#e8c265] hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#eef1fb] text-[#112587] transition-colors group-hover:bg-[#112587] group-hover:text-white">
                    <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-ink-dark)] transition-colors group-hover:text-[#112587]">
                        {doc.title}
                      </h3>
                      <span className="font-[var(--font-heading)] text-[12px] font-bold tracking-[0.8px] text-slate-400">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-1.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                      {doc.description}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2 pl-0 sm:pl-15">
                  {doc.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-[#f8f9fb] px-3 py-1.5"
                    >
                      <img
                        src={docCheckIcon}
                        alt=""
                        width={10.87}
                        height={8.02}
                        aria-hidden="true"
                        className="shrink-0"
                      />
                      <span className="font-[var(--font-body)] text-[12px] font-medium leading-[16px] text-[var(--color-body)]">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
