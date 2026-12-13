import {
  Smartphone,
  FileArchive,
  HardDrive,
  Check,
  X,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function ComparisonAndSync() {
  const { t } = useLanguage();
  const cmp = t.comparison;
  const sync = t.privateSync;

  return (
    <>
      {/* Old Desktop Software vs Pharma Care Matrix */}
      <section
        id="compare"
        className="section-hairline scroll-mt-20 bg-gradient-to-b from-[#060d1f]/45 via-transparent to-transparent py-18 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="mb-2.5 font-mono text-xs font-semibold text-emerald-400">
              {cmp.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              {cmp.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {cmp.subheading}
            </p>
          </div>

          <div className="obsidian-elevated overflow-hidden rounded-3xl">
            <div className="hidden md:grid md:grid-cols-[1.05fr_1.2fr_1.35fr] border-b border-slate-800/90 bg-[#050a16]/85 text-xs font-semibold text-slate-400">
              <span className="px-6 py-4">{cmp.colArea}</span>
              <span className="px-6 py-4">{cmp.colLegacy}</span>
              <span className="bg-emerald-500/[0.08] px-6 py-4 text-emerald-300 border-l border-emerald-500/20">
                {cmp.colPharmaCare}
              </span>
            </div>

            <div className="divide-y divide-slate-800/80">
              {cmp.rows.map((row) => (
                <div
                  key={row.category}
                  className="grid gap-3.5 p-5 transition-colors duration-150 hover:bg-white/[0.02] md:grid-cols-[1.05fr_1.2fr_1.35fr] md:gap-0 md:p-0"
                >
                  <div className="text-sm font-bold text-white md:flex md:items-center md:px-6 md:py-5">
                    {row.category}
                  </div>

                  <div className="flex flex-col gap-1 md:flex-row md:items-center md:px-6 md:py-5">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-400/80 md:hidden">
                      {cmp.colLegacy}
                    </span>
                    <div className="flex items-start gap-2.5 text-sm text-slate-400">
                      <X
                        className="mt-0.5 h-4 w-4 shrink-0 text-rose-400/85"
                        aria-hidden="true"
                      />
                      <span>{row.legacy}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-3 md:flex-row md:items-center md:rounded-none md:border-y-0 md:border-r-0 md:border-l md:border-emerald-500/20 md:bg-emerald-500/[0.04] md:px-6 md:py-5">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400 md:hidden">
                      {cmp.colPharmaCare}
                    </span>
                    <div className="flex items-start gap-2.5 text-sm font-medium text-slate-100">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{row.pharmaCare}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How Private Sync Works: Animated 3-Step Visual Flow */}
      <section
        id="private-sync"
        className="section-hairline scroll-mt-20 py-18 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="mb-2.5 font-mono text-xs font-semibold text-sky-400">
              {sync.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              {sync.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {sync.subheading}
            </p>
          </div>

          <div className="obsidian-elevated relative rounded-3xl p-6 sm:p-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
              {/* Step 1 */}
              <div className="rounded-2xl border border-slate-800/90 bg-[#050a16]/80 p-6 transition-colors duration-200 hover:border-emerald-500/40">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-emerald-400">
                    {sync.step1Tag}
                  </span>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/12 text-emerald-400">
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white">{sync.step1Title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{sync.step1Desc}</p>
              </div>

              {/* Animated SVG Connector 1 */}
              <div className="hidden lg:flex items-center justify-center" aria-hidden="true">
                <svg width="56" height="24" viewBox="0 0 56 24" fill="none">
                  <line
                    x1="2"
                    y1="12"
                    x2="48"
                    y2="12"
                    stroke="#10B981"
                    strokeWidth="2"
                    className="animate-flow-dash"
                  />
                  <path
                    d="M44 6L52 12L44 18"
                    stroke="#10B981"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Step 2 */}
              <div className="rounded-2xl border border-slate-800/90 bg-[#050a16]/80 p-6 transition-colors duration-200 hover:border-sky-500/40">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-sky-400">
                    {sync.step2Tag}
                  </span>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/35 bg-sky-500/12 text-sky-400">
                    <FileArchive className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white">{sync.step2Title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{sync.step2Desc}</p>
              </div>

              {/* Animated SVG Connector 2 */}
              <div className="hidden lg:flex items-center justify-center" aria-hidden="true">
                <svg width="56" height="24" viewBox="0 0 56 24" fill="none">
                  <line
                    x1="2"
                    y1="12"
                    x2="48"
                    y2="12"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    className="animate-flow-dash"
                  />
                  <path
                    d="M44 6L52 12L44 18"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Step 3 */}
              <div className="rounded-2xl border border-emerald-500/35 bg-gradient-to-b from-emerald-500/[0.09] to-emerald-500/[0.03] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-emerald-300">
                    {sync.step3Tag}
                  </span>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-300">
                    <HardDrive className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white">{sync.step3Title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {sync.step3DescBefore}
                  <code className="font-mono text-xs text-sky-300">drive.appdata</code>
                  {sync.step3DescMid}
                  <code className="font-mono text-xs text-sky-300">drive.file</code>
                  {sync.step3DescAfter}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-slate-800/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3 text-sm text-slate-300">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>{sync.limitedUseNote}</span>
              </div>
              <a
                href="privacy.html"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition-colors hover:text-sky-200 whitespace-nowrap shrink-0"
              >
                <span>{sync.readPolicy}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
