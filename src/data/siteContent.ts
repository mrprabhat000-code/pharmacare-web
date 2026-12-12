export const OFFICIAL_LINKS = {
  playStore: 'https://play.google.com/store/apps/details?id=com.pharmacare.prabhat',
  website: 'https://mypharmacare.in/',
  email: 'mr.prabhat000@gmail.com',
  mailto: 'mailto:mr.prabhat000@gmail.com',
  developerName: 'Prabhat Singh',
  developerPhoto: 'https://mrprabhat000-code.github.io/pharmacare-notice/public_photo/photo_1797099233836.jpg',
  phoneRaw: '9696971627',
  phoneDisplay: '+91 9696971627',
  phoneHref: 'tel:+919696971627',
  whatsappHref: 'https://wa.me/919696971627?text=Hi%20Prabhat%2C%20I%20use%20Pharma%20Care%20app',
  upiId: 'pharmacare@nyes',
  packageId: 'com.pharmacare.prabhat',
  appIcon: './assets/aistudio/icon_sample_teal_1796208209061__1__89aef5f3.jpg',
};

export interface AppScreenshotItem {
  id: string;
  title: string;
  category: 'billing' | 'inventory' | 'udhari';
  categoryLabel: string;
  src: string;
  caption: string;
  highlights: string[];
  rotateCcw90?: boolean;
}

export const APP_SCREENSHOTS: AppScreenshotItem[] = [
  {
    id: 'inventory',
    title: 'Smart Inventory Dashboard',
    category: 'inventory',
    categoryLabel: 'Inventory & Alerts',
    src: './assets/aistudio/inventory_screen_9x16_e6457047.jpg',
    caption:
      'Live SKU count, stock valuation, low-stock and expiry alerts, rack locations, MRP vs buy margin percentage, and quick Multi-Bill launch.',
    highlights: ['Batch & Rack A1 Tracking', 'Auto Margin % & Expiry Tags', 'Instant Multi-Bill Trigger'],
  },
  {
    id: 'multibill',
    title: 'Multi-Bill Studio (A4 & A5)',
    category: 'billing',
    categoryLabel: 'Billing & Print',
    src: './assets/aistudio/Multi-Bill_Studio_Billing_Interface_5e7d9609.png',
    caption:
      'Fast counter billing with A4/A5 switching, pharmacist buyer selection, strip/vial steppers, custom discount or sell price, and one-tap PDF or WhatsApp bill.',
    highlights: ['A4 & A5 Toggle', 'Auto Stock Deduction', 'Print PDF or WhatsApp Bill'],
  },
  {
    id: 'thermal',
    title: 'Thermal POS 80mm / 58mm',
    category: 'billing',
    categoryLabel: 'Billing & Print',
    src: './assets/aistudio/thermal_pos_9x16_unchanged_108b3c8b.jpg',
    caption:
      'Live Bluetooth thermal receipt preview with 80mm/58mm paper switching, DL numbers, batch and expiry per item, and instant Bluetooth print.',
    highlights: ['Bluetooth 58mm & 80mm', 'Live Receipt Preview', 'WhatsApp & Copy Cash Memo'],
  },
  {
    id: 'a4-invoice',
    title: 'ISO A4 Tax & Retail Invoice PDF',
    category: 'billing',
    categoryLabel: 'Billing & Print',
    src: './assets/aistudio/pharma_invoice_9x16_b3f707af.jpg',
    caption:
      'Print-ready ISO A4 pharmacy bill featuring store Drug Licence numbers, batch, expiry, discount saved summary, amount in words, and Scan-to-Import QR.',
    highlights: ['Drug Licence 1 & 2 Header', 'Total Savings Summary', 'Scan-to-Import QR Code'],
  },
  {
    id: 'wholesale-gst',
    title: 'Wholesale B2B GST Tax Invoice',
    category: 'billing',
    categoryLabel: 'Billing & Print',
    src: './assets/aistudio/Screenshot_20261212-073639_50588620_780019e3.jpg',
    caption:
      'Complete wholesale B2B GST invoice with HSN 3004, batch, expiry, free qty, rate, discount %, CGST/SGST slab summary, bank details, and Scan-to-Import QR.',
    highlights: ['CGST + SGST Slab Breakdown', 'Buyer DL & GSTIN Header', 'Bank Details & Round-Off'],
    rotateCcw90: true,
  },
  {
    id: 'udhari',
    title: 'Udhari Khata Ledger',
    category: 'udhari',
    categoryLabel: 'Udhari & Cloud',
    src: './assets/aistudio/udhari_khata_9x16_fd112410.jpg',
    caption:
      'Track total pending credit, active borrowers, and 30+ day overdue accounts with direct Remind, Jama/+, Call, and Khata history actions.',
    highlights: ['30+ Day Overdue Filter', 'Instant Jama & Credit Entry', 'One-Tap Customer Call'],
  },
  {
    id: 'whatsapp-upi',
    title: 'WhatsApp UPI QR Reminder',
    category: 'udhari',
    categoryLabel: 'Udhari & Cloud',
    src: './assets/aistudio/WhatsApp_UPI_Payment_Reminder_Screenshot_fb9ca749.png',
    caption:
      'Send formatted Hindi & English Udhari payment reminders with a dynamic UPI QR card and direct GPay, PhonePe, Paytm, and BHIM UPI pay link.',
    highlights: ['Dynamic UPI QR Card', 'Direct upi://pay Link', 'Pre-Filled Hindi/English Copy'],
  },
  {
    id: 'bill-history',
    title: 'Bill History & Buyer Directory',
    category: 'billing',
    categoryLabel: 'Billing & Print',
    src: './assets/aistudio/Pharma_Care_Bill_History_Dashboard_fe32fc31.png',
    caption:
      'Filter past bills by Thermal or Multi-Bill A4, search by invoice number, patient, phone, or medicine name, and manage repeat pharmacist buyers.',
    highlights: ['Instant Invoice Search', 'Thermal & A4 Filter', 'Saved Buyer Profiles'],
  },
  {
    id: 'drive-vault',
    title: 'Google Drive Auto-Backup Vault',
    category: 'udhari',
    categoryLabel: 'Udhari & Cloud',
    src: './assets/aistudio/pharma_backup_9x16_8f913015.jpg',
    caption:
      'Private cloud auto-backup connected directly to your own Google Drive with one-tap Backup Now, Restore, and Disconnect controls.',
    highlights: ['Your Personal Google Drive', 'One-Tap Backup & Restore', 'Zero Third-Party Servers'],
  },
  {
    id: 'notifications',
    title: 'Notification & Restock Center',
    category: 'inventory',
    categoryLabel: 'Inventory & Alerts',
    src: './assets/aistudio/notification_center_9x16_eaadcc52.jpg',
    caption:
      'Dedicated alerts for Expiry, Udhar, and Low Stock items with one-tap +5 quick restock and instant Telegram or WhatsApp shortbook sharing.',
    highlights: ['Expiry, Udhar & Low Stock Tabs', 'Quick +5 Pack Restock', 'Export to Telegram / WhatsApp'],
  },
  {
    id: 'control-center',
    title: 'Store & Licence Control Center',
    category: 'inventory',
    categoryLabel: 'Inventory & Alerts',
    src: './assets/aistudio/pharma_care_9x16_718e5352.jpg',
    caption:
      'Manage operator profile, Drug Licence numbers, shop address, receiver UPI ID, appearance themes, Telegram bots, and Drive vault settings.',
    highlights: ['Store & DL Profile', 'Receiver UPI Configuration', 'Owner PIN & Preferences'],
  },
  {
    id: 'telegram-hub',
    title: 'Telegram Automated Alerts Hub',
    category: 'inventory',
    categoryLabel: 'Inventory & Alerts',
    src: './assets/aistudio/telegram_alerts_9x16_79d2f40c.jpg',
    caption:
      'Optionally connect your own Telegram chat or store team group to receive automated low-stock, expiry, and Udhari summary digests.',
    highlights: ['Personal or Team Group ID', 'Test Connection Verification', 'User-Controlled Bot Setup'],
  },
  {
    id: 'recycle-bin',
    title: '10-Day Cloud Recycle Bin',
    category: 'udhari',
    categoryLabel: 'Udhari & Cloud',
    src: './assets/aistudio/deleted_screen_9x16_95136eea.jpg',
    caption:
      'Accidental deletion protection for medicines, customers, and buyers with 10-day retention and one-tap Restore or Restore All.',
    highlights: ['10-Day Safety Window', 'Search Deleted Batches', 'One-Tap Restore All'],
  },
];

export interface BentoFeature {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  spanClass: string;
  accent: 'emerald' | 'cyan';
  screenshot?: string;
}

export const BENTO_FEATURES: BentoFeature[] = [
  {
    id: 'inventory-alerts',
    index: '01',
    title: 'Smart Inventory & Batch / Expiry Alerts',
    subtitle: 'Rack, HSN, MRP, Low Stock & Near-Expiry Control',
    description:
      'Track every strip, bottle, and vial by exact batch number, rack code, HSN, MRP, purchase rate, and live margin percentage. Automatic alerts surface near-expiry stock and low-pack thresholds before shelves run dry.',
    specs: ['Rack & Salt Search', 'Near-Expiry Countdown', '10-Day Recycle Bin', 'Quick +5 Restock'],
    spanClass: 'lg:col-span-2',
    accent: 'emerald',
  },
  {
    id: 'gst-billing',
    index: '02',
    title: 'Retail & Wholesale GST Billing',
    subtitle: 'Tax Invoice, Delivery Challan, Hold Bills & Multi-Format Print',
    description:
      'Switch seamlessly between retail cash memos and B2B wholesale GST tax invoices with automatic CGST/SGST slab calculation, Delivery Challans, Hold Bills, 58mm/80mm Bluetooth thermal printing, and ISO A4/A5 PDF export.',
    specs: ['58mm & 80mm Thermal', 'ISO A4 / A5 PDF', 'CGST + SGST Auto-Split', 'Hold & Resume Bills'],
    spanClass: 'lg:col-span-1',
    accent: 'cyan',
  },
  {
    id: 'udhari-khata',
    index: '03',
    title: 'Customer Udhari Khata & WhatsApp UPI Reminders',
    subtitle: 'Faster Credit Recovery with Dynamic UPI QR',
    description:
      'Maintain transparent customer credit (Udhari) and payment (Jama) ledgers with 30+ day overdue filters. Share pre-filled Hindi/English WhatsApp reminders embedded with a dynamic UPI QR card and direct GPay/PhonePe/Paytm pay link.',
    specs: ['Dynamic UPI QR Card', '30+ Day Overdue Filter', 'Jama / Credit History', 'One-Tap WhatsApp Share'],
    spanClass: 'lg:col-span-1',
    accent: 'emerald',
  },
  {
    id: 'barcode-ocr',
    index: '04',
    title: 'Built-In Barcode & Medicine Label OCR Scanner',
    subtitle: 'Camera-Powered Counter Speed — Zero Extra Hardware',
    description:
      'Scan medicine strip barcodes and printed batch/expiry labels directly using your Android phone or tablet camera to add stock or ring up counter bills in seconds without manual typing errors.',
    specs: ['EAN / QR Barcode Scan', 'Batch & Expiry OCR', 'Instant Cart Lookup', 'Works 100% Offline'],
    spanClass: 'lg:col-span-2',
    accent: 'cyan',
  },
  {
    id: 'pharmacy-erp',
    index: '05',
    title: 'Full Pharmacy ERP Suite',
    subtitle: 'Purchase Ledger, Schedule H1/X, Cashbook, P&L & CA-Ready GST',
    description:
      'Run complete back-office pharmacy accounting from one workspace: distributor purchase ledgers, sales & purchase returns, automated shortbook, Schedule H1/X registers, daily cashbook, profit & loss reports, banking logs, Owner 4-digit PIN protection, and CA-ready GST CSV exports.',
    specs: ['Distributor Purchase Ledger', 'Schedule H1 / X Register', 'Cashbook, Banking & P&L', 'Owner 4-Digit PIN Lock'],
    spanClass: 'lg:col-span-2',
    accent: 'emerald',
  },
  {
    id: 'private-drive',
    index: '06',
    title: 'Private Offline-First + Personal Google Drive Sync',
    subtitle: 'Zero Third-Party Servers — 100% User-Owned Vault',
    description:
      'All records live locally in an encrypted-ready Room database on your device so billing never stops when Wi-Fi drops. Optional Google Drive backup uses restricted drive.appdata and drive.file scopes strictly inside your own Google account.',
    specs: ['Local Room Database', 'Encrypted GZIP Vault', 'Multi-Device Restore', 'Zero External Servers'],
    spanClass: 'lg:col-span-1',
    accent: 'cyan',
  },
  {
    id: 'adaptive-ui',
    index: '07',
    title: 'Universal Adaptive UI Across Every Counter Screen',
    subtitle: 'Phones, Foldables, Tablets & Windows Desktop',
    description:
      'Fluid layouts scale cleanly from compact one-handed Android phones at busy counters to wide dual-pane tablets, foldables, and Windows desktop workstations — all synced via your own backup vault.',
    specs: ['120Hz Responsive Layout', 'Foldable & Tablet Ready', 'Windows Desktop Companion', 'Dark & Light Store Themes'],
    spanClass: 'lg:col-span-1',
    accent: 'emerald',
  },
  {
    id: 'telegram-alerts',
    index: '08',
    title: '100% Free Automated Telegram Alerts Hub',
    subtitle: 'Expiry, Low Stock & 15-Day / 30-Day Udhari Digests — ₹0 SMS Fees',
    description:
      'Receive automated alerts directly in your personal Telegram chat or store team group for near-expiry batches, low-stock shortbook items, and 15-day / 30-day overdue Udhari accounts — completely free with zero SMS pack charges.',
    specs: ['Expiry & Low Stock Bot', '15-Day & 30-Day Udhari', 'Personal or Team Group', '₹0 Free (Zero SMS Cost)'],
    spanClass: 'lg:col-span-2',
    accent: 'cyan',
  },
];

export interface ComparisonRow {
  category: string;
  legacy: string;
  pharmaCare: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    category: 'Counter Hardware & Setup',
    legacy: 'Requires bulky desktop PC, UPS battery, wired scanner, and paid technician visits.',
    pharmaCare: 'Runs immediately on your Android phone, tablet, foldable, or Windows PC in under 2 minutes.',
  },
  {
    category: 'Internet & Power Cuts',
    legacy: 'Cloud POS locks up during weak mobile data; desktop PCs shut down during power cuts.',
    pharmaCare: '100% offline-first local storage keeps billing and stock deduction running non-stop.',
  },
  {
    category: 'Data Privacy & Ownership',
    legacy: 'Store sales and customer data uploaded to vendor-controlled third-party servers.',
    pharmaCare: 'Zero third-party servers. Data stays on your device and optionally in your personal Google Drive.',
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
    category: 'Subscription & AMC Fees',
    legacy: 'Heavy upfront license fees plus recurring annual renewal and AMC lock-in.',
    pharmaCare: 'Zero forced cloud subscription lock-in and portable user-owned backups anytime.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'offline',
    question: 'Does Pharma Care work completely offline without internet?',
    answer:
      'Yes. Pharma Care is engineered offline-first using local on-device storage (Android Room database). You can search medicines, deduct stock, print 58mm/80mm thermal receipts, generate A4 GST PDFs, and update Udhari Khata with zero internet connectivity.',
  },
  {
    id: 'privacy',
    question: 'Who can see my pharmacy inventory, sales, or customer data?',
    answer:
      'Only you. Pharma Care does not operate any central company server or external analytics database for your store records. Your bills, purchase rates, and customer ledgers stay exclusively on your device — and you can protect sensitive purchase margins behind a 4-digit Owner PIN.',
  },
  {
    id: 'drive-backup',
    question: 'How does Google Drive backup work, and what permissions does it use?',
    answer:
      'Google Drive backup is completely optional. If you sign in with your Google account, Pharma Care requests only limited scopes (drive.appdata and drive.file) strictly to upload and restore your compressed Pharma Care backup archives in your own private Drive folder. It never reads unrelated personal files and fully complies with the Google API Services User Data Policy (Limited Use).',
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
];
