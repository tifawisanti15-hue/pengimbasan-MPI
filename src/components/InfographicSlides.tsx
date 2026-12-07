import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  FileText,
  FlaskConical,
  Gamepad2,
  Layers,
  Lock,
  MessageSquare,
  RefreshCw,
  Share2,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Wrench,
  Calculator,
  Clock,
  Sliders,
  Bot,
  Trophy,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AI_ASSISTANTS,
  FOUR_LITERACY_PILLARS,
  MPI_CATEGORIES,
  MPI_CYCLE_PHASES,
  PRESENTER_INFO,
  SEVEN_SCHOOL_ASSETS,
  SLIDES,
  STEM_COMPONENTS,
  STRAW_BRIDGE_GAME,
  SlideDefinition,
  WORKSHOP_SEVEN_STEPS,
} from '../data/presentationData';
import { ParsedSourceDocument } from '../services/pptxTools';
import { SlideMediaImage } from './SlideMediaImage';
import { StrawBridgeGame } from './StrawBridgeGame';
import { WorkshopSimulator } from './WorkshopSimulator';

interface InfographicSlideViewProps {
  slide: SlideDefinition;
  onNavigateSlide: (slideId: number) => void;
  sourceDoc: ParsedSourceDocument | null;
}

export function InfographicSlideView({
  slide,
  onNavigateSlide,
  sourceDoc,
}: InfographicSlideViewProps) {
  const [mindsetMode, setMindsetMode] = useState<'compare' | 'assets'>('compare');
  const [activeMpiPhase, setActiveMpiPhase] = useState<number>(0);
  const [activeMpiCategory, setActiveMpiCategory] = useState<number>(0);

  // Slide 4: 10-minute (600 seconds) playable countdown timer with clock sound
  const [strawSecondsLeft, setStrawSecondsLeft] = useState<number>(600);
  const [strawTimerRunning, setStrawTimerRunning] = useState<boolean>(false);
  const [strawSoundEnabled, setStrawSoundEnabled] = useState<boolean>(true);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const soundEnabledRef = useRef<boolean>(true);

  useEffect(() => {
    soundEnabledRef.current = strawSoundEnabled;
  }, [strawSoundEnabled]);

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close?.().catch(() => {});
    };
  }, []);

  const ensureAudioContext = (): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  };

  const playClockTick = (secondsRemaining: number) => {
    if (!soundEnabledRef.current) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Alternating crisp clock tick-tock; higher urgency tone in final 10 seconds
    const isUrgent = secondsRemaining <= 10;
    const freq = isUrgent ? 1050 : secondsRemaining % 2 === 0 ? 880 : 720;

    osc.type = isUrgent ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(isUrgent ? 0.14 : 0.09, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  };

  const playFinishChime = () => {
    if (!soundEnabledRef.current) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99]; // C5 - E5 - G5 chime
    notes.forEach((freq, idx) => {
      const start = ctx.currentTime + idx * 0.14;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.16, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.46);
    });
  };

  useEffect(() => {
    if (!strawTimerRunning) return;
    const interval = setInterval(() => {
      setStrawSecondsLeft((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          setStrawTimerRunning(false);
          playFinishChime();
          return 0;
        }
        playClockTick(next);
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [strawTimerRunning]);

  const formatCountdown = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const isDarkSlide =
    slide.layout === 'cover' || slide.layout === 'reflection-closing';
  const activePhaseData = MPI_CYCLE_PHASES[activeMpiPhase] || MPI_CYCLE_PHASES[0];
  const activeCategoryData = MPI_CATEGORIES[activeMpiCategory] || MPI_CATEGORIES[0];

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border shadow-sm ${
        isDarkSlide
          ? 'border-slate-800 bg-[#0F2544] text-white'
          : 'border-slate-200 bg-slate-50 text-slate-900'
      }`}
    >
      {/* Top 2-tone accent stripe */}
      <div className="flex h-1.5 w-full shrink-0">
        <div className="w-3/4 bg-[#0D9488]" />
        <div className="w-1/4 bg-[#EA580C]" />
      </div>

      {/* Main Slide Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-6 md:p-8 lg:p-10">
        {/* Header Metadata + Title (Omitted on Cover per request) */}
        {slide.layout !== 'cover' ? (
          <div className="mb-5">
            <div
              className={`flex flex-wrap items-center gap-2 text-xs font-medium ${
                isDarkSlide ? 'text-teal-300' : 'text-teal-700'
              }`}
            >
              <span>{slide.sectionLabel}</span>
              {slide.durationLabel ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{slide.durationLabel}</span>
                </>
              ) : null}
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">
                Slide {String(slide.id).padStart(2, '0')} / {SLIDES.length}
              </span>
            </div>

            <div className="mt-2 max-w-4xl">
              <h2
                className={`font-display text-xl font-bold tracking-tight sm:text-2xl md:text-3xl ${
                  isDarkSlide ? 'text-white' : 'text-[#0F2544]'
                }`}
              >
                {slide.title}
              </h2>
              <p
                className={`mt-1.5 text-sm leading-relaxed md:text-base ${
                  isDarkSlide ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {slide.subtitle}
              </p>
            </div>
          </div>
        ) : null}

        {/* Dynamic Slide Content By Layout */}
        <div className="flex-1">
          {slide.layout === 'cover' && (
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  {/* School Logo & Presenter Identity */}
                  <div className="mb-5 flex items-center gap-4">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white p-1 shadow-sm sm:h-16 sm:w-16">
                      <img
                        src={PRESENTER_INFO.logoPath}
                        alt="Logo SMP IBU Pakusari Jember"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-teal-300">
                        {PRESENTER_INFO.school}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">
                        {PRESENTER_INFO.author}
                      </p>
                    </div>
                  </div>

                  <h1 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl lg:text-[2.55rem]">
                    {slide.title}
                  </h1>
                  <p className="mt-3 text-sm leading-relaxed text-teal-100 sm:mt-4 sm:text-base md:text-lg">
                    {slide.subtitle}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-5 sm:mt-8 sm:grid-cols-4">
                  <div>
                    <div className="font-mono-tabular text-lg font-bold text-orange-400 sm:text-xl">
                      21 JP
                    </div>
                    <div className="mt-0.5 text-xs text-slate-300">
                      Basis Pelatihan 3 Hari
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tabular text-lg font-bold text-teal-300 sm:text-xl">
                      5 Materi
                    </div>
                    <div className="mt-0.5 text-xs text-slate-300">
                      Aset hingga MPI & STEM
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tabular text-lg font-bold text-white sm:text-xl">
                      SMP IBU
                    </div>
                    <div className="mt-0.5 text-xs text-slate-300">
                      Pakusari - Jember
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tabular text-lg font-bold text-teal-300 sm:text-xl">
                      PC & HP
                    </div>
                    <div className="mt-0.5 text-xs text-slate-300">
                      Akses Komputer & HP
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <SlideMediaImage
                  src={slide.imagePath || ''}
                  alt={slide.imageCaption || slide.title}
                  caption={slide.imageCaption}
                  aspectClass="aspect-[16/9]"
                  darkSurface
                  className="h-full"
                />
              </div>
            </div>
          )}

          {slide.layout === 'objectives' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
              {slide.keyPoints.map((point, index) => (
                <div
                  key={point}
                  className={`flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 ${
                    index < 3 ? 'md:col-span-2' : 'md:col-span-3'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-sm font-bold text-teal-700">
                      Target 0{index + 1}
                    </span>
                    <Target
                      className={`h-5 w-5 ${
                        index === 4 ? 'text-orange-600' : 'text-[#0F2544]'
                      }`}
                    />
                  </div>
                  <p className="mt-4 text-sm font-medium leading-relaxed text-slate-800 md:text-base">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          )}

          {slide.layout === 'concept-map' && (
            <div className="space-y-5">
              {/* Connected 5-stage visual flowchart */}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
                {[
                  {
                    num: '01',
                    name: 'Pola Pikir Berbasis Aset',
                    desc: 'Mengenali 7 modal kekuatan sekolah sebagai titik pijak inovasi.',
                    targetSlide: 7,
                    color: 'bg-[#0F2544] text-white',
                  },
                  {
                    num: '02',
                    name: 'Penguatan Literasi Digital',
                    desc: 'Membangun kecakapan, budaya, etika, dan keamanan digital.',
                    targetSlide: 8,
                    color: 'bg-[#16325B] text-white',
                  },
                  {
                    num: '03',
                    name: 'Pengembangan MPI',
                    desc: 'Merancang media dengan kontrol aktif dan umpan balik siswa.',
                    targetSlide: 9,
                    color: 'bg-[#0D9488] text-white',
                  },
                  {
                    num: '04',
                    name: 'Pemanfaatan AI untuk MPI',
                    desc: 'Menggunakan ChatGPT, Gemini AI & Canva AI melalui prompting efektif.',
                    targetSlide: 10,
                    color: 'bg-white text-[#0F2544] border border-teal-500',
                  },
                  {
                    num: '05',
                    name: 'Integrasi MPI & STEM',
                    desc: 'Mengaitkan MPI pada pemecahan masalah nyata lintas disiplin.',
                    targetSlide: 12,
                    color: 'bg-[#EA580C] text-white',
                  },
                ].map((node, idx) => (
                  <button
                    key={node.num}
                    type="button"
                    onClick={() => onNavigateSlide(node.targetSlide)}
                    className={`group relative flex flex-col justify-between rounded-xl p-4 text-left transition-transform hover:-translate-y-0.5 ${node.color}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-xs font-bold opacity-80">
                        Materi {node.num}
                      </span>
                      <ArrowRight className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <h3 className="mt-3 font-display text-sm font-bold leading-snug md:text-base">
                      {node.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed opacity-90">
                      {node.desc}
                    </p>
                    {idx < 4 ? (
                      <span className="mt-3 text-[11px] font-medium opacity-75">
                        Lanjut ke tahap berikutnya →
                      </span>
                    ) : (
                      <span className="mt-3 text-[11px] font-medium opacity-90">
                        Muara implementasi kelas
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Synthesis Banner */}
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-5 md:grid-cols-3">
                <div>
                  <p className="text-xs font-semibold text-teal-700">Fondasi</p>
                  <p className="mt-1 text-sm text-slate-700">
                    Pola pikir aset + literasi digital memastikan guru siap secara mental, etis, dan teknis.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0F2544]">Akselerasi</p>
                  <p className="mt-1 text-sm text-slate-700">
                    Konsep MPI dipadukan dengan AI memangkas hambatan teknis pembuatan prototipe media.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-orange-600">Dampak Pembelajaran</p>
                  <p className="mt-1 text-sm text-slate-700">
                    Pendekatan STEM mengajak siswa menggunakan MPI untuk menyelidiki dan merancang solusi nyata.
                  </p>
                </div>
              </div>
            </div>
          )}

          {slide.layout === 'straw-bridge-challenge' && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
              {/* Left: 10-Min Playable Timer + 4 Challenge Stages */}
              <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
                {/* Interactive 10-Minute Countdown Timer */}
                <div className="rounded-xl border border-orange-300 bg-white p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-orange-700">
                          Penghitung Waktu Tantangan
                        </p>
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono-tabular text-2xl font-extrabold text-[#0F2544]">
                            {formatCountdown(strawSecondsLeft)}
                          </span>
                          <span className="text-xs text-slate-500">
                            / 10:00 menit
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          ensureAudioContext();
                          const starting = !strawTimerRunning;
                          const targetSeconds = strawSecondsLeft === 0 ? 600 : strawSecondsLeft;
                          if (strawSecondsLeft === 0) setStrawSecondsLeft(600);
                          if (starting) playClockTick(targetSeconds);
                          setStrawTimerRunning(starting);
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 ${
                          strawTimerRunning
                            ? 'bg-[#0F2544] hover:bg-[#16325B]'
                            : 'bg-[#EA580C] hover:bg-orange-700'
                        }`}
                      >
                        {strawTimerRunning ? (
                          <>
                            <Pause className="h-3.5 w-3.5" />
                            <span>Jeda</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" />
                            <span>
                              {strawSecondsLeft === 600
                                ? 'Putar 10 Menit'
                                : strawSecondsLeft === 0
                                ? 'Putar Ulang'
                                : 'Lanjutkan'}
                            </span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setStrawTimerRunning(false);
                          setStrawSecondsLeft(600);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Reset</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          ensureAudioContext();
                          setStrawSoundEnabled((s) => !s);
                        }}
                        aria-label={
                          strawSoundEnabled
                            ? 'Matikan suara detak waktu'
                            : 'Aktifkan suara detak waktu'
                        }
                        className={`inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          strawSoundEnabled
                            ? 'border-teal-600 bg-teal-50 text-teal-800 hover:bg-teal-100'
                            : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100'
                        }`}
                      >
                        {strawSoundEnabled ? (
                          <>
                            <Volume2 className="h-3.5 w-3.5" />
                            <span>Suara Aktif</span>
                          </>
                        ) : (
                          <>
                            <VolumeX className="h-3.5 w-3.5" />
                            <span>Bisu</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full transition-all duration-300 ${
                        strawSecondsLeft === 0
                          ? 'bg-orange-600'
                          : strawSecondsLeft <= 120
                          ? 'bg-amber-500'
                          : 'bg-teal-600'
                      }`}
                      style={{ width: `${(strawSecondsLeft / 600) * 100}%` }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-600">
                    {strawSecondsLeft === 0
                      ? 'Waktu 10 menit selesai! Saatnya uji kekuatan beban pada setiap jembatan kelompok.'
                      : strawSecondsLeft > 420
                      ? 'Fase 1 (Menit 1–3): Diskusikan dan rancang pola segitiga jembatan.'
                      : 'Fase 2 (Menit 4–10): Rakit 10 sedotan dan perkuat sambungan selotip.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {STRAW_BRIDGE_GAME.steps.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <span className="font-mono-tabular text-xs font-bold text-orange-600">
                        Tahap {item.step}
                      </span>
                      <h3 className="mt-1 font-display text-sm font-bold text-[#0F2544]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Visual Truss Diagram + Materials */}
              <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-[#0F2544]">
                      Ilustrasi Tantangan 10 Sedotan
                    </h3>
                    <span className="font-mono-tabular text-xs font-bold text-teal-700">
                      10 Batang
                    </span>
                  </div>

                  {/* Clean inline SVG Straw Bridge Diagram */}
                  <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <svg
                      viewBox="0 0 360 150"
                      className="h-auto w-full"
                      role="img"
                      aria-label="Diagram jembatan rangka segitiga dari 10 sedotan"
                    >
                      {/* Support blocks */}
                      <rect x="16" y="108" width="52" height="32" rx="4" fill="#0F2544" />
                      <rect x="292" y="108" width="52" height="32" rx="4" fill="#0F2544" />
                      <text x="42" y="128" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600">
                        Tumpuan
                      </text>
                      <text x="318" y="128" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600">
                        Tumpuan
                      </text>

                      {/* Bottom deck straws (3 straws) */}
                      <line x1="48" y1="106" x2="312" y2="106" stroke="#0D9488" strokeWidth="6" strokeLinecap="round" />
                      {/* Top chord (2 straws) */}
                      <line x1="114" y1="54" x2="246" y2="54" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
                      {/* Diagonal truss straws (5 straws) */}
                      <line x1="48" y1="106" x2="114" y2="54" stroke="#0F2544" strokeWidth="5" strokeLinecap="round" />
                      <line x1="114" y1="54" x2="180" y2="106" stroke="#0F2544" strokeWidth="5" strokeLinecap="round" />
                      <line x1="180" y1="106" x2="246" y2="54" stroke="#0F2544" strokeWidth="5" strokeLinecap="round" />
                      <line x1="246" y1="54" x2="312" y2="106" stroke="#0F2544" strokeWidth="5" strokeLinecap="round" />
                      <line x1="180" y1="54" x2="180" y2="106" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" />

                      {/* Load arrow in center */}
                      <line x1="180" y1="14" x2="180" y2="44" stroke="#EA580C" strokeWidth="3" />
                      <polygon points="174,40 186,40 180,50" fill="#EA580C" />
                      <text x="180" y="12" textAnchor="middle" fill="#EA580C" fontSize="10" fontWeight="700">
                        Titik Uji Beban
                      </text>
                    </svg>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-[#0F2544]">
                    Alat & Bahan per Kelompok
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                    {STRAW_BRIDGE_GAME.materials.map((mat) => (
                      <li key={mat} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {slide.layout === 'straw-bridge-game' && <StrawBridgeGame />}

          {slide.layout === 'straw-bridge-meaning' && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
              {/* Left: Core Meaning Quote + 4 Pillar Takeaways */}
              <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
                <div className="rounded-xl border border-teal-500/30 bg-[#0F2544] p-5 text-white shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-semibold text-teal-300">
                    <Sparkles className="h-4 w-4" />
                    <span>Makna Permainan untuk Pengimbasan</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-100 md:text-base">
                    {STRAW_BRIDGE_GAME.reflection}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    {
                      tag: 'Makna 01 · Pola Pikir Aset',
                      title: 'Kreatif di Tengah Keterbatasan',
                      desc: '10 sedotan yang terbatas melambangkan sumber daya sekolah yang tetap mampu menghasilkan karya kuat bila dioptimalkan.',
                      accent: 'border-l-4 border-l-[#0F2544]',
                    },
                    {
                      tag: 'Makna 02 · Pendekatan STEM',
                      title: 'Kekuatan Struktur Segitiga',
                      desc: 'Pemilihan bentuk segitiga penyangga melatih nalar Engineering & Mathematics agar beban terbagi merata.',
                      accent: 'border-l-4 border-l-[#0D9488]',
                    },
                    {
                      tag: 'Makna 03 · Belajar Aktif (MPI)',
                      title: 'Berani Uji Coba & Revisi',
                      desc: 'Saat jembatan melengkung atau gagal saat diuji, siswa belajar mengamati sebab-akibat lalu memperbaiki rancangan.',
                      accent: 'border-l-4 border-l-[#EA580C]',
                    },
                    {
                      tag: 'Makna 04 · Modal Sosial',
                      title: 'Kolaborasi & Berbagi Ide',
                      desc: 'Diskusi antarguru atau antarsiswa saat merancang jembatan menunjukkan pentingnya komunitas belajar yang saling menguatkan.',
                      accent: 'border-l-4 border-l-sky-600',
                    },
                  ].map((card) => (
                    <div
                      key={card.tag}
                      className={`rounded-xl border border-slate-200 bg-white p-4 ${card.accent}`}
                    >
                      <span className="font-mono-tabular text-[11px] font-bold text-teal-700">
                        {card.tag}
                      </span>
                      <h3 className="mt-1 font-display text-sm font-bold text-[#0F2544]">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {card.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Visual Bridge-to-Asset Transformation Card */}
              <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5">
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0F2544]">
                    Dari Jembatan 10 Sedotan Menuju Inovasi Kelas
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Pola kerja insinyur muda dalam permainan ini menjadi pengantar langsung ke materi pertama pengimbasan.
                  </p>

                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-100 font-mono-tabular text-xs font-bold text-orange-700">
                        01
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[#0F2544]">
                          Sumber Daya Terbatas (10 Sedotan)
                        </p>
                        <p className="text-[11px] text-slate-600">
                          Mengajak guru melihat apa yang sudah dimiliki sekolah, bukan apa yang kurang.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-100 font-mono-tabular text-xs font-bold text-teal-800">
                        02
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[#0F2544]">
                          Desain Cerdas & Uji Kekuatan
                        </p>
                        <p className="text-[11px] text-slate-600">
                          Menumbuhkan literasi digital, eksperimen MPI berbasis AI, dan proyek STEM.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-teal-200 bg-teal-50/70 p-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F2544] font-mono-tabular text-xs font-bold text-white">
                        03
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[#0F2544]">
                          Siap Masuk ke Materi 1
                        </p>
                        <p className="text-[11px] text-slate-600">
                          Memetakan 7 modal kekuatan sekolah melalui Pola Pikir Berbasis Aset.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigateSlide(7)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-teal-700"
                >
                  <span>Lanjut ke Materi 1: Pola Pikir Berbasis Aset</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {slide.layout === 'asset-mindset' && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
                {/* Interactive Segmented Toggle */}
                <div className="flex items-center justify-between">
                  <div className="inline-flex rounded-lg bg-slate-200/80 p-1">
                    <button
                      type="button"
                      onClick={() => setMindsetMode('compare')}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        mindsetMode === 'compare'
                          ? 'bg-white text-[#0F2544] shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Perbandingan Pola Pikir
                    </button>
                    <button
                      type="button"
                      onClick={() => setMindsetMode('assets')}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        mindsetMode === 'assets'
                          ? 'bg-white text-[#0F2544] shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      7 Modal / Aset Sekolah
                    </button>
                  </div>
                </div>

                {mindsetMode === 'compare' ? (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                      <p className="text-xs font-semibold text-orange-700">
                        Deficit-Based Thinking
                      </p>
                      <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                        Berbasis Kekurangan / Masalah
                      </h3>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
                        <li>• Terpaku pada hal yang belum dimiliki sekolah.</li>
                        <li>• Menunggu perangkat canggih atau anggaran baru sebelum bertindak.</li>
                        <li>• Cenderung pasif saat menghadapi keterbatasan sarana TIK.</li>
                      </ul>
                    </div>
                    <div className="rounded-xl border border-teal-500/40 bg-[#0F2544] p-4 text-white">
                      <p className="text-xs font-semibold text-teal-300">
                        Asset-Based Thinking
                      </p>
                      <h3 className="mt-1 font-display text-base font-bold text-white">
                        Berbasis Aset / Kekuatan
                      </h3>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-200">
                        <li>• Memetakan kekuatan manusia, sosial, fisik, dan lingkungan yang ada.</li>
                        <li>• Mengoptimalkan perangkat tersedia (laptop guru, HP, proyektor) untuk MPI.</li>
                        <li>• Mendorong kolaborasi komunitas belajar yang berkelanjutan.</li>
                      </ul>
                    </div>
                  </div>
                ) : null}

                {/* 7 Aset Sekolah Cards */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SEVEN_SCHOOL_ASSETS.map((asset) => (
                    <div
                      key={asset.index}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono-tabular text-xs font-bold text-teal-700">
                          {asset.index}
                        </span>
                        <h4 className="text-xs font-bold text-[#0F2544]">
                          {asset.name}
                        </h4>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-slate-600">
                        {asset.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <SlideMediaImage
                  src={slide.imagePath || ''}
                  alt={slide.imageCaption || slide.title}
                  caption={slide.imageCaption}
                  aspectClass="aspect-[4/3]"
                  className="h-full"
                />
              </div>
            </div>
          )}

          {slide.layout === 'digital-literacy' && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                {FOUR_LITERACY_PILLARS.map((pillar, idx) => {
                  const Icon =
                    idx === 0
                      ? Cpu
                      : idx === 1
                      ? Users
                      : idx === 2
                      ? ShieldCheck
                      : Lock;
                  return (
                    <div
                      key={pillar.code}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono-tabular text-xs font-bold text-teal-700">
                            Pilar {pillar.code}
                          </span>
                          <Icon className="h-4 w-4 text-[#0F2544]" />
                        </div>
                        <h3 className="mt-2 font-display text-base font-bold text-[#0F2544]">
                          {pillar.title}
                        </h3>
                        <p className="text-xs font-medium text-orange-600">
                          {pillar.indonesian}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {pillar.summary}
                        </p>
                      </div>
                      <div className="mt-3 border-t border-slate-100 pt-2 text-[11px] text-slate-700">
                        <span className="font-semibold text-[#0F2544]">Penerapan: </span>
                        {pillar.practice}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-5">
                <SlideMediaImage
                  src={slide.imagePath || ''}
                  alt={slide.imageCaption || slide.title}
                  caption={slide.imageCaption}
                  aspectClass="aspect-[4/3]"
                  className="h-full"
                />
              </div>
            </div>
          )}

          {slide.layout === 'mpi-development' && (
            <div className="space-y-5">
              {/* Opening Activity Instruction: Play Kahoot! BEFORE MPI explanation */}
              <div className="flex flex-col justify-between gap-3 rounded-xl border border-orange-300 bg-[#0F2544] p-4 text-white md:flex-row md:items-center">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EA580C] text-white">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-orange-400">
                      Perintah Aktivitas Sebelum Materi
                    </p>
                    <h3 className="font-display text-sm font-bold text-white md:text-base">
                      Ayo Bermain Game Kahoot! Terlebih Dahulu
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-200">
                      Buka <span className="font-mono-tabular font-semibold text-teal-300">kahoot.it</span> atau aplikasi Kahoot di gawai Anda, masukkan PIN Game dari fasilitator, dan rasakan langsung keseruan media belajar yang memberi skor serta umpan balik seketika.
                    </p>
                  </div>
                </div>
                <div className="shrink-0 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs">
                  <span className="font-semibold text-teal-300">Langkah:</span>{' '}
                  Buka Kahoot → Masukkan PIN → Main Bersama
                </div>
              </div>

              {/* Section 1: Bagaimana MPI Bekerja? + Live Side Image Preview */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
                <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 lg:col-span-6">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-[#0F2544]">
                      Bagaimana MPI Bekerja? (Klik Tiap Langkah)
                    </h3>
                    <span className="text-xs font-medium text-teal-700">
                      Gambar tampil di samping →
                    </span>
                  </div>

                  <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {MPI_CYCLE_PHASES.map((phase, idx) => {
                      const Icon =
                        idx === 0
                          ? Sliders
                          : idx === 1
                          ? RefreshCw
                          : idx === 2
                          ? MessageSquare
                          : CheckCircle2;
                      const active = activeMpiPhase === idx;
                      return (
                        <button
                          key={phase.step}
                          type="button"
                          onClick={() => setActiveMpiPhase(idx)}
                          className={`flex flex-col items-start justify-between rounded-xl border p-3 text-left transition-all ${
                            active
                              ? 'border-teal-600 bg-teal-50 shadow-xs'
                              : 'border-slate-200 bg-slate-50 hover:bg-white'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between">
                            <Icon
                              className={`h-4 w-4 ${
                                active ? 'text-teal-700' : 'text-[#0F2544]'
                              }`}
                            />
                            {active ? (
                              <span className="font-mono-tabular text-[10px] font-bold text-teal-700">
                                Ditampilkan
                              </span>
                            ) : null}
                          </div>
                          <div className="mt-2">
                            <div className="text-xs font-bold text-[#0F2544]">
                              {phase.step}
                            </div>
                            <div className="mt-1 text-xs leading-snug text-slate-600">
                              {phase.shortDesc}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Side Image Panel synced with clicked cycle phase */}
                <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 lg:col-span-6">
                  <div>
                    <div className="mb-2.5 flex items-center justify-between border-b border-slate-100 pb-2">
                      <div>
                        <span className="font-mono-tabular text-xs font-bold text-teal-700">
                          {activePhaseData.visualBadge}
                        </span>
                        <h4 className="font-display text-sm font-bold text-[#0F2544]">
                          {activePhaseData.visualTitle}
                        </h4>
                      </div>
                      <span className="font-mono-tabular text-xs font-semibold text-orange-600">
                        {activeMpiPhase + 1} / {MPI_CYCLE_PHASES.length}
                      </span>
                    </div>

                    <SlideMediaImage
                      src={activePhaseData.imagePath}
                      alt={activePhaseData.visualTitle}
                      caption={activePhaseData.imageCaption}
                      aspectClass="aspect-[16/9]"
                    />
                  </div>

                  <p className="mt-2.5 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-700">
                    {activePhaseData.visualDetail}
                  </p>
                </div>
              </div>

              {/* Section 2: New Heading "Bentuk Pengembangan MPI Dapat Berupa" + Clickable Cards + Side Example */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0F2544] md:text-lg">
                      Bentuk Pengembangan MPI Dapat Berupa
                    </h3>
                    <p className="text-xs text-slate-500">
                      Klik salah satu bentuk di sebelah kiri untuk melihat contoh penerapannya di samping
                    </p>
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-teal-700">
                    4 Bentuk Utama MPI
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
                  {/* Left: 4 Clickable MPI Form Cards */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-6">
                    {MPI_CATEGORIES.map((cat, idx) => {
                      const Icon =
                        idx === 0
                          ? FlaskConical
                          : idx === 1
                          ? Gamepad2
                          : idx === 2
                          ? CheckCircle2
                          : BookOpen;
                      const isSelected = activeMpiCategory === idx;
                      return (
                        <button
                          key={cat.title}
                          type="button"
                          onClick={() => setActiveMpiCategory(idx)}
                          className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all ${
                            isSelected
                              ? 'border-orange-500 bg-orange-50/70 shadow-xs'
                              : 'border-slate-200 bg-slate-50 hover:bg-white'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <Icon
                                className={`h-4 w-4 ${
                                  isSelected ? 'text-orange-600' : 'text-teal-700'
                                }`}
                              />
                              {isSelected ? (
                                <span className="font-mono-tabular text-[10px] font-bold text-orange-700">
                                  Contoh Aktif
                                </span>
                              ) : null}
                            </div>
                            <h4 className="mt-2 font-display text-sm font-bold text-[#0F2544]">
                              {cat.title}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                              {cat.desc}
                            </p>
                          </div>
                          <span className="mt-2 text-[11px] font-semibold text-teal-700">
                            Klik lihat contoh →
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Right: Side Example Preview Panel */}
                  <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-6">
                    <div>
                      <div className="mb-2.5 flex items-center justify-between">
                        <span className="text-xs font-bold text-orange-600">
                          {activeCategoryData.title}
                        </span>
                        <span className="font-mono-tabular text-xs font-semibold text-[#0F2544]">
                          {activeMpiCategory + 1} / {MPI_CATEGORIES.length}
                        </span>
                      </div>

                      <h4 className="font-display text-sm font-bold text-[#0F2544] md:text-base">
                        {activeCategoryData.sampleTitle}
                      </h4>

                      <div className="mt-3">
                        <SlideMediaImage
                          src={activeCategoryData.imagePath}
                          alt={activeCategoryData.sampleTitle}
                          caption={activeCategoryData.imageCaption}
                          aspectClass="aspect-[16/9]"
                        />
                      </div>
                    </div>

                    <div className="mt-3 space-y-1.5 rounded-lg border border-slate-200 bg-white p-3">
                      <p className="text-xs leading-relaxed text-slate-700">
                        <span className="font-semibold text-[#0F2544]">
                          Cara Kerja di Kelas:{' '}
                        </span>
                        {activeCategoryData.sampleFlow}
                      </p>
                      <p className="text-xs font-medium text-teal-700">
                        Ide Topik: {activeCategoryData.example}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {slide.layout === 'ai-utilization' && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
                {/* 3 AI Assistant Cards: ChatGPT, Gemini AI, Canva AI */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {AI_ASSISTANTS.map((ai, idx) => {
                    const Icon =
                      idx === 0 ? Bot : idx === 1 ? Sparkles : Layers;
                    const roleColor =
                      idx === 0
                        ? 'text-[#0F2544]'
                        : idx === 1
                        ? 'text-teal-700'
                        : 'text-orange-600';
                    return (
                      <div
                        key={ai.name}
                        className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className={`text-[11px] font-bold ${roleColor}`}>
                              {ai.role}
                            </span>
                            <Icon className={`h-4 w-4 ${roleColor}`} />
                          </div>
                          <h3 className="mt-1.5 font-display text-base font-bold text-[#0F2544]">
                            {ai.name}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {ai.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Flowchart Proses Pembuatan Prompt */}
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <h3 className="font-display text-sm font-bold text-[#0F2544]">
                    Alur Menyusun Prompt MPI yang Efektif
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-5">
                    {[
                      { k: '1. Peran', v: 'Guru / Desainer MPI' },
                      { k: '2. Tujuan', v: 'Kompetensi & Jenjang' },
                      { k: '3. Format', v: 'Simulasi / Game / Kuis' },
                      { k: '4. Interaksi', v: 'Slider, Tombol, Umpan Balik' },
                      { k: '5. Evaluasi', v: 'Uji & Perbaiki Akurasi' },
                    ].map((step) => (
                      <div
                        key={step.k}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-2.5"
                      >
                        <div className="font-mono-tabular text-[11px] font-bold text-teal-700">
                          {step.k}
                        </div>
                        <div className="mt-1 text-xs font-medium text-slate-800">
                          {step.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <SlideMediaImage
                  src={slide.imagePath || ''}
                  alt={slide.imageCaption || slide.title}
                  caption={slide.imageCaption}
                  aspectClass="aspect-[4/3]"
                  className="h-full"
                />
              </div>
            </div>
          )}

          {slide.layout === 'workshop-practice' && (
            <div className="space-y-4">
              {/* 7-Step Workshop Guide Timeline */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                {WORKSHOP_SEVEN_STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3"
                  >
                    <div>
                      <span className="font-mono-tabular text-xs font-bold text-orange-600">
                        Langkah 0{s.step}
                      </span>
                      <h3 className="mt-1 font-display text-xs font-bold leading-snug text-[#0F2544]">
                        {s.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-snug text-slate-600">
                      {s.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Copyable Prompt Box + Interactive Laptop/Smartphone Mockup */}
              <WorkshopSimulator />
            </div>
          )}

          {slide.layout === 'stem-integration' && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {STEM_COMPONENTS.map((item, idx) => {
                    const Icon =
                      idx === 0
                        ? FlaskConical
                        : idx === 1
                        ? Cpu
                        : idx === 2
                        ? Wrench
                        : Calculator;
                    return (
                      <div
                        key={item.letter}
                        className="rounded-xl border border-slate-200 bg-white p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-xl font-extrabold text-teal-700">
                            {item.letter}
                          </span>
                          <Icon className="h-4 w-4 text-[#0F2544]" />
                        </div>
                        <h3 className="mt-1 font-display text-base font-bold text-[#0F2544]">
                          {item.name}
                        </h3>
                        <p className="text-xs font-medium text-orange-600">
                          {item.role}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-semibold text-teal-700">
                    Contoh Alur Terpadu MPI + STEM di Kelas
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    Siswa menggunakan simulasi MPI (Technology) untuk menguji konsep perpindahan kalor (Science), mengukur data suhu & luas permukaan dalam tabel grafik (Mathematics), lalu merancang prototipe termos sederhana ramah lingkungan (Engineering).
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <SlideMediaImage
                  src={slide.imagePath || ''}
                  alt={slide.imageCaption || slide.title}
                  caption={slide.imageCaption}
                  aspectClass="aspect-[4/3]"
                  className="h-full"
                />
              </div>
            </div>
          )}

          {slide.layout === 'publication-followup' && (
            <div className="space-y-5">
              {/* 4-stage Publication Flowchart */}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                {[
                  {
                    stage: 'Tahap 01',
                    title: 'Uji Coba Terbatas',
                    desc: 'Terapkan prototipe MPI di 1 kelas, amati kemudahan navigasi serta respons siswa.',
                    icon: Compass,
                  },
                  {
                    stage: 'Tahap 02',
                    title: 'Revisi & Pengemasan',
                    desc: 'Perbaiki instruksi atau umpan balik berdasarkan temuan uji coba sebelum disebarluaskan.',
                    icon: Wrench,
                  },
                  {
                    stage: 'Tahap 03',
                    title: 'Publikasi Tautan Akses',
                    desc: 'Bagikan melalui Google Classroom, LMS sekolah, atau tautan/QR Code yang ramah gawai.',
                    icon: Share2,
                  },
                  {
                    stage: 'Tahap 04',
                    title: 'Berbagi di Kombel',
                    desc: 'Desiminasikan praktik baik kepada rekan guru di Komunitas Belajar untuk adopsi bersama.',
                    icon: Users,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.stage}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono-tabular text-xs font-bold text-teal-700">
                            {item.stage}
                          </span>
                          <Icon className="h-4 w-4 text-[#0F2544]" />
                        </div>
                        <h3 className="mt-2 font-display text-base font-bold text-[#0F2544]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 2-Week Follow-up Roadmap */}
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-5 md:grid-cols-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F2544]">
                    <Clock className="h-4 w-4 text-teal-600" />
                    <span>Hari 1–3 Pasca Pengimbasan</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    Menyempurnakan storyboard dan prototipe MPI hasil sesi praktik workshop 65 menit.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F2544]">
                    <Clock className="h-4 w-4 text-orange-600" />
                    <span>Minggu 1</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    Implementasi perdana di kelas dengan penguatan literasi digital dan pendekatan STEM.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F2544]">
                    <Clock className="h-4 w-4 text-[#0F2544]" />
                    <span>Minggu 2</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    Refleksi hasil belajar siswa dan berbagi tautan MPI pada forum Komunitas Belajar sekolah.
                  </p>
                </div>
              </div>
            </div>
          )}

          {slide.layout === 'reflection-closing' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {slide.keyPoints.map((q, idx) => (
                  <div
                    key={q}
                    className="flex flex-col justify-between rounded-xl border border-teal-400/30 bg-[#16325B] p-5"
                  >
                    <span className="font-mono-tabular text-xs font-bold text-orange-400">
                      Refleksi 0{idx + 1}
                    </span>
                    <p className="mt-3 font-display text-base font-semibold leading-snug text-white">
                      {q}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                <p className="text-xs font-semibold text-teal-300">
                  Benang Merah Transformasi
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  Optimalisasi Aset Sekolah → Literasi Digital yang Aman & Etis → Media Pembelajaran Interaktif → Akselerasi AI → Pembelajaran Kontekstual STEM.
                </p>
              </div>
            </div>
          )}

          {slide.layout === 'references' && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-6">
                {slide.keyPoints.map((refPoint, idx) => (
                  <div
                    key={refPoint}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                    <div>
                      <div className="font-mono-tabular text-xs font-bold text-[#0F2544]">
                        Rujukan 0{idx + 1}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        {refPoint}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-6">
                <h3 className="font-display text-sm font-bold text-[#0F2544]">
                  Verifikasi Dokumen PPTX Sumber
                </h3>
                {sourceDoc ? (
                  <div className="mt-3 space-y-2">
                    <div className="text-xs text-teal-700 font-medium">
                      Terhubung: {sourceDoc.fileName} · {sourceDoc.slideCount} slide terbaca
                    </div>
                    <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                      {sourceDoc.slides.map((s) => (
                        <div
                          key={s.slideNumber}
                          className="rounded-lg border border-slate-200 bg-slate-50 p-2.5"
                        >
                          <div className="font-mono-tabular text-[11px] font-bold text-[#0F2544]">
                            Slide Sumber #{s.slideNumber} — {s.title}
                          </div>
                          {s.paragraphs.length > 0 ? (
                            <p className="mt-1 text-[11px] leading-snug text-slate-600 line-clamp-3">
                              {s.paragraphs.join(' · ')}
                            </p>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    Anda dapat mengunggah file PowerPoint (.pptx) sumber asli melalui tombol <span className="font-semibold text-[#0F2544]">Impor PPTX</span> pada bilah kontrol di atas canvas untuk memverifikasi serta membandingkan teks materi asli secara langsung.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Slide Footer */}
        <div
          className={`mt-6 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs ${
            isDarkSlide
              ? 'border-white/15 text-slate-300'
              : 'border-slate-200 text-slate-500'
          }`}
        >
          <span>
            Penguatan Digitalisasi Pembelajaran · Optimalisasi Aset Sekolah hingga MPI Berbasis AI dan STEM
          </span>
          <span className="font-mono-tabular">
            {slide.layout === 'cover' ? PRESENTER_INFO.school : 'SMP IBU · Pengimbasan Guru'}
          </span>
        </div>
      </div>
    </div>
  );
}
