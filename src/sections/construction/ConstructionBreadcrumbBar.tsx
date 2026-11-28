import { Link } from 'react-router-dom';
import breadcrumbChevronIcon from '../../assets/icons/construction/breadcrumb-chevron.svg';

export function ConstructionBreadcrumbBar() {
  return (
    <div className="bg-[var(--color-surface-tint-soft)] px-4 py-2 sm:px-8">
      <div className="mx-auto flex max-w-[var(--container-width)] flex-wrap items-center justify-between gap-2">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 font-[var(--font-body)] text-[14px] leading-[22px]">
            <li>
              <Link
                to="/"
                className="text-[var(--color-muted)] transition-colors hover:text-[var(--color-primary)]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="flex items-center">
              <img
                src={breadcrumbChevronIcon}
                alt=""
                width={4.32}
                height={7}
                className="shrink-0"
              />
            </li>
            <li>
              <Link
                to="/#products"
                className="text-[var(--color-muted)] transition-colors hover:text-[var(--color-primary)]"
              >
                Products
              </Link>
            </li>
            <li aria-hidden="true" className="flex items-center">
              <img
                src={breadcrumbChevronIcon}
                alt=""
                width={4.32}
                height={7}
                className="shrink-0"
              />
            </li>
            <li aria-current="page" className="font-semibold text-[var(--color-primary)]">
              Construction &amp; Infrastructure Supplies
            </li>
          </ol>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-[12px] bg-[var(--color-status-green)]" aria-hidden="true" />
            <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
              UNRA Compliant Specifications
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-[12px] bg-[var(--color-primary)]" aria-hidden="true" />
            <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
              Multi-Item BOQ Consolidation
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
