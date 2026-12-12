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
        className="scroll-mt-20 border-t border-slate-800/70 py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 max-w-2xl">
            <p className="mb-2 font-mono text-xs font-medium text-emerald-400">
              {cmp.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              {cmp.heading}
            </h2>
            <p className="mt-3 text-base text-slate-300">
              {cmp.subheading}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl obsidian-surface">
            <div className="hidden md:grid md:grid-cols-[1.05fr_1.2fr_1.35fr] border-b border-slate-800 bg-slate-950/70 px-6 py-4 text-xs font-semibold text-slate-400">
              <span>{cmp.colArea}</span>
              <span>{cmp.colLegacy}</span>
              <span className="text-emerald-400">{cmp.colPharmaCare}</span>
            </div>

            <div className="divide-y divide-slate-800/80">
              {cmp.rows.map((row) => (
                <div
                  key={row.category}
                  className="grid gap-4 p-5 md:grid-cols-[1.05fr_1.2fr_1.35fr] md:items-center md:px-6 md:py-5"
                >
                  <div className="text-sm font-semibold text-white">{row.category}</div>

                  <div className="flex items-start gap-2.5 text-sm text-slate-400">
                    <X
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-400/85"
                      aria-hidden="true"
                    />
                    <span>{row.legacy}</span>
                  </div>

                  <div className="flex items-start gap-2.5 text-sm text-slate-100">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{row.pharmaCare}</span>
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
        className="scroll-mt-20 border-t border-slate-800/70 py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 max-w-2xl">
            <p className="mb-2 font-mono text-xs font-medium text-cyan-400">
              {sync.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              {sync.heading}
            </h2>
            <p className="mt-3 text-base text-slate-300">
              {sync.subheading}
            </p>
          </div>

          <div className="relative rounded-2xl obsidian-surface p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">
              {/* Step 1 */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs text-emerald-400">{sync.step1Tag}</span>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white">{sync.step1Title}</h3>
                <p className="mt-2 text-sm text-slate-300">{sync.step1Desc}</p>
              </div>

              {/* Animated SVG Connector 1 */}
              <div className="hidden lg:flex items-center justify-center" aria-hidden="true">
                <svg width="64" height="24" viewBox="0 0 64 24" fill="none">
                  <line
                    x1="2"
                    y1="12"
                    x2="56"
                    y2="12"
                    stroke="#10B981"
                    strokeWidth="2"
                    className="animate-flow-dash"
                  />
                  <path
                    d="M52 6L60 12L52 18"
                    stroke="#10B981"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Step 2 */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs text-cyan-400">{sync.step2Tag}</span>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                    <FileArchive className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white">{sync.step2Title}</h3>
                <p className="mt-2 text-sm text-slate-300">{sync.step2Desc}</p>
              </div>

              {/* Animated SVG Connector 2 */}
              <div className="hidden lg:flex items-center justify-center" aria-hidden="true">
                <svg width="64" height="24" viewBox="0 0 64 24" fill="none">
                  <line
                    x1="2"
                    y1="12"
                    x2="56"
                    y2="12"
                    stroke="#06B6D4"
                    strokeWidth="2"
                    className="animate-flow-dash"
                  />
                  <path
                    d="M52 6L60 12L52 18"
                    stroke="#06B6D4"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Step 3 */}
              <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/[0.06] p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs text-emerald-300">{sync.step3Tag}</span>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-300">
                    <HardDrive className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white">{sync.step3Title}</h3>
                <p className="mt-2 text-sm text-slate-200">
                  {sync.step3DescBefore}
                  <code className="font-mono text-xs text-cyan-300">drive.appdata</code>
                  {sync.step3DescMid}
                  <code className="font-mono text-xs text-cyan-300">drive.file</code>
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
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200 whitespace-nowrap shrink-0"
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
