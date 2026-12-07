import { Link, useLocation } from 'react-router-dom';
import footerMailIcon from '../../assets/icons/footer-mail.svg';
import footerPhoneIcon from '../../assets/icons/footer-phone.svg';
import footerPinIcon from '../../assets/icons/footer-pin.svg';
import footerShieldIcon from '../../assets/icons/footer-shield.svg';
import footerWhatsappIcon from '../../assets/icons/footer-whatsapp.svg';
import logoDark from '../../assets/images/logo-dark.png';
import {
  CONTACT_INFO,
  FOOTER_INDUSTRIES,
  FOOTER_LEGAL_LINKS,
  FOOTER_SOLUTIONS,
} from '../../constants/navigation';

const SOLUTION_ROUTES: Record<string, string> = {
  'Autodesk Software & Licensing': '/autodesk-software',
  'Technology Solutions': '/technology-solutions',
  'Civil Construction Equipment': '/construction-infrastructure',
  'Industrial & Heavy Supplies': '/industrial-supplies',
  'Corporate Office & Event Assets': '/office-home-event',
  'Security & Surveillance Systems': '/security-communications',
};

const INDUSTRY_ROUTES: Record<string, string> = {
  'Engineering & Construction': '/engineering-construction',
  'Manufacturing & Assembly': '/manufacturing-assembly',
  'Software Licensing & Support': '/software-licensing',
};

export function Footer() {
  const { pathname } = useLocation();
  const resolveHashHref = (href: string) =>
    pathname === '/' || !href.startsWith('#') ? href : `/${href}`;

  return (
    <footer className="ab border-t-[3px] border-[#e8b94a] bg-[#0f172a] text-[#cbd5e1]">
      <div
        className="ab-mark"
        aria-hidden="true"
        style={{
          WebkitMaskImage: `url("${logoDark}")`,
          maskImage: `url("${logoDark}")`,
        }}
      />
      <div className="relative z-10 mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 pb-8 pt-10 sm:gap-10 sm:px-8 sm:pb-10 sm:pt-12 lg:gap-12 lg:pb-12 lg:pt-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
          {/* Brand Column (full-width top row on sm/md tablets, 1/4 col on desktop) */}
          <div className="flex flex-col gap-3.5 sm:col-span-2 md:col-span-3 lg:col-span-1">
            <img
              src={logoDark}
              alt="Aspirel Uganda Limited"
              width={68}
              height={96}
              loading="lazy"
              className="h-[72px] w-auto self-start object-contain sm:h-[84px]"
            />
            <p className="max-w-[460px] font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#94a3b8] sm:text-[14px] sm:leading-[22px]">
              Leading provider of enterprise technology solutions, specialized engineering
              software, and comprehensive industrial procurement in Uganda and East Africa.
            </p>
            <div className="flex items-center gap-2 pt-0.5">
              <img
                src={footerShieldIcon}
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
                className="shrink-0"
              />
              <span className="font-[var(--font-body)] text-[13px] font-medium text-[#e2e8f0]">
                Authorized Institutional Partner
              </span>
            </div>
          </div>

          {/* Solutions Column */}
          <div className="flex flex-col gap-3">
            <h3 className="font-[var(--font-heading)] text-[13.5px] font-bold uppercase tracking-[1px] text-[#e8c265] sm:text-[14px]">
              Solutions
            </h3>
            <ul className="flex flex-col gap-2">
              {FOOTER_SOLUTIONS.map((item) => {
                const route = SOLUTION_ROUTES[item];
                return (
                  <li key={item}>
                    {route ? (
                      <Link
                        to={route}
                        className="inline-block py-0.5 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#cbd5e1] transition-colors hover:text-white sm:text-[14px] sm:leading-[22px]"
                      >
                        {item}
                      </Link>
                    ) : (
                      <a
                        href={resolveHashHref('#products')}
                        className="inline-block py-0.5 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#cbd5e1] transition-colors hover:text-white sm:text-[14px] sm:leading-[22px]"
                      >
                        {item}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Industries & Company Column */}
          <div className="flex flex-col gap-3">
            <h3 className="font-[var(--font-heading)] text-[13.5px] font-bold uppercase tracking-[1px] text-[#e8c265] sm:text-[14px]">
              Industries &amp; Company
            </h3>
            <ul className="flex flex-col gap-2">
              {FOOTER_INDUSTRIES.map((item) => {
                const route = INDUSTRY_ROUTES[item];
                return (
                  <li key={item}>
                    {route ? (
                      <Link
                        to={route}
                        className="inline-block py-0.5 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)] sm:text-[14px] sm:leading-[22px]"
                      >
                        {item}
                      </Link>
                    ) : (
                      <a
                        href={resolveHashHref('#industries')}
                        className="inline-block py-0.5 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#cbd5e1] transition-colors hover:text-white sm:text-[14px] sm:leading-[22px]"
                      >
                        {item}
                      </a>
                    )}
                  </li>
                );
              })}
              <li className="pt-1">
                <Link
                  to="/partners"
                  className="inline-block py-0.5 font-[var(--font-body)] text-[13.5px] font-medium leading-[21px] text-[#e8c265] transition-colors hover:text-white sm:text-[14px] sm:leading-[22px]"
                >
                  Business Partners
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-block py-0.5 font-[var(--font-body)] text-[13.5px] font-medium leading-[21px] text-[#e8c265] transition-colors hover:text-white sm:text-[14px] sm:leading-[22px]"
                >
                  Contact &amp; Quote Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Headquarters Column (spans 2 cols neatly on sm, 1/3 on md, 1/4 on lg) */}
          <div className="flex flex-col gap-3 sm:col-span-2 md:col-span-1">
            <h3 className="font-[var(--font-heading)] text-[13.5px] font-bold uppercase tracking-[1px] text-[#e8c265] sm:text-[14px]">
              Uganda Headquarters
            </h3>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-1">
              <li className="flex items-start gap-2.5 sm:col-span-2 md:col-span-1">
                <img
                  src={footerPinIcon}
                  alt=""
                  width={12}
                  height={19}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
                <span className="min-w-0 break-words font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#cbd5e1] sm:text-[14px] sm:leading-[22px]">
                  {CONTACT_INFO.address}
                </span>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex min-w-0 items-center gap-2.5 py-0.5 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#cbd5e1] transition-colors hover:text-white sm:text-[14px] sm:leading-[22px]"
                >
                  <img
                    src={footerPhoneIcon}
                    alt=""
                    width={13.5}
                    height={13.5}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <span className="break-words">{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-0 items-center gap-2.5 py-0.5 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#cbd5e1] transition-colors hover:text-white sm:text-[14px] sm:leading-[22px]"
                >
                  <img
                    src={footerWhatsappIcon}
                    alt=""
                    width={15}
                    height={15}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <span className="break-words">{CONTACT_INFO.whatsappDisplay}</span>
                </a>
              </li>
              <li className="sm:col-span-2 md:col-span-1">
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex min-w-0 max-w-full items-center gap-2.5 py-0.5 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#cbd5e1] transition-colors hover:text-white sm:text-[14px] sm:leading-[22px]"
                >
                  <img
                    src={footerMailIcon}
                    alt=""
                    width={15}
                    height={12}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <span className="min-w-0 break-all sm:break-words">{CONTACT_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#1e293b] pt-5 md:flex-row md:items-center md:gap-4 md:pt-6">
          <p className="font-[var(--font-body)] text-[12.5px] leading-[20px] text-[#94a3b8] sm:text-[13.5px] sm:leading-[22px]">
            © 2024 Aspirel Uganda Limited · Inc. No. 96353 · TIN 1002634611
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-6">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="font-[var(--font-body)] text-[12.5px] leading-[20px] text-[#94a3b8] transition-colors hover:text-white sm:text-[13.5px] sm:leading-[22px]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
