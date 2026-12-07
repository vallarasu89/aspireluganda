import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logoDark from '../../assets/images/logo-dark.png';
import logoLight from '../../assets/images/logo-light.png';
import { PRODUCT_LINES } from '../../constants/homeData';
import { MEGA_MENUS, type MegaMenuKey } from '../../constants/megaMenuData';
import { CONTACT_INFO } from '../../constants/navigation';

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
  '/request-quote',
  '/training',
  '/custom-software-development',
  '/logistics-services',
];

export interface HeaderProps {
  overlayHero?: boolean;
}

export function Header({ overlayHero = false }: HeaderProps = {}) {
  const { pathname, hash } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MegaMenuKey | null>('products');
  const [openMegaMenu, setOpenMegaMenu] = useState<MegaMenuKey | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  const isHome = pathname === '/';
  const hasTransparentHero =
    isHome ||
    overlayHero ||
    pathname === '/about' ||
    pathname === '/construction-infrastructure' ||
    pathname === '/engineering-construction' ||
    pathname === '/industries/engineering-construction' ||
    pathname === '/manufacturing-assembly' ||
    pathname === '/industries/manufacturing-assembly' ||
    pathname === '/industrial-supplies' ||
    pathname === '/corporate-ngo' ||
    pathname === '/industries/corporate-ngo' ||
    pathname === '/government-public-sector' ||
    pathname === '/industries/government-public-sector' ||
    pathname === '/oil-gas-energy' ||
    pathname === '/industries/oil-gas-energy' ||
    pathname === '/clients' ||
    pathname === '/about/clients' ||
    pathname === '/legal' ||
    pathname === '/privacy-policy' ||
    pathname === '/cookie-policy' ||
    pathname === '/terms-of-use' ||
    pathname === '/office-home-event';
  const isTransparent = hasTransparentHero && !isScrolled && !searchOpen && !mobileMenuOpen;

  const activeMegaConfig = MEGA_MENUS.find((m) => m.key === openMegaMenu) ?? null;

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const scheduleCloseMegaMenu = () => {
    clearCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMegaMenu(null);
    }, 140);
  };

  const resolveHref = (href: string) => {
    if (href.startsWith('/#')) {
      return pathname === '/' ? href.slice(1) : href;
    }
    return href;
  };

  const isMenuActive = (key: MegaMenuKey) => {
    if (key === 'products') return PRODUCT_ROUTES.includes(pathname) || hash === '#products';
    if (key === 'services') return SERVICE_ROUTES.includes(pathname) || hash === '#services';
    if (key === 'industries') return hash === '#industries';
    return false;
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
        setOpenMegaMenu(null);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMegaMenu(null);
        setSearchOpen(false);
      }
    };
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      setIsScrolled(scrollTop > 10);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      clearCloseTimer();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const filteredProducts = PRODUCT_LINES.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <header
      ref={headerRef}
      onBlur={(e) => {
        if (!headerRef.current?.contains(e.relatedTarget as Node)) {
          setOpenMegaMenu(null);
        }
      }}
      className={`${
        hasTransparentHero ? 'fixed left-0 right-0 top-0' : 'sticky top-0'
      } z-50 w-full transition-all duration-200 ${
        isTransparent ? 'bg-transparent' : 'shadow-[var(--shadow-header)]'
      }`}
    >
      {/* Top Utility Bar (Hides on scroll) */}
      <div
        className={`overflow-hidden transition-all duration-200 ${
          isScrolled
            ? 'max-h-0 border-b-0 opacity-0'
            : isTransparent
              ? 'max-h-16 border-b border-white/15 bg-transparent text-white/90 opacity-100'
              : 'max-h-16 border-b border-[#e5e7eb] bg-[#f8f9fb] text-[#4b5563] opacity-100'
        }`}
      >
        <div className="mx-auto flex min-h-[36px] max-w-[var(--container-width)] flex-wrap items-center justify-between gap-2 px-3 py-1 sm:px-8 sm:py-1.5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-0.5 sm:gap-x-6">
            <a
              href={CONTACT_INFO.phoneHref}
              className={`inline-flex items-center gap-1.5 font-[var(--font-body)] text-[11.5px] font-medium leading-[20px] whitespace-nowrap transition-colors sm:text-[12.5px] ${
                isTransparent ? 'text-white/90 hover:text-[#e8c265]' : 'text-[#374151] hover:text-[#112587]'
              }`}
            >
              <Phone
                size={12}
                aria-hidden="true"
                className={`shrink-0 ${isTransparent ? 'text-[#e8c265]' : 'text-[#112587]'}`}
              />
              <span>{CONTACT_INFO.phone}</span>
            </a>

            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 font-[var(--font-body)] text-[11.5px] font-medium leading-[20px] whitespace-nowrap transition-colors sm:text-[12.5px] ${
                isTransparent ? 'text-white/90 hover:text-[#e8c265]' : 'text-[#374151] hover:text-[#112587]'
              }`}
            >
              <MessageCircle
                size={12}
                aria-hidden="true"
                className={`shrink-0 ${isTransparent ? 'text-[#e8c265]' : 'text-[#112587]'}`}
              />
              <span>{CONTACT_INFO.whatsappDisplay}</span>
            </a>

            <a
              href={CONTACT_INFO.emailHref}
              className={`hidden items-center gap-1.5 font-[var(--font-body)] text-[12.5px] font-medium leading-[20px] transition-colors md:inline-flex ${
                isTransparent ? 'text-white/90 hover:text-[#e8c265]' : 'text-[#374151] hover:text-[#112587]'
              }`}
            >
              <Mail
                size={12}
                aria-hidden="true"
                className={`shrink-0 ${isTransparent ? 'text-[#e8c265]' : 'text-[#112587]'}`}
              />
              <span>{CONTACT_INFO.email}</span>
            </a>
          </div>

          <p
            className={`hidden font-[var(--font-body)] text-[11px] font-semibold uppercase leading-[16px] tracking-[0.8px] lg:block ${
              isTransparent ? 'text-white/75' : 'text-[#6b7280]'
            }`}
          >
            {CONTACT_INFO.topBarTagline}
          </p>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`relative transition-colors duration-200 ${
          isTransparent
            ? 'border-b border-white/10 bg-transparent'
            : 'border-b border-[#e5e7eb] bg-white shadow-sm'
        }`}
      >
        <div className="mx-auto flex h-[64px] max-w-[var(--container-width)] items-center justify-between px-4 sm:h-[74px] sm:px-8">
          <Link
            to="/"
            aria-label="Aspirel Uganda Limited Home"
            className="flex shrink-0 items-center transition-all"
          >
            <img
              src={isTransparent ? logoDark : logoLight}
              alt="Aspirel Uganda Limited"
              width={60.5}
              height={80}
              className={`h-[46px] w-auto object-contain transition-all sm:h-[58px] ${
                isTransparent ? 'drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]' : ''
              }`}
            />
          </Link>

          {/* Desktop Mega Menu Triggers */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-5 lg:flex">
            {MEGA_MENUS.map((menu) => {
              const isOpen = openMegaMenu === menu.key;
              const active = isMenuActive(menu.key);
              return (
                <div
                  key={menu.key}
                  onMouseEnter={() => {
                    clearCloseTimer();
                    setSearchOpen(false);
                    setOpenMegaMenu(menu.key);
                  }}
                  onMouseLeave={scheduleCloseMegaMenu}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-controls={`mega-panel-${menu.key}`}
                    onClick={() => {
                      setSearchOpen(false);
                      setOpenMegaMenu((prev) => (prev === menu.key ? null : menu.key));
                    }}
                    className={`relative inline-flex cursor-pointer items-center gap-1 py-2 font-[var(--font-body)] text-[13px] leading-[18px] tracking-[0.2px] transition-colors ${
                      isTransparent
                        ? isOpen || active
                          ? 'font-semibold text-[#e8c265]'
                          : 'font-medium text-white hover:text-[#e8c265]'
                        : isOpen || active
                          ? 'font-semibold text-[#112587] after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[2px] after:bg-[#112587]'
                          : 'font-medium text-[#374151] hover:text-[#112587]'
                    }`}
                  >
                    <span>{menu.label}</span>
                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>
              );
            })}

            <Link
              to="/partners"
              aria-current={pathname === '/partners' ? 'page' : undefined}
              className={`relative py-2 font-[var(--font-body)] text-[13px] leading-[18px] tracking-[0.2px] transition-colors ${
                isTransparent
                  ? pathname === '/partners'
                    ? 'font-semibold text-[#e8c265]'
                    : 'font-medium text-white hover:text-[#e8c265]'
                  : pathname === '/partners'
                    ? 'font-semibold text-[#112587] after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[2px] after:bg-[#112587]'
                    : 'font-medium text-[#374151] hover:text-[#112587]'
              }`}
            >
              Partners
            </Link>

            <Link
              to="/about"
              aria-current={pathname === '/about' ? 'page' : undefined}
              className={`relative py-2 font-[var(--font-body)] text-[13px] leading-[18px] tracking-[0.2px] transition-colors ${
                isTransparent
                  ? 'font-medium text-white hover:text-[#e8c265]'
                  : pathname === '/about'
                    ? 'font-semibold text-[#112587] after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[2px] after:bg-[#112587]'
                    : 'font-medium text-[#374151] hover:text-[#112587]'
              }`}
            >
              About
            </Link>

            <Link
              to="/contact"
              aria-current={pathname === '/contact' ? 'page' : undefined}
              className={`relative py-2 font-[var(--font-body)] text-[13px] leading-[18px] tracking-[0.2px] transition-colors ${
                isTransparent
                  ? 'font-medium text-white hover:text-[#e8c265]'
                  : pathname === '/contact'
                    ? 'font-semibold text-[#112587] after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[2px] after:bg-[#112587]'
                    : 'font-medium text-[#374151] hover:text-[#112587]'
              }`}
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => {
                setOpenMegaMenu(null);
                setMobileMenuOpen(false);
                setSearchOpen((prev) => !prev);
              }}
              aria-label="Search Product Catalog"
              aria-expanded={searchOpen}
              className={`inline-flex size-[40px] cursor-pointer items-center justify-center rounded-[12px] transition-colors ${
                isTransparent
                  ? 'text-white hover:bg-white/15'
                  : 'text-[#374151] hover:bg-[var(--color-surface-tint)]'
              }`}
            >
              <Search size={17} aria-hidden="true" />
            </button>

            <div className="hidden lg:block">
              <Link
                to="/contact"
                className={`inline-flex h-[38px] items-center justify-center gap-2 rounded-[6px] px-4 font-[var(--font-heading)] text-[13px] font-semibold leading-[18px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isTransparent
                    ? 'bg-[#e8c265] text-[#161b2a] hover:bg-[#dfb54d] focus-visible:outline-[#e8c265]'
                    : 'bg-[#112587] text-white hover:bg-[#0d1d6b] focus-visible:outline-[#112587]'
                }`}
              >
                Request a Quote
              </Link>
            </div>

            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setOpenMegaMenu(null);
                setMobileMenuOpen((prev) => !prev);
              }}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              className={`inline-flex size-[40px] cursor-pointer items-center justify-center rounded-[8px] transition-colors lg:hidden ${
                isTransparent
                  ? 'text-white hover:bg-white/15'
                  : 'text-[var(--color-primary)] hover:bg-[var(--color-surface-tint)]'
              }`}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Panel */}
        <AnimatePresence>
          {activeMegaConfig ? (
            <motion.div
              key={activeMegaConfig.key}
              id={`mega-panel-${activeMegaConfig.key}`}
              role="region"
              aria-label={`${activeMegaConfig.label} menu`}
              onMouseEnter={clearCloseTimer}
              onMouseLeave={scheduleCloseMegaMenu}
              initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="absolute left-0 right-0 top-full z-50 hidden border-t border-[#e5e7eb] bg-white shadow-xl lg:block"
            >
              <div className="mx-auto max-w-[var(--container-width)] px-8 py-7">
                {activeMegaConfig.sectionTitle && (
                  <div className="mb-6 border-b border-[var(--color-border)] pb-4">
                    <h2 className="font-[var(--font-heading)] text-[20px] font-bold leading-[28px] tracking-[-0.2px] text-[var(--color-ink-dark)]">
                      {activeMegaConfig.sectionTitle}
                    </h2>
                    {activeMegaConfig.sectionDescription && (
                      <p className="mt-1 max-w-[680px] font-[var(--font-body)] text-[13.5px] leading-[20px] text-[var(--color-muted)]">
                        {activeMegaConfig.sectionDescription}
                      </p>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-12 gap-8">
                  {activeMegaConfig.columns.map((col) => (
                    <div key={col.heading} className="col-span-4 flex flex-col gap-3">
                      <p className="border-b border-[var(--color-border)] pb-2 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1px] text-[var(--color-primary)]">
                        {col.heading}
                      </p>
                      <ul className="flex flex-col gap-2">
                        {col.items.map((item) => (
                          <li key={item.label}>
                            <Link
                              to={resolveHref(item.href)}
                              onClick={() => setOpenMegaMenu(null)}
                              className="group flex items-start justify-between gap-3 rounded-[8px] border border-transparent p-3 transition-all duration-150 hover:border-[var(--color-border)] hover:bg-[var(--color-surface-alt)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-[var(--font-heading)] text-[14.5px] font-semibold leading-[20px] text-[var(--color-ink-dark)] transition-colors group-hover:text-[var(--color-primary)]">
                                    {item.label}
                                  </span>
                                  {item.badge && (
                                    <span className="rounded-full bg-[var(--color-surface-tint)] px-2 py-0.5 font-[var(--font-body)] text-[10px] font-bold uppercase tracking-[0.4px] text-[var(--color-primary)]">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="mt-1 font-[var(--font-body)] text-[13px] leading-[19px] text-[var(--color-muted)]">
                                  {item.description}
                                </p>
                              </div>
                              <ArrowRight
                                size={14}
                                aria-hidden="true"
                                className="mt-1 shrink-0 -translate-x-1 text-[var(--color-primary)] opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {/* Need Advice / Direct Contact Panel */}
                  <div className="col-span-4 flex flex-col justify-between rounded-[10px] bg-[var(--color-primary)] p-6 text-[var(--color-white)]">
                    <div>
                      <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1px] text-[var(--color-accent-light)]">
                        NEED ADVICE? CONTACT US
                      </p>
                      <h3 className="mt-2 font-[var(--font-heading)] text-[18px] font-bold leading-[25px] text-white">
                        {activeMegaConfig.adviceTitle}
                      </h3>
                      <p className="mt-2 font-[var(--font-body)] text-[13.5px] leading-[20px] text-[var(--color-on-dark)]">
                        {activeMegaConfig.adviceDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-3">
                      <Link
                        to="/contact"
                        onClick={() => setOpenMegaMenu(null)}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-[8px] bg-[var(--color-accent)] px-4 font-[var(--font-heading)] text-[14px] font-semibold text-[var(--color-accent-text)] transition-colors hover:bg-[var(--color-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <span>Request a Quote</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-[8px] bg-white/10 px-4 font-[var(--font-body)] text-[13.5px] font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <Phone size={14} aria-hidden="true" />
                        <span>Call {CONTACT_INFO.phone}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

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
                          <Link
                            to={product.href.startsWith('/') ? product.href : '/#products'}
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
                        </li>
                      ))
                    ) : (
                      <li className="py-2 font-[var(--font-body)] text-[13px] text-[var(--color-muted)]">
                        No matching product lines found. Use Request a Quote for custom BOQ sourcing.
                      </li>
                    )}
                  </ul>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Mobile Navigation Drawer with Accordions */}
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
              className="absolute left-0 right-0 top-full z-50 max-h-[calc(100vh-110px)] overflow-y-auto border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 shadow-[var(--shadow-lg)] sm:px-8 lg:hidden"
            >
              <ul className="flex flex-col gap-2">
                {MEGA_MENUS.map((menu) => {
                  const isExpanded = mobileAccordion === menu.key;
                  return (
                    <li
                      key={menu.key}
                      className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)]"
                    >
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setMobileAccordion((prev) => (prev === menu.key ? null : menu.key))
                        }
                        className="flex w-full items-center justify-between px-4 py-3 text-left font-[var(--font-heading)] text-[15px] font-semibold text-[var(--color-ink-dark)] cursor-pointer"
                      >
                        <span>{menu.label}</span>
                        <ChevronDown
                          size={16}
                          aria-hidden="true"
                          className={`transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-[var(--color-primary)]' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            className="overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-surface-alt)] px-4 py-3"
                          >
                            <div className="flex flex-col gap-4">
                              {menu.sectionTitle && (
                                <div className="border-b border-[var(--color-border)] pb-3">
                                  <p className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--color-ink-dark)]">
                                    {menu.sectionTitle}
                                  </p>
                                  {menu.sectionDescription && (
                                    <p className="mt-1 font-[var(--font-body)] text-[12.5px] leading-[18px] text-[var(--color-muted)]">
                                      {menu.sectionDescription}
                                    </p>
                                  )}
                                </div>
                              )}
                              {menu.columns.map((col) => (
                                <div key={col.heading}>
                                  <p className="mb-1.5 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.8px] text-[var(--color-primary)]">
                                    {col.heading}
                                  </p>
                                  <ul className="flex flex-col gap-1">
                                    {col.items.map((item) => (
                                      <li key={item.label}>
                                        <Link
                                          to={resolveHref(item.href)}
                                          onClick={() => setMobileMenuOpen(false)}
                                          className="flex items-center justify-between gap-2 rounded-[6px] py-1.5 font-[var(--font-body)] text-[14px] font-medium text-[var(--color-ink-dark)] hover:text-[var(--color-primary)]"
                                        >
                                          <span>{item.label}</span>
                                          <ArrowRight size={13} aria-hidden="true" className="shrink-0 text-[var(--color-primary)]" />
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}

                              <div className="rounded-[8px] bg-[var(--color-primary)] p-4 text-white">
                                <p className="font-[var(--font-body)] text-[10px] font-bold uppercase tracking-[0.8px] text-[var(--color-accent-light)]">
                                  NEED ADVICE? CONTACT US
                                </p>
                                <p className="mt-1 font-[var(--font-heading)] text-[14px] font-bold leading-[20px]">
                                  {menu.adviceTitle}
                                </p>
                                <div className="mt-3 flex flex-col gap-2">
                                  <Link
                                    to="/contact"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-[6px] bg-[var(--color-accent)] px-3 font-[var(--font-heading)] text-[13px] font-semibold text-[var(--color-accent-text)]"
                                  >
                                    <span>Request a Quote</span>
                                    <ArrowRight size={13} aria-hidden="true" />
                                  </Link>
                                  <a
                                    href={CONTACT_INFO.phoneHref}
                                    className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-[6px] bg-white/10 px-3 font-[var(--font-body)] text-[12.5px] font-semibold text-white"
                                  >
                                    <Phone size={12} aria-hidden="true" />
                                    <span>Call {CONTACT_INFO.phone}</span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
                <li>
                  <Link
                    to="/partners"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-[8px] border border-[var(--color-border)] px-4 py-3 font-[var(--font-heading)] text-[15px] font-semibold text-[var(--color-ink-dark)] hover:text-[var(--color-primary)]"
                  >
                    Partners
                  </Link>
                </li>

                <li>
                  <Link
                    to="/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-[8px] border border-[var(--color-border)] px-4 py-3 font-[var(--font-heading)] text-[15px] font-semibold text-[var(--color-ink-dark)] hover:text-[var(--color-primary)]"
                  >
                    About Aspirel
                  </Link>
                </li>

                <li>
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-[8px] border border-[var(--color-border)] px-4 py-3 font-[var(--font-heading)] text-[15px] font-semibold text-[var(--color-ink-dark)] hover:text-[var(--color-primary)]"
                  >
                    Contact &amp; Quote Desk
                  </Link>
                </li>

                <li className="pt-2">
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-[8px] bg-[var(--color-accent)] px-6 font-[var(--font-heading)] text-[16px] font-normal leading-[24px] tracking-[0.16px] text-[var(--color-accent-text)] shadow-[var(--shadow-md)] transition-all duration-200 hover:bg-[var(--color-accent-hover)] active:scale-[0.98]"
                  >
                    Request a Quote
                  </Link>
                </li>
              </ul>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
