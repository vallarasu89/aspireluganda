const TOC_ITEMS = [
  { id: 'overview', number: '1', label: 'Overview & Statutory Framework' },
  { id: 'privacy-policy', number: '2', label: 'Privacy Policy & Data Governance' },
  { id: 'cookie-policy', number: '3', label: 'Cookie Governance & Controls' },
  { id: 'terms-of-use', number: '4', label: 'Terms of Use & Supply Conditions' },
  { id: 'rights-desk', number: '5', label: 'Statutory Rights & Request Desk' },
  { id: 'faq', number: '6', label: 'Frequently Asked Questions' },
];

export function LegalSidebarNav() {
  return (
    <aside aria-label="Legal document sections" className="lg:sticky lg:top-28">
      <div className="rounded-[14px] border border-[#e5e7eb] bg-white p-5 shadow-xs">
        <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#112587]">
          DOCUMENT SECTIONS
        </p>
        <nav className="mt-3 flex flex-col gap-1">
          {TOC_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="flex items-center gap-2.5 rounded-[8px] px-3 py-2 font-[var(--font-body)] text-[13.5px] font-medium text-[#454652] transition-colors hover:bg-[#f2f3ff] hover:text-[#112587]"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] bg-[#eaedff] text-[11px] font-bold text-[#112587]">
                {item.number}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
