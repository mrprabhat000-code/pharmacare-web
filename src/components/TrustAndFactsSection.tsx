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
      className="scroll-mt-20 border-t border-slate-800/60 bg-[#050c1b]/32 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <p className="mb-2 font-mono text-xs font-semibold text-emerald-400">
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
          {tf.verifyStrip.map((item, idx) => (
            <div
              key={item.metric}
              className={`rounded-2xl border p-4 sm:p-5 ${
                idx === 0 || idx === 3
                  ? 'border-emerald-500/30 bg-emerald-500/[0.05]'
                  : 'border-cyan-500/30 bg-cyan-500/[0.05]'
              }`}
            >
              <p
                className={`font-[var(--font-display)] text-lg font-bold sm:text-xl ${
                  idx === 0 || idx === 3 ? 'text-emerald-300' : 'text-cyan-300'
                }`}
              >
                {item.metric}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Two Authoritative Fact Panels: Lifetime Free (Left) & Zero Data Collection (Right) */}
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Panel 1: 100% Lifetime Free Facts */}
          <article className="lg:col-span-5 rounded-2xl border border-emerald-500/25 bg-[#0A1120]/85 p-6 sm:p-7">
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

            <div className="space-y-4">
              {tf.freeFacts.map((fact) => (
                <div
                  key={fact.code}
                  className="rounded-xl border border-slate-800/90 bg-slate-950/65 p-4 sm:p-5"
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
          <article className="lg:col-span-7 rounded-2xl border border-cyan-500/25 bg-[#0A1120]/85 p-6 sm:p-7">
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
              <div>
                <p className="font-mono text-xs font-semibold text-cyan-400">
                  {tf.privacyColumnEyebrow}
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl leading-snug">
                  {tf.privacyColumnTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {tf.privacyColumnSummary}
                </p>
              </div>
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/12 text-cyan-400">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {tf.privacyFacts.map((fact, idx) => {
                const Icon = privacyIcons[idx] ?? ShieldCheck;
                return (
                  <div
                    key={fact.code}
                    className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-slate-950/65 p-4 sm:p-5"
                  >
                    <div>
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-cyan-400">
                          {fact.code}
                        </span>
                        <Icon className="h-4 w-4 text-cyan-300 shrink-0" aria-hidden="true" />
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
        <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-slate-800/90 bg-[#0A1120]/80 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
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
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-cyan-200 transition-colors hover:border-cyan-400 hover:bg-cyan-500/20 whitespace-nowrap shrink-0 self-start lg:self-center"
          >
            <span>{tf.readPolicyCta}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
