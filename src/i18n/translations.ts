export type Language = 'en' | 'hi';

export const DEFAULT_LANGUAGE: Language = 'en';
export const LANGUAGE_STORAGE_KEY = 'pharmacare_lang';

export function normalizeLanguage(value: string | null | undefined): Language {
  if (!value) return DEFAULT_LANGUAGE;
  const normalized = value.trim().toLowerCase();
  return normalized === 'hi' || normalized.startsWith('hi-') ? 'hi' : 'en';
}

export interface FactPoint {
  code: string;
  title: string;
  detail: string;
  proofLabel: string;
}

export interface ScreenshotCopy {
  title: string;
  categoryLabel: string;
  caption: string;
  highlights: string[];
}

export interface BentoFeatureCopy {
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
}

export interface ComparisonRowCopy {
  category: string;
  legacy: string;
  pharmaCare: string;
}

export interface FaqItemCopy {
  id: string;
  question: string;
  answer: string;
}

export interface SiteDictionary {
  nav: {
    trustFacts: string;
    screenshots: string;
    features: string;
    compare: string;
    faq: string;
    support: string;
    downloadApp: string;
    privacyPolicy: string;
    termsOfService: string;
    openMenu: string;
    closeMenu: string;
    languageSwitcherLabel: string;
  };
  hero: {
    eyebrowPlatform: string;
    eyebrowTag: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    spec1: string;
    spec2: string;
    spec3: string;
    topGuaranteeFreeLabel: string;
    topGuaranteeFreeValue: string;
    topGuaranteePrivacyLabel: string;
    topGuaranteePrivacyValue: string;
  };
  trustFacts: {
    eyebrow: string;
    heading: string;
    subheading: string;
    freeColumnEyebrow: string;
    freeColumnTitle: string;
    freeColumnSummary: string;
    freeFacts: FactPoint[];
    privacyColumnEyebrow: string;
    privacyColumnTitle: string;
    privacyColumnSummary: string;
    privacyFacts: FactPoint[];
    verifyStrip: Array<{
      metric: string;
      label: string;
    }>;
    developerNoteTitle: string;
    developerNoteBody: string;
    readPolicyCta: string;
  };
  phoneMockup: {
    offlineReady: string;
    medicalStore: string;
    dlVerified: string;
    tapHint: string;
    tabs: {
      inventory: { label: string; shortLabel: string };
      billing: { label: string; shortLabel: string };
      udhari: { label: string; shortLabel: string };
      analytics: { label: string; shortLabel: string };
    };
    inventoryStats: {
      activeSkus: string;
      lowStock: string;
      expAlert: string;
      margin: string;
      safe: string;
      lowExpiry: string;
    };
    billingCard: {
      title: string;
      taxableValue: string;
      gstSplit: string;
      grandTotal: string;
      thermalBtn: string;
      a4Btn: string;
    };
    udhariCard: {
      totalPending: string;
      overdueTitle: string;
      overdueAccounts: string;
      due1: string;
      due2: string;
      upiBanner: string;
    };
    erpCard: {
      title: string;
      pinBadge: string;
      todaySales: string;
      netMargin: string;
      row1Label: string;
      row1Value: string;
      row2Label: string;
      row2Value: string;
      row3Label: string;
      row3Value: string;
    };
    chips: Array<{ label: string; detail: string }>;
  };
  screenshots: {
    eyebrow: string;
    heading: string;
    subheading: string;
    filters: {
      all: string;
      billing: string;
      inventory: string;
      udhari: string;
    };
    zoom: string;
    prevAria: string;
    nextAria: string;
    closePreviewAria: string;
    items: Record<string, ScreenshotCopy>;
  };
  telegramAlerts: {
    eyebrow: string;
    heading: string;
    subheading: string;
    costPrivacyFacts: Array<{
      metric: string;
      title: string;
      detail: string;
    }>;
    setupTitle: string;
    setupSteps: Array<{
      step: string;
      title: string;
      detail: string;
    }>;
    previewLabel: string;
    previewHeaderTitle: string;
    previewHeaderSubtitle: string;
    realAppCaption: string;
    zoomAppLabel: string;
    closeZoomAria: string;
    tabs: {
      expiry: {
        label: string;
        shortLabel: string;
        digestTitle: string;
        digestMeta: string;
        summaryNote: string;
        rows: Array<{ name: string; meta: string; status: string; tone: 'danger' | 'warn' | 'info' }>;
      };
      lowStock: {
        label: string;
        shortLabel: string;
        digestTitle: string;
        digestMeta: string;
        summaryNote: string;
        rows: Array<{ name: string; meta: string; status: string; tone: 'danger' | 'warn' | 'info' }>;
      };
      udhari: {
        label: string;
        shortLabel: string;
        digestTitle: string;
        digestMeta: string;
        summaryNote: string;
        rows: Array<{ name: string; meta: string; status: string; tone: 'danger' | 'warn' | 'info' }>;
      };
    };
  };
  features: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: Record<string, BentoFeatureCopy>;
  };
  comparison: {
    eyebrow: string;
    heading: string;
    subheading: string;
    colArea: string;
    colLegacy: string;
    colPharmaCare: string;
    rows: ComparisonRowCopy[];
  };
  privateSync: {
    eyebrow: string;
    heading: string;
    subheading: string;
    step1Tag: string;
    step1Title: string;
    step1Desc: string;
    step2Tag: string;
    step2Title: string;
    step2Desc: string;
    step3Tag: string;
    step3Title: string;
    step3DescBefore: string;
    step3DescMid: string;
    step3DescAfter: string;
    limitedUseNote: string;
    readPolicy: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    items: FaqItemCopy[];
  };
  developerSupport: {
    eyebrow: string;
    heading: string;
    subheading: string;
    voluntaryNoticeTitle: string;
    voluntaryNoticeBody: string;
    developerCardEyebrow: string;
    developerName: string;
    developerRole: string;
    callLabel: string;
    whatsappLabel: string;
    emailLabel: string;
    copyPhoneAria: string;
    copiedShort: string;
    whySupportHeading: string;
    whySupportPoints: string[];
    qrStudioTitle: string;
    qrStudioSubtitle: string;
    payeeVerifiedLabel: string;
    amountSelectorLabel: string;
    anyAmountLabel: string;
    customAmountLabel: string;
    customAmountPlaceholder: string;
    amountErrorInvalid: string;
    amountErrorRange: string;
    qrStatusAny: string;
    qrStatusFixedPrefix: string;
    upiIdLabel: string;
    copyUpiBtn: string;
    copiedUpiBtn: string;
    upiPhoneLabel: string;
    copyUpiPhoneBtn: string;
    copiedUpiPhoneBtn: string;
    downloadQrBtn: string;
    downloadedQrBtn: string;
    galleryScanTip: string;
    supportedAppsLabel: string;
    qrCanvasAria: string;
  };
  finalCta: {
    eyebrowPrefix: string;
    heading: string;
    subheading: string;
    primaryBtn: string;
    secondaryBtn: string;
  };
  footer: {
    developedBy: string;
    home: string;
    privacy: string;
    terms: string;
    googlePlay: string;
    nonMedicalTitle: string;
    nonMedicalBody: string;
    limitedUseTitle: string;
    limitedUseBodyBefore: string;
    limitedUseBodyMid: string;
    limitedUseBodyAfter: string;
    copyright: string;
    officialWebsite: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteDictionary> = {
  en: {
    nav: {
      trustFacts: 'Free & Privacy Facts',
      screenshots: 'Screenshots',
      features: 'Features',
      compare: 'Compare',
      faq: 'FAQ',
      support: 'Developer Support',
      downloadApp: 'Download App',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageSwitcherLabel: 'Switch website language',
    },
    hero: {
      eyebrowPlatform: '100% Lifetime Free · Zero Subscription',
      eyebrowTag: 'Zero Servers · Zero Data Collection',
      headlinePrefix: 'Next-Gen ',
      headlineAccent: 'GST Billing, Inventory & Udhari',
      headlineSuffix: ' for Medical Stores & Pharmacies',
      subheadline:
        'A 100% Lifetime Free, offline-first pharmacy app for Android, tablets, and Windows. Manage batches, near-expiry alerts, 58mm/80mm thermal & A4 GST invoices, and WhatsApp UPI Udhari reminders — with zero central servers so neither the developer nor anyone else can ever view or steal your store data.',
      primaryCta: 'Download Free on Google Play',
      secondaryCta: 'Verify Free & Privacy Facts',
      spec1: '₹0 Lifetime Free (No AMC)',
      spec2: '0 External Servers (Works in Airplane Mode)',
      spec3: '58mm / 80mm Thermal & A4 GST PDF',
      topGuaranteeFreeLabel: '100% Lifetime Free',
      topGuaranteeFreeValue: '₹0 monthly fee · ₹0 yearly AMC · No hidden trial lock',
      topGuaranteePrivacyLabel: 'Zero Data Collection',
      topGuaranteePrivacyValue: 'No company server exists — even the developer cannot read your data',
    },
    trustFacts: {
      eyebrow: 'Transparent Architecture · Fact-by-Fact Verification',
      heading: '100% Lifetime Free & Mathematically Private — Verified by Real Technical Facts',
      subheading:
        'Chemist store owners rightly ask two critical questions before trusting any billing app: "Will it ask for money later?" and "Could the developer or anyone else see or steal my sales, margins, and customer list?" Here are the exact architectural facts — not marketing promises.',
      freeColumnEyebrow: 'Part 01 · Lifetime Free Guarantee',
      freeColumnTitle: 'Why Pharma Care is ₹0 Forever (Zero Subscription, Zero AMC)',
      freeColumnSummary:
        'Every billing, inventory, Udhari Khata, thermal printing, and ERP tool stays permanently free without trial expiry or annual renewal traps.',
      freeFacts: [
        {
          code: 'FACT 01',
          title: '₹0 Subscription, ₹0 Yearly AMC, Zero Paywall Lock-In',
          detail:
            'There is no 7-day trial wall, no monthly rent, no per-invoice fee, and no forced Pro plan required to print GST bills, manage batches, or recover Udhari.',
          proofLabel: 'Permanent ₹0 Cost',
        },
        {
          code: 'FACT 02',
          title: 'Why It Can Stay Free Forever: ₹0 Central Server Expense',
          detail:
            'Other pharmacy apps charge ₹3,000–₹15,000/year because they pay recurring cloud server bills to store your data. Pharma Care runs directly on your own Android device and uses your own personal Google Drive for optional backups — our hosting cost is literally ₹0.',
          proofLabel: 'Zero Cloud Overhead',
        },
        {
          code: 'FACT 03',
          title: 'Zero Data Hostage & Full Export Freedom Anytime',
          detail:
            'You can export your invoices as A4 PDF, export CA-ready GST reports as CSV, and keep portable GZIP backups anytime. Your shop records are never locked behind a paid renewal.',
          proofLabel: '100% Portable Data',
        },
      ],
      privacyColumnEyebrow: 'Part 02 · Zero Data Collection Proof',
      privacyColumnTitle: 'Why Neither I (Developer) Nor Anyone Else Can Collect or Steal Your Data',
      privacyColumnSummary:
        'Privacy in Pharma Care is not just a policy promise — the app is physically built without any backend server, making external data collection technically impossible.',
      privacyFacts: [
        {
          code: 'FACT 01',
          title: 'No Central Server or Developer Database Exists',
          detail:
            'Pharma Care has zero company servers, zero remote databases, and zero admin panels. Even if I (Prabhat Singh, the developer) wanted to see your daily sales, purchase rates, profit margins, or customer phone numbers, there is no server anywhere holding your data.',
          proofLabel: '0 Backend Servers',
        },
        {
          code: 'FACT 02',
          title: '100% Offline Local Storage — Verify It Yourself in Airplane Mode',
          detail:
            'Every medicine batch, bill, and Udhari entry is stored strictly inside Android’s private sandboxed Room database on your phone. Test it yourself: turn ON Airplane Mode (Wi-Fi & Mobile Data OFF) — billing, inventory search, and printing work at 100% speed, proving zero background uploads.',
          proofLabel: 'Airplane-Mode Verifiable',
        },
        {
          code: 'FACT 03',
          title: 'Optional Google Drive Backup Goes Direct to YOUR Own Account Only',
          detail:
            'If you enable cloud backup, the compressed GZIP archive travels straight from your device over HTTPS/TLS to your personal Google Drive using Google’s strict drive.appdata & drive.file scopes. Nobody else has your Google password or Drive access, and unrelated Drive files are never touched.',
          proofLabel: 'Direct Device → Your Drive',
        },
        {
          code: 'FACT 04',
          title: 'Zero Tracking SDKs, Zero Data Selling & 4-Digit Owner PIN Lock',
          detail:
            'No ad networks, no contact/SMS harvesting, and no third-party analytics spying on your store. On the counter itself, you can lock purchase prices, margins, and ERP settings behind a 4-digit Owner PIN so even staff cannot see confidential profits.',
          proofLabel: 'On-Device Owner PIN',
        },
      ],
      verifyStrip: [
        { metric: '₹0 / Lifetime', label: 'No subscription, renewal, or hidden AMC ever' },
        { metric: '0 Servers', label: 'No developer or third-party server receives your data' },
        { metric: 'Airplane Mode', label: 'Works 100% offline — test zero data transfer live' },
        { metric: '100% Owner-Only', label: 'Local Android Room DB + optional personal Drive' },
      ],
      developerNoteTitle: 'Direct Transparency Statement from the Developer (Prabhat Singh)',
      developerNoteBody:
        'Pharma Care (com.pharmacare.prabhat) was built so pharmacy and medical store owners everywhere own their software and business data permanently — without paying yearly software rent or risking sensitive sales, supplier, and customer data on unknown company servers.',
      readPolicyCta: 'Inspect Full Google-Verified Privacy Policy',
    },
    phoneMockup: {
      offlineReady: 'Offline Ready',
      medicalStore: 'Medical Store',
      dlVerified: 'Lifetime Free',
      tapHint: 'Tap tabs below to explore Pharma Care modules',
      tabs: {
        inventory: { label: 'Inventory', shortLabel: 'Inventory' },
        billing: { label: 'GST Billing', shortLabel: 'GST Bill' },
        udhari: { label: 'Udhari Ledger', shortLabel: 'Udhari' },
        analytics: { label: 'ERP Analytics', shortLabel: 'ERP' },
      },
      inventoryStats: {
        activeSkus: 'Active SKUs',
        lowStock: 'Low Stock',
        expAlert: 'Exp Alert',
        margin: 'Margin',
        safe: 'Safe',
        lowExpiry: 'Low 4 · 26d left',
      },
      billingCard: {
        title: 'Wholesale GST Invoice',
        taxableValue: 'Taxable Value',
        gstSplit: 'CGST (6%) + SGST (6%)',
        grandTotal: 'Grand Total',
        thermalBtn: 'BT Thermal Print',
        a4Btn: 'A4 PDF / WhatsApp',
      },
      udhariCard: {
        totalPending: 'Total Pending Udhari',
        overdueTitle: '30+ Days Overdue',
        overdueAccounts: '3 Accounts',
        due1: '12d due · UPI Ready',
        due2: '34d overdue · Remind',
        upiBanner:
          'WhatsApp UPI QR card attaches direct GPay / PhonePe / Paytm link with payable amount pre-filled.',
      },
      erpCard: {
        title: 'Pharmacy ERP & Vault',
        pinBadge: 'Owner PIN Protected',
        todaySales: 'Today Sales',
        netMargin: 'Est. Net Margin',
        row1Label: 'Schedule H1 / X Register',
        row1Value: 'Ready',
        row2Label: 'CA-Ready GSTR CSV',
        row2Value: 'Exportable',
        row3Label: 'Personal Google Drive Vault',
        row3Value: 'Encrypted GZIP',
      },
      chips: [
        { label: '₹0 Lifetime Free', detail: 'Zero AMC or Trial' },
        { label: 'Zero Data Servers', detail: '100% Offline-First' },
        { label: 'Personal Drive Sync', detail: 'Your Account Only' },
        { label: 'Instant Thermal Print', detail: '58mm & 80mm BT' },
      ],
    },
    screenshots: {
      eyebrow: 'Real Android Interface',
      heading: 'Inside Pharma Care on Actual Medical Store Counters',
      subheading:
        'Every screenshot below is captured directly from the live Android application — covering inventory batches, Multi-Bill A4/A5, 80mm thermal POS, WhatsApp UPI QR reminders, and your personal Google Drive backup vault.',
      filters: {
        all: 'All Screens',
        billing: 'Billing & Print',
        inventory: 'Inventory & Alerts',
        udhari: 'Udhari & Cloud',
      },
      zoom: 'Zoom',
      prevAria: 'Previous screenshot',
      nextAria: 'Next screenshot',
      closePreviewAria: 'Close full screenshot preview',
      items: {
        inventory: {
          title: 'Smart Inventory Dashboard',
          categoryLabel: 'Inventory & Alerts',
          caption:
            'Live SKU count, stock valuation, low-stock and expiry alerts, rack locations, MRP vs buy margin percentage, and quick Multi-Bill launch.',
          highlights: ['Batch & Rack A1 Tracking', 'Auto Margin % & Expiry Tags', 'Instant Multi-Bill Trigger'],
        },
        multibill: {
          title: 'Multi-Bill Studio (A4 & A5)',
          categoryLabel: 'Billing & Print',
          caption:
            'Fast counter billing with A4/A5 switching, pharmacist buyer selection, strip/vial steppers, custom discount or sell price, and one-tap PDF or WhatsApp bill.',
          highlights: ['A4 & A5 Toggle', 'Auto Stock Deduction', 'Print PDF or WhatsApp Bill'],
        },
        thermal: {
          title: 'Thermal POS 80mm / 58mm',
          categoryLabel: 'Billing & Print',
          caption:
            'Live Bluetooth thermal receipt preview with 80mm/58mm paper switching, DL numbers, batch and expiry per item, and instant Bluetooth print.',
          highlights: ['Bluetooth 58mm & 80mm', 'Live Receipt Preview', 'WhatsApp & Copy Cash Memo'],
        },
        'a4-invoice': {
          title: 'ISO A4 Tax & Retail Invoice PDF',
          categoryLabel: 'Billing & Print',
          caption:
            'Print-ready ISO A4 pharmacy bill featuring store Drug Licence numbers, batch, expiry, discount saved summary, amount in words, and Scan-to-Import QR.',
          highlights: ['Drug Licence 1 & 2 Header', 'Total Savings Summary', 'Scan-to-Import QR Code'],
        },
        'wholesale-gst': {
          title: 'Wholesale B2B GST Tax Invoice',
          categoryLabel: 'Billing & Print',
          caption:
            'Complete wholesale B2B GST invoice with HSN 3004, batch, expiry, free qty, rate, discount %, CGST/SGST slab summary, bank details, and Scan-to-Import QR.',
          highlights: ['CGST + SGST Slab Breakdown', 'Buyer DL & GSTIN Header', 'Bank Details & Round-Off'],
        },
        udhari: {
          title: 'Udhari Khata Ledger',
          categoryLabel: 'Udhari & Cloud',
          caption:
            'Track total pending credit, active borrowers, and 30+ day overdue accounts with direct Remind, Jama/+, Call, and Khata history actions.',
          highlights: ['30+ Day Overdue Filter', 'Instant Jama & Credit Entry', 'One-Tap Customer Call'],
        },
        'whatsapp-upi': {
          title: 'WhatsApp UPI QR Reminder',
          categoryLabel: 'Udhari & Cloud',
          caption:
            'Send formatted Hindi & English Udhari payment reminders with a dynamic UPI QR card and direct GPay, PhonePe, Paytm, and BHIM UPI pay link.',
          highlights: ['Dynamic UPI QR Card', 'Direct upi://pay Link', 'Pre-Filled Hindi/English Copy'],
        },
        'bill-history': {
          title: 'Bill History & Buyer Directory',
          categoryLabel: 'Billing & Print',
          caption:
            'Filter past bills by Thermal or Multi-Bill A4, search by invoice number, patient, phone, or medicine name, and manage repeat pharmacist buyers.',
          highlights: ['Instant Invoice Search', 'Thermal & A4 Filter', 'Saved Buyer Profiles'],
        },
        'drive-vault': {
          title: 'Google Drive Auto-Backup Vault',
          categoryLabel: 'Udhari & Cloud',
          caption:
            'Private cloud auto-backup connected directly to your own Google Drive with one-tap Backup Now, Restore, and Disconnect controls.',
          highlights: ['Your Personal Google Drive', 'One-Tap Backup & Restore', 'Zero Third-Party Servers'],
        },
        notifications: {
          title: 'Notification & Restock Center',
          categoryLabel: 'Inventory & Alerts',
          caption:
            'Dedicated alerts for Expiry, Udhar, and Low Stock items with one-tap +5 quick restock and instant Telegram or WhatsApp shortbook sharing.',
          highlights: ['Expiry, Udhar & Low Stock Tabs', 'Quick +5 Pack Restock', 'Export to Telegram / WhatsApp'],
        },
        'control-center': {
          title: 'Store & Licence Control Center',
          categoryLabel: 'Inventory & Alerts',
          caption:
            'Manage operator profile, Drug Licence numbers, shop address, receiver UPI ID, appearance themes, Telegram bots, and Drive vault settings.',
          highlights: ['Store & DL Profile', 'Receiver UPI Configuration', 'Owner PIN & Preferences'],
        },
        'telegram-hub': {
          title: 'Free Telegram Automated Alerts Hub',
          categoryLabel: 'Inventory & Alerts',
          caption:
            '100% free optional Telegram bot digests for near-expiry stock, low-stock shortbooks, and 15-day / 30-day overdue Udhari accounts — delivered straight to your personal chat or store team group.',
          highlights: ['100% Free (₹0 SMS Fees)', 'Expiry, Low Stock & 15d/30d Udhari', 'Personal or Team Group ID'],
        },
        'recycle-bin': {
          title: '10-Day Cloud Recycle Bin',
          categoryLabel: 'Udhari & Cloud',
          caption:
            'Accidental deletion protection for medicines, customers, and buyers with 10-day retention and one-tap Restore or Restore All.',
          highlights: ['10-Day Safety Window', 'Search Deleted Batches', 'One-Tap Restore All'],
        },
      },
    },
    telegramAlerts: {
      eyebrow: '100% Free Automation · ₹0 SMS Gateway Fees · Direct to Your Telegram',
      heading: 'Automated Telegram Alerts for Expiry, Low Stock & 15 / 30-Day Udhari — Completely Free',
      subheading:
        'Never lose money to expired stock, empty shelves, or forgotten customer credit. Pharma Care includes a built-in Telegram Alerts Hub at ₹0 cost — sending instant digests straight from your device to your personal Telegram or store team group.',
      costPrivacyFacts: [
        {
          metric: '₹0 Forever',
          title: 'Zero SMS Pack or API Fees',
          detail:
            'Legacy pharmacy tools charge extra for SMS gateways or paid WhatsApp APIs. Pharma Care Telegram Alerts are 100% lifetime free with unlimited digests.',
        },
        {
          metric: '15d & 30d Buckets',
          title: 'Smart Overdue Udhari Escalation',
          detail:
            'Automatically flags customer credit accounts crossing 15 days and 30+ days overdue so you follow up on time and protect shop cash flow.',
        },
        {
          metric: 'Direct & Private',
          title: 'Personal Chat or Team Group Only',
          detail:
            'Completely optional and user-controlled. Alerts are transmitted directly from your device to your chosen Telegram Chat ID or staff group — never stored on any company server.',
        },
      ],
      setupTitle: 'Quick 3-Step Setup Inside Pharma Care',
      setupSteps: [
        {
          step: '01',
          title: 'Open & Start Alert Bot',
          detail: 'Tap Start Bot inside Telegram Alerts Hub to activate the ready-to-use alert bot.',
        },
        {
          step: '02',
          title: 'Add Personal or Team Group ID',
          detail: 'Use the built-in instant ID helper to link your own Telegram chat or your pharmacy team group.',
        },
        {
          step: '03',
          title: 'Verify with Test Connection Alert',
          detail: 'Tap Send Test Connection Alert, confirm instant delivery on Telegram, and save settings.',
        },
      ],
      previewLabel: 'Interactive Telegram Digest Preview',
      previewHeaderTitle: 'PharmaCare Alert Bot',
      previewHeaderSubtitle: 'Automated Free Store Digest · Direct to Owner / Team Group',
      realAppCaption: 'Real Android Telegram Alerts Hub',
      zoomAppLabel: 'Inspect Screen',
      closeZoomAria: 'Close Telegram Alerts Hub full screen preview',
      tabs: {
        expiry: {
          label: 'Expiry Alerts',
          shortLabel: 'Expiry',
          digestTitle: 'Near-Expiry Batch Digest',
          digestMeta: 'Automated Daily Check · Return or Prioritize Sale Before Loss',
          summaryNote: 'Actionable batch numbers, rack codes, and days remaining delivered automatically before medicines expire.',
          rows: [
            {
              name: 'Augmentin 625 Duo (10 Tab)',
              meta: 'Batch AG26K902 · Rack C1 · Stock: 4 Strips',
              status: '26d Left · Urgent',
              tone: 'danger',
            },
            {
              name: 'Montair LC Tablet',
              meta: 'Batch ML26H114 · Rack B3 · Stock: 9 Strips',
              status: '42d Left · Returnable',
              tone: 'warn',
            },
            {
              name: 'Azithral 500mg (5 Tab)',
              meta: 'Batch AZ26P309 · Rack A2 · Stock: 6 Strips',
              status: '58d Left · Priority',
              tone: 'info',
            },
          ],
        },
        lowStock: {
          label: 'Low Stock Alerts',
          shortLabel: 'Low Stock',
          digestTitle: 'Low & Out-of-Stock Shortbook',
          digestMeta: 'Threshold ≤ 5 Packs · Ready to Forward to Distributor',
          summaryNote: 'Instant shortbook digest sent straight to owner or purchasing staff so fast-moving SKUs never run dry.',
          rows: [
            {
              name: 'Gudcef 200 Tablet',
              meta: 'Limit: 5 Packs · Rack B1 · Last Buy ₹142',
              status: 'Only 1 Pack Left',
              tone: 'danger',
            },
            {
              name: 'Pan-D Capsule (15s)',
              meta: 'Limit: 5 Packs · Rack A4 · Fast Moving',
              status: 'Only 2 Packs Left',
              tone: 'warn',
            },
            {
              name: 'Dolo 650mg Strip',
              meta: 'Limit: 10 Packs · Rack A1 · Counter Essential',
              status: 'Only 4 Packs Left',
              tone: 'warn',
            },
          ],
        },
        udhari: {
          label: '15d & 30d Udhari',
          shortLabel: '15d / 30d Udhari',
          digestTitle: '15-Day & 30-Day Overdue Udhari Digest',
          digestMeta: 'Credit Recovery Tracker · Automated Aging Thresholds',
          summaryNote: 'Highlights every pending credit account crossing 15 days and 30+ days so you can trigger WhatsApp UPI QR recovery in one tap.',
          rows: [
            {
              name: 'Shiva Clinic · ₹6,820 Due',
              meta: 'Last Bill: 34 days ago · Overdue Bucket: 30+ Days',
              status: '30d+ Alert · Follow Up',
              tone: 'danger',
            },
            {
              name: 'Ramesh Verma · ₹1,450 Due',
              meta: 'Last Bill: 17 days ago · Overdue Bucket: 15+ Days',
              status: '15d+ Alert · Remind',
              tone: 'warn',
            },
            {
              name: 'Anil Medical Agency · ₹3,200 Due',
              meta: 'Last Bill: 15 days ago · Overdue Bucket: 15+ Days',
              status: '15d+ Alert · UPI Ready',
              tone: 'info',
            },
          ],
        },
      },
    },
    features: {
      eyebrow: 'Complete Pharmacy Operating Stack',
      heading: 'Engineered for High-Speed Pharmacies & Medical Stores',
      subheading:
        'Every workflow from distributor purchase entry and Schedule H1/X logs to instant Bluetooth thermal printing and WhatsApp Udhari reminders runs locally with zero lag — completely free for life.',
      items: {
        'inventory-alerts': {
          title: 'Smart Inventory & Batch / Expiry Alerts',
          subtitle: 'Rack, HSN, MRP, Low Stock & Near-Expiry Control',
          description:
            'Track every strip, bottle, and vial by exact batch number, rack code, HSN, MRP, purchase rate, and live margin percentage. Automatic alerts surface near-expiry stock and low-pack thresholds before shelves run dry.',
          specs: ['Rack & Salt Search', 'Near-Expiry Countdown', '10-Day Recycle Bin', 'Quick +5 Restock'],
        },
        'gst-billing': {
          title: 'Retail & Wholesale GST Billing',
          subtitle: 'Tax Invoice, Delivery Challan, Hold Bills & Multi-Format Print',
          description:
            'Switch seamlessly between retail cash memos and B2B wholesale GST tax invoices with automatic CGST/SGST slab calculation, Delivery Challans, Hold Bills, 58mm/80mm Bluetooth thermal printing, and ISO A4/A5 PDF export.',
          specs: ['58mm & 80mm Thermal', 'ISO A4 / A5 PDF', 'CGST + SGST Auto-Split', 'Hold & Resume Bills'],
        },
        'udhari-khata': {
          title: 'Customer Udhari Khata & WhatsApp UPI Reminders',
          subtitle: 'Faster Credit Recovery with Dynamic UPI QR',
          description:
            'Maintain transparent customer credit (Udhari) and payment (Jama) ledgers with 30+ day overdue filters. Share pre-filled Hindi/English WhatsApp reminders embedded with a dynamic UPI QR card and direct GPay/PhonePe/Paytm pay link.',
          specs: ['Dynamic UPI QR Card', '30+ Day Overdue Filter', 'Jama / Credit History', 'One-Tap WhatsApp Share'],
        },
        'barcode-ocr': {
          title: 'Built-In Barcode & Medicine Label OCR Scanner',
          subtitle: 'Camera-Powered Counter Speed — Zero Extra Hardware',
          description:
            'Scan medicine strip barcodes and printed batch/expiry labels directly using your Android phone or tablet camera to add stock or ring up counter bills in seconds without manual typing errors.',
          specs: ['EAN / QR Barcode Scan', 'Batch & Expiry OCR', 'Instant Cart Lookup', 'Works 100% Offline'],
        },
        'pharmacy-erp': {
          title: 'Full Pharmacy ERP Suite',
          subtitle: 'Purchase Ledger, Schedule H1/X, Cashbook, P&L & CA-Ready GST',
          description:
            'Run complete back-office pharmacy accounting from one workspace: distributor purchase ledgers, sales & purchase returns, automated shortbook, Schedule H1/X registers, daily cashbook, profit & loss reports, banking logs, Owner 4-digit PIN protection, and CA-ready GST CSV exports.',
          specs: ['Distributor Purchase Ledger', 'Schedule H1 / X Register', 'Cashbook, Banking & P&L', 'Owner 4-Digit PIN Lock'],
        },
        'private-drive': {
          title: 'Private Offline-First + Personal Google Drive Sync',
          subtitle: 'Zero Third-Party Servers — 100% User-Owned Vault',
          description:
            'All records live locally in an on-device Room database so billing never stops when Wi-Fi drops. Optional Google Drive backup uses restricted drive.appdata and drive.file scopes strictly inside your own Google account.',
          specs: ['Local Room Database', 'Encrypted GZIP Vault', 'Multi-Device Restore', 'Zero External Servers'],
        },
        'adaptive-ui': {
          title: 'Universal Adaptive UI Across Every Counter Screen',
          subtitle: 'Phones, Foldables, Tablets & Windows Desktop',
          description:
            'Fluid layouts scale cleanly from compact one-handed Android phones at busy counters to wide dual-pane tablets, foldables, and Windows desktop workstations — all synced via your own personal backup vault.',
          specs: ['120Hz Responsive Layout', 'Foldable & Tablet Ready', 'Windows Desktop Companion', 'Dark & Light Store Themes'],
        },
        'telegram-alerts': {
          title: '100% Free Automated Telegram Alerts Hub',
          subtitle: 'Expiry, Low Stock & 15-Day / 30-Day Udhari — Zero SMS Cost',
          description:
            'Get automatic Telegram digests in your personal chat or store team group whenever batches approach expiry, stock drops below limit, or customer Udhari crosses 15-day and 30-day overdue milestones — completely free forever.',
          specs: ['Expiry & Low Stock Bot', '15-Day & 30-Day Udhari', 'Personal or Team Group', '₹0 Free (Zero SMS Fees)'],
        },
      },
    },
    comparison: {
      eyebrow: 'Modern Counter Architecture',
      heading: 'Legacy Desktop Billing Software vs Pharma Care',
      subheading:
        'Replace bulky counter PCs, annual AMC renewal fees, and third-party server risks with a 100% lifetime-free, offline-first system you fully control.',
      colArea: 'Operational Area',
      colLegacy: 'Old Desktop / Paid Cloud Software',
      colPharmaCare: 'Pharma Care (Lifetime Free & Private)',
      rows: [
        {
          category: 'Cost & Yearly Renewals',
          legacy: 'Heavy upfront license fees (₹8,000–₹25,000) plus mandatory annual AMC / subscription lock-in.',
          pharmaCare: '100% Lifetime Free (₹0 forever). No monthly rent, no yearly renewal, and no feature paywalls.',
        },
        {
          category: 'Data Privacy & Theft Risk',
          legacy: 'Store sales, margins, and customer phone numbers uploaded to vendor-controlled central servers.',
          pharmaCare: 'Zero company servers exist. Neither the developer nor any third party can ever view or steal your data.',
        },
        {
          category: 'Counter Hardware & Setup',
          legacy: 'Requires bulky desktop PC, UPS battery, wired scanner, and paid technician visits.',
          pharmaCare: 'Runs immediately on your Android phone, tablet, foldable, or Windows PC in under 2 minutes.',
        },
        {
          category: 'Internet & Power Cuts',
          legacy: 'Cloud POS locks up during weak mobile data; desktop PCs shut down during power cuts.',
          pharmaCare: '100% offline-first local Room database keeps billing and stock deduction running even in Airplane Mode.',
        },
        {
          category: 'Thermal & WhatsApp Billing',
          legacy: 'Complex printer drivers, dot-matrix paper jams, and manual PDF forwarding.',
          pharmaCare: 'One-tap 58mm/80mm Bluetooth thermal print, ISO A4/A5 PDF, and instant WhatsApp share.',
        },
        {
          category: 'Udhari Recovery',
          legacy: 'Paper notebooks or static ledger screens with no automated UPI payment links.',
          pharmaCare: 'Built-in Udhari Khata with 30+ day overdue tracking and WhatsApp dynamic UPI QR cards.',
        },
        {
          category: 'Barcode & Label Entry',
          legacy: 'Requires separate USB barcode gun; batch and expiry dates typed manually.',
          pharmaCare: 'Built-in phone camera barcode & medicine label OCR scanner right inside inventory and billing.',
        },
        {
          category: 'Expiry, Low Stock & Udhari Alerts',
          legacy: 'Requires paid monthly SMS packs or costly third-party WhatsApp API subscriptions.',
          pharmaCare: '100% Free Automated Telegram Alerts for Expiry, Low Stock, and 15-day / 30-day overdue Udhari.',
        },
      ],
    },
    privateSync: {
      eyebrow: 'Zero-Server Data Ownership',
      heading: 'How Private Sync Keeps Your Store Data Strictly Yours',
      subheading:
        'We never host a central database of your bills, margins, or customer Udhari. Backups flow straight from your device to your own personal Google Drive over HTTPS/TLS.',
      step1Tag: 'Step 01',
      step1Title: 'Offline Phone',
      step1Desc:
        'Every invoice, batch stock update, and Udhari entry writes instantly to your local Android Room database with zero internet dependency.',
      step2Tag: 'Step 02',
      step2Title: 'Encrypted GZIP Archive',
      step2Desc:
        'When optional cloud backup runs, Pharma Care creates a compact atomic GZIP snapshot on-device and transmits it directly over HTTPS/TLS.',
      step3Tag: 'Step 03',
      step3Title: 'Your Personal Google Drive',
      step3DescBefore: 'Saved exclusively inside your private ',
      step3DescMid: ' & ',
      step3DescAfter:
        ' scope. Restore seamlessly across your own phone, tablet, or Windows PC — zero middleman servers.',
      limitedUseNote:
        'Adheres strictly to the Google API Services User Data Policy (Limited Use). Unrelated Google Drive files are never read or accessed.',
      readPolicy: 'Read Privacy Policy',
    },
    faq: {
      eyebrow: 'Frequently Asked Questions',
      heading: 'Clear Answers on Lifetime Free Pricing, Privacy, GST & Printers',
      items: [
        {
          id: 'lifetime-free',
          question: 'Is Pharma Care really 100% Lifetime Free, or will it ask for subscription money later?',
          answer:
            'Pharma Care is 100% Lifetime Free (₹0 forever) with zero monthly subscription, zero yearly AMC, and zero trial lock. Because the app operates locally on your device without any central company servers, our ongoing hosting cost is ₹0 — allowing every pharmacy feature to stay free permanently.',
        },
        {
          id: 'privacy',
          question: 'Can the developer or anyone else see, collect, or steal my store data?',
          answer:
            'No — it is technically impossible. Pharma Care has zero central servers, zero external databases, and zero data-collection telemetry. Your bills, stock, purchase rates, margins, and customer phone numbers never leave your device unless YOU choose to back them up directly into your own personal Google Drive. You can verify this anytime by using the app in Airplane Mode, and you can lock sensitive margins behind a 4-digit Owner PIN.',
        },
        {
          id: 'telegram-alerts',
          question: 'Are automated Telegram Alerts for Expiry, Low Stock, and 15/30-day Udhari also free?',
          answer:
            'Yes — 100% free with zero SMS pack fees or hidden charges. Inside Pharma Care’s Telegram Alerts Hub, you can optionally link your personal Telegram Chat ID or your store team Group ID to automatically receive near-expiry alerts, low-stock shortbooks, and 15-day & 30-day overdue Udhari reminders directly from your device.',
        },
        {
          id: 'offline',
          question: 'Does Pharma Care work completely offline without internet?',
          answer:
            'Yes. Pharma Care is engineered offline-first using local on-device storage (Android Room database). You can search medicines, deduct stock, print 58mm/80mm thermal receipts, generate A4 GST PDFs, and update Udhari Khata with zero internet connectivity.',
        },
        {
          id: 'drive-backup',
          question: 'How does Google Drive backup work, and what permissions does it use?',
          answer:
            'Google Drive backup is completely optional. If you sign in with your Google account, Pharma Care requests only restricted Google scopes (drive.appdata and drive.file) strictly to upload and restore your compressed Pharma Care backup archives in your own private Drive folder. It never reads unrelated personal files and fully complies with the Google API Services User Data Policy (Limited Use).',
        },
        {
          id: 'thermal-printers',
          question: 'Which Bluetooth thermal printers and paper sizes are supported?',
          answer:
            'Pharma Care supports standard ESC/POS 58mm and 80mm Bluetooth thermal printers directly from Android, plus ISO A4, A5 Portrait/Landscape, Letter, and Legal PDF invoices for laser or inkjet printers.',
        },
        {
          id: 'gst-billing',
          question: 'Does it support both Retail Cash Memos and Wholesale GST Tax Invoices?',
          answer:
            'Yes. You can issue Retail Cash Memos with Drug Licence numbers and MRP savings, as well as B2B Wholesale GST Tax Invoices with HSN codes, batch/expiry columns, PTR rates, trade discounts, automatic CGST/SGST slab breakdowns, Delivery Challans, and CA-ready GST CSV exports.',
        },
        {
          id: 'tablets',
          question: 'Can I use Pharma Care on Android tablets, foldables, or multiple devices?',
          answer:
            'Yes. Pharma Care features an adaptive layout tailored for phones, foldables, and large counter tablets, alongside Windows desktop support. Using your own Google Drive backup vault, you can securely restore and sync your pharmacy store across your own devices.',
        },
        {
          id: 'non-medical',
          question: 'Is Pharma Care an online pharmacy or medical advice app?',
          answer:
            'No. Pharma Care (com.pharmacare.prabhat) is strictly a B2B retail and wholesale shop inventory, stock management, and GST billing utility for licensed chemist shops and medical stores. It does not offer medical advice, diagnosis, treatment, prescriptions, or online medicine sales.',
        },
      ],
    },
    developerSupport: {
      eyebrow: 'Independent Developer Support · 100% Optional',
      heading: 'Support the Independent Creator Behind Pharma Care',
      subheading:
        'Pharma Care stays 100% Lifetime Free (₹0 forever) with zero ads and zero subscription lock-in. If the app saves time or money at your pharmacy counter, you can voluntarily support ongoing development via UPI.',
      voluntaryNoticeTitle: 'Completely Voluntary — App Always Stays ₹0 Free',
      voluntaryNoticeBody:
        'Every billing, GST, inventory, Udhari, and Telegram alert feature remains unlocked forever whether you contribute or not.',
      developerCardEyebrow: 'Direct Developer Contact',
      developerName: 'Prabhat Singh',
      developerRole: 'Independent Android Developer · Creator of Pharma Care',
      callLabel: 'Call Developer',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Email',
      copyPhoneAria: 'Copy developer phone number',
      copiedShort: 'Copied',
      whySupportHeading: 'How Your Support Helps Pharma Care',
      whySupportPoints: [
        'Keeps Pharma Care 100% free, ad-free, and independent without external investor pressure.',
        'Supports regular Android, tablet, Windows, and GST invoice compliance updates.',
        'Powers direct one-on-one developer help for store setups, thermal printers, and feedback.',
      ],
      qrStudioTitle: 'Scan UPI QR to Support',
      qrStudioSubtitle: 'Live scannable UPI QR generated directly for Prabhat Singh',
      payeeVerifiedLabel: 'Verified Payee',
      amountSelectorLabel: 'Choose Voluntary Amount (Optional)',
      anyAmountLabel: 'Any Amount',
      customAmountLabel: 'Or enter custom amount (INR)',
      customAmountPlaceholder: 'e.g. 151',
      amountErrorInvalid: 'Enter a valid number (up to 2 decimal places).',
      amountErrorRange: 'Enter an amount between ₹1 and ₹1,00,000.',
      qrStatusAny: 'Open UPI QR · Enter any amount in your UPI app',
      qrStatusFixedPrefix: 'Pre-filled amount:',
      upiIdLabel: 'Official UPI ID',
      copyUpiBtn: 'Copy UPI ID',
      copiedUpiBtn: 'UPI ID Copied!',
      upiPhoneLabel: 'UPI Mobile Number',
      copyUpiPhoneBtn: 'Copy Number',
      copiedUpiPhoneBtn: 'Number Copied!',
      downloadQrBtn: 'Save QR Image to Scan in UPI App',
      downloadedQrBtn: 'QR Image Saved!',
      galleryScanTip:
        'Tip: Scan this QR directly, or tap Save QR and choose "Upload from Gallery" inside GPay, PhonePe, or Paytm (works without UPI link risk alerts).',
      supportedAppsLabel: 'Works with GPay · PhonePe · Paytm · BHIM · Any UPI App',
      qrCanvasAria: 'UPI QR code for Prabhat Singh at pharmacare@nyes',
    },
    finalCta: {
      eyebrowPrefix: '100% Lifetime Free · Package ID:',
      heading: 'Upgrade Your Pharmacy Counter to Fast, Private, Lifetime-Free GST Billing',
      subheading:
        'Install Pharma Care from Google Play and manage batches, expiry alerts, thermal receipts, A4 invoices, and Udhari Khata with ₹0 fees and 100% ownership of your store data.',
      primaryBtn: 'Get Pharma Care Free on Google Play',
      secondaryBtn: 'Contact Developer',
    },
    footer: {
      developedBy: 'Developed by Prabhat Singh',
      home: 'Home',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      googlePlay: 'Google Play',
      nonMedicalTitle: 'Non-Medical B2B Utility Disclaimer:',
      nonMedicalBody:
        'Pharma Care (com.pharmacare.prabhat) is strictly a B2B retail and wholesale medical shop inventory, stock management, and GST billing software utility for licensed pharmacies and chemist stores. It does not provide medical advice, diagnosis, treatment, clinical prescriptions, or online sale/delivery of medicines.',
      limitedUseTitle: 'Google API Services Limited Use Notice:',
      limitedUseBodyBefore: 'Optional cloud backup uses restricted Google Drive scopes (',
      limitedUseBodyMid: ' and ',
      limitedUseBodyAfter:
        ') solely to save and restore your own pharmacy backup archives, adhering to the Google API Services User Data Policy including Limited Use requirements.',
      copyright: '© 2026 Pharma Care. All rights reserved.',
      officialWebsite: 'Official website: https://mypharmacare.in/',
    },
  },
  hi: {
    nav: {
      trustFacts: 'फ्री व प्राइवेसी फैक्ट्स',
      screenshots: 'स्क्रीनशॉट्स',
      features: 'फीचर्स',
      compare: 'तुलना',
      faq: 'सवाल-जवाब',
      support: 'डेवलपर सपोर्ट',
      downloadApp: 'ऐप डाउनलोड करें',
      privacyPolicy: 'प्राइवेसी पॉलिसी',
      termsOfService: 'सेवा की शर्तें',
      openMenu: 'नेविगेशन मेन्यू खोलें',
      closeMenu: 'नेविगेशन मेन्यू बंद करें',
      languageSwitcherLabel: 'वेबसाइट की भाषा बदलें',
    },
    hero: {
      eyebrowPlatform: '100% लाइफटाइम फ्री · जीरो सब्सक्रिप्शन',
      eyebrowTag: 'जीरो सर्वर · जीरो डेटा कलेक्शन',
      headlinePrefix: 'हर मेडिकल स्टोर और फार्मेसी के लिए ',
      headlineAccent: 'जीएसटी बिलिंग, इन्वेंट्री और उधारी खाता',
      headlineSuffix: ' — बिल्कुल फ्री और 100% सुरक्षित',
      subheadline:
        'एंड्रॉइड फोन, टैबलेट और विंडोज के लिए 100% लाइफटाइम फ्री, ऑफलाइन-फर्स्ट फार्मेसी ऐप। बैच/एक्सपायरी अलर्ट, 58mm/80mm थर्मल व A4 GST बिलिंग और व्हाट्सएप UPI उधारी रिमाइंडर मैनेज करें — बिना किसी कंपनी सर्वर के, ताकि न डेवलपर और न कोई अन्य आपका डेटा कभी देख या चुरा सके।',
      primaryCta: 'Google Play से फ्री डाउनलोड करें',
      secondaryCta: 'फ्री और प्राइवेसी के फैक्ट्स पढ़ें',
      spec1: '₹0 लाइफटाइम फ्री (कोई AMC नहीं)',
      spec2: '0 बाहरी सर्वर (एयरप्लेन मोड में भी चले)',
      spec3: '58mm / 80mm थर्मल और A4 GST PDF',
      topGuaranteeFreeLabel: '100% लाइफटाइम फ्री',
      topGuaranteeFreeValue: '₹0 मासिक शुल्क · ₹0 सालाना AMC · कोई ट्रायल लॉक नहीं',
      topGuaranteePrivacyLabel: 'जीरो डेटा कलेक्शन',
      topGuaranteePrivacyValue: 'कोई कंपनी सर्वर ही नहीं — डेवलपर भी आपका डेटा नहीं देख सकता',
    },
    trustFacts: {
      eyebrow: 'पूर्ण पारदर्शिता · ठोस तकनीकी तथ्य (Fact-by-Fact Proof)',
      heading: '100% लाइफटाइम फ्री और 100% प्राइवेट — हवा-हवाई वादे नहीं, ठोस तकनीकी फैक्ट्स देखें',
      subheading:
        'किसी भी बिलिंग ऐप पर भरोसा करने से पहले हर मेडिकल स्टोर मालिक के मन में दो सबसे बड़े सवाल होते हैं: "क्या यह ऐप बाद में पैसे माँगेगा?" और "क्या ऐप बनाने वाला या कोई और मेरी बिक्री, मुनाफा या ग्राहकों का डेटा चुरा सकता है?" नीचे हर बात का सीधा तकनीकी प्रमाण पढ़ें।',
      freeColumnEyebrow: 'भाग 01 · लाइफटाइम फ्री होने का तथ्य',
      freeColumnTitle: 'Pharma Care हमेशा के लिए ₹0 फ्री क्यों है? (न सब्सक्रिप्शन, न AMC)',
      freeColumnSummary:
        'इन्वेंट्री, बैच/एक्सपायरी, रिटेल व होलसेल GST बिलिंग, थर्मल/A4 प्रिंट और उधारी खाता — सभी मुख्य फीचर्स हमेशा के लिए पूरी तरह मुफ्त हैं।',
      freeFacts: [
        {
          code: 'तथ्य 01',
          title: '₹0 सब्सक्रिप्शन, ₹0 सालाना AMC और कोई छुपा हुआ पेवॉल नहीं',
          detail:
            'इसमें न कोई 7-दिन का ट्रायल लॉक है, न मासिक किराया, न प्रति बिल चार्ज और न ही सालाना रिन्यूअल फीस। आप पहले दिन से ही अनलिमिटेड बिल, स्टॉक और उधारी खाता बिना एक रुपया दिए चला सकते हैं।',
          proofLabel: 'हमेशा के लिए ₹0 शुल्क',
        },
        {
          code: 'तथ्य 02',
          title: 'यह ऐप हमेशा फ्री कैसे रह सकता है? (हमारा सर्वर खर्च ₹0 है)',
          detail:
            'अन्य फार्मेसी सॉफ्टवेयर ₹3,000 से ₹15,000/साल इसलिए लेते हैं क्योंकि वे आपका डेटा अपने बड़े क्लाउड सर्वर पर रखते हैं जिसका किराया हर महीने जाता है। Pharma Care सीधे आपके फोन में चलता है और बैकअप आपकी खुद की Google Drive में जाता है — इसलिए हमारा सर्वर खर्च ₹0 है और हमें आपसे पैसे लेने की जरूरत ही नहीं।',
          proofLabel: 'जीरो सर्वर लागत',
        },
        {
          code: 'तथ्य 03',
          title: 'आपका डेटा कभी बंधक नहीं बनता — कभी भी पूरा एक्सपोर्ट करें',
          detail:
            'आप अपने बिल A4 PDF में, CA के लिए GST रिपोर्ट CSV में और पूरा डेटा GZIP बैकअप में कभी भी निकाल सकते हैं। किसी पेड प्लान के बिना भी आपका पूरा रिकॉर्ड हमेशा आपके हाथ में रहता है।',
          proofLabel: '100% आज़ाद डेटा',
        },
      ],
      privacyColumnEyebrow: 'भाग 02 · जीरो डेटा कलेक्शन का तकनीकी प्रमाण',
      privacyColumnTitle: 'न मैं (डेवलपर) और न ही कोई और आपका डेटा क्यों नहीं ले या चुरा सकता?',
      privacyColumnSummary:
        'Pharma Care में प्राइवेसी केवल लिखी हुई पॉलिसी नहीं है — ऐप की तकनीकी बनावट ही ऐसी है कि इसमें डेटा कलेक्ट करने का कोई रास्ता या सर्वर मौजूद ही नहीं है।',
      privacyFacts: [
        {
          code: 'तथ्य 01',
          title: 'कोई कंपनी सर्वर, क्लाउड डेटाबेस या एडमिन पैनल मौजूद ही नहीं है',
          detail:
            'Pharma Care किसी भी सेंट्रल सर्वर से जुड़ा नहीं है। अगर मैं (प्रभात सिंह — इस ऐप का डेवलपर) भी चाहूँ कि आपकी दुकान की बिक्री, खरीद दर (Purchase Rate), मार्जिन या ग्राहकों के मोबाइल नंबर देख लूँ, तो ऐसा कोई सर्वर ही नहीं है जहाँ आपका डेटा जाता हो।',
          proofLabel: '0 बैकएंड सर्वर',
        },
        {
          code: 'तथ्य 02',
          title: '100% ऑफलाइन लोकल स्टोरेज — एयरप्लेन मोड में खुद जाँच करें',
          detail:
            'आपकी हर दवा, बैच, बिल और उधारी केवल आपके अपने फोन के सुरक्षित Android Room डेटाबेस में सेव होती है। असली सबूत: अपने फोन का Airplane Mode (Wi-Fi व इंटरनेट बंद) ऑन करें — बिलिंग, स्टॉक सर्च और प्रिंटिंग 100% स्पीड से चलती रहेगी। इससे साबित होता है कि बैकग्राउंड में कोई डेटा कहीं नहीं भेजा जाता।',
          proofLabel: 'एयरप्लेन मोड में प्रमाणित',
        },
        {
          code: 'तथ्य 03',
          title: 'वैकल्पिक Google Drive बैकअप सीधे आपके अपने अकाउंट में जाता है',
          detail:
            'यदि आप क्लाउड बैकअप ऑन करते हैं, तो आपकी GZIP बैकअप फाइल HTTPS/TLS के जरिए सीधे आपके फोन से आपकी अपनी Google Drive में जाती है — बीच में कोई तीसरा सर्वर नहीं होता। ऐप केवल Google के सीमित drive.appdata व drive.file स्कोप का उपयोग करता है। आपका Google पासवर्ड या Drive एक्सेस न डेवलपर के पास है न किसी और के पास।',
          proofLabel: 'सीधा फोन → आपकी Drive',
        },
        {
          code: 'तथ्य 04',
          title: 'जीरो ट्रैकिंग, जीरो डेटा सेलिंग और 4-अंकों का Owner PIN लॉक',
          detail:
            'ऐप में न कोई विज्ञापन ट्रैकर है, न कॉन्टैक्ट/SMS चोरी करने वाली परमिशन, और न ही कोई एनालिटिक्स जासूसी। काउंटर पर सुरक्षा के लिए आप अपनी खरीद कीमत, मुनाफा (Margin) और सेटिंग्स को अपने 4-अंकों के Owner PIN से लॉक कर सकते हैं ताकि स्टाफ भी गोपनीय मार्जिन न देख सके।',
          proofLabel: 'डिवाइस पर Owner PIN लॉक',
        },
      ],
      verifyStrip: [
        { metric: '₹0 / लाइफटाइम', label: 'न सब्सक्रिप्शन, न रिन्यूअल, न कोई छुपी AMC' },
        { metric: '0 सर्वर', label: 'डेवलपर या किसी कंपनी के पास आपका कोई डेटा नहीं जाता' },
        { metric: 'एयरप्लेन मोड', label: '100% ऑफलाइन चलता है — खुद जाँच करके देखें' },
        { metric: '100% मालिकाना हक', label: 'आपका फोन Room DB + आपकी अपनी Google Drive' },
      ],
      developerNoteTitle: 'डेवलपर (प्रभात सिंह) का सीधा पारदर्शिता संदेश',
      developerNoteBody:
        'Pharma Care (com.pharmacare.prabhat) इसी उद्देश्य से बनाया गया है कि दुनिया भर के हर केमिस्ट और मेडिकल स्टोर मालिक के पास एक तेज़, आधुनिक और भरोसेमंद सॉफ्टवेयर हो — जिसके लिए न सालाना किराया देना पड़े और न ही अपनी दुकान का गोपनीय डेटा किसी अनजान कंपनी के सर्वर पर सौंपना पड़े।',
      readPolicyCta: 'Google द्वारा सत्यापित पूरी प्राइवेसी पॉलिसी पढ़ें',
    },
    phoneMockup: {
      offlineReady: 'ऑफलाइन रेडी',
      medicalStore: 'मेडिकल स्टोर',
      dlVerified: 'लाइफटाइम फ्री',
      tapHint: 'नीचे दिए टैब पर क्लिक करके मॉड्यूल देखें',
      tabs: {
        inventory: { label: 'इन्वेंट्री', shortLabel: 'इन्वेंट्री' },
        billing: { label: 'GST बिलिंग', shortLabel: 'GST बिल' },
        udhari: { label: 'उधारी खाता', shortLabel: 'उधारी' },
        analytics: { label: 'ERP रिपोर्ट', shortLabel: 'ERP' },
      },
      inventoryStats: {
        activeSkus: 'कुल दवाएं',
        lowStock: 'कम स्टॉक',
        expAlert: 'एक्सपायरी अलर्ट',
        margin: 'मार्जिन',
        safe: 'सुरक्षित',
        lowExpiry: 'कम 4 · 26 दिन शेष',
      },
      billingCard: {
        title: 'होलसेल GST टैक्स इनवॉइस',
        taxableValue: 'टैक्सेबल मूल्य',
        gstSplit: 'CGST (6%) + SGST (6%)',
        grandTotal: 'कुल राशि',
        thermalBtn: 'BT थर्मल प्रिंट',
        a4Btn: 'A4 PDF / व्हाट्सएप',
      },
      udhariCard: {
        totalPending: 'कुल बकाया उधारी',
        overdueTitle: '30+ दिन से बकाया',
        overdueAccounts: '3 खाते',
        due1: '12 दिन बकाया · UPI तैयार',
        due2: '34 दिन ओवरड्यू · रिमाइंडर',
        upiBanner:
          'व्हाट्सएप UPI QR कार्ड में पहले से भरी राशि के साथ सीधा GPay / PhonePe / Paytm लिंक जाता है।',
      },
      erpCard: {
        title: 'फार्मेसी ERP व वॉल्ट',
        pinBadge: 'Owner PIN सुरक्षित',
        todaySales: 'आज की बिक्री',
        netMargin: 'अनुमानित मार्जिन',
        row1Label: 'शेड्यूल H1 / X रजिस्टर',
        row1Value: 'तैयार',
        row2Label: 'CA-रेडी GSTR CSV',
        row2Value: 'एक्सपोर्ट योग्य',
        row3Label: 'निजी Google Drive वॉल्ट',
        row3Value: 'एन्क्रिप्टेड GZIP',
      },
      chips: [
        { label: '₹0 लाइफटाइम फ्री', detail: 'न AMC, न ट्रायल लॉक' },
        { label: 'जीरो डेटा सर्वर', detail: '100% ऑफलाइन-फर्स्ट' },
        { label: 'निजी Drive सिंक', detail: 'सिर्फ आपका अकाउंट' },
        { label: 'इंस्टेंट थर्मल प्रिंट', detail: '58mm और 80mm BT' },
      ],
    },
    screenshots: {
      eyebrow: 'असली एंड्रॉइड ऐप इंटरफेस',
      heading: 'मेडिकल स्टोर काउंटर पर Pharma Care की असली झलक',
      subheading:
        'नीचे दिए गए सभी 13 स्क्रीनशॉट्स सीधे असली एंड्रॉइड ऐप से लिए गए हैं — जिनमें इन्वेंट्री बैच, मल्टी-बिल A4/A5, 80mm थर्मल POS, व्हाट्सएप UPI QR रिमाइंडर और आपका निजी Google Drive बैकअप वॉल्ट शामिल है।',
      filters: {
        all: 'सभी स्क्रीन',
        billing: 'बिलिंग व प्रिंट',
        inventory: 'इन्वेंट्री व अलर्ट',
        udhari: 'उधारी व क्लाउड',
      },
      zoom: 'बड़ा देखें',
      prevAria: 'पिछला स्क्रीनशॉट',
      nextAria: 'अगला स्क्रीनशॉट',
      closePreviewAria: 'फुल स्क्रीनशॉट बंद करें',
      items: {
        inventory: {
          title: 'स्मार्ट इन्वेंट्री डैशबोर्ड',
          categoryLabel: 'इन्वेंट्री व अलर्ट',
          caption:
            'लाइव दवा संख्या, स्टॉक वैल्यू, कम स्टॉक व एक्सपायरी अलर्ट, रैक लोकेशन, MRP बनाम खरीद मार्जिन प्रतिशत और तुरंत मल्टी-बिल लॉन्च।',
          highlights: ['बैच व रैक A1 ट्रैकिंग', 'ऑटो मार्जिन % व एक्सपायरी टैग', 'तुरंत मल्टी-बिल बटन'],
        },
        multibill: {
          title: 'मल्टी-बिल स्टूडियो (A4 और A5)',
          categoryLabel: 'बिलिंग व प्रिंट',
          caption:
            'A4/A5 स्विचिंग, फार्मासिस्ट बायर चयन, स्ट्रिप/वायल कंट्रोल, कस्टम डिस्काउंट या सेल प्राइस और एक टैप में PDF या व्हाट्सएप बिल।',
          highlights: ['A4 और A5 टॉगल', 'ऑटो स्टॉक कटौती', 'PDF प्रिंट या व्हाट्सएप बिल'],
        },
        thermal: {
          title: 'थर्मल POS 80mm / 58mm',
          categoryLabel: 'बिलिंग व प्रिंट',
          caption:
            '80mm/58mm पेपर स्विचिंग, ड्रग लाइसेंस नंबर, हर आइटम का बैच व एक्सपायरी और तुरंत ब्लूटूथ थर्मल प्रिंट प्रीव्यू।',
          highlights: ['ब्लूटूथ 58mm व 80mm', 'लाइव रसीद प्रीव्यू', 'व्हाट्सएप व कॉपी कैश मेमो'],
        },
        'a4-invoice': {
          title: 'ISO A4 टैक्स व रिटेल इनवॉइस PDF',
          categoryLabel: 'बिलिंग व प्रिंट',
          caption:
            'दुकान के ड्रग लाइसेंस नंबर, बैच, एक्सपायरी, कुल बचत सारांश, शब्दों में राशि और स्कैन-टू-इंपोर्ट QR के साथ प्रिंट-रेडी A4 बिल।',
          highlights: ['ड्रग लाइसेंस 1 व 2 हेडर', 'कुल बचत सारांश', 'स्कैन-टू-इंपोर्ट QR कोड'],
        },
        'wholesale-gst': {
          title: 'होलसेल B2B GST टैक्स इनवॉइस',
          categoryLabel: 'बिलिंग व प्रिंट',
          caption:
            'HSN 3004, बैच, एक्सपायरी, फ्री मात्रा, रेट, डिस्काउंट %, CGST/SGST स्लैब सारांश और बैंक विवरण के साथ पूर्ण होलसेल B2B GST बिल।',
          highlights: ['CGST + SGST स्लैब विवरण', 'बायर DL व GSTIN हेडर', 'बैंक विवरण व राउंड-ऑफ'],
        },
        udhari: {
          title: 'उधारी खाता लेजर',
          categoryLabel: 'उधारी व क्लाउड',
          caption:
            'कुल बकाया उधारी, सक्रिय ग्राहक और 30+ दिन ओवरड्यू खातों को सीधे रिमाइंडर, जमा/+, कॉल और खाता हिस्ट्री के साथ मैनेज करें।',
          highlights: ['30+ दिन ओवरड्यू फिल्टर', 'तुरंत जमा व उधारी एंट्री', 'एक-टैप ग्राहक कॉल'],
        },
        'whatsapp-upi': {
          title: 'व्हाट्सएप UPI QR रिमाइंडर',
          categoryLabel: 'उधारी व क्लाउड',
          caption:
            'डायनामिक UPI QR कार्ड और सीधे GPay, PhonePe, Paytm व BHIM UPI पेमेंट लिंक के साथ हिंदी व अंग्रेजी में उधारी रिमाइंडर भेजें।',
          highlights: ['डायनामिक UPI QR कार्ड', 'सीधा upi://pay लिंक', 'तैयार हिंदी/अंग्रेजी संदेश'],
        },
        'bill-history': {
          title: 'बिल हिस्ट्री व बायर डायरेक्टरी',
          categoryLabel: 'बिलिंग व प्रिंट',
          caption:
            'थर्मल या मल्टी-बिल A4 के अनुसार पुराने बिल खोजें — इनवॉइस नंबर, मरीज, फोन या दवा के नाम से तुरंत सर्च करें।',
          highlights: ['तुरंत इनवॉइस सर्च', 'थर्मल व A4 फिल्टर', 'सेव्ड बायर प्रोफाइल'],
        },
        'drive-vault': {
          title: 'Google Drive ऑटो-बैकअप वॉल्ट',
          categoryLabel: 'उधारी व क्लाउड',
          caption:
            'सीधे आपकी अपनी Google Drive से जुड़ा निजी क्लाउड बैकअप — एक टैप में Backup Now, Restore और Disconnect कंट्रोल।',
          highlights: ['आपकी निजी Google Drive', 'एक-टैप बैकअप व रिस्टोर', 'जीरो थर्ड-पार्टी सर्वर'],
        },
        notifications: {
          title: 'नोटिफिकेशन व रीस्टॉक सेंटर',
          categoryLabel: 'इन्वेंट्री व अलर्ट',
          caption:
            'एक्सपायरी, उधारी और कम स्टॉक के लिए अलग-अलग अलर्ट, एक टैप में +5 रीस्टॉक और तुरंत टेलीग्राम या व्हाट्सएप शॉर्टबुक शेयरिंग।',
          highlights: ['एक्सपायरी, उधारी व कम स्टॉक टैब', 'त्वरित +5 पैक रीस्टॉक', 'टेलीग्राम / व्हाट्सएप एक्सपोर्ट'],
        },
        'control-center': {
          title: 'स्टोर व लाइसेंस कंट्रोल सेंटर',
          categoryLabel: 'इन्वेंट्री व अलर्ट',
          caption:
            'ऑपरेटर प्रोफाइल, ड्रग लाइसेंस नंबर, दुकान का पता, UPI ID, थीम, टेलीग्राम बॉट और Google Drive सेटिंग्स एक जगह मैनेज करें।',
          highlights: ['स्टोर व DL प्रोफाइल', 'रिसीवर UPI सेटअप', 'Owner PIN व थीम सेटिंग्स'],
        },
        'telegram-hub': {
          title: 'फ्री टेलीग्राम ऑटोमेटेड अलर्ट हब',
          categoryLabel: 'इन्वेंट्री व अलर्ट',
          caption:
            '100% फ्री वैकल्पिक टेलीग्राम बॉट अलर्ट — नजदीकी एक्सपायरी, कम स्टॉक और 15 दिन / 30 दिन की बकाया उधारी के ऑटोमेटेड रिपोर्ट सीधे आपकी निजी चैट या टीम ग्रुप पर।',
          highlights: ['100% फ्री (₹0 SMS खर्च)', 'एक्सपायरी, कम स्टॉक व 15/30 दिन उधारी', 'निजी या टीम ग्रुप ID'],
        },
        'recycle-bin': {
          title: '10-दिन का रीसायकल बिन',
          categoryLabel: 'उधारी व क्लाउड',
          caption:
            'गलती से डिलीट हुई दवाओं, ग्राहकों या खरीदारों को 10 दिनों तक सुरक्षित रखें और एक टैप में Restore या Restore All करें।',
          highlights: ['10-दिन की सुरक्षा अवधि', 'डिलीट बैच सर्च', 'एक-टैप Restore All'],
        },
      },
    },
    telegramAlerts: {
      eyebrow: '100% फ्री ऑटोमेशन · ₹0 SMS शुल्क · सीधे आपके टेलीग्राम पर',
      heading: 'एक्सपायरी, कम स्टॉक और 15 / 30 दिन की उधारी के ऑटोमेटेड टेलीग्राम अलर्ट — बिल्कुल फ्री',
      subheading:
        'एक्सपायर होने वाली दवाओं, खत्म होते स्टॉक या भूली हुई उधारी से नुकसान न उठाएं। Pharma Care में बिल्ट-इन Telegram Alerts Hub बिल्कुल ₹0 मुफ्त है — जो सीधे आपके डिवाइस से आपकी निजी टेलीग्राम चैट या स्टोर टीम ग्रुप पर अलर्ट भेजता है।',
      costPrivacyFacts: [
        {
          metric: 'हमेशा ₹0 फ्री',
          title: 'न कोई SMS पैक, न कोई API फीस',
          detail:
            'अन्य सॉफ्टवेयर SMS अलर्ट या WhatsApp API के लिए हर महीने अलग चार्ज लेते हैं। Pharma Care में टेलीग्राम अलर्ट हमेशा के लिए 100% मुफ्त हैं।',
        },
        {
          metric: '15 व 30 दिन अलर्ट',
          title: 'बकाया उधारी की ऑटो याददिहानी',
          detail:
            'जैसे ही किसी ग्राहक की उधारी 15 दिन या 30+ दिन पार करती है, तुरंत अलग से अलर्ट मिलता है ताकि समय पर वसूली हो सके और कैश-फ्लो बना रहे।',
        },
        {
          metric: 'सीधा व सुरक्षित',
          title: 'सिर्फ आपकी निजी चैट या टीम ग्रुप',
          detail:
            'यह फीचर पूरी तरह वैकल्पिक और आपके नियंत्रण में है। अलर्ट सीधे आपके फोन से आपकी चुनी हुई Telegram Chat ID या ग्रुप में जाते हैं — किसी कंपनी सर्वर पर सेव नहीं होते।',
        },
      ],
      setupTitle: 'Pharma Care के अंदर सिर्फ 3 आसान स्टेप्स में सेटअप',
      setupSteps: [
        {
          step: '01',
          title: 'अलर्ट बॉट खोलें और /start दबाएं',
          detail: 'ऐप के Telegram Alerts Hub में Start Bot पर टैप करके तैयार अलर्ट बॉट को एक्टिवेट करें।',
        },
        {
          step: '02',
          title: 'अपनी Personal ID या Team Group ID डालें',
          detail: 'इन-बिल्ट ID हेल्पर की मदद से अपनी निजी टेलीग्राम चैट या मेडिकल स्टोर स्टाफ ग्रुप जोड़ें।',
        },
        {
          step: '03',
          title: 'Test Connection Alert भेजकर कन्फर्म करें',
          detail: 'Send Test Connection Alert पर टैप करें, टेलीग्राम पर तुरंत टेस्ट मैसेज देखें और सेटिंग सेव करें।',
        },
      ],
      previewLabel: 'इंटरैक्टिव टेलीग्राम अलर्ट प्रीव्यू',
      previewHeaderTitle: 'PharmaCare Alert Bot',
      previewHeaderSubtitle: 'फ्री ऑटोमेटेड स्टोर डाइजेस्ट · सीधे मालिक / टीम ग्रुप पर',
      realAppCaption: 'असली एंड्रॉइड Telegram Alerts Hub',
      zoomAppLabel: 'बड़ा देखें',
      closeZoomAria: 'टेलीग्राम अलर्ट हब फुल स्क्रीन प्रीव्यू बंद करें',
      tabs: {
        expiry: {
          label: 'एक्सपायरी अलर्ट',
          shortLabel: 'एक्सपायरी',
          digestTitle: 'नजदीकी एक्सपायरी बैच रिपोर्ट',
          digestMeta: 'ऑटोमेटेड दैनिक जाँच · नुकसान से पहले रिटर्न या सेल करें',
          summaryNote: 'दवा एक्सपायर होने से पहले ही बैच नंबर, रैक कोड और बचे दिनों की स्पष्ट सूची सीधे टेलीग्राम पर।',
          rows: [
            {
              name: 'Augmentin 625 Duo (10 Tab)',
              meta: 'बैच AG26K902 · रैक C1 · स्टॉक: 4 स्ट्रिप',
              status: '26 दिन शेष · जरूरी',
              tone: 'danger',
            },
            {
              name: 'Montair LC Tablet',
              meta: 'बैच ML26H114 · रैक B3 · स्टॉक: 9 स्ट्रिप',
              status: '42 दिन शेष · रिटर्न योग्य',
              tone: 'warn',
            },
            {
              name: 'Azithral 500mg (5 Tab)',
              meta: 'बैच AZ26P309 · रैक A2 · स्टॉक: 6 स्ट्रिप',
              status: '58 दिन शेष · प्राथमिकता',
              tone: 'info',
            },
          ],
        },
        lowStock: {
          label: 'कम स्टॉक अलर्ट',
          shortLabel: 'कम स्टॉक',
          digestTitle: 'लो-स्टॉक और शॉर्टबुक रिपोर्ट',
          digestMeta: 'सीमा ≤ 5 पैक · सीधे डिस्ट्रीब्यूटर को भेजने के लिए तैयार',
          summaryNote: 'तेजी से बिकने वाली दवाएं खत्म होने से पहले ही शॉर्टबुक अलर्ट सीधे मालिक या परचेज़ टीम को मिल जाता है।',
          rows: [
            {
              name: 'Gudcef 200 Tablet',
              meta: 'लिमिट: 5 पैक · रैक B1 · अंतिम खरीद ₹142',
              status: 'सिर्फ 1 पैक बचा',
              tone: 'danger',
            },
            {
              name: 'Pan-D Capsule (15s)',
              meta: 'लिमिट: 5 पैक · रैक A4 · तेज बिक्री',
              status: 'सिर्फ 2 पैक बचे',
              tone: 'warn',
            },
            {
              name: 'Dolo 650mg Strip',
              meta: 'लिमिट: 10 पैक · रैक A1 · काउंटर जरूरी',
              status: 'सिर्फ 4 पैक बचे',
              tone: 'warn',
            },
          ],
        },
        udhari: {
          label: '15 व 30 दिन उधारी',
          shortLabel: '15 / 30 दिन उधारी',
          digestTitle: '15 दिन और 30 दिन बकाया उधारी रिपोर्ट',
          digestMeta: 'उधारी रिकवरी ट्रैकर · ऑटोमेटेड एजिंग अलर्ट',
          summaryNote: '15 दिन और 30+ दिन से बकाया हर खाते की साफ सूची मिलती है ताकि आप एक टैप में व्हाट्सएप UPI QR रिमाइंडर भेज सकें।',
          rows: [
            {
              name: 'Shiva Clinic · ₹6,820 बकाया',
              meta: 'अंतिम बिल: 34 दिन पहले · श्रेणी: 30+ दिन ओवरड्यू',
              status: '30+ दिन अलर्ट · कॉल करें',
              tone: 'danger',
            },
            {
              name: 'Ramesh Verma · ₹1,450 बकाया',
              meta: 'अंतिम बिल: 17 दिन पहले · श्रेणी: 15+ दिन बकाया',
              status: '15+ दिन अलर्ट · रिमाइंडर',
              tone: 'warn',
            },
            {
              name: 'Anil Medical Agency · ₹3,200 बकाया',
              meta: 'अंतिम बिल: 15 दिन पहले · श्रेणी: 15+ दिन बकाया',
              status: '15+ दिन अलर्ट · UPI तैयार',
              tone: 'info',
            },
          ],
        },
      },
    },
    features: {
      eyebrow: 'संपूर्ण फार्मेसी ऑपरेटिंग सिस्टम',
      heading: 'तेज़-रफ़्तार मेडिकल स्टोर्स और फार्मेसी के लिए डिज़ाइन किया गया',
      subheading:
        'डिस्ट्रीब्यूटर परचेज़ एंट्री और शेड्यूल H1/X रजिस्टर से लेकर ब्लूटूथ थर्मल प्रिंट और व्हाट्सएप उधारी रिमाइंडर तक — हर काम बिना लैग आपके फोन में ही चलता है, वह भी लाइफटाइम फ्री।',
      items: {
        'inventory-alerts': {
          title: 'स्मार्ट इन्वेंट्री और बैच / एक्सपायरी अलर्ट',
          subtitle: 'रैक, HSN, MRP, कम स्टॉक और एक्सपायरी नियंत्रण',
          description:
            'हर स्ट्रिप, बोतल और वायल को सटीक बैच नंबर, रैक कोड, HSN, MRP, खरीद रेट और लाइव मार्जिन प्रतिशत के साथ ट्रैक करें। स्टॉक खत्म होने या एक्सपायरी नजदीक आने से पहले ही ऑटो अलर्ट मिल जाते हैं।',
          specs: ['रैक व साल्ट सर्च', 'एक्सपायरी काउंटडाउन', '10-दिन रीसायकल बिन', 'क्विक +5 रीस्टॉक'],
        },
        'gst-billing': {
          title: 'रिटेल और होलसेल GST बिलिंग',
          subtitle: 'टैक्स इनवॉइस, डिलीवरी चालान, होल्ड बिल और मल्टी-फॉर्मेट प्रिंट',
          description:
            'रिटेल कैश मेमो और B2B होलसेल GST टैक्स इनवॉइस के बीच तुरंत स्विच करें। ऑटो CGST/SGST गणना, डिलीवरी चालान, होल्ड बिल, 58mm/80mm ब्लूटूथ थर्मल प्रिंट और ISO A4/A5 PDF एक्सपोर्ट शामिल।',
          specs: ['58mm व 80mm थर्मल', 'ISO A4 / A5 PDF', 'CGST + SGST ऑटो-स्प्लिट', 'होल्ड व रेज्यूम बिल'],
        },
        'udhari-khata': {
          title: 'ग्राहक उधारी खाता और व्हाट्सएप UPI रिमाइंडर',
          subtitle: 'डायनामिक UPI QR से तेज़ उधारी वसूली',
          description:
            '30+ दिन के ओवरड्यू फिल्टर के साथ पारदर्शी उधारी और जमा खाता रखें। पहले से लिखे हिंदी/अंग्रेजी व्हाट्सएप रिमाइंडर के साथ डायनामिक UPI QR कार्ड और सीधा GPay/PhonePe/Paytm लिंक भेजें।',
          specs: ['डायनामिक UPI QR कार्ड', '30+ दिन ओवरड्यू फिल्टर', 'जमा / उधारी हिस्ट्री', 'एक-टैप व्हाट्सएप शेयर'],
        },
        'barcode-ocr': {
          title: 'इन-बिल्ट बारकोड और दवा लेबल OCR स्कैनर',
          subtitle: 'फोन कैमरे से सुपरफास्ट काउंटर बिलिंग — बिना अलग मशीन के',
          description:
            'अपने एंड्रॉइड फोन या टैबलेट के कैमरे से दवा के स्ट्रिप का बारकोड और प्रिंटेड बैच/एक्सपायरी लेबल सीधे स्कैन करें और बिना टाइपिंग गलती के सेकंडों में स्टॉक जोड़ें या बिल बनाएं।',
          specs: ['EAN / QR बारकोड स्कैन', 'बैच व एक्सपायरी OCR', 'तुरंत कार्ट सर्च', '100% ऑफलाइन काम'],
        },
        'pharmacy-erp': {
          title: 'संपूर्ण फार्मेसी ERP सूट',
          subtitle: 'परचेज़ लेजर, शेड्यूल H1/X, कैशबुक, P&L और CA-रेडी GST',
          description:
            'एक ही जगह पर पूरा बैक-ऑफिस अकाउंटिंग चलाएं: डिस्ट्रीब्यूटर परचेज़ लेजर, सेल्स व परचेज़ रिटर्न, ऑटो शॉर्टबुक, शेड्यूल H1/X रजिस्टर, दैनिक कैशबुक, प्रॉफिट व लॉस रिपोर्ट, बैंकिंग लॉग, 4-अंकों का Owner PIN लॉक और CA-रेडी GST CSV।',
          specs: ['डिस्ट्रीब्यूटर परचेज़ लेजर', 'शेड्यूल H1 / X रजिस्टर', 'कैशबुक, बैंकिंग व P&L', 'Owner 4-अंक PIN लॉक'],
        },
        'private-drive': {
          title: 'प्राइवेट ऑफलाइन-फर्स्ट + निजी Google Drive सिंक',
          subtitle: 'जीरो थर्ड-पार्टी सर्वर — 100% आपका अपना वॉल्ट',
          description:
            'सभी रिकॉर्ड आपके फोन के लोकल Room डेटाबेस में सुरक्षित रहते हैं ताकि इंटरनेट न होने पर भी काउंटर न रुके। वैकल्पिक Google Drive बैकअप केवल सीमित drive.appdata व drive.file स्कोप से सीधे आपके Google अकाउंट में सेव होता है।',
          specs: ['लोकल Room डेटाबेस', 'एन्क्रिप्टेड GZIP वॉल्ट', 'मल्टी-डिवाइस रिस्टोर', 'जीरो बाहरी सर्वर'],
        },
        'adaptive-ui': {
          title: 'हर काउंटर स्क्रीन के लिए यूनिवर्सल एडैप्टिव UI',
          subtitle: 'फोन, फोल्डेबल, टैबलेट और विंडोज डेस्कटॉप',
          description:
            'व्यस्त काउंटर पर एक हाथ से चलने वाले फोन से लेकर बड़े टैबलेट, फोल्डेबल और विंडोज डेस्कटॉप तक — हर स्क्रीन पर शानदार लेआउट, और आपके निजी बैकअप वॉल्ट से आसान सिंक।',
          specs: ['120Hz स्मूद लेआउट', 'फोल्डेबल व टैबलेट रेडी', 'विंडोज डेस्कटॉप सपोर्ट', 'डार्क व लाइट थीम'],
        },
        'telegram-alerts': {
          title: '100% फ्री ऑटोमेटेड टेलीग्राम अलर्ट हब',
          subtitle: 'एक्सपायरी, कम स्टॉक और 15 / 30 दिन उधारी — जीरो SMS खर्च',
          description:
            'दवाओं के एक्सपायर होने, स्टॉक कम होने या ग्राहक की उधारी 15 दिन व 30 दिन पार करने पर सीधे अपनी निजी टेलीग्राम चैट या स्टोर टीम ग्रुप पर ऑटोमेटेड रिपोर्ट पाएं — हमेशा के लिए बिल्कुल फ्री।',
          specs: ['एक्सपायरी व कम स्टॉक बॉट', '15 दिन व 30 दिन उधारी', 'निजी या टीम ग्रुप ID', '₹0 फ्री (जीरो SMS शुल्क)'],
        },
      },
    },
    comparison: {
      eyebrow: 'आधुनिक काउंटर आर्किटेक्चर',
      heading: 'पुराने डेस्कटॉप बिलिंग सॉफ्टवेयर बनाम Pharma Care',
      subheading:
        'भारी-भरकम पीसी, हर साल के AMC रिन्यूअल खर्च और कंपनी सर्वर पर डेटा लीक के डर को अलविदा कहें — चुनें 100% लाइफटाइम फ्री और प्राइवेट सिस्टम।',
      colArea: 'कार्य क्षेत्र',
      colLegacy: 'पुराने डेस्कटॉप / पेड क्लाउड सॉफ्टवेयर',
      colPharmaCare: 'Pharma Care (लाइफटाइम फ्री व प्राइवेट)',
      rows: [
        {
          category: 'कीमत और सालाना रिन्यूअल',
          legacy: '₹8,000–₹25,000 की शुरुआती लाइसेंस फीस और हर साल अनिवार्य AMC / सब्सक्रिप्शन का बोझ।',
          pharmaCare: '100% लाइफटाइम फ्री (हमेशा ₹0)। न मासिक किराया, न सालाना AMC और न कोई पेवॉल।',
        },
        {
          category: 'डेटा प्राइवेसी और चोरी का खतरा',
          legacy: 'आपकी बिक्री, मार्जिन और ग्राहकों के नंबर कंपनी के सेंट्रल सर्वर पर अपलोड होते हैं।',
          pharmaCare: 'कोई कंपनी सर्वर ही नहीं। न डेवलपर और न कोई तीसरा व्यक्ति आपका डेटा देख या चुरा सकता है।',
        },
        {
          category: 'हार्डवेयर और सेटअप',
          legacy: 'भारी डेस्कटॉप पीसी, UPS बैटरी, वायर स्कैनर और तकनीशियन बुलाने का झंझट।',
          pharmaCare: 'आपके मौजूदा एंड्रॉइड फोन, टैबलेट या विंडोज पीसी पर 2 मिनट में तुरंत शुरू।',
        },
        {
          category: 'इंटरनेट और बिजली कटौती',
          legacy: 'नेट धीमा होने पर क्लाउड POS अटक जाता है; बिजली जाने पर डेस्कटॉप बंद हो जाता है।',
          pharmaCare: '100% ऑफलाइन लोकल Room डेटाबेस — एयरप्लेन मोड में भी बिना रुके बिलिंग और स्टॉक अपडेट।',
        },
        {
          category: 'थर्मल और व्हाट्सएप बिलिंग',
          legacy: 'जटिल प्रिंटर ड्राइवर, पेपर जाम और अलग से मैनुअल PDF शेयर करना।',
          pharmaCare: 'एक टैप में 58mm/80mm ब्लूटूथ थर्मल प्रिंट, ISO A4/A5 PDF और तुरंत व्हाट्सएप शेयर।',
        },
        {
          category: 'उधारी वसूली',
          legacy: 'कागज की कॉपी या सामान्य लेजर, जहाँ UPI पेमेंट लिंक की कोई सुविधा नहीं।',
          pharmaCare: 'इन-बिल्ट उधारी खाता, 30+ दिन ओवरड्यू ट्रैकिंग और व्हाट्सएप डायनामिक UPI QR कार्ड।',
        },
        {
          category: 'बारकोड और बैच एंट्री',
          legacy: 'अलग से USB बारकोड गन खरीदनी पड़ती है और बैच/एक्सपायरी हाथ से टाइप करना पड़ता है।',
          pharmaCare: 'इन्वेंट्री और बिलिंग के अंदर ही फोन कैमरे से बारकोड और दवा लेबल OCR स्कैनर।',
        },
        {
          category: 'एक्सपायरी, कम स्टॉक व उधारी अलर्ट',
          legacy: 'हर महीने महंगे SMS पैक या पेड WhatsApp API सब्सक्रिप्शन खरीदना पड़ता है।',
          pharmaCare: '100% फ्री ऑटोमेटेड टेलीग्राम अलर्ट — एक्सपायरी, कम स्टॉक और 15 व 30 दिन की बकाया उधारी के लिए ₹0 खर्च।',
        },
      ],
    },
    privateSync: {
      eyebrow: 'जीरो-सर्वर डेटा मालिकाना हक',
      heading: 'प्राइवेट सिंक कैसे आपके डेटा को सिर्फ आपका ही रखता है',
      subheading:
        'हमारे पास आपके बिल, मुनाफे या उधारी का कोई सेंट्रल डेटाबेस नहीं है। बैकअप HTTPS/TLS के जरिए सीधे आपके फोन से आपकी अपनी Google Drive में जाता है।',
      step1Tag: 'चरण 01',
      step1Title: 'ऑफलाइन फोन',
      step1Desc:
        'हर बिल, बैच स्टॉक अपडेट और उधारी एंट्री बिना इंटरनेट के सीधे आपके फोन के लोकल Android Room डेटाबेस में सेव होती है।',
      step2Tag: 'चरण 02',
      step2Title: 'एन्क्रिप्टेड GZIP आर्काइव',
      step2Desc:
        'वैकल्पिक क्लाउड बैकअप चलने पर Pharma Care फोन पर ही एक कॉम्पैक्ट GZIP स्नैपशॉट बनाता है और सीधे HTTPS/TLS से भेजता है।',
      step3Tag: 'चरण 03',
      step3Title: 'आपकी अपनी Google Drive',
      step3DescBefore: 'केवल आपकी निजी ',
      step3DescMid: ' व ',
      step3DescAfter:
        ' अनुमति के भीतर सेव होता है। अपने फोन, टैबलेट या विंडोज पीसी पर कभी भी रिस्टोर करें — बीच में कोई तीसरा सर्वर नहीं।',
      limitedUseNote:
        'Google API Services User Data Policy (Limited Use) का पूर्ण पालन। आपकी Google Drive की अन्य किसी भी निजी फाइल को कभी नहीं पढ़ा जाता।',
      readPolicy: 'प्राइवेसी पॉलिसी पढ़ें',
    },
    faq: {
      eyebrow: 'अक्सर पूछे जाने वाले सवाल',
      heading: 'लाइफटाइम फ्री, प्राइवेसी, GST और प्रिंटर से जुड़े स्पष्ट उत्तर',
      items: [
        {
          id: 'lifetime-free',
          question: 'क्या Pharma Care सच में 100% लाइफटाइम फ्री है, या बाद में पैसे माँगेगा?',
          answer:
            'हाँ, Pharma Care 100% लाइफटाइम फ्री (हमेशा के लिए ₹0) है — इसमें न कोई मासिक सब्सक्रिप्शन है, न सालाना AMC और न कोई ट्रायल लॉक। क्योंकि ऐप सीधे आपके फोन पर चलता है और हमारा कोई सेंट्रल सर्वर खर्च नहीं है, इसलिए सभी फीचर्स हमेशा मुफ्त रह सकते हैं।',
        },
        {
          id: 'privacy',
          question: 'क्या डेवलपर या कोई अन्य मेरी दुकान का डेटा देख, कलेक्ट या चुरा सकता है?',
          answer:
            'बिल्कुल नहीं — यह तकनीकी रूप से असंभव है। Pharma Care का कोई सेंट्रल सर्वर या बाहरी डेटाबेस ही नहीं है। आपके बिल, स्टॉक, खरीद दर और ग्राहकों के नंबर कभी आपके फोन से बाहर नहीं जाते (सिवाय जब आप खुद अपनी निजी Google Drive में बैकअप लें)। आप इसे Airplane Mode में चलाकर खुद प्रमाणित कर सकते हैं और गोपनीय मार्जिन को 4-अंकों के Owner PIN से लॉक रख सकते हैं।',
        },
        {
          id: 'telegram-alerts',
          question: 'क्या एक्सपायरी, कम स्टॉक और 15/30 दिन उधारी के टेलीग्राम अलर्ट भी बिल्कुल फ्री हैं?',
          answer:
            'जी हाँ — यह सुविधा 100% फ्री है और इसके लिए कोई SMS पैक या अलग फीस नहीं लगती। आप Pharma Care के Telegram Alerts Hub में अपनी निजी Telegram Chat ID या दुकान का टीम ग्रुप जोड़कर एक्सपायरी, कम स्टॉक और 15 व 30 दिन से बकाया उधारी के ऑटोमेटेड अलर्ट सीधे अपने फोन से प्राप्त कर सकते हैं।',
        },
        {
          id: 'offline',
          question: 'क्या Pharma Care बिना इंटरनेट के पूरी तरह ऑफलाइन चलता है?',
          answer:
            'हाँ। Pharma Care लोकल Android Room डेटाबेस के साथ ऑफलाइन-फर्स्ट बनाया गया है। बिना इंटरनेट के भी आप दवाएं सर्च कर सकते हैं, स्टॉक घटा सकते हैं, 58mm/80mm थर्मल रसीद व A4 GST PDF प्रिंट कर सकते हैं और उधारी खाता अपडेट कर सकते हैं।',
        },
        {
          id: 'drive-backup',
          question: 'Google Drive बैकअप कैसे काम करता है और यह कौन सी परमिशन लेता है?',
          answer:
            'Google Drive बैकअप पूरी तरह वैकल्पिक है। यदि आप अपने Google अकाउंट से साइन-इन करते हैं, तो Pharma Care केवल सीमित Google स्कोप (drive.appdata और drive.file) माँगता है ताकि केवल ऐप की अपनी बैकअप फाइल आपकी निजी Drive में सेव और रिस्टोर की जा सके। यह आपकी किसी अन्य Drive फाइल को कभी नहीं पढ़ता।',
        },
        {
          id: 'thermal-printers',
          question: 'कौन से ब्लूटूथ थर्मल प्रिंटर और पेपर साइज़ सपोर्ट होते हैं?',
          answer:
            'Pharma Care सीधे एंड्रॉइड से स्टैंडर्ड ESC/POS 58mm और 80mm ब्लूटूथ थर्मल प्रिंटर सपोर्ट करता है, साथ ही लेज़र या इंकजेट प्रिंटर के लिए ISO A4, A5, Letter और Legal PDF इनवॉइस भी बनाता है।',
        },
        {
          id: 'gst-billing',
          question: 'क्या इसमें रिटेल कैश मेमो और होलसेल GST टैक्स इनवॉइस दोनों बनते हैं?',
          answer:
            'हाँ। आप ड्रग लाइसेंस नंबर व MRP बचत के साथ रिटेल कैश मेमो बना सकते हैं, और HSN कोड, बैच/एक्सपायरी, PTR रेट, डिस्काउंट %, ऑटो CGST/SGST स्लैब, डिलीवरी चालान और CA-रेडी GST CSV के साथ B2B होलसेल टैक्स इनवॉइस भी जारी कर सकते हैं।',
        },
        {
          id: 'tablets',
          question: 'क्या मैं Pharma Care को टैबलेट, फोल्डेबल या एक से अधिक डिवाइस पर चला सकता हूँ?',
          answer:
            'हाँ। इसका एडैप्टिव लेआउट फोन, फोल्डेबल और बड़े काउंटर टैबलेट के साथ-साथ विंडोज डेस्कटॉप के लिए भी अनुकूलित है। अपने निजी Google Drive बैकअप के जरिए आप अपने ही दूसरे डिवाइस पर डेटा सुरक्षित रूप से रिस्टोर कर सकते हैं।',
        },
        {
          id: 'non-medical',
          question: 'क्या Pharma Care कोई ऑनलाइन दवा बेचने या मेडिकल सलाह देने वाला ऐप है?',
          answer:
            'नहीं। Pharma Care (com.pharmacare.prabhat) केवल लाइसेंस प्राप्त केमिस्ट और मेडिकल स्टोर्स के लिए एक B2B इन्वेंट्री, स्टॉक प्रबंधन और GST बिलिंग सॉफ्टवेयर टूल है। यह कोई मेडिकल सलाह, इलाज, प्रिस्क्रिप्शन या ऑनलाइन दवा बिक्री प्रदान नहीं करता।',
        },
      ],
    },
    developerSupport: {
      eyebrow: 'स्वतंत्र डेवलपर सपोर्ट · 100% स्वैच्छिक सहयोग',
      heading: 'Pharma Care के स्वतंत्र डेवलपर को सपोर्ट करें',
      subheading:
        'Pharma Care बिना किसी विज्ञापन या सब्सक्रिप्शन के हमेशा के लिए 100% लाइफटाइम फ्री (₹0) है। यदि यह ऐप आपके मेडिकल स्टोर का समय और पैसा बचाता है, तो आप स्वेच्छा से UPI द्वारा आगे के विकास में सहयोग कर सकते हैं।',
      voluntaryNoticeTitle: 'पूरी तरह स्वैच्छिक — ऐप हमेशा ₹0 फ्री रहेगा',
      voluntaryNoticeBody:
        'आप सहयोग करें या न करें, बिलिंग, GST, इन्वेंट्री, उधारी और टेलीग्राम अलर्ट के सभी फीचर्स हमेशा के लिए पूरी तरह मुफ्त रहेंगे।',
      developerCardEyebrow: 'सीधा डेवलपर संपर्क',
      developerName: 'प्रभात सिंह (Prabhat Singh)',
      developerRole: 'स्वतंत्र एंड्रॉइड डेवलपर · Pharma Care के निर्माता',
      callLabel: 'सीधे कॉल करें',
      whatsappLabel: 'व्हाट्सएप',
      emailLabel: 'ईमेल',
      copyPhoneAria: 'डेवलपर का मोबाइल नंबर कॉपी करें',
      copiedShort: 'कॉपी हुआ',
      whySupportHeading: 'आपका सहयोग कैसे मदद करता है',
      whySupportPoints: [
        'Pharma Care को बिना विज्ञापन और बिना सब्सक्रिप्शन हमेशा के लिए 100% फ्री बनाए रखने में मदद करता है।',
        'नए Android, टैबलेट, विंडोज और GST इनवॉइस अपडेट लगातार जारी रखने में सहयोग करता है।',
        'थर्मल प्रिंटर सेटअप, स्टोर सहायता और नए फीचर सुझावों पर सीधे डेवलपर सपोर्ट को मजबूत बनाता है।',
      ],
      qrStudioTitle: 'UPI QR स्कैन करके सहयोग करें',
      qrStudioSubtitle: 'प्रभात सिंह (pharmacare@nyes) के लिए तुरंत बना लाइव स्कैनेबल UPI QR',
      payeeVerifiedLabel: 'सत्यापित प्राप्तकर्ता',
      amountSelectorLabel: 'स्वैच्छिक राशि चुनें (वैकल्पिक)',
      anyAmountLabel: 'कोई भी राशि',
      customAmountLabel: 'या अपनी पसंद की राशि लिखें (₹)',
      customAmountPlaceholder: 'जैसे 151',
      amountErrorInvalid: 'कृपया सही संख्या दर्ज करें (अधिकतम 2 दशमलव तक)।',
      amountErrorRange: 'कृपया ₹1 से ₹1,00,000 के बीच की राशि दर्ज करें।',
      qrStatusAny: 'ओपन UPI QR · अपने UPI ऐप में कोई भी राशि भरें',
      qrStatusFixedPrefix: 'चुनी गई राशि:',
      upiIdLabel: 'आधिकारिक UPI ID',
      copyUpiBtn: 'UPI ID कॉपी करें',
      copiedUpiBtn: 'UPI ID कॉपी हो गई!',
      upiPhoneLabel: 'UPI मोबाइल नंबर',
      copyUpiPhoneBtn: 'नंबर कॉपी करें',
      copiedUpiPhoneBtn: 'नंबर कॉपी हुआ!',
      downloadQrBtn: 'QR इमेज सेव करें (UPI ऐप से स्कैन करें)',
      downloadedQrBtn: 'QR इमेज सेव हो गई!',
      galleryScanTip:
        'टिप: इस QR को सीधे स्कैन करें, या QR सेव करके GPay, PhonePe या Paytm में "Upload from Gallery" चुनें — या सीधे UPI ID / 9696971627 पर पेमेंट करें।',
      supportedAppsLabel: 'GPay · PhonePe · Paytm · BHIM व सभी UPI ऐप्स पर कार्यरत',
      qrCanvasAria: 'प्रभात सिंह (pharmacare@nyes) के लिए UPI QR कोड',
    },
    finalCta: {
      eyebrowPrefix: '100% लाइफटाइम फ्री · पैकेज ID:',
      heading: 'अपने मेडिकल स्टोर को बनाएं तेज़, सुरक्षित और लाइफटाइम-फ्री GST काउंटर',
      subheading:
        'Google Play से Pharma Care इंस्टॉल करें और ₹0 शुल्क तथा 100% डेटा मालिकाना हक के साथ बैच, एक्सपायरी अलर्ट, थर्मल व A4 बिलिंग और उधारी खाता मैनेज करें।',
      primaryBtn: 'Google Play से फ्री डाउनलोड करें',
      secondaryBtn: 'डेवलपर से संपर्क करें',
    },
    footer: {
      developedBy: 'डेवलपर: प्रभात सिंह (Prabhat Singh)',
      home: 'होम',
      privacy: 'प्राइवेसी पॉलिसी',
      terms: 'सेवा की शर्तें',
      googlePlay: 'Google Play',
      nonMedicalTitle: 'नॉन-मेडिकल B2B यूटिलिटी अस्वीकरण:',
      nonMedicalBody:
        'Pharma Care (com.pharmacare.prabhat) केवल लाइसेंस प्राप्त फार्मेसियों और मेडिकल स्टोर्स के लिए एक B2B रिटेल व होलसेल इन्वेंट्री, स्टॉक प्रबंधन और GST बिलिंग सॉफ्टवेयर टूल है। यह चिकित्सा सलाह, निदान, उपचार, प्रिस्क्रिप्शन या दवाओं की ऑनलाइन बिक्री/डिलीवरी प्रदान नहीं करता।',
      limitedUseTitle: 'Google API Services Limited Use सूचना:',
      limitedUseBodyBefore: 'वैकल्पिक क्लाउड बैकअप सीमित Google Drive स्कोप (',
      limitedUseBodyMid: ' और ',
      limitedUseBodyAfter:
        ') का उपयोग केवल आपकी अपनी फार्मेसी बैकअप फाइलों को सेव और रिस्टोर करने के लिए करता है और Google API Services User Data Policy (Limited Use) का पूर्ण पालन करता है।',
      copyright: '© 2026 Pharma Care. सर्वाधिकार सुरक्षित।',
      officialWebsite: 'आधिकारिक वेबसाइट: https://mypharmacare.in/',
    },
  },
};
