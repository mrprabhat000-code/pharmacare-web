import { useEffect, useState } from 'react';
import { Menu, X, Download, Languages, HeartHandshake } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/siteContent';
import { useLanguage } from '../i18n/LanguageContext';
import { clampScrollProgress } from '../utils/ambientMath';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: t.nav.trustFacts, href: '#trust-facts', highlight: false },
    { label: t.nav.screenshots, href: '#screenshots', highlight: false },
    { label: t.nav.features, href: '#features', highlight: false },
    { label: t.nav.compare, href: '#compare', highlight: false },
    { label: t.nav.faq, href: '#faq', highlight: false },
    { label: t.nav.support, href: '#support', highlight: true },
  ];

  useEffect(() => {
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollProgress(
          clampScrollProgress(
            window.scrollY,
            document.documentElement.scrollHeight,
            window.innerHeight
          )
        );
        rafId = 0;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#040812]/85 backdrop-blur-xl">
      {/* GPU-accelerated scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-300"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 md:gap-4">
        {/* Zone 1: Clean single-line brand wordmark */}
        <a
          href="index.html"
          className="flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-emerald-400"
        >
          <img
            src={OFFICIAL_LINKS.appIcon}
            alt="Pharma Care app icon"
            width={32}
            height={32}
            className="h-8 w-8 rounded-lg object-cover ring-1 ring-emerald-400/35"
          />
          <span className="font-[var(--font-display)] text-sm sm:text-lg font-bold tracking-tight text-white">
            Pharma Care
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium text-slate-300"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                link.highlight
                  ? 'rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-emerald-300 hover:border-emerald-400/70 hover:bg-emerald-500/20 hover:text-emerald-200'
                  : 'hover:text-emerald-400 hover:underline hover:underline-offset-8 decoration-emerald-400/60'
              }`}
            >
              {link.highlight && (
                <HeartHandshake className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
              )}
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher (EN / हिंदी) + Download CTA + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={t.nav.languageSwitcherLabel}
            className="inline-flex items-center rounded-lg border border-slate-700/90 bg-[#0A1120] p-0.5"
          >
            <span className="hidden sm:inline-flex items-center pl-2 pr-1 text-slate-400" aria-hidden="true">
              <Languages className="h-3.5 w-3.5" />
            </span>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                lang === 'en'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              aria-pressed={lang === 'hi'}
              className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                lang === 'hi'
                  ? 'bg-emerald-500 text-slate-950'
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
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-2.5 py-2 sm:px-4 text-xs sm:text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(16,185,129,0.3)] transition-all duration-150 hover:bg-emerald-400 hover:shadow-[0_0_32px_rgba(16,185,129,0.45)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
            <span className="hidden xs:inline sm:inline">{t.nav.downloadApp}</span>
            <span className="inline sm:hidden">{lang === 'hi' ? 'ऐप' : 'Get'}</span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-200 lg:hidden hover:border-emerald-500/50 focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-800/80 bg-[#070d1c]/95 px-6 py-4 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  link.highlight
                    ? 'mt-1 border border-emerald-500/35 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                    : 'text-slate-200 hover:bg-slate-800/60 hover:text-emerald-400'
                }`}
              >
                {link.highlight && (
                  <HeartHandshake className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                )}
                <span>{link.label}</span>
              </a>
            ))}
            <div className="my-2 border-t border-slate-800/80" />
            <a
              href="privacy.html"
              className="rounded-lg px-3 py-2 text-sm text-slate-400 hover:text-cyan-300"
            >
              {t.nav.privacyPolicy}
            </a>
            <a
              href="terms.html"
              className="rounded-lg px-3 py-2 text-sm text-slate-400 hover:text-cyan-300"
            >
              {t.nav.termsOfService}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
