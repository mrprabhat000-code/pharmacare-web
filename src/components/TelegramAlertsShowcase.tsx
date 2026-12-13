import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Send,
  CalendarClock,
  PackageMinus,
  Wallet,
  Maximize2,
  X,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

type AlertTabKey = 'expiry' | 'lowStock' | 'udhari';

const TELEGRAM_SCREENSHOT_SRC = './assets/aistudio/telegram_alerts_9x16_79d2f40c.jpg';

export function TelegramAlertsShowcase() {
  const { t } = useLanguage();
  const tg = t.telegramAlerts;
  const [activeTab, setActiveTab] = useState<AlertTabKey>('udhari');
  const [zoomOpen, setZoomOpen] = useState(false);

  const tabs: Array<{ id: AlertTabKey; label: string; icon: typeof CalendarClock }> = [
    { id: 'expiry', label: tg.tabs.expiry.label, icon: CalendarClock },
    { id: 'lowStock', label: tg.tabs.lowStock.label, icon: PackageMinus },
    { id: 'udhari', label: tg.tabs.udhari.label, icon: Wallet },
  ];

  const activeDigest = tg.tabs[activeTab];

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  return (
    <section
      id="telegram-alerts"
      className="section-hairline scroll-mt-20 bg-gradient-to-b from-[#060f22]/50 via-[#040916]/25 to-transparent py-18 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 max-w-3xl">
          <p className="mb-2.5 font-mono text-xs font-semibold text-sky-400">
            {tg.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            {tg.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            {tg.subheading}
          </p>
        </div>

        {/* 3-Point Cost & Privacy Proof Strip */}
        <div className="mb-10 grid gap-4 md:grid-cols-3">
          {tg.costPrivacyFacts.map((item, idx) => (
            <div
              key={item.metric}
              className={`rounded-2xl border p-5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-200 hover:-translate-y-0.5 ${
                idx === 0
                  ? 'border-emerald-500/30 bg-gradient-to-b from-emerald-500/[0.08] to-emerald-500/[0.02] hover:border-emerald-400/55'
                  : 'obsidian-surface hover:!border-sky-400/45'
              }`}
            >
              <p
                className={`font-mono text-xs font-semibold ${
                  idx === 0 ? 'text-emerald-400' : 'text-sky-400'
                }`}
              >
                {item.metric}
              </p>
              <h3 className="mt-1.5 text-base font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Asymmetric 2-Column Interactive Digest + Real Android Telegram Hub Frame */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-start">
          {/* Left: Interactive 3-Tab Telegram Digest + 3-Step Setup */}
          <div className="space-y-6">
            <div className="obsidian-elevated rounded-3xl p-5 sm:p-6">
              <div className="mb-5 flex flex-col gap-4 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/35 bg-sky-500/12 text-sky-300">
                    <Send className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white leading-snug">
                      {tg.previewHeaderTitle}
                    </p>
                    <p className="font-mono text-[11px] text-slate-400 leading-snug">
                      {tg.previewHeaderSubtitle}
                    </p>
                  </div>
                </div>

                {/* Segmented Interactive Alert Type Tabs */}
                <div
                  role="tablist"
                  aria-label={tg.previewLabel}
                  className="inline-flex self-start flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#030712] p-1"
                >
                  {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                          isActive
                            ? 'bg-emerald-500 text-slate-950 shadow-[0_6px_16px_-4px_rgba(16,185,129,0.5)]'
                            : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Digest Preview with Smooth Transition */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTab}
                  role="tabpanel"
                  data-testid={`telegram-panel-${activeTab}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="text-lg font-bold text-white">{activeDigest.digestTitle}</h3>
                    <p className="mt-1 font-mono text-xs text-sky-300">
                      {activeDigest.digestMeta}
                    </p>
                  </div>

                  <div className="divide-y divide-slate-800/80 rounded-2xl border border-slate-800/90 bg-[#040915]/80">
                    {activeDigest.rows.map((row) => (
                      <div
                        key={row.name}
                        className="flex flex-col gap-1.5 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white tabular-nums">
                            {row.name}
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-slate-400 tabular-nums">
                            {row.meta}
                          </p>
                        </div>
                        <span
                          className={`font-mono text-xs font-semibold whitespace-nowrap shrink-0 tabular-nums ${
                            row.tone === 'danger'
                              ? 'text-rose-400'
                              : row.tone === 'warn'
                              ? 'text-amber-300'
                              : 'text-emerald-400'
                          }`}
                        >
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{activeDigest.summaryNote}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Clean 3-Step Setup Timeline */}
            <div className="obsidian-surface rounded-2xl p-5 sm:p-6">
              <h3 className="mb-4 text-base font-bold text-white">{tg.setupTitle}</h3>
              <ol className="grid gap-4 sm:grid-cols-3">
                {tg.setupSteps.map((step) => (
                  <li
                    key={step.step}
                    className="border-t border-slate-800/80 pt-3 sm:border-t-0 sm:border-l sm:pl-4 sm:pt-0 first:border-0 first:pl-0 first:pt-0"
                  >
                    <span className="font-mono text-xs font-semibold text-emerald-400">
                      {step.step}.
                    </span>
                    <p className="mt-1 text-sm font-semibold text-white leading-snug">
                      {step.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right: Real Android Telegram Alerts Hub App Capture */}
          <div className="obsidian-elevated rounded-3xl p-6 flex flex-col items-center">
            <div className="relative w-full max-w-[290px] overflow-hidden rounded-[2rem] border border-slate-700/80 bg-slate-950 p-2 shadow-[0_24px_64px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.1)]">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.5rem] bg-slate-900">
                <img
                  src={TELEGRAM_SCREENSHOT_SRC}
                  alt={tg.realAppCaption}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label={`${tg.zoomAppLabel}: ${tg.realAppCaption}`}
                className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#030712]/90 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-emerald-400 hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tg.zoomAppLabel}</span>
              </button>
            </div>

            <div className="mt-4 text-center">
              <p className="text-sm font-semibold text-white">{tg.realAppCaption}</p>
              <p className="mt-1 font-mono text-xs text-slate-400">
                @PharmacareAlert_bot · Personal / Team Group ID
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Full-Size Lightbox Modal */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={tg.realAppCaption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712]/92 p-4 backdrop-blur-lg"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="obsidian-elevated relative flex max-h-[92vh] w-full max-w-md flex-col items-center rounded-2xl p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">{tg.realAppCaption}</p>
                <p className="text-xs text-slate-400">100% Free · ₹0 SMS Fees</p>
              </div>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label={tg.closeZoomAria}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-emerald-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex max-h-[78vh] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
              <img
                src={TELEGRAM_SCREENSHOT_SRC}
                alt={tg.realAppCaption}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
