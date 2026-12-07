import { useState } from 'react';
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
} from 'lucide-react';
import {
  FOUR_LITERACY_PILLARS,
  MPI_CATEGORIES,
  SCHEDULE_240_MINUTES,
  SEVEN_SCHOOL_ASSETS,
  STEM_COMPONENTS,
  SlideDefinition,
  WORKSHOP_SEVEN_STEPS,
} from '../data/presentationData';
import { ParsedSourceDocument } from '../services/pptxTools';
import { SlideMediaImage } from './SlideMediaImage';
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

  const isDarkSlide =
    slide.layout === 'cover' || slide.layout === 'reflection-closing';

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
      <div className="flex flex-1 flex-col justify-between p-6 md:p-8 lg:p-10">
        {/* Header Metadata + Title */}
        <div className="mb-5">
          <div
            className={`flex flex-wrap items-center gap-2 text-xs font-medium ${
              isDarkSlide ? 'text-teal-300' : 'text-teal-700'
            }`}
          >
            <span>{slide.sectionLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{slide.durationLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              Slide {String(slide.id).padStart(2, '0')} / 13
            </span>
          </div>

          {slide.layout !== 'cover' ? (
            <div className="mt-2 max-w-4xl">
              <h2
                className={`font-display text-2xl font-bold tracking-tight md:text-3xl ${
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
          ) : null}
        </div>

        {/* Dynamic Slide Content By Layout */}
        <div className="flex-1">
          {slide.layout === 'cover' && (
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white md:text-4xl lg:text-[2.65rem]">
                    {slide.title}
                  </h1>
                  <p className="mt-4 text-base leading-relaxed text-teal-100 md:text-lg">
                    {slide.subtitle}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/15 pt-5">
                  <div>
                    <div className="font-mono-tabular text-xl font-bold text-orange-400">
                      21 JP
                    </div>
                    <div className="mt-0.5 text-xs text-slate-300">
                      Basis Pelatihan 3 Hari
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tabular text-xl font-bold text-teal-300">
                      240 m
                    </div>
                    <div className="mt-0.5 text-xs text-slate-300">
                      Durasi Pengimbasan (4 Jam)
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tabular text-xl font-bold text-white">
                      5 Materi
                    </div>
                    <div className="mt-0.5 text-xs text-slate-300">
                      Aset hingga MPI & STEM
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
                    targetSlide: 5,
                    color: 'bg-[#0F2544] text-white',
                  },
                  {
                    num: '02',
                    name: 'Penguatan Literasi Digital',
                    desc: 'Membangun kecakapan, budaya, etika, dan keamanan digital.',
                    targetSlide: 6,
                    color: 'bg-[#16325B] text-white',
                  },
                  {
                    num: '03',
                    name: 'Pengembangan MPI',
                    desc: 'Merancang media dengan kontrol aktif dan umpan balik siswa.',
                    targetSlide: 7,
                    color: 'bg-[#0D9488] text-white',
                  },
                  {
                    num: '04',
                    name: 'Pemanfaatan AI untuk MPI',
                    desc: 'Menggunakan Gemini AI & Canva AI melalui prompting efektif.',
                    targetSlide: 8,
                    color: 'bg-white text-[#0F2544] border border-teal-500',
                  },
                  {
                    num: '05',
                    name: 'Integrasi MPI & STEM',
                    desc: 'Mengaitkan MPI pada pemecahan masalah nyata lintas disiplin.',
                    targetSlide: 10,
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

          {slide.layout === 'schedule' && (
            <div className="space-y-4">
              {/* Proportional 240-minute timeline bar */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-2 flex items-center justify-between text-xs text-slate-600">
                  <span className="font-semibold text-[#0F2544]">
                    Distribusi Proporsional 240 Menit (4 Jam)
                  </span>
                  <span className="font-mono-tabular font-semibold text-orange-600">
                    Sesi Praktik = 65 Menit (27% Total Waktu)
                  </span>
                </div>
                <div className="flex h-7 w-full overflow-hidden rounded-lg border border-slate-200">
                  {SCHEDULE_240_MINUTES.map((block) => {
                    const widthPct = (block.durationMinutes / 240) * 100;
                    const bgClass =
                      block.category === 'praktik'
                        ? 'bg-[#EA580C] text-white'
                        : block.category === 'materi'
                        ? 'bg-[#0F2544] text-white border-r border-white/20'
                        : 'bg-[#0D9488] text-white border-r border-white/20';
                    return (
                      <div
                        key={block.timeRange}
                        style={{ width: `${widthPct}%` }}
                        title={`${block.title} (${block.durationMinutes} menit)`}
                        className={`flex items-center justify-center font-mono-tabular text-[11px] font-semibold ${bgClass}`}
                      >
                        {block.durationMinutes}m
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Schedule grid */}
              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-4">
                {SCHEDULE_240_MINUTES.map((block) => {
                  const isPractice = block.category === 'praktik';
                  return (
                    <div
                      key={block.timeRange}
                      className={`flex flex-col justify-between rounded-xl border p-3.5 ${
                        isPractice
                          ? 'border-orange-400 bg-orange-50/70'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono-tabular font-semibold text-slate-600">
                            {block.timeRange}
                          </span>
                          <span
                            className={`font-mono-tabular font-bold ${
                              isPractice ? 'text-orange-700' : 'text-teal-700'
                            }`}
                          >
                            {block.durationMinutes} Menit
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-sm font-bold text-[#0F2544]">
                          {block.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {block.focus}
                      </p>
                    </div>
                  );
                })}
              </div>

              {slide.isAdditionalNote ? (
                <p className="text-xs text-slate-500">{slide.isAdditionalNote}</p>
              ) : null}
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
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
              {/* Left: Circular Interaction Diagram + Categories */}
              <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
                {/* Interactive Circular Loop of User-System Interaction */}
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-[#0F2544]">
                      Siklus Interaksi Pengguna & Sistem MPI
                    </h3>
                    <span className="text-xs text-slate-500">
                      Klik tahap untuk menyorot
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {[
                      {
                        step: '1. Input Siswa',
                        detail: 'Siswa memilih, menggeser slider, atau menjawab tantangan.',
                        icon: Sliders,
                      },
                      {
                        step: '2. Proses Sistem',
                        detail: 'MPI menghitung logika variabel & skenario secara instan.',
                        icon: RefreshCw,
                      },
                      {
                        step: '3. Umpan Balik',
                        detail: 'Visualisasi berubah disertai penjelasan adaptif.',
                        icon: MessageSquare,
                      },
                      {
                        step: '4. Refleksi',
                        detail: 'Siswa menguji ulang hipotesis hingga memahami konsep.',
                        icon: CheckCircle2,
                      },
                    ].map((phase, idx) => {
                      const Icon = phase.icon;
                      const active = activeMpiPhase === idx;
                      return (
                        <button
                          key={phase.step}
                          type="button"
                          onClick={() => setActiveMpiPhase(idx)}
                          className={`flex flex-col items-start rounded-lg border p-2.5 text-left transition-colors ${
                            active
                              ? 'border-teal-600 bg-teal-50/70'
                              : 'border-slate-200 bg-slate-50 hover:bg-white'
                          }`}
                        >
                          <Icon
                            className={`h-4 w-4 ${
                              active ? 'text-teal-700' : 'text-[#0F2544]'
                            }`}
                          />
                          <div className="mt-1.5 text-xs font-bold text-[#0F2544]">
                            {phase.step}
                          </div>
                          <div className="mt-1 text-[11px] leading-snug text-slate-600">
                            {phase.detail}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4 MPI Categories */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {MPI_CATEGORIES.map((cat, idx) => {
                    const Icon =
                      idx === 0
                        ? FlaskConical
                        : idx === 1
                        ? Gamepad2
                        : idx === 2
                        ? CheckCircle2
                        : BookOpen;
                    return (
                      <div
                        key={cat.title}
                        className="rounded-xl border border-slate-200 bg-white p-3.5"
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-teal-700" />
                          <h4 className="font-display text-xs font-bold text-[#0F2544]">
                            {cat.title}
                          </h4>
                        </div>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                          {cat.desc}
                        </p>
                        <p className="mt-1.5 text-[11px] font-medium text-orange-700">
                          Contoh: {cat.example}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5">
                <SlideMediaImage
                  src={slide.imagePath || ''}
                  alt={slide.imageCaption || slide.title}
                  caption={slide.imageCaption}
                  aspectClass="aspect-[16/9]"
                  className="h-full"
                />
              </div>
            </div>
          )}

          {slide.layout === 'ai-utilization' && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
                {/* Collaboration cards: Gemini AI & Canva AI */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-teal-700">
                        Asisten Konsep & Prototipe
                      </span>
                      <Sparkles className="h-4 w-4 text-teal-600" />
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-bold text-[#0F2544]">
                      Gemini AI
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      Menyusun tujuan pembelajaran, alur storyboard, skenario kuis adaptif, hingga draf kode simulasi interaktif berbasis web.
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-orange-600">
                        Asisten Visual & Tata Letak
                      </span>
                      <Layers className="h-4 w-4 text-orange-600" />
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-bold text-[#0F2544]">
                      Canva AI
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      Menghasilkan ilustrasi pendukung, ikonografi, diagram visual, dan materi presentasi pendamping yang menarik bagi siswa.
                    </p>
                  </div>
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
          <span className="font-mono-tabular">240 Menit · Pengimbasan Guru</span>
        </div>
      </div>
    </div>
  );
}
