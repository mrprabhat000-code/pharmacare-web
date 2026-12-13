import { useEffect, useId, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  HeartHandshake,
  Mail,
  MessageCircle,
  Phone,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  DEVELOPER_UPI_CONFIG,
  PRESET_SUPPORT_AMOUNTS,
  buildUpiPaymentUri,
  parseSupportAmount,
} from '../utils/upiBuilder';

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy selection copy
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function DeveloperSupportSection() {
  const { t } = useLanguage();
  const copy = t.developerSupport;
  const customInputId = useId();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [customInput, setCustomInput] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedQrPhone, setCopiedQrPhone] = useState(false);
  const [downloadedQr, setDownloadedQr] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

  const parsedCustom = useMemo(() => parseSupportAmount(customInput), [customInput]);

  const activeAmount = customInput.trim().length > 0 ? parsedCustom.amount : selectedPreset;

  const upiUri = useMemo(
    () =>
      buildUpiPaymentUri({
        upiId: DEVELOPER_UPI_CONFIG.upiId,
        payeeName: DEVELOPER_UPI_CONFIG.payeeName,
        amount: activeAmount,
        note: DEVELOPER_UPI_CONFIG.defaultNote,
      }),
    [activeAmount]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    QRCode.toCanvas(
      canvas,
      upiUri,
      {
        width: 224,
        margin: 2,
        errorCorrectionLevel: 'M',
        color: {
          dark: '#040812',
          light: '#FFFFFF',
        },
      },
      (err) => {
        if (err && !cancelled) {
          // Canvas fallback stays clean without throwing unhandled rejection
          console.error('Failed to render UPI QR code:', err);
        }
      }
    );

    return () => {
      cancelled = true;
    };
  }, [upiUri]);

  const handleSelectPreset = (amount: number | null) => {
    setSelectedPreset(amount);
    setCustomInput('');
  };

  const handleCustomChange = (value: string) => {
    setCustomInput(value);
    if (value.trim().length > 0) {
      setSelectedPreset(null);
    }
  };

  const handleCopyUpi = async () => {
    const ok = await copyTextSafe(DEVELOPER_UPI_CONFIG.upiId);
    if (ok) {
      setCopiedUpi(true);
      window.setTimeout(() => setCopiedUpi(false), 2400);
    }
  };

  const handleCopyPhone = async () => {
    const ok = await copyTextSafe(DEVELOPER_UPI_CONFIG.phoneRaw);
    if (ok) {
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2400);
    }
  };

  const handleCopyQrPhone = async () => {
    const ok = await copyTextSafe(DEVELOPER_UPI_CONFIG.phoneRaw);
    if (ok) {
      setCopiedQrPhone(true);
      window.setTimeout(() => setCopiedQrPhone(false), 2400);
    }
  };

  const handleDownloadQrCard = async () => {
    try {
      const cardCanvas = document.createElement('canvas');
      cardCanvas.width = 640;
      cardCanvas.height = 800;
      const ctx = cardCanvas.getContext('2d');
      if (!ctx) return;

      // Crisp pure-white scannable UPI card
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, cardCanvas.width, cardCanvas.height);

      // Subtle emerald top accent bar
      ctx.fillStyle = '#10B981';
      ctx.fillRect(0, 0, cardCanvas.width, 12);

      // Header text
      ctx.fillStyle = '#0F766E';
      ctx.font = '600 20px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('PHARMA CARE · DEVELOPER SUPPORT', cardCanvas.width / 2, 68);

      ctx.fillStyle = '#040812';
      ctx.font = '700 34px system-ui, -apple-system, sans-serif';
      ctx.fillText(DEVELOPER_UPI_CONFIG.payeeName, cardCanvas.width / 2, 114);

      // High-res scannable QR code on offscreen canvas
      const qrCanvas = document.createElement('canvas');
      await QRCode.toCanvas(qrCanvas, upiUri, {
        width: 440,
        margin: 2,
        errorCorrectionLevel: 'M',
        color: { dark: '#040812', light: '#FFFFFF' },
      });

      const qrX = (cardCanvas.width - qrCanvas.width) / 2;
      const qrY = 148;
      ctx.drawImage(qrCanvas, qrX, qrY);

      // Footer details
      ctx.fillStyle = '#040812';
      ctx.font = '700 24px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText(`UPI ID: ${DEVELOPER_UPI_CONFIG.upiId}`, cardCanvas.width / 2, 640);

      ctx.fillStyle = '#334155';
      ctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText(`Phone: ${DEVELOPER_UPI_CONFIG.phoneDisplay}`, cardCanvas.width / 2, 682);

      if (formattedActiveAmount) {
        ctx.fillStyle = '#059669';
        ctx.font = '700 24px system-ui, -apple-system, sans-serif';
        ctx.fillText(`Amount: ${formattedActiveAmount}`, cardCanvas.width / 2, 728);
      } else {
        ctx.fillStyle = '#64748B';
        ctx.font = '500 18px system-ui, -apple-system, sans-serif';
        ctx.fillText('Scan with GPay · PhonePe · Paytm · BHIM · Any UPI App', cardCanvas.width / 2, 732);
      }

      const dataUrl = cardCanvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = formattedActiveAmount
        ? `Prabhat-Singh-UPI-QR-${activeAmount}.png`
        : 'Prabhat-Singh-PharmaCare-UPI-QR.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadedQr(true);
      window.setTimeout(() => setDownloadedQr(false), 2600);
    } catch (err) {
      console.error('Failed to export UPI QR image:', err);
    }
  };

  const customErrorMessage =
    parsedCustom.error === 'invalid'
      ? copy.amountErrorInvalid
      : parsedCustom.error === 'range'
        ? copy.amountErrorRange
        : null;

  const formattedActiveAmount =
    activeAmount !== null
      ? Number.isInteger(activeAmount)
        ? `₹${activeAmount.toLocaleString('en-IN')}`
        : `₹${activeAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
      : null;

  return (
    <section
      id="support"
      aria-labelledby="developer-support-heading"
      className="section-hairline scroll-mt-20 bg-gradient-to-b from-[#060f22]/45 via-transparent to-transparent py-18 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <p className="mb-2.5 inline-flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400">
            <HeartHandshake className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.eyebrow}</span>
          </p>
          <h2
            id="developer-support-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance"
          >
            {copy.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {copy.subheading}
          </p>
        </div>

        {/* Main 2-Column Asymmetric Studio */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
          {/* Left Column: Developer Identity, Direct Contact & Voluntary Guarantee */}
          <div className="space-y-6">
            {/* Developer Identity & Contact Card */}
            <div className="obsidian-elevated rounded-3xl p-6 sm:p-8">
              <p className="font-mono text-xs font-semibold text-sky-300">
                {copy.developerCardEyebrow}
              </p>

              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative h-22 w-22 sm:h-26 sm:w-26 shrink-0 rounded-full p-[2.5px] bg-gradient-to-br from-emerald-400 via-cyan-400 to-emerald-500 shadow-[0_0_28px_rgba(16,185,129,0.3)]">
                  {photoFailed ? (
                    <div
                      aria-hidden="true"
                      className="flex h-full w-full items-center justify-center rounded-full bg-[#081224] font-[var(--font-display)] text-2xl font-bold text-emerald-300"
                    >
                      PS
                    </div>
                  ) : (
                    <div className="h-full w-full overflow-hidden rounded-full bg-[#081224]">
                      <img
                        src={DEVELOPER_UPI_CONFIG.photoUrl}
                        alt={`${DEVELOPER_UPI_CONFIG.payeeName} — Pharma Care Developer`}
                        width={104}
                        height={104}
                        loading="eager"
                        decoding="async"
                        onError={() => setPhotoFailed(true)}
                        className="h-full w-full object-cover object-[48%_16%] scale-[1.32] origin-[48%_18%]"
                      />
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {copy.developerName}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-300">{copy.developerRole}</p>
                </div>
              </div>

              {/* Direct Contact Grid */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {/* Call Phone */}
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-800/90 bg-[#050a16]/85 p-3.5 transition-colors hover:border-emerald-500/50">
                  <a
                    href={DEVELOPER_UPI_CONFIG.phoneHref}
                    className="flex min-w-0 flex-1 items-center gap-3 focus-visible:outline-2 focus-visible:outline-emerald-400 rounded-lg"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-slate-400">{copy.callLabel}</span>
                      <span className="block truncate font-mono text-sm font-semibold text-white tabular-nums">
                        {DEVELOPER_UPI_CONFIG.phoneDisplay}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    aria-label={copy.copyPhoneAria}
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-emerald-400/60 hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-emerald-400"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">{copy.copiedShort}</span>
                      </>
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* WhatsApp */}
                <a
                  href={DEVELOPER_UPI_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-800/90 bg-[#050a16]/85 p-3.5 transition-colors hover:border-emerald-500/50 focus-visible:outline-2 focus-visible:outline-emerald-400"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-slate-400">{copy.whatsappLabel}</span>
                      <span className="block truncate font-mono text-sm font-semibold text-white tabular-nums">
                        {DEVELOPER_UPI_CONFIG.phoneDisplay}
                      </span>
                    </span>
                  </span>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-slate-500 transition-colors group-hover:text-emerald-400"
                    aria-hidden="true"
                  />
                </a>

                {/* Email */}
                <a
                  href={`mailto:${DEVELOPER_UPI_CONFIG.email}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-800/90 bg-[#050a16]/85 p-3.5 transition-colors hover:border-cyan-500/50 sm:col-span-2 focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-500/30">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-slate-400">{copy.emailLabel}</span>
                      <span className="block truncate font-mono text-sm font-semibold text-white">
                        {DEVELOPER_UPI_CONFIG.email}
                      </span>
                    </span>
                  </span>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-slate-500 transition-colors group-hover:text-cyan-300"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Voluntary Reassurance Note */}
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-5 backdrop-blur-md">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold text-emerald-300">
                    {copy.voluntaryNoticeTitle}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {copy.voluntaryNoticeBody}
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Typographic Impact Points */}
            <div className="px-1">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                {copy.whySupportHeading}
              </h3>
              <ul className="mt-4 space-y-3">
                {copy.whySupportPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Interactive Live UPI QR Code Generator */}
          <div className="obsidian-elevated rounded-3xl !border-emerald-500/30 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-white">
                  {copy.qrStudioTitle}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{copy.qrStudioSubtitle}</p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
                <QrCode className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>

            {/* Scannable High-Contrast White QR Stage */}
            <div className="mt-6 flex flex-col items-center rounded-2xl border border-slate-700/80 bg-[#040812]/80 px-5 py-6">
              <div className="mb-4 flex items-center gap-3">
                {!photoFailed && (
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-emerald-400/75 bg-[#081224]">
                    <img
                      src={DEVELOPER_UPI_CONFIG.photoUrl}
                      alt={DEVELOPER_UPI_CONFIG.payeeName}
                      width={48}
                      height={48}
                      loading="eager"
                      decoding="async"
                      onError={() => setPhotoFailed(true)}
                      className="h-full w-full object-cover object-[48%_16%] scale-[1.32] origin-[48%_18%]"
                    />
                  </div>
                )}
                <div className={photoFailed ? 'text-center' : 'text-left'}>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                    {copy.payeeVerifiedLabel}
                  </p>
                  <p className="mt-0.5 text-base font-bold text-white">
                    {DEVELOPER_UPI_CONFIG.payeeName}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-3.5 shadow-[0_12px_36px_rgba(16,185,129,0.22)] ring-4 ring-emerald-500/15">
                <canvas
                  ref={canvasRef}
                  data-testid="developer-upi-qr"
                  data-upi-uri={upiUri}
                  width={224}
                  height={224}
                  role="img"
                  aria-label={copy.qrCanvasAria}
                  className="block h-[200px] w-[200px] sm:h-[224px] sm:w-[224px]"
                />
              </div>

              <p
                aria-live="polite"
                className="mt-4 text-center font-mono text-xs text-cyan-300 tabular-nums"
              >
                {formattedActiveAmount
                  ? `${copy.qrStatusFixedPrefix} ${formattedActiveAmount}`
                  : copy.qrStatusAny}
              </p>
            </div>

            {/* Voluntary Preset & Custom Amount Controls */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-slate-300">
                {copy.amountSelectorLabel}
              </p>

              <div
                role="group"
                aria-label={copy.amountSelectorLabel}
                className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5"
              >
                <button
                  type="button"
                  onClick={() => handleSelectPreset(null)}
                  aria-pressed={selectedPreset === null && customInput.trim().length === 0}
                  className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                    selectedPreset === null && customInput.trim().length === 0
                      ? 'border-emerald-400 bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                      : 'border-slate-700/90 bg-[#070e1d] text-slate-300 hover:border-emerald-500/60 hover:text-white'
                  }`}
                >
                  {copy.anyAmountLabel}
                </button>

                {PRESET_SUPPORT_AMOUNTS.map((amt) => {
                  const isActive = selectedPreset === amt && customInput.trim().length === 0;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handleSelectPreset(amt)}
                      aria-pressed={isActive}
                      className={`rounded-xl border px-2.5 py-2 font-mono text-xs font-semibold tabular-nums transition-all focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                        isActive
                          ? 'border-emerald-400 bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                          : 'border-slate-700/90 bg-[#070e1d] text-slate-200 hover:border-emerald-500/60 hover:text-white'
                      }`}
                    >
                      ₹{amt}
                    </button>
                  );
                })}
              </div>

              {/* Optional Custom Amount Input */}
              <div className="mt-3.5">
                <label
                  htmlFor={customInputId}
                  className="block text-xs text-slate-400"
                >
                  {copy.customAmountLabel}
                </label>
                <div className="relative mt-1.5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm font-semibold text-slate-400"
                  >
                    ₹
                  </span>
                  <input
                    id={customInputId}
                    type="text"
                    inputMode="decimal"
                    value={customInput}
                    onChange={(e) => handleCustomChange(e.target.value)}
                    placeholder={copy.customAmountPlaceholder}
                    aria-invalid={customErrorMessage !== null}
                    className="w-full rounded-xl border border-slate-700/90 bg-[#050a16] py-2.5 pl-8 pr-4 font-mono text-sm text-white placeholder:text-slate-500 tabular-nums transition-colors focus:border-emerald-400 focus:outline-none"
                  />
                </div>
                {customErrorMessage && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-400">
                    {customErrorMessage}
                  </p>
                )}
              </div>
            </div>

            {/* Official UPI ID & Mobile Number Copy Bars */}
            <div className="mt-5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#050a16]/90 px-4 py-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-slate-400">{copy.upiIdLabel}</p>
                  <p
                    data-testid="developer-upi-id"
                    className="truncate font-mono text-sm font-bold text-emerald-300"
                  >
                    {DEVELOPER_UPI_CONFIG.upiId}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25 focus-visible:outline-2 focus-visible:outline-emerald-400"
                >
                  {copiedUpi ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{copy.copiedUpiBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{copy.copyUpiBtn}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#050a16]/90 px-4 py-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-slate-400">{copy.upiPhoneLabel}</p>
                  <p className="truncate font-mono text-sm font-bold text-cyan-300 tabular-nums">
                    {DEVELOPER_UPI_CONFIG.phoneRaw}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyQrPhone}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/25 focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  {copiedQrPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{copy.copiedUpiPhoneBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{copy.copyUpiPhoneBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Primary Save QR Image Button (avoids NPCI P2P browser intent risk warnings) */}
            <button
              type="button"
              onClick={handleDownloadQrCard}
              data-testid="developer-upi-download-btn"
              className="btn-primary-glow mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-center text-sm font-bold text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              {downloadedQr ? (
                <>
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{copy.downloadedQrBtn}</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {formattedActiveAmount
                      ? `${copy.downloadQrBtn} (${formattedActiveAmount})`
                      : copy.downloadQrBtn}
                  </span>
                </>
              )}
            </button>

            <p className="mt-3 text-center text-xs leading-relaxed text-slate-300">
              {copy.galleryScanTip}
            </p>
            <p className="mt-2 text-center font-mono text-[11px] text-slate-400">
              {copy.supportedAppsLabel}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
