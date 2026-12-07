import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileUp,
  Maximize2,
  Minimize2,
  StickyNote,
  Clock,
  Play,
  Pause,
  RotateCcw,
  QrCode,
  List,
  X,
} from 'lucide-react';
import { SLIDES } from './data/presentationData';
import { InfographicSlideView } from './components/InfographicSlides';
import { GoogleSlidesExportModal } from './components/GoogleSlidesExportModal';
import { DeviceAccessModal } from './components/DeviceAccessModal';
import { initGoogleAuth } from './services/googleAuth';
import {
  downloadRedesignedPptx,
  ParsedSourceDocument,
  parseSourcePptx,
} from './services/pptxTools';

function getInitialSlideIdFromUrl(): number {
  if (typeof window === 'undefined') return 1;
  const params = new URLSearchParams(window.location.search);
  const raw = Number(params.get('slide'));
  if (Number.isInteger(raw) && raw >= 1 && raw <= SLIDES.length) {
    return raw;
  }
  return 1;
}

export default function App() {
  const [activeSlideId, setActiveSlideId] = useState<number>(
    getInitialSlideIdFromUrl
  );
  const [showSpeakerNotes, setShowSpeakerNotes] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [isAccessModalOpen, setIsAccessModalOpen] = useState<boolean>(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);

  // Google Workspace Auth state (token kept strictly in memory)
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  // Optional uploaded source PPTX
  const [sourceDoc, setSourceDoc] = useState<ParsedSourceDocument | null>(null);
  const [pptxStatusMsg, setPptxStatusMsg] = useState<string | null>(null);
  const [isDownloadingPptx, setIsDownloadingPptx] = useState<boolean>(false);

  // 240-minute Workshop Presenter Stopwatch
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const stageContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const unsubscribe = initGoogleAuth(
      (user, token) => {
        setGoogleUser(user);
        setAccessToken(token);
      },
      () => {
        setAccessToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  // Keep ?slide= query parameter synced so links work identically on PC & HP
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (activeSlideId === 1) {
      url.searchParams.delete('slide');
    } else {
      url.searchParams.set('slide', String(activeSlideId));
    }
    window.history.replaceState({}, '', url.toString());
  }, [activeSlideId]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        setActiveSlideId((prev) => Math.min(SLIDES.length, prev + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setActiveSlideId((prev) => Math.max(1, prev - 1));
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen]);

  useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const currentSlide =
    SLIDES.find((s) => s.id === activeSlideId) || SLIDES[0];

  const handleToggleFullscreen = async () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      try {
        await stageContainerRef.current?.requestFullscreen?.();
      } catch {
        // Fallback CSS fullscreen overlay still activates
      }
    } else {
      setIsFullscreen(false);
      if (document.fullscreenElement) {
        try {
          await document.exitFullscreen();
        } catch {
          // ignore
        }
      }
    }
  };

  const handleImportPptx = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPptxStatusMsg('Membaca struktur slide PPTX sumber...');
    try {
      const parsed = await parseSourcePptx(file);
      setSourceDoc(parsed);
      setPptxStatusMsg(
        `Berhasil memuat ${parsed.slideCount} slide dari ${parsed.fileName}`
      );
      setActiveSlideId(15);
    } catch {
      setPptxStatusMsg(
        'Gagal membaca file. Pastikan file berformat .pptx yang valid.'
      );
    } finally {
      e.target.value = '';
    }
  };

  const handleDownloadPptx = async () => {
    setIsDownloadingPptx(true);
    try {
      await downloadRedesignedPptx();
    } finally {
      setIsDownloadingPptx(false);
    }
  };

  const formatStopwatch = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(
      2,
      '0'
    )}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 exact zones separated by gap-8 */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs no-print">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:gap-8 sm:px-6 sm:py-3.5">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#slide-stage"
            onClick={(e) => {
              e.preventDefault();
              setActiveSlideId(1);
            }}
            className="font-display text-base font-bold tracking-tight text-[#0F2544] sm:text-lg whitespace-nowrap shrink-0"
          >
            Penguatan Digitalisasi
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => setActiveSlideId(1)}
              className={`transition-colors hover:text-[#0F2544] whitespace-nowrap shrink-0 ${
                activeSlideId === 1 ? 'text-[#0F2544] underline underline-offset-4' : ''
              }`}
            >
              Sampul
            </button>
            <button
              type="button"
              onClick={() => setActiveSlideId(3)}
              className={`transition-colors hover:text-[#0F2544] whitespace-nowrap shrink-0 ${
                activeSlideId === 3 ? 'text-[#0F2544] underline underline-offset-4' : ''
              }`}
            >
              Peta Materi
            </button>
            <button
              type="button"
              onClick={() => setActiveSlideId(5)}
              className={`transition-colors hover:text-[#0F2544] whitespace-nowrap shrink-0 ${
                activeSlideId === 5 ? 'text-[#0F2544] underline underline-offset-4' : ''
              }`}
            >
              Game Sedotan
            </button>
            <button
              type="button"
              onClick={() => setActiveSlideId(11)}
              className={`transition-colors hover:text-[#0F2544] whitespace-nowrap shrink-0 ${
                activeSlideId === 11 ? 'text-[#0F2544] underline underline-offset-4' : ''
              }`}
            >
              Praktik MPI
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsExportModalOpen(true)}
              className="rounded-lg bg-[#EA580C] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-700 sm:px-4 whitespace-nowrap shrink-0"
            >
              Ekspor Google Slides
            </button>
          </div>
        </div>
      </header>

      {/* Main Presentation Studio Workspace */}
      <main
        id="slide-stage"
        className="mx-auto max-w-[1440px] px-3 pt-4 pb-24 sm:px-4 md:px-6 lg:py-5"
      >
        {/* Workspace Control Bar (below header) */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 no-print">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveSlideId((p) => Math.max(1, p - 1))}
              disabled={activeSlideId === 1}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Sebelumnya</span>
            </button>

            <span className="px-2 font-mono-tabular text-xs font-semibold text-[#0F2544]">
              Slide {String(activeSlideId).padStart(2, '0')} / {SLIDES.length}
            </span>

            <button
              type="button"
              onClick={() =>
                setActiveSlideId((p) => Math.min(SLIDES.length, p + 1))
              }
              disabled={activeSlideId === SLIDES.length}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <span>Berikutnya</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Presenter Timer & Utility Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {/* 240-min Presenter Timer */}
            <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs">
              <Clock className="h-3.5 w-3.5 text-teal-700" />
              <span className="font-mono-tabular font-semibold text-[#0F2544]">
                {formatStopwatch(elapsedSeconds)}
              </span>
              <span className="text-slate-400">/</span>
              <span className="font-mono-tabular text-slate-500">04:00:00</span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                aria-label={timerRunning ? 'Jeda timer' : 'Mulai timer'}
                className="ml-1 rounded p-1 text-slate-600 hover:bg-slate-200"
              >
                {timerRunning ? (
                  <Pause className="h-3 w-3" />
                ) : (
                  <Play className="h-3 w-3" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setElapsedSeconds(0);
                }}
                aria-label="Reset timer"
                className="rounded p-1 text-slate-600 hover:bg-slate-200"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowSpeakerNotes((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                showSpeakerNotes
                  ? 'border-teal-600 bg-teal-50 text-teal-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <StickyNote className="h-3.5 w-3.5" />
              <span>Catatan Fasilitator</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pptx"
              onChange={handleImportPptx}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <FileUp className="h-3.5 w-3.5 text-teal-700" />
              <span>Impor PPTX</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPptx}
              disabled={isDownloadingPptx}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5 text-[#0F2544]" />
              <span>{isDownloadingPptx ? 'Menyiapkan...' : 'Unduh PPTX'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsAccessModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-teal-600 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-900 hover:bg-teal-100 whitespace-nowrap shrink-0"
            >
              <QrCode className="h-3.5 w-3.5 text-teal-700" />
              <span>Akses HP & Komputer</span>
            </button>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2544] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#16325B] whitespace-nowrap shrink-0"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Presentasi</span>
            </button>
          </div>
        </div>

        {pptxStatusMsg ? (
          <div className="mb-3 flex items-center justify-between rounded-lg border border-teal-200 bg-teal-50 px-4 py-2 text-xs text-teal-900 no-print">
            <span>{pptxStatusMsg}</span>
            <button
              type="button"
              onClick={() => setPptxStatusMsg(null)}
              className="font-semibold text-teal-800 hover:underline"
            >
              Tutup
            </button>
          </div>
        ) : null}

        {/* Layout: Left Slide Navigator (Desktop) + Center Widescreen Stage */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
          {/* Left Slide Index Rail (Desktop only; mobile uses bottom bar & slide drawer) */}
          <aside className="hidden rounded-2xl border border-slate-200 bg-white p-3 lg:block lg:col-span-3 no-print">
            <div className="mb-2.5 flex items-center justify-between px-1.5">
              <h2 className="font-display text-xs font-bold text-[#0F2544]">
                Daftar {SLIDES.length} Slide Pengimbasan
              </h2>
              <span className="font-mono-tabular text-[11px] text-slate-500">
                16:9
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1 lg:max-h-[680px] lg:overflow-y-auto lg:pr-1">
              {SLIDES.map((s) => {
                const isActive = s.id === activeSlideId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveSlideId(s.id)}
                    className={`flex flex-col rounded-xl border px-3 py-2.5 text-left transition-colors ${
                      isActive
                        ? 'border-teal-600 bg-[#0F2544] text-white'
                        : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span
                        className={`font-mono-tabular font-bold ${
                          isActive ? 'text-teal-300' : 'text-teal-700'
                        }`}
                      >
                        {String(s.id).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-mono-tabular truncate max-w-[120px] ${
                          isActive ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {s.durationLabel}
                      </span>
                    </div>
                    <div className="mt-1 line-clamp-2 text-xs font-semibold leading-snug">
                      {s.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Center Slide Canvas + Facilitator Notes */}
          <div className="space-y-4 lg:col-span-9">
            <div
              ref={stageContainerRef}
              className={
                isFullscreen
                  ? 'fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-slate-950 p-4 md:p-8'
                  : ''
              }
            >
              {isFullscreen ? (
                <div className="mb-3 flex items-center justify-between text-white">
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <span className="font-semibold text-white">
                      Mode Presentasi
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">
                      Slide {String(activeSlideId).padStart(2, '0')} / {SLIDES.length}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">
                      {formatStopwatch(elapsedSeconds)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlideId((p) => Math.max(1, p - 1))
                      }
                      disabled={activeSlideId === 1}
                      className="rounded-lg border border-white/20 px-3 py-1.5 text-xs hover:bg-white/10 disabled:opacity-40"
                    >
                      ← Sebelumnya
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlideId((p) => Math.min(SLIDES.length, p + 1))
                      }
                      disabled={activeSlideId === SLIDES.length}
                      className="rounded-lg border border-white/20 px-3 py-1.5 text-xs hover:bg-white/10 disabled:opacity-40"
                    >
                      Berikutnya →
                    </button>
                    <button
                      type="button"
                      onClick={handleToggleFullscreen}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
                    >
                      <Minimize2 className="h-3.5 w-3.5" />
                      <span>Keluar</span>
                    </button>
                  </div>
                </div>
              ) : null}

              <div className={isFullscreen ? 'mx-auto w-full max-w-[1280px] my-auto' : ''}>
                <InfographicSlideView
                  slide={currentSlide}
                  onNavigateSlide={setActiveSlideId}
                  sourceDoc={sourceDoc}
                />
              </div>
            </div>

            {/* Speaker / Facilitator Notes Panel */}
            {showSpeakerNotes && !isFullscreen ? (
              <section className="rounded-2xl border border-slate-200 bg-white p-5 no-print">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <StickyNote className="h-4 w-4 text-teal-700" />
                    <h3 className="font-display text-sm font-bold text-[#0F2544]">
                      Panduan Fasilitator · Slide {String(currentSlide.id).padStart(2, '0')}
                    </h3>
                  </div>
                  <span className="font-mono-tabular text-xs font-medium text-slate-500">
                    Alokasi: {currentSlide.durationLabel}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {currentSlide.speakerNotes}
                </p>

                {currentSlide.isAdditionalNote ? (
                  <p className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
                    {currentSlide.isAdditionalNote}
                  </p>
                ) : null}
              </section>
            ) : null}
          </div>
        </div>
      </main>

      {/* Sticky Bottom Bar for Smartphone / HP Quick Navigation */}
      {!isFullscreen ? (
        <nav
          aria-label="Navigasi cepat HP"
          className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-2 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-lg backdrop-blur-xs lg:hidden no-print"
        >
          <button
            type="button"
            onClick={() => setActiveSlideId((p) => Math.max(1, p - 1))}
            disabled={activeSlideId === 1}
            aria-label="Slide sebelumnya"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0F2544] disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Prev</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileDrawerOpen(true)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0F2544] px-3 py-2 text-xs font-semibold text-white"
          >
            <List className="h-3.5 w-3.5 text-teal-300" />
            <span className="font-mono-tabular">
              Slide {String(activeSlideId).padStart(2, '0')} / {SLIDES.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsAccessModalOpen(true)}
            aria-label="Buka QR Code untuk HP & Komputer"
            className="inline-flex items-center justify-center rounded-xl border border-teal-600 bg-teal-50 p-2 text-teal-800"
          >
            <QrCode className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveSlideId((p) => Math.min(SLIDES.length, p + 1))
            }
            disabled={activeSlideId === SLIDES.length}
            aria-label="Slide berikutnya"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0F2544] disabled:opacity-40"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      ) : null}

      {/* Mobile Slide Picker Drawer */}
      {isMobileDrawerOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-end bg-slate-950/60 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Daftar Slide Presentasi"
        >
          <div className="max-h-[82vh] w-full overflow-y-auto rounded-t-2xl bg-white p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="font-display text-sm font-bold text-[#0F2544]">
                  Pilih Slide ({SLIDES.length} Slide)
                </h2>
                <p className="text-[11px] text-slate-500">
                  Ketuk judul slide untuk langsung berpindah
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileDrawerOpen(false)}
                aria-label="Tutup daftar slide"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SLIDES.map((s) => {
                const isActive = s.id === activeSlideId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setActiveSlideId(s.id);
                      setIsMobileDrawerOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`flex flex-col rounded-xl border px-3 py-2.5 text-left transition-colors ${
                      isActive
                        ? 'border-teal-600 bg-[#0F2544] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span
                        className={`font-mono-tabular font-bold ${
                          isActive ? 'text-teal-300' : 'text-teal-700'
                        }`}
                      >
                        Slide {String(s.id).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-mono-tabular ${
                          isActive ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {s.durationLabel}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-semibold leading-snug">
                      {s.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}

      <DeviceAccessModal
        isOpen={isAccessModalOpen}
        onClose={() => setIsAccessModalOpen(false)}
        activeSlideId={activeSlideId}
        activeSlideTitle={currentSlide.title}
        totalSlides={SLIDES.length}
      />

      <GoogleSlidesExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        user={googleUser}
        accessToken={accessToken}
        onAuthSuccess={(user, token) => {
          setGoogleUser(user);
          setAccessToken(token);
        }}
        onSignedOut={() => {
          setGoogleUser(null);
          setAccessToken(null);
        }}
      />
    </div>
  );
}
