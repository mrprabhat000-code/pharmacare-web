import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { APP_SCREENSHOTS, type AppScreenshotItem } from '../data/siteContent';
import { useLanguage } from '../i18n/LanguageContext';

type FilterKey = 'all' | 'billing' | 'inventory' | 'udhari';

export function ScreenshotShowcase() {
  const { t } = useLanguage();
  const sc = t.screenshots;

  const [filter, setFilter] = useState<FilterKey>('all');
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

  const lightboxIndex = lightboxId
    ? filteredScreens.findIndex((s) => s.id === lightboxId)
    : -1;
  const lightboxItem: AppScreenshotItem | null =
    lightboxIndex >= 0 ? filteredScreens[lightboxIndex] : null;

  const handleFilterChange = (nextFilter: FilterKey) => {
    setFilter(nextFilter);
    setLightboxId(null);
  };

  const stepLightbox = (delta: number) => {
    if (lightboxIndex < 0 || filteredScreens.length === 0) return;
    const nextIdx =
      (lightboxIndex + delta + filteredScreens.length) % filteredScreens.length;
    setLightboxId(filteredScreens[nextIdx].id);
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxId(null);
      } else if (e.key === 'ArrowLeft') {
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        stepLightbox(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section
      id="screenshots"
      className="section-hairline scroll-mt-20 py-18 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2.5 font-mono text-xs font-semibold text-sky-400">
              {sc.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              {sc.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {sc.subheading}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter app screenshots"
            className="inline-flex flex-wrap lg:flex-nowrap shrink-0 items-center gap-1 rounded-xl border border-slate-800/90 bg-[#081020]/90 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
          >
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleFilterChange(item.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                  filter === item.id
                    ? 'bg-emerald-500 text-slate-950 shadow-[0_6px_18px_-4px_rgba(16,185,129,0.5)]'
                    : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Full-Width Real Android Screenshot Gallery Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filteredScreens.map((screen) => (
            <button
              key={screen.id}
              type="button"
              onClick={() => setLightboxId(screen.id)}
              aria-label={`${sc.zoom}: ${screen.title}`}
              className="obsidian-surface group flex flex-col overflow-hidden rounded-2xl text-left transition-all duration-250 hover:-translate-y-1.5 hover:!border-emerald-400/55 hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.85)] focus-visible:outline-2 focus-visible:outline-emerald-400"
            >
              <div className="relative aspect-[9/15] w-full overflow-hidden bg-slate-950 flex items-center justify-center">
                <img
                  src={screen.src}
                  alt={screen.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={
                    screen.rotateCcw90
                      ? 'w-[158%] max-w-none -rotate-90 object-contain transition-transform duration-300 ease-out group-hover:scale-105'
                      : 'h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-105'
                  }
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#030712]/80 via-[#030712]/20 to-transparent"
                />
                <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-[#030712]/88 px-2.5 py-1 text-[11px] font-medium text-slate-100 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                  <span>{sc.zoom}</span>
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold text-emerald-400">
                    {screen.categoryLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white leading-snug">
                    {screen.title}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {screen.caption}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Full-Size Lightbox Modal with Keyboard & Prev/Next Support */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712]/92 p-4 backdrop-blur-lg"
          onClick={() => setLightboxId(null)}
        >
          <div
            className={`obsidian-elevated relative flex max-h-[94vh] w-full flex-col items-center rounded-2xl p-4 sm:p-5 ${
              lightboxItem.rotateCcw90 ? 'max-w-3xl' : 'max-w-md'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-emerald-400">
                  {lightboxIndex + 1} / {filteredScreens.length} · {lightboxItem.categoryLabel}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">{lightboxItem.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label={sc.closePreviewAria}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-emerald-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex max-h-[68vh] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                referrerPolicy="no-referrer"
                className={
                  lightboxItem.rotateCcw90
                    ? 'max-h-[60vw] max-w-[60vh] -rotate-90 object-contain'
                    : 'max-h-[65vh] w-auto object-contain'
                }
              />
            </div>

            <p className="mt-3 w-full text-xs leading-relaxed text-slate-300">
              {lightboxItem.caption}
            </p>

            <div className="mt-4 flex w-full items-center justify-between gap-3 border-t border-slate-800/80 pt-3">
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label={sc.prevAria}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-400 hover:text-emerald-300"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>{sc.prevAria}</span>
              </button>
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label={sc.nextAria}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-400 hover:text-emerald-300"
              >
                <span>{sc.nextAria}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
