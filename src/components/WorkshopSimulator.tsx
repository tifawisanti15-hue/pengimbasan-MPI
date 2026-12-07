import { useState } from 'react';
import {
  Check,
  Copy,
  Laptop,
  Lightbulb,
  Power,
  Smartphone,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { WORKSHOP_PROMPT_TEMPLATES } from '../data/presentationData';

export function WorkshopSimulator() {
  const [selectedPromptId, setSelectedPromptId] = useState<string>(
    WORKSHOP_PROMPT_TEMPLATES[0].id
  );
  const [copied, setCopied] = useState(false);
  const [deviceView, setDeviceView] = useState<'laptop' | 'phone'>('laptop');

  // Interactive Mini-MPI state (Hukum Ohm)
  const [voltage, setVoltage] = useState<number>(6);
  const [resistance, setResistance] = useState<number>(6);
  const [switchClosed, setSwitchClosed] = useState<boolean>(true);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);

  const activePrompt =
    WORKSHOP_PROMPT_TEMPLATES.find((p) => p.id === selectedPromptId) ||
    WORKSHOP_PROMPT_TEMPLATES[0];

  const currentAmps = switchClosed ? voltage / resistance : 0;
  const powerWatts = switchClosed ? voltage * currentAmps : 0;
  const brightnessRatio = Math.min(1, currentAmps / 3);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(activePrompt.promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
      {/* Left: Structured Copyable Prompt Box */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 lg:col-span-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <p className="text-xs font-semibold text-teal-700">
                Contoh Prompt Siap Pakai
              </p>
              <p className="text-xs text-slate-500">
                Pilih topik untuk melihat struktur prompt MPI yang lengkap
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2544] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#16325B] whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-teal-300" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Salin Prompt</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {WORKSHOP_PROMPT_TEMPLATES.map((item) => {
              const isSelected = item.id === activePrompt.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedPromptId(item.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-teal-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-[#0F2544]">{activePrompt.subject}</span>
              <span aria-hidden="true">·</span>
              <span>{activePrompt.mediaType}</span>
            </div>
            <p className="font-mono-tabular text-xs leading-relaxed text-slate-800">
              “{activePrompt.promptText}”
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs text-slate-500">
          <span>Struktur: Peran + Tujuan + Kontrol Interaksi + Umpan Balik</span>
          <span className="font-mono-tabular font-medium text-orange-600">
            Alat bantu demo
          </span>
        </div>
      </div>

      {/* Right: Interactive Mockup of MPI Output on Laptop / Smartphone */}
      <div className="flex flex-col rounded-xl border border-slate-200 bg-[#0F2544] p-4 text-white lg:col-span-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-teal-300">
              Pratinjau Hasil Prototipe MPI
            </p>
            <p className="text-xs text-slate-300">
              Coba langsung kontrol simulasi di layar perangkat
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-[#16325B] p-1">
            <button
              type="button"
              onClick={() => setDeviceView('laptop')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                deviceView === 'laptop'
                  ? 'bg-teal-500 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Laptop className="h-3.5 w-3.5" />
              <span>Laptop</span>
            </button>
            <button
              type="button"
              onClick={() => setDeviceView('phone')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                deviceView === 'phone'
                  ? 'bg-teal-500 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Smartphone</span>
            </button>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div
            className={`w-full rounded-xl border border-slate-700 bg-white text-slate-900 shadow-lg transition-all ${
              deviceView === 'phone' ? 'max-w-[270px] p-3' : 'p-3.5'
            }`}
          >
            {/* Mockup browser/app bar */}
            <div className="mb-2.5 flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-[#0F2544]">
                Lab Virtual · Hukum Ohm
              </span>
              <button
                type="button"
                onClick={() => setSwitchClosed((prev) => !prev)}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  switchClosed
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                <Power className="h-3 w-3" />
                <span>{switchClosed ? 'Sakelar Tutup' : 'Sakelar Buka'}</span>
              </button>
            </div>

            <div className={`grid gap-3 ${deviceView === 'laptop' ? 'grid-cols-12' : 'grid-cols-1'}`}>
              {/* Simulation visual */}
              <div
                className={`flex flex-col items-center justify-center rounded-lg bg-slate-50 p-2.5 border border-slate-200 ${
                  deviceView === 'laptop' ? 'col-span-5' : ''
                }`}
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full border transition-all"
                  style={{
                    backgroundColor: switchClosed
                      ? `rgba(249, 115, 22, ${0.15 + brightnessRatio * 0.75})`
                      : '#e2e8f0',
                    borderColor: switchClosed ? '#ea580c' : '#cbd5e1',
                    boxShadow: switchClosed
                      ? `0 0 ${Math.round(8 + brightnessRatio * 20)}px rgba(249, 115, 22, ${
                          0.2 + brightnessRatio * 0.5
                        })`
                      : 'none',
                  }}
                >
                  <Lightbulb
                    className={`h-6 w-6 ${
                      switchClosed ? 'text-orange-600' : 'text-slate-400'
                    }`}
                  />
                </div>
                <div className="mt-2 grid w-full grid-cols-2 gap-1.5 text-center">
                  <div className="rounded bg-white px-1.5 py-1 border border-slate-200">
                    <div className="text-[10px] text-slate-500">Arus (I)</div>
                    <div className="font-mono-tabular text-xs font-bold text-[#0F2544]">
                      {currentAmps.toFixed(2)} A
                    </div>
                  </div>
                  <div className="rounded bg-white px-1.5 py-1 border border-slate-200">
                    <div className="text-[10px] text-slate-500">Daya (P)</div>
                    <div className="font-mono-tabular text-xs font-bold text-teal-700">
                      {powerWatts.toFixed(1)} W
                    </div>
                  </div>
                </div>
              </div>

              {/* Controls & Instant Quiz */}
              <div
                className={`flex flex-col justify-between gap-2 ${
                  deviceView === 'laptop' ? 'col-span-7' : ''
                }`}
              >
                <div className="space-y-1.5">
                  <label className="block">
                    <div className="flex justify-between text-[11px] font-medium text-slate-700">
                      <span>Tegangan (V)</span>
                      <span className="font-mono-tabular font-semibold text-[#0F2544]">
                        {voltage} V
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={12}
                      value={voltage}
                      onChange={(e) => setVoltage(Number(e.target.value))}
                      className="mt-0.5 h-1.5 w-full cursor-pointer accent-teal-600"
                    />
                  </label>
                  <label className="block">
                    <div className="flex justify-between text-[11px] font-medium text-slate-700">
                      <span>Hambatan (R)</span>
                      <span className="font-mono-tabular font-semibold text-[#0F2544]">
                        {resistance} Ω
                      </span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={20}
                      value={resistance}
                      onChange={(e) => setResistance(Number(e.target.value))}
                      className="mt-0.5 h-1.5 w-full cursor-pointer accent-orange-600"
                    />
                  </label>
                </div>

                {/* Mini feedback check */}
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2">
                  <p className="text-[11px] font-semibold text-slate-800">
                    Cek Konsep: Jika R diperbesar dan V tetap, maka arus...
                  </p>
                  <div className="mt-1.5 flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setQuizAnswer('naik')}
                      className={`flex-1 rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                        quizAnswer === 'naik'
                          ? 'bg-orange-100 text-orange-800 border border-orange-300'
                          : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      Meningkat
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuizAnswer('turun')}
                      className={`flex-1 rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                        quizAnswer === 'turun'
                          ? 'bg-teal-100 text-teal-900 border border-teal-300'
                          : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      Menurun
                    </button>
                  </div>
                  {quizAnswer ? (
                    <div
                      className={`mt-1.5 flex items-start gap-1.5 text-[11px] leading-snug ${
                        quizAnswer === 'turun' ? 'text-teal-800' : 'text-orange-800'
                      }`}
                    >
                      {quizAnswer === 'turun' ? (
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600" />
                      )}
                      <span>
                        {quizAnswer === 'turun'
                          ? 'Tepat! Sesuai I = V/R, hambatan lebih besar memperkecil arus.'
                          : 'Coba geser slider R ke kanan dan amati nilai Arus (I) yang mengecil.'}
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
