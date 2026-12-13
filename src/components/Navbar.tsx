import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, Download, Languages, HeartHandshake } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/siteContent';
import { useLanguage } from '../i18n/LanguageContext';
import { clampScrollProgress } from '../utils/ambientMath';
import { getActiveSectionId } from '../utils/sectionScrollSpy';

const SECTION_IDS = [
  'trust-facts',
  'screenshots',
  'features',
  'compare',
  'support',
  'faq',
] as const;

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'trust-facts', label: t.nav.trustFacts, href: '#trust-facts', highlight: false },
    { id: 'screenshots', label: t.nav.screenshots, href: '#screenshots', highlight: false },
    { id: 'features', label: t.nav.features, href: '#features', highlight: false },
    { id: 'compare', label: t.nav.compare, href: '#compare', highlight: false },
    { id: 'faq', label: t.nav.faq, href: '#faq', highlight: false },
    { id: 'support', label: t.nav.support, href: '#support', highlight: true },
  ];

  useEffect(() => {
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setIsScrolled(y > 20);
        setScrollProgress(
          clampScrollProgress(
            y,
            document.documentElement.scrollHeight,
            window.innerHeight
          )
        );

        const anchors: Array<{ id: string; top: number }> = [];
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (el) {
            anchors.push({ id, top: el.getBoundingClientRect().top + y });
          }
        }

        setActiveSection(getActiveSectionId(anchors, y, 160));
        rafId = 0;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? 'border-slate-800/90 bg-[#030712]/88 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.85)] backdrop-blur-2xl'
          : 'border-slate-800/50 bg-[#030712]/68 backdrop-blur-xl'
      }`}
    >
      {/* GPU-accelerated scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-emerald-400 via-sky-400 to-emerald-300"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 md:gap-4">
        {/* Zone 1: Clean single-line brand wordmark */}
        <a
          href="index.html"
          className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-emerald-400"
        >
          <img
            src={OFFICIAL_LINKS.appIcon}
            alt="Pharma Care app icon"
            width={32}
            height={32}
            className="h-8 w-8 rounded-lg object-cover ring-1 ring-emerald-400/40 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-[var(--font-display)] text-base sm:text-lg font-bold tracking-tight text-white">
            Pharma Care
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links with live scroll-spy indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-1.5 text-[13px] xl:text-sm font-medium text-slate-300"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 transition-all duration-200 ${
                  link.highlight
                    ? isActive
                      ? 'ml-1 border border-emerald-400/70 bg-emerald-500/20 text-emerald-200 shadow-[0_0_20px_rgba(16,185,129,0.22)]'
                      : 'ml-1 border border-emerald-500/35 bg-emerald-500/10 text-emerald-300 hover:border-emerald-400/70 hover:bg-emerald-500/20 hover:text-emerald-200'
                    : isActive
                    ? 'bg-white/[0.06] text-white'
                    : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                {link.highlight && (
                  <HeartHandshake
                    className="h-3.5 w-3.5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                )}
                <span>{link.label}</span>
                {isActive && !link.highlight && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[13px] h-[2px] rounded-full bg-gradient-to-r from-emerald-400 to-sky-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher (EN / हिंदी) + Download CTA + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={t.nav.languageSwitcherLabel}
            className="inline-flex items-center rounded-lg border border-slate-700/80 bg-[#081020]/90 p-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
          >
            <span
              className="hidden sm:inline-flex items-center pl-2 pr-1 text-slate-400"
              aria-hidden="true"
            >
              <Languages className="h-3.5 w-3.5" />
            </span>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-md px-2 py-1 text-xs font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                lang === 'en'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              aria-pressed={lang === 'hi'}
              className={`rounded-md px-2 py-1 text-xs font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                lang === 'hi'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              हिंदी
            </button>
          </div>

          <a
            href={OFFICIAL_LINKS.playStore}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-glow inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 sm:px-4 text-xs sm:text-sm font-bold text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{t.nav.downloadApp}</span>
            <span className="inline sm:hidden">{lang === 'hi' ? 'ऐप' : 'Get'}</span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-200 transition-colors lg:hidden hover:border-emerald-500/50 focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Animated Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-800/80 bg-[#050b18]/96 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 sm:px-6 py-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      link.highlight
                        ? 'mt-1 border border-emerald-500/40 bg-emerald-500/12 text-emerald-300 hover:bg-emerald-500/20'
                        : isActive
                        ? 'bg-white/[0.07] text-emerald-300'
                        : 'text-slate-200 hover:bg-slate-800/60 hover:text-emerald-400'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {link.highlight && (
                        <HeartHandshake
                          className="h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                      )}
                      <span>{link.label}</span>
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                      />
                    )}
                  </a>
                );
              })}
              <div className="my-2 border-t border-slate-800/80" />
              <div className="flex items-center gap-4 px-3.5 py-1.5 text-xs font-medium text-slate-400">
                <a href="privacy.html" className="hover:text-sky-300 transition-colors">
                  {t.nav.privacyPolicy}
                </a>
                <span aria-hidden="true" className="text-slate-700">·</span>
                <a href="terms.html" className="hover:text-sky-300 transition-colors">
                  {t.nav.termsOfService}
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
