import type { PointerEvent } from 'react';
import {
  PackageCheck,
  ReceiptText,
  WalletCards,
  ScanLine,
  Building2,
  ShieldCheck,
  MonitorSmartphone,
  Send,
} from 'lucide-react';
import { BENTO_FEATURES, type BentoFeature } from '../data/siteContent';
import { useLanguage } from '../i18n/LanguageContext';

function getFeatureIcon(id: string) {
  switch (id) {
    case 'inventory-alerts':
      return PackageCheck;
    case 'gst-billing':
      return ReceiptText;
    case 'udhari-khata':
      return WalletCards;
    case 'barcode-ocr':
      return ScanLine;
    case 'pharmacy-erp':
      return Building2;
    case 'private-drive':
      return ShieldCheck;
    case 'telegram-alerts':
      return Send;
    default:
      return MonitorSmartphone;
  }
}

function SpotlightCard({ feature }: { feature: BentoFeature }) {
  const Icon = getFeatureIcon(feature.id);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      onPointerMove={handlePointerMove}
      className={`bento-spotlight flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${feature.spanClass}`}
    >
      <div>
        <div className="mb-5 flex items-center justify-between gap-4">
          <span className="font-mono text-xs font-medium text-slate-400">
            {feature.index}. {feature.subtitle}
          </span>
          <div
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
              feature.accent === 'emerald'
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400'
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>

        <h3 className="text-xl font-bold text-white sm:text-2xl">{feature.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 max-w-3xl">
          {feature.description}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-slate-800/80 pt-4 font-mono text-xs sm:flex sm:flex-wrap sm:items-center sm:gap-x-5">
        {feature.specs.map((spec) => (
          <span
            key={spec}
            className={
              feature.accent === 'emerald' ? 'text-emerald-300/95' : 'text-cyan-300/95'
            }
          >
            {spec}
          </span>
        ))}
      </div>
    </article>
  );
}

export function BentoFeatureGrid() {
  const { t } = useLanguage();
  const fg = t.features;

  return (
    <section
      id="features"
      className="scroll-mt-20 border-t border-slate-800/70 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 font-mono text-xs font-medium text-emerald-400">
            {fg.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            {fg.heading}
          </h2>
          <p className="mt-3 text-base text-slate-300">
            {fg.subheading}
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {BENTO_FEATURES.map((feature) => {
            const copy = fg.items[feature.id];
            const localized: BentoFeature = copy
              ? {
                  ...feature,
                  title: copy.title,
                  subtitle: copy.subtitle,
                  description: copy.description,
                  specs: copy.specs,
                }
              : feature;
            return <SpotlightCard key={feature.id} feature={localized} />;
          })}
        </div>
      </div>
    </section>
  );
}
