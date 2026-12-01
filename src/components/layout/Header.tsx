import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import headerBadgeIcon from '../../assets/icons/header-badge.svg';
import mailWhiteIcon from '../../assets/icons/mail-white.svg';
import phoneWhiteIcon from '../../assets/icons/phone-white.svg';
import searchIcon from '../../assets/icons/search.svg';
import whatsappWhiteIcon from '../../assets/icons/whatsapp-white.svg';
import logoLight from '../../assets/images/logo-light.png';
import { PRODUCT_LINES } from '../../constants/homeData';
import { CONTACT_INFO, HEADER_NAV_LINKS } from '../../constants/navigation';
import { Button } from '../ui/Button';

const PRODUCT_ROUTES = [
  '/autodesk-software',
  '/technology-solutions',
  '/construction-infrastructure',
  '/industrial-supplies',
  '/office-home-event',
  '/security-communications',
];

const SERVICE_ROUTES = [
  '/corporate-procurement',
  '/software-licensing',
];

export function Header() {
  const { pathname, hash } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const resolveHashHref = (href: string) =>
    pathname === '/' || !href.startsWith('#') ? href : `/${href}`;

  const isNavLinkActive = (href: string) => {
    if (href.startsWith('/')) {
      return pathname === href;
    }
    if (href === '#products' && PRODUCT_ROUTES.includes(pathname)) {
      return true;
    }
    if (href === '#services' && SERVICE_ROUTES.includes(pathname)) {
      return true;
    }
    return hash === href;
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredProducts = PRODUCT_LINES.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="sticky top-0 z-50 w-full shadow-[var(--shadow-header)]">
      {/* Top Utility Bar */}
      <div className="bg-[var(--color-primary)] text-[var(--color-white)]">
        <div className="mx-auto flex min-h-[36px] max-w-[var(--container-width)] flex-wrap items-center justify-between gap-2 px-3 py-1 sm:min-h-[40px] sm:px-8 sm:py-1.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 sm:gap-x-6 sm:gap-y-1">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-1 font-[var(--font-body)] text-[11.5px] leading-[20px] whitespace-nowrap text-[var(--color-white)] transition-opacity hover:opacity-85 sm:gap-1.5 sm:text-[14px] sm:leading-[22px]"
            >
              <img
                src={phoneWhiteIcon}
                alt=""
                width={12}
                height={12}
                aria-hidden="true"
                className="shrink-0"
              />
              <span>{CONTACT_INFO.phone}</span>
            </a>

            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-[var(--font-body)] text-[11.5px] leading-[20px] whitespace-nowrap text-[var(--color-white)] transition-opacity hover:opacity-85 sm:gap-1.5 sm:text-[14px] sm:leading-[22px]"
            >
              <img
                src={whatsappWhiteIcon}
                alt=""
                width={13.33}
                height={13.33}
                aria-hidden="true"
                className="shrink-0"
              />
              <span>{CONTACT_INFO.whatsappDisplay}</span>
            </a>

            <a
              href={CONTACT_INFO.emailHref}
              className="hidden items-center gap-1.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-white)] transition-opacity hover:opacity-85 md:inline-flex"
            >
              <img
                src={mailWhiteIcon}
                alt=""
                width={13.33}
                height={10.67}
                aria-hidden="true"
                className="shrink-0"
              />
              <span>{CONTACT_INFO.email}</span>
            </a>
          </div>

          <p className="hidden font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-on-dark)] lg:block">
            {CONTACT_INFO.topBarTagline}
          </p>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="relative bg-[var(--color-surface)]">
        <div className="mx-auto flex h-[64px] max-w-[var(--container-width)] items-center justify-between px-4 sm:h-[80px] sm:px-8">
          <Link
            to="/"
            aria-label="Aspirel Uganda Limited Home"
            className="flex shrink-0 items-center"
          >
            <img
              src={logoLight}
              alt="Aspirel Uganda Limited"
              width={60.5}
              height={80}
              className="h-[56px] w-auto object-contain sm:h-[80px] sm:w-[60.5px]"
            />
          </Link>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
            {HEADER_NAV_LINKS.map((link) => {
              const active = isNavLinkActive(link.href);
              const linkClasses = `font-[var(--font-body)] text-[14px] leading-[20px] tracking-[0.28px] transition-colors ${active
                ? 'font-semibold text-[var(--color-primary)]'
                : 'font-medium text-[var(--color-body)] hover:text-[var(--color-primary)]'
                }`;

              return link.href.startsWith('/') ? (
                <Link
                  key={link.label}
                  to={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={linkClasses}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={resolveHashHref(link.href)}
                  aria-current={active ? 'true' : undefined}
                  className={linkClasses}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setSearchOpen((prev) => !prev);
              }}
              aria-label="Search Product Catalog"
              aria-expanded={searchOpen}
              className="inline-flex size-[40px] items-center justify-center rounded-[12px] transition-colors hover:bg-[var(--color-surface-tint)] cursor-pointer"
            >
              <img src={searchIcon} alt="" width={16.5} height={16.5} aria-hidden="true" />
            </button>

            <div className="hidden lg:block">
              <Button
                href={pathname === '/contact' ? '#quotation-form-section' : '/contact#quotation-form-section'}
                variant="accent"
                className="!px-6 shadow-[var(--shadow-cta)]"
              >
                Request a Quote
              </Button>
            </div>

            <a
              href={resolveHashHref('#who-we-are')}
              aria-label="Enterprise Compliance Overview"
              className="hidden size-[32px] items-center justify-center rounded-[12px] bg-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary-hover)] lg:inline-flex"
            >
              <img
                src={headerBadgeIcon}
                alt=""
                width={12}
                height={12}
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setMobileMenuOpen((prev) => !prev);
              }}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              className="inline-flex size-[40px] items-center justify-center rounded-[8px] text-[var(--color-primary)] hover:bg-[var(--color-surface-tint)] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Catalog Quick Search Dropdown */}
        <AnimatePresence>
          {searchOpen ? (
            <motion.div
              key="catalog-search-dropdown"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="absolute left-0 right-0 top-full z-50 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 shadow-[var(--shadow-lg)] sm:px-8"
            >
              <div className="mx-auto max-w-[var(--container-width)]">
                <div className="flex items-center gap-3">
                  <label htmlFor="catalog-search-input" className="sr-only">
                    Search product lines
                  </label>
                  <input
                    id="catalog-search-input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search product lines (e.g. Autodesk, PPE, Servers, Survey)..."
                    autoFocus
                    className="h-[44px] w-full rounded-[6px] bg-[var(--color-surface-alt)] px-4 font-[var(--font-body)] text-[14px] text-[var(--color-body)] placeholder:text-[var(--color-placeholder)]"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="rounded-[6px] px-3 py-2 font-[var(--font-body)] text-[13px] font-semibold text-[var(--color-primary)] hover:bg-[var(--color-surface-tint)] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
                {searchQuery.trim().length > 0 ? (
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredProducts.length > 0 ? (
                      filteredProducts.map((product) => (
                        <li key={product.id}>
                          {product.href.startsWith('/') ? (
                            <Link
                              to={product.href}
                              onClick={() => setSearchOpen(false)}
                              className="block rounded-[6px] border border-[var(--color-border)] p-3 transition-colors hover:bg-[var(--color-surface-alt)]"
                            >
                              <p className="font-[var(--font-heading)] text-[14px] font-semibold text-[var(--color-heading)]">
                                {product.title}
                              </p>
                              <p className="mt-0.5 line-clamp-1 font-[var(--font-body)] text-[12px] text-[var(--color-muted)]">
                                {product.description}
                              </p>
                            </Link>
                          ) : (
                            <a
                              href={resolveHashHref('#products')}
                              onClick={() => setSearchOpen(false)}
                              className="block rounded-[6px] border border-[var(--color-border)] p-3 transition-colors hover:bg-[var(--color-surface-alt)]"
                            >
                              <p className="font-[var(--font-heading)] text-[14px] font-semibold text-[var(--color-heading)]">
                                {product.title}
                              </p>
                              <p className="mt-0.5 line-clamp-1 font-[var(--font-body)] text-[12px] text-[var(--color-muted)]">
                                {product.description}
                              </p>
                            </a>
                          )}
                        </li>
                      ))
                    ) : (
                      <li className="py-2 font-[var(--font-body)] text-[13px] text-[var(--color-muted)]">
                        No matching product lines found. Use Express Requisition below for custom
                        BOQ sourcing.
                      </li>
                    )}
                  </ul>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen ? (
            <motion.nav
              key="mobile-nav-drawer"
              id="mobile-nav-menu"
              aria-label="Mobile Navigation"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="absolute left-0 right-0 top-full z-50 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 shadow-[var(--shadow-lg)] sm:px-8 lg:hidden"
            >
              <ul className="flex flex-col gap-3">
                {HEADER_NAV_LINKS.map((link) => {
                  const active = isNavLinkActive(link.href);
                  const mobileClasses = `block rounded-[6px] px-3 py-2 font-[var(--font-body)] text-[15px] transition-colors ${active
                    ? 'bg-[var(--color-surface-tint-soft)] font-semibold text-[var(--color-primary)]'
                    : 'font-medium text-[var(--color-body)] hover:bg-[var(--color-surface-alt)] hover:text-[var(--color-primary)]'
                    }`;

                  return (
                    <li key={link.label}>
                      {link.href.startsWith('/') ? (
                        <Link
                          to={link.href}
                          aria-current={active ? 'page' : undefined}
                          onClick={() => setMobileMenuOpen(false)}
                          className={mobileClasses}
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={resolveHashHref(link.href)}
                          aria-current={active ? 'true' : undefined}
                          onClick={() => setMobileMenuOpen(false)}
                          className={mobileClasses}
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  );
                })}
                <li className="pt-2">
                  <Button
                    href={pathname === '/contact' ? '#quotation-form-section' : '/contact#quotation-form-section'}
                    variant="accent"
                    className="w-full"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Request a Quote
                  </Button>
                </li>
              </ul>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
