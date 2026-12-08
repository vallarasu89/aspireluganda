const TOC_ITEMS = [
  { id: 'overview', roman: '1', label: 'Overview & Statutory Framework' },
  { id: 'privacy-policy', roman: '2', label: 'Privacy Policy & Data Governance' },
  { id: 'cookie-policy', roman: '3', label: 'Cookie Governance & Controls' },
  { id: 'terms-of-use', roman: '4', label: 'Terms of Use & Supply Conditions' },
  { id: 'rights-desk', roman: '5', label: 'Statutory Rights & Request Desk' },
  { id: 'faq', roman: '6', label: 'Frequently Asked Questions' },
];

export function LegalSidebarNav() {
  return (
    <aside aria-label="Legal document sections" className="lg:sticky lg:top-28">
      <div className="py-2">
        <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.4px] text-[#112587]">
          DOCUMENT SECTIONS
        </p>
        <nav className="mt-4 flex flex-col border-l-2 border-[#e5e7eb]">
          {TOC_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group -ml-[2px] flex items-center gap-3 border-l-2 border-transparent py-2.5 pl-4 font-[var(--font-body)] text-[13.5px] font-medium text-[#555b6e] transition-all hover:border-l-[#112587] hover:text-[#112587]"
            >
              <span className="font-[var(--font-heading)] text-[12px] font-bold text-[#b89236] group-hover:text-[#112587]">
                0{item.roman}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
