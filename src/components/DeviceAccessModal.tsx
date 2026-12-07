import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  Laptop,
  QrCode,
  Share2,
  Smartphone,
  X,
} from 'lucide-react';

interface DeviceAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeSlideId: number;
  activeSlideTitle: string;
  totalSlides: number;
}

export function DeviceAccessModal({
  isOpen,
  onClose,
  activeSlideId,
  activeSlideTitle,
  totalSlides,
}: DeviceAccessModalProps) {
  const [shareMode, setShareMode] = useState<'current' | 'start'>('current');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const base = `${window.location.origin}${window.location.pathname}`;
    return shareMode === 'current' ? `${base}?slide=${activeSlideId}` : base;
  }, [activeSlideId, shareMode]);

  useEffect(() => {
    if (!isOpen || !shareUrl) return;
    let cancelled = false;
    QRCode.toDataURL(shareUrl, {
      width: 280,
      margin: 2,
      color: {
        dark: '#0F2544',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, shareUrl]);

  if (!isOpen) return null;

  const handleCopyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback selection copy
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleNativeShare = async () => {
    if (!navigator.share || !shareUrl) return;
    try {
      await navigator.share({
        title: 'Penguatan Digitalisasi Pembelajaran — SMP IBU',
        text:
          shareMode === 'current'
            ? `Buka Slide ${activeSlideId}: ${activeSlideTitle}`
            : 'Buka presentasi interaktif Penguatan Digitalisasi Pembelajaran',
        url: shareUrl,
      });
    } catch {
      // User dismissed native share sheet
    }
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    a.href = qrDataUrl;
    a.download =
      shareMode === 'current'
        ? `qr-presentasi-slide-${activeSlideId}.png`
        : 'qr-presentasi-digitalisasi.png';
    a.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="device-access-title"
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#0F2544] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <QrCode className="h-5 w-5 text-teal-300" />
            <div>
              <h2
                id="device-access-title"
                className="font-display text-base font-bold"
              >
                Akses Presentasi di Komputer & HP
              </h2>
              <p className="text-xs text-slate-300">
                Pindai QR Code atau salin tautan untuk membuka langsung di browser laptop maupun smartphone
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel akses perangkat"
            className="rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-12 md:items-center">
          {/* Left: QR Code */}
          <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 p-4 md:col-span-5">
            <div className="flex w-full rounded-lg bg-slate-200/80 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setShareMode('current')}
                className={`flex-1 rounded-md px-2 py-1.5 transition-colors ${
                  shareMode === 'current'
                    ? 'bg-white text-[#0F2544] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Slide {String(activeSlideId).padStart(2, '0')}
              </button>
              <button
                type="button"
                onClick={() => setShareMode('start')}
                className={`flex-1 rounded-md px-2 py-1.5 transition-colors ${
                  shareMode === 'start'
                    ? 'bg-white text-[#0F2544] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Semua ({totalSlides} Slide)
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="QR Code untuk membuka presentasi di HP atau komputer"
                  className="h-44 w-44 object-contain"
                />
              ) : (
                <div className="flex h-44 w-44 items-center justify-center text-xs text-slate-400">
                  Menyiapkan QR...
                </div>
              )}
            </div>

            <p className="mt-3 text-center text-[11px] font-medium text-slate-600">
              {shareMode === 'current'
                ? `Mengarah langsung ke Slide ${activeSlideId}: ${activeSlideTitle}`
                : 'Membuka presentasi dari Halaman Sampul (Slide 01)'}
            </p>

            {qrDataUrl ? (
              <button
                type="button"
                onClick={handleDownloadQr}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2544] hover:bg-slate-100"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Unduh Gambar QR</span>
              </button>
            ) : null}
          </div>

          {/* Right: Share link + Computer & HP compatibility details */}
          <div className="space-y-4 md:col-span-7">
            <div>
              <label
                htmlFor="share-presentation-url"
                className="block text-xs font-bold text-[#0F2544]"
              >
                Tautan Web Presentasi (Komputer & HP)
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <input
                  id="share-presentation-url"
                  type="text"
                  readOnly
                  value={shareUrl}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono-tabular text-xs text-slate-700 focus:border-teal-600 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#0D9488] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-700"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
              {typeof navigator !== 'undefined' && 'share' in navigator ? (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <Share2 className="h-3.5 w-3.5 text-teal-700" />
                  <span>Bagikan via WhatsApp / Aplikasi</span>
                </button>
              ) : null}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F2544]">
                  <Laptop className="h-4 w-4 text-teal-700" />
                  <span>Tampilan Komputer / Laptop</span>
                </div>
                <ul className="mt-2 space-y-1 text-[11px] leading-relaxed text-slate-600">
                  <li>• Kanvas lebar 16:9 dengan daftar 15 slide di sisi kiri</li>
                  <li>• Navigasi cepat memakai tombol panah ← / →</li>
                  <li>• Mendukung mode layar penuh proyektor & ekspor PPTX/Slides</li>
                </ul>
              </div>

              <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F2544]">
                  <Smartphone className="h-4 w-4 text-orange-600" />
                  <span>Tampilan HP / Smartphone</span>
                </div>
                <ul className="mt-2 space-y-1 text-[11px] leading-relaxed text-slate-600">
                  <li>• Tata letak otomatis menyesuaikan layar HP potret & lanskap</li>
                  <li>• Bilah navigasi slide praktis di bagian bawah layar HP</li>
                  <li>• Game jembatan sedotan & simulasi MPI mendukung sentuhan jari</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
