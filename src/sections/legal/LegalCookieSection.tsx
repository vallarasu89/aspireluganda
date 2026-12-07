import { useEffect, useState } from 'react';
import { FadeInView } from '../../components/common/MotionPrimitives';

type CookiePreference = 'all' | 'necessary' | 'customized';

const COOKIE_ROWS = [
  {
    identifier: 'aspirel_session',
    type: 'Strictly Necessary',
    purpose:
      'Maintains secure quotation builder state, RFQ item queue, and CSRF security validation across form transitions.',
    retention: 'Session (Closes with browser)',
    status: 'Statutory Exemption',
    exempt: true,
  },
  {
    identifier: 'efris_compliance_chk',
    type: 'Strictly Necessary',
    purpose:
      'Verifies client TIN pre-validation status during B2B wholesale quotation sessions to ensure domestic tax calculation accuracy.',
    retention: '30 Days',
    status: 'Statutory Exemption',
    exempt: true,
  },
  {
    identifier: '_ga / _ga_*',
    type: 'Analytics (GA4)',
    purpose:
      'Anonymized analytics recording catalog bounce rates, product specification downloads, and traffic flows. IP anonymization enabled.',
    retention: '14 Months',
    status: 'Requires Consent',
    exempt: false,
  },
  {
    identifier: 'cookie_consent_prefs',
    type: 'Preferences',
    purpose:
      'Stores user-defined cookie consent preference selections so notification banners are suppressed on return visits.',
    retention: '12 Months',
    status: 'Statutory Exemption',
    exempt: true,
  },
];

const PREFERENCE_LABELS: Record<CookiePreference, string> = {
  all: 'All Cookies Accepted',
  necessary: 'Strictly Necessary Only',
  customized: 'Customized',
};

export function LegalCookieSection() {
  const [preference, setPreference] = useState<CookiePreference>('customized');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('cookie_consent_prefs');
      if (saved === 'all' || saved === 'necessary' || saved === 'customized') {
        setPreference(saved);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const updatePreference = (next: CookiePreference) => {
    setPreference(next);
    try {
      window.localStorage.setItem('cookie_consent_prefs', next);
    } catch {
      // Ignore storage access restrictions
    }
  };

  return (
    <FadeInView>
      <section
        id="cookie-policy"
        aria-labelledby="legal-cookie-heading"
        className="rounded-[16px] border border-[#e5e7eb] bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#e8c265] font-[var(--font-heading)] text-[18px] font-bold text-[#251a00]">
            3
          </span>
          <div>
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.2px] text-[#555b6e]">
              TRACKING &amp; SESSION TECHNOLOGIES
            </p>
            <h2
              id="legal-cookie-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[32px] text-[#112587] sm:text-[30px] sm:leading-[38px]"
            >
              Cookie Governance &amp; Tracking Technologies
            </h2>
          </div>
        </div>

        <p className="mt-5 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
          Aspirel uses cookies and local browser storage to guarantee website integrity, remember
          commercial quote parameters, and generate anonymous operational telemetry. We uphold
          strict transparency regarding cookie categorization and give users granular consent
          controls.
        </p>

        {/* Responsive Cookie Table */}
        <div className="mt-6 overflow-x-auto rounded-[10px] border border-[#e5e7eb]">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead className="bg-[#112587] text-white">
              <tr>
                <th className="px-4 py-3.5 font-[var(--font-body)] text-[13.5px] font-semibold">
                  Cookie Identifier / Type
                </th>
                <th className="px-4 py-3.5 font-[var(--font-body)] text-[13.5px] font-semibold">
                  Technical Purpose
                </th>
                <th className="px-4 py-3.5 font-[var(--font-body)] text-[13.5px] font-semibold">
                  Retention
                </th>
                <th className="px-4 py-3.5 font-[var(--font-body)] text-[13.5px] font-semibold">
                  Consent Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb] bg-white">
              {COOKIE_ROWS.map((row) => (
                <tr key={row.identifier}>
                  <td className="px-4 py-4 align-top">
                    <code className="font-mono text-[13.5px] font-medium text-[#112587]">
                      {row.identifier}
                    </code>
                    <p className="mt-1 font-[var(--font-body)] text-[12px] font-bold text-[#555b6e]">
                      {row.type}
                    </p>
                  </td>
                  <td className="px-4 py-4 align-top font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#555b6e]">
                    {row.purpose}
                  </td>
                  <td className="px-4 py-4 align-top font-[var(--font-body)] text-[13.5px] text-[#555b6e]">
                    {row.retention}
                  </td>
                  <td className="px-4 py-4 align-top">
                    <span
                      className={`inline-block rounded-[4px] px-2.5 py-1 font-[var(--font-body)] text-[11.5px] font-semibold ${
                        row.exempt
                          ? 'bg-[#e3e7fc] text-[#112587]'
                          : 'bg-[#f6efdd] text-[#251a00]'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* In-Page Cookie Controls Console */}
        <div className="mt-6 rounded-[12px] bg-[#f4f5fc] p-5 sm:p-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-[var(--font-heading)] text-[17.5px] font-bold text-[#112587]">
                Manage Cookie Preferences
              </h3>
              <p className="mt-1 font-[var(--font-body)] text-[13.5px] leading-[20px] text-[#555b6e]">
                Update your consent settings instantly. Changes take effect on subsequent requests.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 shadow-xs">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#1e8e5a]" />
              <span className="font-[var(--font-body)] text-[12px] font-semibold text-[#112587]">
                Active Preferences: {PREFERENCE_LABELS[preference]}
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => updatePreference('all')}
              className="rounded-[6px] bg-[#112587] px-4 py-2.5 font-[var(--font-body)] text-[13.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[#1e3a8a]"
            >
              Accept All Cookies
            </button>
            <button
              type="button"
              onClick={() => updatePreference('necessary')}
              className="rounded-[6px] border border-[#dbe0ff] bg-white px-4 py-2.5 font-[var(--font-body)] text-[13.5px] font-semibold text-[#112587] shadow-xs transition-colors hover:bg-[#eaedff]"
            >
              Accept Strictly Necessary Only
            </button>
            <button
              type="button"
              onClick={() => updatePreference('customized')}
              className="rounded-[6px] bg-[#f6efdd] px-4 py-2.5 font-[var(--font-body)] text-[13.5px] font-semibold text-[#251a00] transition-colors hover:bg-[#ffdf96]"
            >
              Reset &amp; Reconfigure
            </button>
          </div>
        </div>
      </section>
    </FadeInView>
  );
}
