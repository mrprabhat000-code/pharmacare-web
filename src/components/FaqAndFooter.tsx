import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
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
        className="section-hairline scroll-mt-20 py-18 md:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="mb-2.5 font-mono text-xs font-semibold text-emerald-400">
              {t.faq.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              {t.faq.heading}
            </h2>
          </div>

          <div className="obsidian-elevated divide-y divide-slate-800/80 rounded-3xl">
            {t.faq.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="px-5 sm:px-7 py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-emerald-400"
                  >
                    <span
                      className={`text-base font-semibold transition-colors ${
                        isOpen ? 'text-emerald-300' : 'text-white group-hover:text-emerald-200'
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                        isOpen
                          ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-300'
                          : 'border-slate-800 bg-slate-900/70 text-slate-400 group-hover:border-slate-700 group-hover:text-slate-200'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-250 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 pr-4 sm:pr-10 text-sm leading-relaxed text-slate-300">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final High-Converting Download CTA Banner */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-[#0b182c] via-[#081324] to-[#061a1c] p-6 sm:p-10 md:p-14 shadow-[0_28px_72px_-24px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.1)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/18 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-sky-500/14 blur-3xl"
            />

            <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold text-emerald-400 break-words">
                  {t.finalCta.eyebrowPrefix} {OFFICIAL_LINKS.packageId}
                </p>
                <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                  {t.finalCta.heading}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                  {t.finalCta.subheading}
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5 lg:shrink-0">
                <a
                  href={OFFICIAL_LINKS.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-center text-sm font-bold text-slate-950 sm:w-auto sm:px-6 sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.finalCta.primaryBtn}</span>
                </a>
                <a
                  href="#support"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-[#091224]/80 px-4 py-3.5 text-center text-sm font-semibold text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/65 hover:text-sky-200 sm:w-auto sm:px-5 sm:whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                  <span>{t.finalCta.secondaryBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Executive Footer with Play Policy & Limited Use Disclaimers */}
      <footer className="section-hairline bg-[#030712]/80 backdrop-blur-xl pt-12 pb-22 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <img
                src={OFFICIAL_LINKS.appIcon}
                alt="Pharma Care app icon"
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg object-cover ring-1 ring-emerald-400/35"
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
                className="hover:text-sky-300 transition-colors"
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
              <code className="font-mono text-sky-300/90">drive.appdata</code>
              {t.footer.limitedUseBodyMid}
              <code className="font-mono text-sky-300/90">drive.file</code>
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
