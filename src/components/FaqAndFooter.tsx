import { useState } from 'react';
import { ChevronDown, Download, Mail } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/siteContent';
import { useLanguage } from '../i18n/LanguageContext';

export function FaqAndFooter() {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0]?.id ?? null);

  return (
    <>
      {/* Interactive FAQ Accordion */}
      <section
        id="faq"
        className="scroll-mt-20 border-t border-slate-800/70 py-20 md:py-28"
      >
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-12">
            <p className="mb-2 font-mono text-xs font-medium text-emerald-400">
              {t.faq.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              {t.faq.heading}
            </h2>
          </div>

          <div className="divide-y divide-slate-800/80 rounded-2xl obsidian-surface">
            {t.faq.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="px-6 py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-emerald-400"
                  >
                    <span className="text-base font-semibold text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-emerald-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-slate-300">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final High-Converting Download CTA Banner */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-[#0A1728] via-[#081322] to-[#06181A] p-8 sm:p-12 md:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-cyan-500/12 blur-3xl"
            />

            <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium text-emerald-400">
                  {t.finalCta.eyebrowPrefix} {OFFICIAL_LINKS.packageId}
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                  {t.finalCta.heading}
                </h2>
                <p className="mt-3 text-base text-slate-300">
                  {t.finalCta.subheading}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <a
                  href={OFFICIAL_LINKS.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_32px_rgba(16,185,129,0.35)] transition-all duration-150 hover:bg-emerald-400 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.finalCta.primaryBtn}</span>
                </a>
                <a
                  href="#support"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/60 hover:text-cyan-200 whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.finalCta.secondaryBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Professional Footer with Play Policy & Limited Use Disclaimers */}
      <footer className="border-t border-slate-800/80 bg-[#040812]/72 backdrop-blur-md py-12">
        <div className="mx-auto max-w-6xl px-6 space-y-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <img
                src={OFFICIAL_LINKS.appIcon}
                alt="Pharma Care app icon"
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg object-cover ring-1 ring-emerald-400/30"
              />
              <div>
                <p className="font-[var(--font-display)] text-base font-bold text-white">
                  Pharma Care
                </p>
                <p className="font-mono text-xs text-slate-400">
                  {OFFICIAL_LINKS.packageId} · {t.footer.developedBy}
                </p>
              </div>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-slate-300"
            >
              <a href="index.html" className="hover:text-emerald-400 transition-colors">
                {t.footer.home}
              </a>
              <a href="#support" className="hover:text-emerald-400 transition-colors">
                {t.nav.support}
              </a>
              <a href="privacy.html" className="hover:text-emerald-400 transition-colors">
                {t.footer.privacy}
              </a>
              <a href="terms.html" className="hover:text-emerald-400 transition-colors">
                {t.footer.terms}
              </a>
              <a
                href={OFFICIAL_LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors"
              >
                {t.footer.googlePlay}
              </a>
              <a
                href={OFFICIAL_LINKS.phoneHref}
                className="hover:text-emerald-400 transition-colors font-mono text-xs"
              >
                {OFFICIAL_LINKS.phoneDisplay}
              </a>
              <a
                href={OFFICIAL_LINKS.mailto}
                className="hover:text-cyan-300 transition-colors"
              >
                {OFFICIAL_LINKS.email}
              </a>
            </nav>
          </div>

          <div className="grid gap-4 border-t border-slate-800/80 pt-6 text-xs leading-relaxed text-slate-400 md:grid-cols-2">
            <p>
              <strong className="text-slate-200 font-semibold">
                {t.footer.nonMedicalTitle}
              </strong>{' '}
              {t.footer.nonMedicalBody}
            </p>
            <p>
              <strong className="text-slate-200 font-semibold">
                {t.footer.limitedUseTitle}
              </strong>{' '}
              {t.footer.limitedUseBodyBefore}
              <code className="font-mono text-cyan-300/90">drive.appdata</code>
              {t.footer.limitedUseBodyMid}
              <code className="font-mono text-cyan-300/90">drive.file</code>
              {t.footer.limitedUseBodyAfter}
            </p>
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-800/70 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>{t.footer.copyright}</span>
            <span>{t.footer.officialWebsite}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
