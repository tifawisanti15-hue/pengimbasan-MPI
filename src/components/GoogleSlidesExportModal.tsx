import { useState } from 'react';
import { User } from 'firebase/auth';
import {
  CheckCircle2,
  ExternalLink,
  LogOut,
  Presentation,
  X,
  AlertTriangle,
} from 'lucide-react';
import {
  signInWithGoogleWorkspace,
  signOutGoogleWorkspace,
} from '../services/googleAuth';
import {
  exportDeckToGoogleSlides,
  GoogleSlidesExportProgress,
  GoogleSlidesExportResult,
} from '../services/googleSlidesExporter';

interface GoogleSlidesExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  accessToken: string | null;
  onAuthSuccess: (user: User, token: string) => void;
  onSignedOut: () => void;
}

export function GoogleSlidesExportModal({
  isOpen,
  onClose,
  user,
  accessToken,
  onAuthSuccess,
  onSignedOut,
}: GoogleSlidesExportModalProps) {
  const [deckTitle, setDeckTitle] = useState(
    'Penguatan Digitalisasi Pembelajaran — Pengimbasan 240 Menit'
  );
  const [includeImages, setIncludeImages] = useState(true);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState<GoogleSlidesExportProgress | null>(null);
  const [result, setResult] = useState<GoogleSlidesExportResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGoogleLogin = async () => {
    setErrorMessage(null);
    setIsSigningIn(true);
    try {
      const authRes = await signInWithGoogleWorkspace();
      if (authRes) {
        onAuthSuccess(authRes.user, authRes.accessToken);
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Gagal masuk dengan akun Google. Silakan coba lagi.'
      );
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOutGoogleWorkspace();
    onSignedOut();
    setResult(null);
  };

  const handleConfirmExport = async () => {
    if (!accessToken) return;
    setErrorMessage(null);
    setIsExporting(true);
    setResult(null);
    try {
      const exportResult = await exportDeckToGoogleSlides(accessToken, {
        presentationTitle: deckTitle.trim() || undefined,
        includeImages,
        onProgress: (p) => setProgress(p),
      });
      setResult(exportResult);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Terjadi kendala saat mengekspor ke Google Slides.'
      );
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="slides-export-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F2544] text-white">
              <Presentation className="h-5 w-5 text-teal-300" />
            </div>
            <div>
              <h2
                id="slides-export-title"
                className="font-display text-lg font-bold text-[#0F2544]"
              >
                Ekspor ke Google Slides
              </h2>
              <p className="text-xs text-slate-500">
                Buat presentasi 13 slide 16:9 langsung di Google Drive Anda
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {!accessToken ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center">
              <p className="text-sm font-medium text-slate-800">
                Masuk dengan Google untuk menghubungkan Google Slides dan Google Drive
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                Dengan izin Anda, aplikasi ini akan membuat file presentasi baru berisi 13 slide pengimbasan beserta catatan fasilitator.
              </p>
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={isSigningIn}
                  className="gsi-material-button"
                >
                  <div className="gsi-material-button-state" />
                  <div className="gsi-material-button-content-wrapper">
                    <div className="gsi-material-button-icon">
                      <svg
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 48 48"
                        style={{ display: 'block' }}
                      >
                        <path
                          fill="#EA4335"
                          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                        />
                        <path
                          fill="#4285F4"
                          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                        />
                        <path
                          fill="#34A853"
                          d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                        />
                        <path fill="none" d="M0 0h48v48H0z" />
                      </svg>
                    </div>
                    <span className="gsi-material-button-contents">
                      {isSigningIn ? 'Menghubungkan...' : 'Sign in with Google'}
                    </span>
                  </div>
                </button>
              </div>
            </div>
          ) : result ? (
            <div className="rounded-xl border border-teal-200 bg-teal-50 p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0F2544]">
                    Presentasi Berhasil Dibuat di Google Slides
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    “{result.title}” telah tersimpan dengan {result.slideCount} slide widescreen dan {result.uploadedImagesCount} aset ilustrasi.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={result.presentationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0F2544] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#16325B]"
                    >
                      <span>Buka di Google Slides</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setResult(null)}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Ekspor Salinan Baru
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Connected User Info */}
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-[#0F2544]">
                    {user?.displayName || 'Akun Google Terhubung'}
                  </div>
                  <div className="truncate text-[11px] text-slate-500">
                    {user?.email}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Keluar</span>
                </button>
              </div>

              {/* Deck Title Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Judul Presentasi di Google Slides
                </label>
                <input
                  type="text"
                  value={deckTitle}
                  onChange={(e) => setDeckTitle(e.target.value)}
                  disabled={isExporting}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-2.5 rounded-xl border border-slate-200 p-3 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeImages}
                  onChange={(e) => setIncludeImages(e.target.checked)}
                  disabled={isExporting}
                  className="mt-0.5 h-4 w-4 accent-teal-600"
                />
                <span>
                  <span className="font-semibold text-[#0F2544]">
                    Sertakan 6 ilustrasi utama ke Google Drive
                  </span>
                  <span className="mt-0.5 block text-slate-500">
                    Mengunggah aset gambar presentasi ke Drive agar tampil langsung di dalam slide Google Slides.
                  </span>
                </span>
              </label>

              {/* Mandatory Confirmation Notice before creating/modifying Workspace data */}
              <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3.5 text-xs text-slate-700">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                  <div>
                    <p className="font-semibold text-[#0F2544]">
                      Konfirmasi Pembuatan File Google Slides
                    </p>
                    <p className="mt-1 leading-relaxed">
                      Tindakan ini akan membuat 1 file Google Slides baru (13 slide + catatan fasilitator){includeImages ? ' dan menyimpan 6 gambar pendukung di Google Drive Anda' : ''}. Tidak ada file lama yang diubah atau dihapus.
                    </p>
                  </div>
                </div>
              </div>

              {isExporting && progress ? (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <div className="flex items-center justify-between text-xs font-medium text-[#0F2544]">
                    <span>{progress.stage}</span>
                    <span className="font-mono-tabular">
                      {progress.current}/{progress.total}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full bg-teal-600 transition-all"
                      style={{
                        width: `${Math.round((progress.current / progress.total) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ) : null}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isExporting}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleConfirmExport}
                  disabled={isExporting}
                  className="rounded-lg bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-700 disabled:opacity-50"
                >
                  {isExporting
                    ? 'Membuat Google Slides...'
                    : 'Konfirmasi & Ekspor ke Google Slides'}
                </button>
              </div>
            </>
          )}

          {errorMessage ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
              {errorMessage}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
