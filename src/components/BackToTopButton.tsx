import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, HeartHandshake } from 'lucide-react';
import { shouldShowBackToTop } from '../utils/sectionScrollSpy';
import { useLanguage } from '../i18n/LanguageContext';

export function BackToTopButton() {
  const { lang, t } = useLanguage();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setShowTop(shouldShowBackToTop(window.scrollY));
        rafId = 0;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5">
      {/* Always-Floating Developer Support Action Button */}
      <a
        href="#support"
        data-testid="floating-developer-support-btn"
        aria-label={t.nav.support}
        className="pointer-events-auto group inline-flex items-center gap-2.5 rounded-full border border-emerald-400/50 bg-[#061722]/92 py-1.5 pl-1.5 pr-4 text-xs sm:text-sm font-bold text-white shadow-[0_14px_36px_-8px_rgba(16,185,129,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300/85 hover:bg-[#08212e]/95 hover:shadow-[0_18px_42px_-6px_rgba(16,185,129,0.58)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-500 text-slate-950 shadow-[0_4px_14px_rgba(16,185,129,0.45)] transition-transform duration-200 group-hover:scale-105">
          <HeartHandshake className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="whitespace-nowrap tracking-tight text-emerald-50 group-hover:text-white">
          {t.nav.support}
        </span>
      </a>

      {/* Smooth Back-to-Top Button (appears beside Developer Support after scrolling) */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={handleScrollTop}
            aria-label={lang === 'hi' ? 'वापस ऊपर जाएं' : 'Back to top'}
            initial={{ opacity: 0, scale: 0.88, x: 8 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.88, x: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-700/85 bg-[#081122]/90 text-emerald-300 shadow-[0_12px_32px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/75 hover:bg-emerald-500/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            <ArrowUp className="h-4.5 w-4.5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
