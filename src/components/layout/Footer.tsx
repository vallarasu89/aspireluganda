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
    <footer className="bg-[var(--color-primary)] text-[var(--color-on-dark)]">
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-14 px-4 pb-14 pt-24 sm:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Brand Column */}
          <div className="flex flex-col gap-4 pb-2">
            <img
              src={logoDark}
              alt="Aspirel Uganda Limited"
              width={73}
              height={104}
              loading="lazy"
              className="h-[104px] w-[73px] object-contain"
            />
            <p className="font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-on-dark)]">
              Leading provider of enterprise technology solutions, specialized engineering
              software, and comprehensive industrial procurement in Uganda and East Africa.
            </p>
            <div className="flex items-center gap-2">
              <img
                src={footerShieldIcon}
                alt=""
                width={18.33}
                height={17.5}
                aria-hidden="true"
                className="shrink-0"
              />
              <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
                Authorized Institutional Partner
              </span>
            </div>
          </div>

          {/* Solutions Column */}
          <div className="flex flex-col gap-2">
            <h3 className="pb-1 font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-accent-light)]">
              Solutions
            </h3>
            <ul className="flex flex-col gap-1">
              {FOOTER_SOLUTIONS.map((item) => (
                <li key={item}>
                  {item === 'Autodesk Software & Licensing' ? (
                    <Link
                      to="/autodesk-software"
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
                    >
                      {item}
                    </Link>
                  ) : item === 'Technology Solutions' ? (
                    <Link
                      to="/technology-solutions"
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
                    >
                      {item}
                    </Link>
                  ) : item === 'Civil Construction Equipment' ? (
                    <Link
                      to="/construction-infrastructure"
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
                    >
                      {item}
                    </Link>
                  ) : item === 'Industrial & Heavy Supplies' ? (
                    <Link
                      to="/industrial-supplies"
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
                    >
                      {item}
                    </Link>
                  ) : item === 'Corporate Office & Event Assets' ? (
                    <Link
                      to="/office-home-event"
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
                    >
                      {item}
                    </Link>
                  ) : item === 'Security & Surveillance Systems' ? (
                    <Link
                      to="/security-communications"
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
                    >
                      {item}
                    </Link>
                  ) : (
                    <a
                      href={resolveHashHref('#products')}
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
                    >
                      {item}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Industries Column */}
          <div className="flex flex-col gap-2">
            <h3 className="pb-1 font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-accent-light)]">
              Industries Served
            </h3>
            <ul className="flex flex-col gap-1">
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
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
                    >
                      {item}
                    </Link>
                  ) : (
                    <a
                      href={resolveHashHref('#industries')}
                      className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
                    >
                      {item}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Headquarters Column */}
          <div className="flex flex-col gap-2">
            <h3 className="pb-1 font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-accent-light)]">
              Uganda Headquarters
            </h3>
            <ul className="flex flex-col gap-1.5">
              <li className="flex items-start gap-2">
                <img
                  src={footerPinIcon}
                  alt=""
                  width={12}
                  height={19}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
                <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
                  {CONTACT_INFO.address}
                </span>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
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
                  className="inline-flex items-center gap-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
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
                  className="inline-flex items-center gap-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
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
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--color-border-dark)] pt-[25px] md:flex-row md:items-center">
          <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
            © 2024 Aspirel Uganda Limited · Inc. No. 96353 · TIN 1002634611
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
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
