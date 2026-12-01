import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: ReactNode;
  className?: string;
  listClassName?: string;
  linkClassName?: string;
  currentClassName?: string;
}

export function Breadcrumb({
  items,
  separator = (
    <span aria-hidden="true" className="text-[#a2aefd]">
      ›
    </span>
  ),
  className = 'mb-6',
  listClassName = 'flex flex-wrap items-center gap-1.5 font-[var(--font-body)] text-[14px] leading-[22px]',
  linkClassName = 'text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]',
  currentClassName = 'font-medium text-[var(--color-accent-light)]',
}: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={listClassName}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <Fragment key={item.label}>
              {idx > 0 && (
                <li aria-hidden="true" className="flex items-center">
                  {separator}
                </li>
              )}
              {isLast || !item.to ? (
                <li aria-current="page" className={currentClassName}>
                  {item.label}
                </li>
              ) : (
                <li>
                  <Link to={item.to} className={linkClassName}>
                    {item.label}
                  </Link>
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
