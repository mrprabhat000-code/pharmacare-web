import {
  BadgeIndianRupee,
  ShieldCheck,
  ServerOff,
  Plane,
  HardDrive,
  LockKeyhole,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function TrustAndFactsSection() {
  const { t } = useLanguage();
  const tf = t.trustFacts;

  const privacyIcons = [ServerOff, Plane, HardDrive, LockKeyhole];

  return (
    <section
      id="trust-facts"
      className="section-hairline scroll-mt-20 bg-gradient-to-b from-[#060d1f]/55 via-[#040917]/30 to-transparent py-18 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <p className="mb-2.5 font-mono text-xs font-semibold text-emerald-400">
            {tf.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            {tf.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {tf.subheading}
          </p>
        </div>

        {/* 4-Metric Verifiable Fact Strip */}
        <div className="mb-10 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {tf.verifyStrip.map((item, idx) => {
            const isEmerald = idx === 0 || idx === 3;
            return (
              <div
                key={item.metric}
                className={`rounded-2xl border p-4 sm:p-5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-200 hover:-translate-y-0.5 ${
                  isEmerald
                    ? 'border-emerald-500/30 bg-gradient-to-b from-emerald-500/[0.08] to-emerald-500/[0.02] hover:border-emerald-400/55'
                    : 'border-sky-500/30 bg-gradient-to-b from-sky-500/[0.08] to-sky-500/[0.02] hover:border-sky-400/55'
                }`}
              >
                <p
                  className={`font-[var(--font-display)] text-lg font-bold sm:text-xl ${
                    isEmerald ? 'text-emerald-300' : 'text-sky-300'
                  }`}
                >
                  {item.metric}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Two Authoritative Fact Panels: Lifetime Free (Left) & Zero Data Collection (Right) */}
        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Panel 1: 100% Lifetime Free Facts */}
          <article className="obsidian-elevated lg:col-span-5 flex flex-col rounded-3xl !border-emerald-500/25 p-6 sm:p-7">
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
              <div>
                <p className="font-mono text-xs font-semibold text-emerald-400">
                  {tf.freeColumnEyebrow}
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl leading-snug">
                  {tf.freeColumnTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {tf.freeColumnSummary}
                </p>
              </div>
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/12 text-emerald-400">
                <BadgeIndianRupee className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>

            <div className="space-y-3.5 flex-1">
              {tf.freeFacts.map((fact) => (
                <div
                  key={fact.code}
                  className="rounded-2xl border border-slate-800/80 bg-[#050a16]/75 p-4 sm:p-5 transition-colors duration-200 hover:border-emerald-500/35"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-emerald-400">
                      {fact.code}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{fact.proofLabel}</span>
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white leading-snug">
                    {fact.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {fact.detail}
                  </p>
                </div>
              ))}
            </div>
          </article>

          {/* Panel 2: Zero Data Collection / Impossible to Steal Facts */}
          <article className="obsidian-elevated lg:col-span-7 flex flex-col rounded-3xl !border-sky-500/25 p-6 sm:p-7">
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
              <div>
                <p className="font-mono text-xs font-semibold text-sky-400">
                  {tf.privacyColumnEyebrow}
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl leading-snug">
                  {tf.privacyColumnTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {tf.privacyColumnSummary}
                </p>
              </div>
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-500/35 bg-sky-500/12 text-sky-400">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 flex-1">
              {tf.privacyFacts.map((fact, idx) => {
                const Icon = privacyIcons[idx] ?? ShieldCheck;
                return (
                  <div
                    key={fact.code}
                    className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#050a16]/75 p-4 sm:p-5 transition-colors duration-200 hover:border-sky-500/35"
                  >
                    <div>
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-sky-400">
                          {fact.code}
                        </span>
                        <Icon className="h-4 w-4 text-sky-300 shrink-0" aria-hidden="true" />
                      </div>
                      <h4 className="text-base font-bold text-white leading-snug">
                        {fact.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {fact.detail}
                      </p>
                    </div>
                    <div className="mt-4 border-t border-slate-800/80 pt-3 font-mono text-[11px] text-emerald-300">
                      {fact.proofLabel}
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        </div>

        {/* Direct Developer Transparency Footer Bar */}
        <div className="obsidian-surface mt-6 flex flex-col gap-5 rounded-2xl p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold text-emerald-400">
              {tf.developerNoteTitle}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
              {tf.developerNoteBody}
            </p>
          </div>
          <a
            href="privacy.html"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sky-500/35 bg-sky-500/12 px-4 py-2.5 text-center text-xs sm:text-sm font-semibold text-sky-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:bg-sky-500/20 sm:w-auto sm:whitespace-nowrap sm:shrink-0 sm:self-start lg:self-center"
          >
            <span>{tf.readPolicyCta}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
