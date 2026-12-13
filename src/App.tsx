/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Download, ShieldCheck, BadgeIndianRupee, Lock } from 'lucide-react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { ScrollReveal } from './components/ScrollReveal';
import { Navbar } from './components/Navbar';
import { BackToTopButton } from './components/BackToTopButton';
import { HeroPhoneMockup } from './components/HeroPhoneMockup';
import { TrustAndFactsSection } from './components/TrustAndFactsSection';
import { ScreenshotShowcase } from './components/ScreenshotShowcase';
import { TelegramAlertsShowcase } from './components/TelegramAlertsShowcase';
import { BentoFeatureGrid } from './components/BentoFeatureGrid';
import { ComparisonAndSync } from './components/ComparisonAndSync';
import { DeveloperSupportSection } from './components/DeveloperSupportSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { OFFICIAL_LINKS } from './data/siteContent';

function LandingPageContent() {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-screen overflow-x-clip text-slate-100">
      {/* Full-Website Living Animated Background */}
      <AmbientBackdrop />

      <div className="relative z-10">
        <Navbar />

        <main>
          {/* Executive Hero Section with Immediate Lifetime Free + Zero Data Collection Proof */}
          <section className="relative overflow-x-clip py-7 sm:py-16 lg:py-20">
            <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 sm:gap-12 px-4 sm:px-6 lg:px-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-10">
              {/* Left: Value Proposition, Top Guarantees & CTAs */}
              <div className="max-w-xl">
                <div className="mb-3 sm:mb-4 flex flex-wrap items-center gap-2 font-mono text-xs font-medium text-emerald-400">
                  <span>{t.hero.eyebrowPlatform}</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="text-sky-300">{t.hero.eyebrowTag}</span>
                </div>

                <h1 className="text-[1.95rem] font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.25rem] text-balance">
                  {t.hero.headlinePrefix}
                  <span className="bg-gradient-to-r from-emerald-400 via-sky-300 to-emerald-300 bg-clip-text text-transparent animate-gradient-text">
                    {t.hero.headlineAccent}
                  </span>
                  {t.hero.headlineSuffix}
                </h1>

                <p className="mt-4 sm:mt-5 text-[15px] leading-relaxed text-slate-300 sm:text-lg max-w-xl">
                  {t.hero.subheadline}
                </p>

                {/* Prominent Top-of-Page Architectural Fact Cards (Above the Fold) */}
                <div className="mt-5 sm:mt-7 grid gap-2.5 sm:gap-3.5 sm:grid-cols-2">
                  <a
                    href="#trust-facts"
                    className="group rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-emerald-500/[0.1] to-emerald-500/[0.03] p-3.5 sm:p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/65 hover:shadow-[0_14px_34px_-16px_rgba(16,185,129,0.45)]"
                  >
                    <div className="flex items-center gap-2 text-emerald-300">
                      <BadgeIndianRupee className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-bold tracking-wide">{t.hero.topGuaranteeFreeLabel}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">
                      {t.hero.topGuaranteeFreeValue}
                    </p>
                  </a>

                  <a
                    href="#trust-facts"
                    className="group rounded-2xl border border-sky-500/30 bg-gradient-to-b from-sky-500/[0.1] to-sky-500/[0.03] p-3.5 sm:p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/65 hover:shadow-[0_14px_34px_-16px_rgba(56,189,248,0.4)]"
                  >
                    <div className="flex items-center gap-2 text-sky-300">
                      <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-bold tracking-wide">{t.hero.topGuaranteePrivacyLabel}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">
                      {t.hero.topGuaranteePrivacyValue}
                    </p>
                  </a>
                </div>

                <div className="mt-5 sm:mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <a
                    href={OFFICIAL_LINKS.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-glow inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-center text-sm font-bold text-slate-950 sm:w-auto sm:px-6 sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.hero.primaryCta}</span>
                  </a>

                  <a
                    href="#trust-facts"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-[#0a1224]/80 px-5 py-3.5 text-center text-sm font-semibold text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/65 hover:bg-[#0e1930]/90 hover:text-sky-200 sm:w-auto sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-400"
                  >
                    <ShieldCheck className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                    <span>{t.hero.secondaryCta}</span>
                  </a>
                </div>

                {/* Quiet, unboxed factual product spec strip */}
                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-800/80 pt-5 font-mono text-xs text-slate-400">
                  <span>{t.hero.spec1}</span>
                  <span aria-hidden="true" className="text-slate-700">
                    ·
                  </span>
                  <span>{t.hero.spec2}</span>
                  <span aria-hidden="true" className="text-slate-700">
                    ·
                  </span>
                  <span>{t.hero.spec3}</span>
                </div>
              </div>

              {/* Right: Interactive 3D Phone Mockup */}
              <div className="flex justify-center">
                <HeroPhoneMockup />
              </div>
            </div>
          </section>

          {/* Top Fact-by-Fact Lifetime Free & Zero Data Collection Architectural Proof */}
          <ScrollReveal>
            <TrustAndFactsSection />
          </ScrollReveal>

          {/* Real Android App Screenshots Gallery */}
          <ScrollReveal>
            <ScreenshotShowcase />
          </ScrollReveal>

          {/* Free Automated Telegram Alerts Hub Showcase */}
          <ScrollReveal>
            <TelegramAlertsShowcase />
          </ScrollReveal>

          {/* Interactive Bento Feature Grid */}
          <ScrollReveal>
            <BentoFeatureGrid />
          </ScrollReveal>

          {/* Legacy Desktop vs Pharma Care + How Private Sync Works */}
          <ScrollReveal>
            <ComparisonAndSync />
          </ScrollReveal>

          {/* Independent Developer Support & Live UPI QR Generator */}
          <ScrollReveal>
            <DeveloperSupportSection />
          </ScrollReveal>

          {/* FAQ Accordion, Final CTA & Compliant Footer */}
          <ScrollReveal>
            <FaqAndFooter />
          </ScrollReveal>
        </main>
      </div>

      {/* Discreet Floating Back-to-Top Action */}
      <BackToTopButton />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <SmoothScrollProvider>
        <LandingPageContent />
      </SmoothScrollProvider>
    </LanguageProvider>
  );
}
