import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { APP_SCREENSHOTS, type AppScreenshotItem } from '../data/siteContent';
import { useLanguage } from '../i18n/LanguageContext';

type FilterKey = 'all' | 'billing' | 'inventory' | 'udhari';

export function ScreenshotShowcase() {
  const { t } = useLanguage();
  const sc = t.screenshots;

  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedId, setSelectedId] = useState<string>(APP_SCREENSHOTS[0].id);
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const filters: Array<{ id: FilterKey; label: string }> = [
    { id: 'all', label: sc.filters.all },
    { id: 'billing', label: sc.filters.billing },
    { id: 'inventory', label: sc.filters.inventory },
    { id: 'udhari', label: sc.filters.udhari },
  ];

  const localizedScreens = useMemo(
    () =>
      APP_SCREENSHOTS.map((screen) => {
        const copy = sc.items[screen.id];
        return {
          ...screen,
          title: copy?.title ?? screen.title,
          categoryLabel: copy?.categoryLabel ?? screen.categoryLabel,
          caption: copy?.caption ?? screen.caption,
          highlights: copy?.highlights ?? screen.highlights,
        };
      }),
    [sc]
  );

  const filteredScreens = useMemo(() => {
    if (filter === 'all') return localizedScreens;
    return localizedScreens.filter((s) => s.category === filter);
  }, [filter, localizedScreens]);

  const activeIndex = Math.max(
    0,
    filteredScreens.findIndex((s) => s.id === selectedId)
  );
  const activeScreen = filteredScreens[activeIndex] ?? filteredScreens[0];
  const lightboxItem: AppScreenshotItem | null = lightboxId
    ? localizedScreens.find((s) => s.id === lightboxId) ?? null
    : null;

  const handleFilterChange = (nextFilter: FilterKey) => {
    setFilter(nextFilter);
    const list =
      nextFilter === 'all'
        ? localizedScreens
        : localizedScreens.filter((s) => s.category === nextFilter);
    if (list.length > 0 && !list.some((s) => s.id === selectedId)) {
      setSelectedId(list[0].id);
    }
  };

  const stepScreen = (delta: number) => {
    const nextIdx =
      (activeIndex + delta + filteredScreens.length) % filteredScreens.length;
    setSelectedId(filteredScreens[nextIdx].id);
  };

  return (
    <section
      id="screenshots"
      className="scroll-mt-20 border-t border-slate-800/70 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 font-mono text-xs font-medium text-cyan-400">
              {sc.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              {sc.heading}
            </h2>
            <p className="mt-3 text-base text-slate-300">
              {sc.subheading}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter app screenshots"
            className="inline-flex flex-wrap lg:flex-nowrap shrink-0 items-center gap-1 rounded-xl border border-slate-800 bg-[#0A1120] p-1"
          >
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleFilterChange(item.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  filter === item.id
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] items-start">
          {/* Featured Real App Frame */}
          <div className="rounded-2xl obsidian-surface p-6 flex flex-col items-center lg:sticky lg:top-24">
            <div className="relative w-full max-w-[300px] overflow-hidden rounded-[2rem] border border-slate-700/80 bg-slate-950 p-2 shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.5rem] bg-slate-900 flex items-center justify-center">
                <img
                  src={activeScreen.src}
                  alt={activeScreen.title}
                  className={
                    activeScreen.rotateCcw90
                      ? 'w-[175%] max-w-none -rotate-90 object-contain'
                      : 'h-full w-full object-cover object-top'
                  }
                  referrerPolicy="no-referrer"
                />
              </div>
              <button
                type="button"
                onClick={() => setLightboxId(activeScreen.id)}
                aria-label={`${sc.zoom}: ${activeScreen.title}`}
                className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#040812]/90 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-emerald-400 hover:text-emerald-300"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{sc.zoom}</span>
              </button>
            </div>

            <div className="mt-5 flex w-full items-center justify-between gap-4 border-t border-slate-800/80 pt-4">
              <button
                type="button"
                onClick={() => stepScreen(-1)}
                aria-label={sc.prevAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-200 hover:border-emerald-500/50 hover:text-emerald-300"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="text-center min-w-0">
                <p className="truncate text-sm font-semibold text-white">{activeScreen.title}</p>
                <p className="font-mono text-xs text-slate-400 tabular-nums">
                  {activeIndex + 1} / {filteredScreens.length} · {activeScreen.categoryLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => stepScreen(1)}
                aria-label={sc.nextAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-200 hover:border-emerald-500/50 hover:text-emerald-300"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Right: Screen Details + Full Tall Screenshot Gallery Grid */}
          <div className="space-y-6">
            <div className="rounded-2xl obsidian-surface p-6">
              <p className="font-mono text-xs text-emerald-400">{activeScreen.categoryLabel}</p>
              <h3 className="mt-1.5 text-2xl font-bold text-white">{activeScreen.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {activeScreen.caption}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-800/80 pt-4 text-xs font-mono text-cyan-300">
                {activeScreen.highlights.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                    )}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
              {filteredScreens.map((screen) => {
                const isSelected = screen.id === activeScreen.id;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => setSelectedId(screen.id)}
                    aria-pressed={isSelected}
                    className={`group overflow-hidden rounded-xl border text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                      isSelected
                        ? 'border-emerald-400 bg-emerald-500/10 ring-1 ring-emerald-400/40'
                        : 'border-slate-800 bg-[#0A1120]/70 hover:border-slate-600'
                    }`}
                  >
                    <div className="aspect-[9/14] w-full overflow-hidden bg-slate-950 flex items-center justify-center">
                      <img
                        src={screen.src}
                        alt={screen.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={
                          screen.rotateCcw90
                            ? 'w-[155%] max-w-none -rotate-90 object-contain transition-transform duration-200 group-hover:scale-105'
                            : 'h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105'
                        }
                      />
                    </div>
                    <div className="p-2.5">
                      <p className="truncate text-xs font-semibold text-white">
                        {screen.title}
                      </p>
                      <p className="truncate text-[10px] text-slate-400">
                        {screen.categoryLabel}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040812]/90 p-4 backdrop-blur-md"
          onClick={() => setLightboxId(null)}
        >
          <div
            className={`relative flex max-h-[92vh] w-full flex-col items-center rounded-2xl border border-slate-700/80 bg-[#0A1120] p-4 shadow-2xl ${
              lightboxItem.rotateCcw90 ? 'max-w-3xl' : 'max-w-md'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">{lightboxItem.title}</p>
                <p className="text-xs text-slate-400">{lightboxItem.categoryLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label={sc.closePreviewAria}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 hover:border-emerald-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex max-h-[78vh] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                referrerPolicy="no-referrer"
                className={
                  lightboxItem.rotateCcw90
                    ? 'max-h-[65vw] max-w-[65vh] -rotate-90 object-contain'
                    : 'max-h-[75vh] w-auto object-contain'
                }
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
