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

export function Footer() {
  const { pathname } = useLocation();
  const resolveHashHref = (href: string) =>
    pathname === '/' || !href.startsWith('#') ? href : `/${href}`;

  return (
    <footer className="bg-[#0f172a] text-[#cbd5e1]">
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 pb-12 pt-16 sm:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <img
              src={logoDark}
              alt="Aspirel Uganda Limited"
              width={68}
              height={96}
              loading="lazy"
              className="h-[88px] w-auto self-start object-contain"
            />
            <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#94a3b8]">
              Leading provider of enterprise technology solutions, specialized engineering
              software, and comprehensive industrial procurement in Uganda and East Africa.
            </p>
            <div className="flex items-center gap-2 pt-1">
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
            <h3 className="font-[var(--font-heading)] text-[14px] font-bold uppercase tracking-[1px] text-[#e8c265]">
              Solutions
            </h3>
            <ul className="flex flex-col gap-2">
              {FOOTER_SOLUTIONS.map((item) => (
                <li key={item}>
                  {item === 'Autodesk Software & Licensing' ? (
                    <Link
                      to="/autodesk-software"
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1] transition-colors hover:text-white"
                    >
                      {item}
                    </Link>
                  ) : item === 'Technology Solutions' ? (
                    <Link
                      to="/technology-solutions"
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1] transition-colors hover:text-white"
                    >
                      {item}
                    </Link>
                  ) : item === 'Civil Construction Equipment' ? (
                    <Link
                      to="/construction-infrastructure"
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1] transition-colors hover:text-white"
                    >
                      {item}
                    </Link>
                  ) : item === 'Industrial & Heavy Supplies' ? (
                    <Link
                      to="/industrial-supplies"
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1] transition-colors hover:text-white"
                    >
                      {item}
                    </Link>
                  ) : item === 'Corporate Office & Event Assets' ? (
                    <Link
                      to="/office-home-event"
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1] transition-colors hover:text-white"
                    >
                      {item}
                    </Link>
                  ) : item === 'Security & Surveillance Systems' ? (
                    <Link
                      to="/security-communications"
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1] transition-colors hover:text-white"
                    >
                      {item}
                    </Link>
                  ) : (
                    <a
                      href={resolveHashHref('#products')}
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1] transition-colors hover:text-white"
                    >
                      {item}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Industries & Company Column */}
          <div className="flex flex-col gap-3">
            <h3 className="font-[var(--font-heading)] text-[14px] font-bold uppercase tracking-[1px] text-[#e8c265]">
              Industries &amp; Company
            </h3>
            <ul className="flex flex-col gap-2">
              {FOOTER_INDUSTRIES.map((item) => (
                <li key={item}>
                  {item === 'Engineering & Construction' ? (
                    <Link
                      to="/engineering-construction"
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
                    >
                      {item}
                    </Link>
                  ) : item === 'Software Licensing & Support' ? (
                    <Link
                      to="/software-licensing"
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1] transition-colors hover:text-white"
                    >
                      {item}
                    </Link>
                  ) : (
                    <a
                      href={resolveHashHref('#industries')}
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1] transition-colors hover:text-white"
                    >
                      {item}
                    </a>
                  )}
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/partners"
                  className="font-[var(--font-body)] text-[14px] font-medium leading-[22px] text-[#e8c265] transition-colors hover:text-white"
                >
                  Business Partners
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="font-[var(--font-body)] text-[14px] font-medium leading-[22px] text-[#e8c265] transition-colors hover:text-white"
                >
                  Contact &amp; Quote Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Headquarters Column */}
          <div className="flex flex-col gap-3">
            <h3 className="font-[var(--font-heading)] text-[14px] font-bold uppercase tracking-[1px] text-[#e8c265]">
              Uganda Headquarters
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li className="flex items-start gap-2.5">
                <img
                  src={footerPinIcon}
                  alt=""
                  width={12}
                  height={19}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
                <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1]">
                  {CONTACT_INFO.address}
                </span>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1] transition-colors hover:text-white"
                >
                  <img
                    src={footerPhoneIcon}
                    alt=""
                    width={13.5}
                    height={13.5}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1] transition-colors hover:text-white"
                >
                  <img
                    src={footerWhatsappIcon}
                    alt=""
                    width={15}
                    height={15}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <span>{CONTACT_INFO.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1] transition-colors hover:text-white"
                >
                  <img
                    src={footerMailIcon}
                    alt=""
                    width={15}
                    height={12}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#1e293b] pt-6 md:flex-row md:items-center">
          <p className="font-[var(--font-body)] text-[13.5px] leading-[22px] text-[#94a3b8]">
            © 2024 Aspirel Uganda Limited · Inc. No. 96353 · TIN 1002634611
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-[var(--font-body)] text-[13.5px] leading-[22px] text-[#94a3b8] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
