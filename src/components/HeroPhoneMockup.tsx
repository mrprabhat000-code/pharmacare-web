import { useState, type PointerEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Package,
  Receipt,
  Wallet,
  BarChart3,
  Printer,
  HardDrive,
  ShieldCheck,
  BadgeIndianRupee,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/siteContent';
import { useLanguage } from '../i18n/LanguageContext';

type PhoneTabId = 'inventory' | 'billing' | 'udhari' | 'analytics';

const CHIP_META = [
  {
    icon: BadgeIndianRupee,
    position: 'xl:right-[calc(100%+12px)] xl:top-12',
    accent: 'text-emerald-400',
  },
  {
    icon: ShieldCheck,
    position: 'xl:left-[calc(100%+12px)] xl:top-20',
    accent: 'text-sky-400',
  },
  {
    icon: HardDrive,
    position: 'xl:right-[calc(100%+12px)] xl:bottom-24',
    accent: 'text-sky-400',
  },
  {
    icon: Printer,
    position: 'xl:left-[calc(100%+12px)] xl:bottom-14',
    accent: 'text-emerald-400',
  },
];

export function HeroPhoneMockup() {
  const { t } = useLanguage();
  const pm = t.phoneMockup;
  const [activeTab, setActiveTab] = useState<PhoneTabId>('inventory');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const phoneTabs: Array<{ id: PhoneTabId; label: string; shortLabel: string }> = [
    { id: 'inventory', label: pm.tabs.inventory.label, shortLabel: pm.tabs.inventory.shortLabel },
    { id: 'billing', label: pm.tabs.billing.label, shortLabel: pm.tabs.billing.shortLabel },
    { id: 'udhari', label: pm.tabs.udhari.label, shortLabel: pm.tabs.udhari.shortLabel },
    { id: 'analytics', label: pm.tabs.analytics.label, shortLabel: pm.tabs.analytics.shortLabel },
  ];

  const activeMeta = phoneTabs.find((tab) => tab.id === activeTab) ?? phoneTabs[0];

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 9).toFixed(2)),
      ry: Number((x * 11).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      className="relative mx-auto flex w-full max-w-[340px] xl:max-w-[300px] flex-col items-center"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Subtle radial glow behind phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 rounded-full bg-gradient-to-tr from-emerald-500/22 via-sky-500/14 to-transparent blur-3xl"
      />

      {/* Relative anchor so floating chips stay strictly outside the 300px phone bezel */}
      <div className="relative w-full max-w-[300px]">
        {/* 3D Tilt Android Phone Chassis */}
        <div
          data-testid="hero-phone-frame"
          className="relative z-10 w-full rounded-[2.35rem] border border-slate-700/80 bg-gradient-to-b from-[#0c1427] to-[#060b17] p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(255,255,255,0.12)] transition-transform duration-200 ease-out"
          style={{
            transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            willChange: 'transform',
          }}
        >
          {/* Top speaker bezel */}
          <div className="mx-auto mb-2 flex items-center justify-between px-4 pt-1 text-[10px] font-mono text-slate-400">
            <span>09:42</span>
            <div className="h-3.5 w-20 rounded-full bg-slate-950 ring-1 ring-slate-800" />
            <span>{pm.offlineReady}</span>
          </div>

          {/* Screen viewport */}
          <div className="overflow-hidden rounded-[1.85rem] border border-slate-800/90 bg-[#0B1325]">
            {/* App Top Bar inside phone */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#0a7a6c] to-[#0e9384] px-3.5 py-2.5 text-white">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={OFFICIAL_LINKS.appIcon}
                  alt="Pharma Care icon"
                  width={24}
                  height={24}
                  className="h-6 w-6 rounded-md object-cover ring-1 ring-white/30 shrink-0"
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold leading-tight">Pharma Care</p>
                  <p className="truncate text-[10px] text-emerald-100/85">
                    {pm.medicalStore} · {activeMeta.label}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] font-medium text-emerald-50/90 shrink-0">
                {pm.dlVerified}
              </span>
            </div>

            {/* Screen Body */}
            <div className="h-[365px] overflow-hidden bg-[#0A1120]">
              <div className="flex h-full flex-col justify-between p-3.5 text-left">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                {activeTab === 'inventory' && (
                  <div className="space-y-3" data-testid="phone-tab-inventory">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
                        <p className="font-mono text-sm font-bold text-emerald-400 tabular-nums">418</p>
                        <p className="text-[10px] text-slate-400">{pm.inventoryStats.activeSkus}</p>
                      </div>
                      <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
                        <p className="font-mono text-sm font-bold text-amber-300 tabular-nums">7</p>
                        <p className="text-[10px] text-slate-400">{pm.inventoryStats.lowStock}</p>
                      </div>
                      <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
                        <p className="font-mono text-sm font-bold text-rose-400 tabular-nums">2</p>
                        <p className="text-[10px] text-slate-400">{pm.inventoryStats.expAlert}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {[
                        {
                          name: 'Dolo 650 Tab',
                          meta: 'B: DL26A084 · Rack A1 · Exp 11/28',
                          mrp: '₹33.75',
                          margin: '+31%',
                          status: `Stk 64 · ${pm.inventoryStats.safe}`,
                          tone: 'text-emerald-400',
                        },
                        {
                          name: 'Augmentin 625 Duo',
                          meta: 'B: AG26K902 · Rack C1 · Exp 01/27',
                          mrp: '₹223.17',
                          margin: '+29%',
                          status: pm.inventoryStats.lowExpiry,
                          tone: 'text-rose-400',
                        },
                        {
                          name: 'Pan-D Capsule',
                          meta: 'B: PD27C412 · Rack A4 · Exp 08/28',
                          mrp: '₹214.00',
                          margin: '+30%',
                          status: `Stk 42 · ${pm.inventoryStats.safe}`,
                          tone: 'text-emerald-400',
                        },
                      ].map((row) => (
                        <div
                          key={row.name}
                          className="rounded-lg border border-slate-800/90 bg-slate-900/70 p-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-semibold text-white truncate">{row.name}</p>
                            <span className="font-mono text-xs font-semibold text-slate-100 tabular-nums">
                              {row.mrp}
                            </span>
                          </div>
                          <p className="mt-0.5 font-mono text-[10px] text-slate-400 truncate">
                            {row.meta}
                          </p>
                          <div className="mt-1.5 flex items-center justify-between text-[10px] font-mono">
                            <span className="text-cyan-300">
                              {pm.inventoryStats.margin} {row.margin}
                            </span>
                            <span className={row.tone}>{row.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'billing' && (
                  <div className="space-y-3" data-testid="phone-tab-billing">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-xs">
                      <span className="font-semibold text-white">{pm.billingCard.title}</span>
                      <span className="font-mono text-[10px] text-cyan-300">HSN 3004 · 80mm/A4</span>
                    </div>

                    <div className="space-y-1.5 font-mono text-[11px]">
                      <div className="flex justify-between text-slate-300">
                        <span>1. Dolo 650 (x4)</span>
                        <span className="tabular-nums">₹99.59</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>2. Azithral 500 (x2)</span>
                        <span className="tabular-nums">₹194.77</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>3. Pan-D Caps (x2)</span>
                        <span className="tabular-nums">₹304.99</span>
                      </div>
                    </div>

                    <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-2.5 font-mono text-[11px] space-y-1">
                      <div className="flex justify-between text-slate-400">
                        <span>{pm.billingCard.taxableValue}</span>
                        <span className="tabular-nums">₹535.14</span>
                      </div>
                      <div className="flex justify-between text-cyan-300">
                        <span>{pm.billingCard.gstSplit}</span>
                        <span className="tabular-nums">₹32.11 + ₹32.11</span>
                      </div>
                      <div className="flex justify-between border-t border-slate-800 pt-1.5 text-sm font-bold text-emerald-400">
                        <span>{pm.billingCard.grandTotal}</span>
                        <span className="tabular-nums">₹599.00</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-center text-[11px] font-semibold">
                      <div className="rounded-lg bg-emerald-500/15 border border-emerald-500/35 py-2 text-emerald-300">
                        {pm.billingCard.thermalBtn}
                      </div>
                      <div className="rounded-lg bg-cyan-500/15 border border-cyan-500/35 py-2 text-cyan-300">
                        {pm.billingCard.a4Btn}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'udhari' && (
                  <div className="space-y-3" data-testid="phone-tab-udhari">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5">
                        <p className="text-[10px] text-slate-400">{pm.udhariCard.totalPending}</p>
                        <p className="font-mono text-base font-bold text-rose-400 tabular-nums">₹14,680</p>
                      </div>
                      <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5">
                        <p className="text-[10px] text-slate-400">{pm.udhariCard.overdueTitle}</p>
                        <p className="font-mono text-base font-bold text-amber-300 tabular-nums">
                          {pm.udhariCard.overdueAccounts}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {[
                        { name: 'Ramesh Verma', due: '₹1,450', age: pm.udhariCard.due1 },
                        { name: 'Shiva Clinic', due: '₹6,820', age: pm.udhariCard.due2 },
                      ].map((entry) => (
                        <div
                          key={entry.name}
                          className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-white">{entry.name}</span>
                            <span className="font-mono text-xs font-bold text-rose-400 tabular-nums">
                              {entry.due}
                            </span>
                          </div>
                          <p className="mt-1 text-[10px] text-slate-400">{entry.age}</p>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2.5 text-[11px] text-emerald-200">
                      {pm.udhariCard.upiBanner}
                    </div>
                  </div>
                )}

                {activeTab === 'analytics' && (
                  <div className="space-y-3" data-testid="phone-tab-analytics">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">{pm.erpCard.title}</span>
                      <span className="font-mono text-[10px] text-emerald-400">{pm.erpCard.pinBadge}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 font-mono">
                      <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5">
                        <p className="text-[10px] text-slate-400 font-sans">{pm.erpCard.todaySales}</p>
                        <p className="text-sm font-bold text-emerald-400 tabular-nums">₹28,450</p>
                      </div>
                      <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5">
                        <p className="text-[10px] text-slate-400 font-sans">{pm.erpCard.netMargin}</p>
                        <p className="text-sm font-bold text-cyan-300 tabular-nums">22.4%</p>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-[11px] text-slate-300">
                      <div className="flex items-center justify-between rounded-md border border-slate-800/80 bg-slate-900/60 px-2.5 py-2">
                        <span>{pm.erpCard.row1Label}</span>
                        <span className="font-mono text-emerald-400">{pm.erpCard.row1Value}</span>
                      </div>
                      <div className="flex items-center justify-between rounded-md border border-slate-800/80 bg-slate-900/60 px-2.5 py-2">
                        <span>{pm.erpCard.row2Label}</span>
                        <span className="font-mono text-cyan-300">{pm.erpCard.row2Value}</span>
                      </div>
                      <div className="flex items-center justify-between rounded-md border border-slate-800/80 bg-slate-900/60 px-2.5 py-2">
                        <span>{pm.erpCard.row3Label}</span>
                        <span className="font-mono text-emerald-400">{pm.erpCard.row3Value}</span>
                      </div>
                    </div>
                  </div>
                )}
                  </motion.div>
                </AnimatePresence>

                <div className="pt-2 text-center font-mono text-[10px] text-slate-500">
                  {pm.tapHint}
                </div>
              </div>
            </div>

            {/* Interactive Bottom Tabs inside Phone */}
            <div
              role="tablist"
              aria-label="Pharma Care preview modules"
              className="grid grid-cols-4 border-t border-slate-800 bg-[#070d1b] p-1.5"
            >
              {phoneTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                const Icon =
                  tab.id === 'inventory'
                    ? Package
                    : tab.id === 'billing'
                    ? Receipt
                    : tab.id === 'udhari'
                    ? Wallet
                    : BarChart3;

                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-label={tab.label}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center gap-1 rounded-xl py-1.5 text-[10px] font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-emerald-500/20 text-emerald-300 shadow-[inset_0_1px_0_rgba(52,211,153,0.25)]'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="whitespace-nowrap">{tab.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Floating Glass Capability Indicators (anchored strictly outside bezel on xl, clean 2x2 grid below phone on smaller screens) */}
        <div className="mt-5 grid w-full grid-cols-2 gap-2.5 xl:mt-0 xl:block">
          {pm.chips.map((chip, idx) => {
            const meta = CHIP_META[idx] ?? CHIP_META[0];
            const Icon = meta.icon;
            return (
              <div
                key={idx}
                className={`xl:absolute ${meta.position} xl:w-[188px] z-20 flex items-center gap-2.5 rounded-xl border border-slate-700/75 bg-[#0b1326]/92 px-3 py-2.5 backdrop-blur-xl shadow-[0_16px_36px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.08)]`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${meta.accent}`} aria-hidden="true" />
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white">{chip.label}</p>
                  <p className="truncate text-[10px] text-slate-400">{chip.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
