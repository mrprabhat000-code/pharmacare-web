export interface DeveloperUpiConfig {
  upiId: string;
  payeeName: string;
  photoUrl: string;
  phoneRaw: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  email: string;
  currency: 'INR';
  defaultNote: string;
}

export const DEVELOPER_UPI_CONFIG: DeveloperUpiConfig = {
  upiId: 'pharmacare@nyes',
  payeeName: 'Prabhat Singh',
  photoUrl: 'https://mrprabhat000-code.github.io/pharmacare-notice/public_photo/photo_1797099233836.jpg',
  phoneRaw: '9696971627',
  phoneDisplay: '+91 9696971627',
  phoneHref: 'tel:+919696971627',
  whatsappHref: 'https://wa.me/919696971627?text=Hi%20Prabhat%2C%20I%20use%20Pharma%20Care%20app',
  email: 'mr.prabhat000@gmail.com',
  currency: 'INR',
  defaultNote: 'Pharma Care Developer Support',
};

export const PRESET_SUPPORT_AMOUNTS = [51, 101, 251, 501] as const;

export const MIN_SUPPORT_AMOUNT = 1;
export const MAX_SUPPORT_AMOUNT = 100000;

export interface ParsedAmountResult {
  amount: number | null;
  error: 'invalid' | 'range' | null;
}

/**
 * Parses and validates an optional custom INR support amount string.
 * Empty input is valid and yields `{ amount: null, error: null }` (open amount UPI QR).
 */
export function parseSupportAmount(rawInput: string): ParsedAmountResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { amount: null, error: null };
  }

  if (!/^\d+(\.\d{1,2})?$/.test(trimmed)) {
    return { amount: null, error: 'invalid' };
  }

  const numeric = Number(trimmed);
  if (!Number.isFinite(numeric)) {
    return { amount: null, error: 'invalid' };
  }

  if (numeric < MIN_SUPPORT_AMOUNT || numeric > MAX_SUPPORT_AMOUNT) {
    return { amount: null, error: 'range' };
  }

  const rounded = Math.round(numeric * 100) / 100;
  return { amount: rounded, error: null };
}

export interface BuildUpiUriOptions {
  upiId?: string;
  payeeName?: string;
  amount?: number | null;
  note?: string;
  currency?: 'INR';
}

/**
 * Builds an NPCI-compliant UPI payment URI (`upi://pay?...`) suitable for
 * QR code generation and direct Android/iOS UPI app intents.
 */
export function buildUpiPaymentUri(options: BuildUpiUriOptions = {}): string {
  const upiId = (options.upiId ?? DEVELOPER_UPI_CONFIG.upiId).trim();
  const payeeName = (options.payeeName ?? DEVELOPER_UPI_CONFIG.payeeName).trim();
  const currency = options.currency ?? DEVELOPER_UPI_CONFIG.currency;
  const note = (options.note ?? DEVELOPER_UPI_CONFIG.defaultNote).trim();

  const parts: string[] = [
    `pa=${upiId}`,
    `pn=${encodeURIComponent(payeeName)}`,
    `cu=${currency}`,
  ];

  if (
    typeof options.amount === 'number' &&
    Number.isFinite(options.amount) &&
    options.amount >= MIN_SUPPORT_AMOUNT &&
    options.amount <= MAX_SUPPORT_AMOUNT
  ) {
    const formattedAmount = Number.isInteger(options.amount)
      ? String(options.amount)
      : options.amount.toFixed(2);
    parts.push(`am=${formattedAmount}`);
  }

  if (note) {
    parts.push(`tn=${encodeURIComponent(note)}`);
  }

  return `upi://pay?${parts.join('&')}`;
}
