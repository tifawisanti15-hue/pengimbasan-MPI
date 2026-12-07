import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Compass,
  HelpCircle,
  Play,
  RotateCcw,
  RotateCw,
  Trash2,
  TriangleAlert,
  Wrench,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

type GameScreen = 'title' | 'guide' | 'play' | 'result';
export type StrawOrientation = 'horizontal' | 'vertical' | 'diag-up' | 'diag-down';

interface SlotDefinition {
  id: string;
  orientation: StrawOrientation;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cx: number;
  cy: number;
  bay?: number; // 0..3 for horizontal/diagonals
  col?: number; // 0..4 for vertical
  row?: number; // 0 (top) or 1 (deck) for horizontal
}

interface PlacedStraw {
  strawId: number;
  color: string;
  slotId: string;
}

interface BridgeEvaluation {
  score: number;
  passed: boolean;
  deckConnected: boolean;
  connectedBaysCount: number;
  diagonalCount: number;
  verticalAndTopCount: number;
  anchoredLeft: boolean;
  anchoredRight: boolean;
  weakBayIndex: number | null;
  maxDeflectionPx: number;
  awardTitle: string;
  feedbackSummary: string;
  tips: string[];
}

const STRAW_PALETTE = [
  { id: 1, name: 'Merah', color: '#EF4444' },
  { id: 2, name: 'Oranye', color: '#F97316' },
  { id: 3, name: 'Kuning', color: '#EAB308' },
  { id: 4, name: 'Hijau', color: '#22C55E' },
  { id: 5, name: 'Toska', color: '#14B8A6' },
  { id: 6, name: 'Biru Langit', color: '#0EA5E9' },
  { id: 7, name: 'Biru Tua', color: '#2563EB' },
  { id: 8, name: 'Ungu', color: '#8B5CF6' },
  { id: 9, name: 'Merah Muda', color: '#EC4899' },
  { id: 10, name: 'Lime', color: '#84CC16' },
];

const COL_X = [110, 205, 300, 395, 490];
const ROW_Y = [100, 170]; // 0 = upper chord, 1 = bridge deck level

function buildAllSlots(): SlotDefinition[] {
  const slots: SlotDefinition[] = [];

  // Horizontal slots on row 1 (deck) and row 0 (top chord)
  for (let row = 0; row <= 1; row++) {
    for (let bay = 0; bay < 4; bay++) {
      const x1 = COL_X[bay];
      const x2 = COL_X[bay + 1];
      const y = ROW_Y[row];
      slots.push({
        id: `h-${row}-${bay}`,
        orientation: 'horizontal',
        x1,
        y1: y,
        x2,
        y2: y,
        cx: (x1 + x2) / 2,
        cy: y,
        bay,
        row,
      });
    }
  }

  // Vertical struts at cols 0..4
  for (let col = 0; col <= 4; col++) {
    const x = COL_X[col];
    slots.push({
      id: `v-${col}`,
      orientation: 'vertical',
      x1: x,
      y1: ROW_Y[0],
      x2: x,
      y2: ROW_Y[1],
      cx: x,
      cy: (ROW_Y[0] + ROW_Y[1]) / 2,
      col,
    });
  }

  // Diagonal Up (/) from (bay, row 1) -> (bay + 1, row 0)
  for (let bay = 0; bay < 4; bay++) {
    const x1 = COL_X[bay];
    const y1 = ROW_Y[1];
    const x2 = COL_X[bay + 1];
    const y2 = ROW_Y[0];
    slots.push({
      id: `du-${bay}`,
      orientation: 'diag-up',
      x1,
      y1,
      x2,
      y2,
      cx: (x1 + x2) / 2,
      cy: (y1 + y2) / 2,
      bay,
    });
  }

  // Diagonal Down (\) from (bay, row 0) -> (bay + 1, row 1)
  for (let bay = 0; bay < 4; bay++) {
    const x1 = COL_X[bay];
    const y1 = ROW_Y[0];
    const x2 = COL_X[bay + 1];
    const y2 = ROW_Y[1];
    slots.push({
      id: `dd-${bay}`,
      orientation: 'diag-down',
      x1,
      y1,
      x2,
      y2,
      cx: (x1 + x2) / 2,
      cy: (y1 + y2) / 2,
      bay,
    });
  }

  return slots;
}

const ALL_SLOTS = buildAllSlots();
const SLOT_MAP = new Map(ALL_SLOTS.map((s) => [s.id, s]));

const ORIENTATION_ORDER: StrawOrientation[] = [
  'horizontal',
  'diag-up',
  'vertical',
  'diag-down',
];

const ORIENTATION_LABELS: Record<StrawOrientation, string> = {
  horizontal: 'Horizontal (—)',
  'diag-up': 'Diagonal Naik (/)',
  vertical: 'Vertikal (|)',
  'diag-down': 'Diagonal Turun (\\)',
};

function evaluateBridge(placed: PlacedStraw[]): BridgeEvaluation {
  const occupiedSlots = placed
    .map((p) => SLOT_MAP.get(p.slotId))
    .filter((s): s is SlotDefinition => Boolean(s));

  const deckBays = [0, 1, 2, 3].map((b) =>
    occupiedSlots.some((s) => s.orientation === 'horizontal' && s.row === 1 && s.bay === b)
  );
  const connectedBaysCount = deckBays.filter(Boolean).length;

  // Check graph connectivity from left support node (col 0, row 1) to right support node (col 4, row 1)
  const adjacency = new Map<string, string[]>();
  const nodeKey = (x: number, y: number) => `${x},${y}`;
  for (const slot of occupiedSlots) {
    const a = nodeKey(slot.x1, slot.y1);
    const b = nodeKey(slot.x2, slot.y2);
    adjacency.set(a, [...(adjacency.get(a) || []), b]);
    adjacency.set(b, [...(adjacency.get(b) || []), a]);
  }

  const startNodes = [nodeKey(COL_X[0], ROW_Y[1]), nodeKey(COL_X[0], ROW_Y[0])];
  const targetNodes = new Set([nodeKey(COL_X[4], ROW_Y[1]), nodeKey(COL_X[4], ROW_Y[0])]);
  const visited = new Set<string>();
  const queue: string[] = [];

  for (const s of startNodes) {
    if (adjacency.has(s)) {
      visited.add(s);
      queue.push(s);
    }
  }

  let reachedRight = false;
  while (queue.length > 0) {
    const curr = queue.shift()!;
    if (targetNodes.has(curr)) {
      reachedRight = true;
      break;
    }
    for (const next of adjacency.get(curr) || []) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push(next);
      }
    }
  }

  const anchoredLeft = occupiedSlots.some((s) => s.x1 === COL_X[0] || s.x2 === COL_X[0]);
  const anchoredRight = occupiedSlots.some((s) => s.x1 === COL_X[4] || s.x2 === COL_X[4]);

  const diagonalSlots = occupiedSlots.filter(
    (s) => s.orientation === 'diag-up' || s.orientation === 'diag-down'
  );
  const diagonalCount = diagonalSlots.length;

  const verticalAndTopCount = occupiedSlots.filter(
    (s) => s.orientation === 'vertical' || (s.orientation === 'horizontal' && s.row === 0)
  ).length;

  // Identify first missing deck bay for clear failure animation & feedback
  const firstMissingBay = deckBays.findIndex((ok) => !ok);

  // Transparent rule-based score (0..100)
  const deckScore = connectedBaysCount * 10; // up to 40
  const anchorScore = (anchoredLeft ? 7 : 0) + (anchoredRight ? 8 : 0); // up to 15
  const diagScore = Math.min(30, diagonalCount * 8); // 4 diagonals = 30
  const braceScore = Math.min(15, verticalAndTopCount * 5); // 3 braces = 15

  const rawScore = deckScore + anchorScore + diagScore + braceScore;
  const deckConnected = connectedBaysCount === 4 && reachedRight;
  const passed = deckConnected && diagonalCount >= 2 && rawScore >= 70;
  const score = Math.min(100, rawScore);

  let maxDeflectionPx = 4;
  if (!deckConnected) {
    maxDeflectionPx = 38;
  } else if (!passed) {
    maxDeflectionPx = 24;
  } else if (score >= 90) {
    maxDeflectionPx = 4;
  } else {
    maxDeflectionPx = 9;
  }

  const tips: string[] = [];
  if (!anchoredLeft || !anchoredRight) {
    tips.push('Pastikan sedotan menempel tepat pada kedua penyangga di tepi kiri dan kanan sungai.');
  }
  if (connectedBaysCount < 4) {
    tips.push(
      `Lintasan bawah jembatan masih terputus (${connectedBaysCount}/4 segmen terpasang). Sambungkan lurus dari kiri ke kanan.`
    );
  }
  if (diagonalCount < 2) {
    tips.push(
      'Tambahkan minimal 2 sedotan diagonal (/ atau \\) untuk membentuk rangka segitiga penahan beban di tengah.'
    );
  }
  if (verticalAndTopCount < 2) {
    tips.push(
      'Tambahkan tiang vertikal atau pengikat atas agar rangka segitiga tidak mudah bergeser ke samping.'
    );
  }

  let awardTitle = 'Perancang Pemula Kreatif';
  if (passed && score >= 90) {
    awardTitle = 'Insinyur Muda Brilian';
  } else if (passed) {
    awardTitle = 'Arsitek Rangka Tangguh';
  }

  let feedbackSummary = '';
  if (passed) {
    feedbackSummary =
      'Berhasil! Rangka jembatanmu kokoh menahan beban uji di tengah bentang karena lintasan bawah tersambung penuh dan diperkuat segitiga penyalur gaya.';
  } else if (!deckConnected) {
    feedbackSummary =
      'Jembatan belum berhasil menyeberangi sungai. Masih ada celah antarpenyangga sehingga beban uji membuat jembatan turun saat melewati titik putus.';
  } else {
    feedbackSummary =
      'Lintasan sudah tersambung dari kiri ke kanan, tetapi rangka penopang segitiga masih kurang sehingga bagian tengah melengkung berat saat diberi beban.';
  }

  return {
    score,
    passed,
    deckConnected,
    connectedBaysCount,
    diagonalCount,
    verticalAndTopCount,
    anchoredLeft,
    anchoredRight,
    weakBayIndex: firstMissingBay >= 0 ? firstMissingBay : passed ? null : 1,
    maxDeflectionPx,
    awardTitle,
    feedbackSummary,
    tips,
  };
}

export function StrawBridgeGame() {
  const [screen, setScreen] = useState<GameScreen>('title');
  const [placedStraws, setPlacedStraws] = useState<PlacedStraw[]>([]);
  const [activeOrientation, setActiveOrientation] =
    useState<StrawOrientation>('horizontal');
  const [selectedTrayStrawId, setSelectedTrayStrawId] = useState<number | null>(1);
  const [selectedPlacedSlotId, setSelectedPlacedSlotId] = useState<string | null>(null);
  const [limitNotice, setLimitNotice] = useState<string | null>(null);

  // Drag & Drop state (mouse + touch via Pointer Events)
  const [draggingStrawId, setDraggingStrawId] = useState<number | null>(null);
  const [draggingFromSlotId, setDraggingFromSlotId] = useState<string | null>(null);
  const [hoveredSlotId, setHoveredSlotId] = useState<string | null>(null);
  const [pointerSvgPos, setPointerSvgPos] = useState<{ x: number; y: number } | null>(null);

  // Load Test Simulation Animation state
  const [testPhase, setTestPhase] = useState<'idle' | 'testing' | 'tested'>('idle');
  const [testProgress, setTestProgress] = useState<number>(0); // 0..100
  const [reflectionText, setReflectionText] = useState<string>('');

  const svgRef = useRef<SVGSVGElement | null>(null);

  const usedStrawIds = useMemo(
    () => new Set(placedStraws.map((p) => p.strawId)),
    [placedStraws]
  );

  const availableStraws = useMemo(
    () => STRAW_PALETTE.filter((s) => !usedStrawIds.has(s.id)),
    [usedStrawIds]
  );

  const evaluation = useMemo(() => evaluateBridge(placedStraws), [placedStraws]);

  // Keep active selection pointing to an available straw automatically
  useEffect(() => {
    if (selectedTrayStrawId !== null && usedStrawIds.has(selectedTrayStrawId)) {
      setSelectedTrayStrawId(availableStraws[0]?.id ?? null);
    } else if (selectedTrayStrawId === null && availableStraws.length > 0 && !selectedPlacedSlotId) {
      setSelectedTrayStrawId(availableStraws[0].id);
    }
  }, [availableStraws, selectedPlacedSlotId, selectedTrayStrawId, usedStrawIds]);

  // Keyboard 'R' shortcut to rotate orientation
  useEffect(() => {
    if (screen !== 'play') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'r') {
        handleRotateOrientation();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, activeOrientation, selectedPlacedSlotId]);

  // Load test animation loop
  useEffect(() => {
    if (testPhase !== 'testing') return;
    let frame = 0;
    const totalFrames = 45; // ~1.5 seconds smooth animation
    const timer = setInterval(() => {
      frame += 1;
      const pct = Math.min(100, Math.round((frame / totalFrames) * 100));
      setTestProgress(pct);
      if (frame >= totalFrames) {
        clearInterval(timer);
        setTestPhase('tested');
      }
    }, 33);
    return () => clearInterval(timer);
  }, [testPhase]);

  const toSvgCoords = (clientX: number, clientY: number): { x: number; y: number } | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return {
      x: ((clientX - rect.left) / rect.width) * 600,
      y: ((clientY - rect.top) / rect.height) * 280,
    };
  };

  const findNearestValidSlot = (
    x: number,
    y: number,
    orientation: StrawOrientation,
    ignoreSlotId?: string | null
  ): SlotDefinition | null => {
    const occupiedSet = new Set(
      placedStraws.filter((p) => p.slotId !== ignoreSlotId).map((p) => p.slotId)
    );
    let best: SlotDefinition | null = null;
    let bestDist = 48; // snap radius in SVG units
    for (const slot of ALL_SLOTS) {
      if (slot.orientation !== orientation) continue;
      if (occupiedSet.has(slot.id)) continue;
      const dist = Math.hypot(slot.cx - x, slot.cy - y);
      if (dist < bestDist) {
        bestDist = dist;
        best = slot;
      }
    }
    return best;
  };

  const handleRotateOrientation = () => {
    const nextIdx =
      (ORIENTATION_ORDER.indexOf(activeOrientation) + 1) % ORIENTATION_ORDER.length;
    const nextOrientation = ORIENTATION_ORDER[nextIdx];
    setActiveOrientation(nextOrientation);

    // If a placed straw is currently selected, try rotating it around its midpoint!
    if (selectedPlacedSlotId) {
      const currentSlot = SLOT_MAP.get(selectedPlacedSlotId);
      if (currentSlot) {
        const nearby = findNearestValidSlot(
          currentSlot.cx,
          currentSlot.cy,
          nextOrientation,
          selectedPlacedSlotId
        );
        if (nearby) {
          setPlacedStraws((prev) =>
            prev.map((p) =>
              p.slotId === selectedPlacedSlotId ? { ...p, slotId: nearby.id } : p
            )
          );
          setSelectedPlacedSlotId(nearby.id);
          setTestPhase('idle');
        }
      }
    }
  };

  const placeStrawInSlot = (strawId: number, slotId: string, fromSlotId?: string | null) => {
    setLimitNotice(null);
    setTestPhase('idle');
    setTestProgress(0);

    const paletteItem = STRAW_PALETTE.find((s) => s.id === strawId);
    if (!paletteItem) return;

    setPlacedStraws((prev) => {
      const alreadyOccupiedByOther = prev.some(
        (p) => p.slotId === slotId && p.slotId !== fromSlotId
      );
      if (alreadyOccupiedByOther) return prev;

      if (fromSlotId) {
        return prev.map((p) =>
          p.slotId === fromSlotId ? { ...p, slotId } : p
        );
      }

      if (prev.length >= 10) {
        setLimitNotice(
          'Batas maksimal 10 sedotan telah digunakan! Geser, putar, atau lepas sedotan terlebih dahulu.'
        );
        return prev;
      }

      return [...prev, { strawId, color: paletteItem.color, slotId }];
    });

    setSelectedPlacedSlotId(slotId);
  };

  const handleRemovePlacedStraw = (slotId: string) => {
    setPlacedStraws((prev) => prev.filter((p) => p.slotId !== slotId));
    if (selectedPlacedSlotId === slotId) {
      setSelectedPlacedSlotId(null);
    }
    setLimitNotice(null);
    setTestPhase('idle');
    setTestProgress(0);
  };

  const handleReset = () => {
    setPlacedStraws([]);
    setSelectedPlacedSlotId(null);
    setSelectedTrayStrawId(1);
    setLimitNotice(null);
    setTestPhase('idle');
    setTestProgress(0);
  };

  const handleRunLoadTest = () => {
    if (placedStraws.length === 0) {
      setLimitNotice('Susun minimal beberapa sedotan di atas sungai sebelum menguji kekuatan.');
      return;
    }
    setLimitNotice(null);
    setTestProgress(0);
    setTestPhase('testing');
  };

  // Global pointer move / up during active drag so drag works smoothly across tray & canvas
  useEffect(() => {
    if (draggingStrawId === null) return;

    const handleMove = (e: PointerEvent) => {
      const coords = toSvgCoords(e.clientX, e.clientY);
      setPointerSvgPos(coords);
      if (coords) {
        const nearest = findNearestValidSlot(
          coords.x,
          coords.y,
          activeOrientation,
          draggingFromSlotId
        );
        setHoveredSlotId(nearest?.id ?? null);
      } else {
        setHoveredSlotId(null);
      }
    };

    const handleUp = (e: PointerEvent) => {
      const coords = toSvgCoords(e.clientX, e.clientY);
      if (coords) {
        const nearest = findNearestValidSlot(
          coords.x,
          coords.y,
          activeOrientation,
          draggingFromSlotId
        );
        if (nearest) {
          placeStrawInSlot(draggingStrawId, nearest.id, draggingFromSlotId);
        }
      }
      setDraggingStrawId(null);
      setDraggingFromSlotId(null);
      setHoveredSlotId(null);
      setPointerSvgPos(null);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [draggingStrawId, draggingFromSlotId, activeOrientation, placedStraws]);

  // Compute animated deflection and cart position during load test
  const loadFactor =
    testPhase === 'idle' ? 0 : testPhase === 'testing' ? testProgress / 100 : 1;

  const cartX =
    testPhase === 'idle'
      ? 72
      : evaluation.passed
      ? 110 + (380 * testProgress) / 100
      : 110 + (190 * testProgress) / 100;

  const currentDeflection = (x: number) => {
    if (loadFactor === 0) return 0;
    // Parabolic deflection centered at x = 300 (mid-river)
    const distFromCenter = Math.abs(x - 300) / 190;
    const bell = Math.max(0, 1 - distFromCenter * distFromCenter);
    return evaluation.maxDeflectionPx * loadFactor * bell;
  };

  const cartYOffset = currentDeflection(cartX);

  const validPlacementSlots = useMemo(() => {
    const occupied = new Set(placedStraws.map((p) => p.slotId));
    return ALL_SLOTS.filter(
      (s) => s.orientation === activeOrientation && !occupied.has(s.id)
    );
  }, [placedStraws, activeOrientation]);

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-sky-200 bg-gradient-to-b from-sky-100 via-white to-emerald-50 shadow-sm">
      {/* Screen 1: Title Screen */}
      {screen === 'title' && (
        <div className="relative flex flex-col items-center justify-between gap-6 p-6 text-center md:p-10">
          {/* Cartoon Scenery Header */}
          <div className="w-full max-w-3xl overflow-hidden rounded-2xl border-2 border-sky-300 bg-gradient-to-b from-sky-300 via-sky-100 to-emerald-100 p-5 shadow-inner">
            <svg
              viewBox="0 0 600 180"
              className="mx-auto h-auto w-full max-w-xl"
              role="img"
              aria-label="Ilustrasi kartun sungai, pepohonan, dan jembatan 10 sedotan"
            >
              {/* Sun & Clouds */}
              <circle cx="520" cy="36" r="22" fill="#FACC15" />
              <ellipse cx="110" cy="36" rx="34" ry="14" fill="#FFFFFF" opacity="0.9" />
              <ellipse cx="132" cy="32" rx="22" ry="12" fill="#FFFFFF" opacity="0.9" />
              <ellipse cx="340" cy="28" rx="28" ry="11" fill="#FFFFFF" opacity="0.85" />

              {/* Trees */}
              <rect x="44" y="88" width="10" height="32" rx="2" fill="#92400E" />
              <circle cx="49" cy="78" r="20" fill="#16A34A" />
              <rect x="540" y="90" width="10" height="30" rx="2" fill="#92400E" />
              <circle cx="545" cy="80" r="19" fill="#22C55E" />

              {/* Riverbanks */}
              <rect x="0" y="118" width="130" height="62" rx="8" fill="#15803D" />
              <rect x="470" y="118" width="130" height="62" rx="8" fill="#15803D" />
              {/* Water */}
              <rect x="130" y="138" width="340" height="42" fill="#0EA5E9" />
              <path d="M150 154 Q180 148 210 154 T270 154 T330 154 T390 154 T450 154" fill="none" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />

              {/* Support Piers */}
              <rect x="108" y="106" width="24" height="36" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
              <rect x="468" y="106" width="24" height="36" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />

              {/* Colorful Example Truss Bridge */}
              <line x1="120" y1="112" x2="210" y2="112" stroke="#EF4444" strokeWidth="7" strokeLinecap="round" />
              <line x1="210" y1="112" x2="300" y2="112" stroke="#EAB308" strokeWidth="7" strokeLinecap="round" />
              <line x1="300" y1="112" x2="390" y2="112" stroke="#14B8A6" strokeWidth="7" strokeLinecap="round" />
              <line x1="390" y1="112" x2="480" y2="112" stroke="#2563EB" strokeWidth="7" strokeLinecap="round" />

              <line x1="120" y1="112" x2="210" y2="68" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
              <line x1="210" y1="68" x2="300" y2="112" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" />
              <line x1="300" y1="112" x2="390" y2="68" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" />
              <line x1="390" y1="68" x2="480" y2="112" stroke="#84CC16" strokeWidth="6" strokeLinecap="round" />
              <line x1="210" y1="68" x2="390" y2="68" stroke="#0EA5E9" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>

          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-teal-700">
              Game Edukatif Interaktif SMP · Peran Insinyur Muda
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-extrabold text-[#0F2544] md:text-3xl">
              MISI JEMBATAN SEDOTAN: TANTANGAN 10 SEDOTAN
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Sungai di desa membutuhkan penghubung! Susun tepat 10 sedotan berwarna menjadi jembatan kokoh di antara dua penyangga, uji kekuatannya dengan beban, lalu perbaiki rancanganmu.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setScreen('guide')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-orange-700"
            >
              <Play className="h-4 w-4" />
              <span>Mulai Misi</span>
            </button>
            <button
              type="button"
              onClick={() => setScreen('play')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F2544] hover:bg-slate-50"
            >
              <Wrench className="h-4 w-4 text-teal-600" />
              <span>Langsung ke Area Konstruksi</span>
            </button>
          </div>
        </div>
      )}

      {/* Screen 2: Instructions & Bridge Strength Concepts */}
      {screen === 'guide' && (
        <div className="space-y-5 p-5 md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-200 pb-3">
            <div>
              <p className="text-xs font-bold text-teal-700">
                Petunjuk & Pengenalan Konsep Struktur
              </p>
              <h3 className="font-display text-xl font-bold text-[#0F2544]">
                Bekal Insinyur Muda Sebelum Membangun
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setScreen('title')}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              ← Kembali
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-sky-200 bg-white p-4">
              <div className="font-mono-tabular text-xs font-bold text-orange-600">
                Konsep 01 · Penyangga & Dek
              </div>
              <h4 className="mt-1 font-display text-sm font-bold text-[#0F2544]">
                Hubungkan Dua Tepi Sungai
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Jembatan harus menempel pada penyangga kiri dan kanan serta tersambung penuh tanpa celah agar beban dapat melintas.
              </p>
            </div>
            <div className="rounded-xl border border-sky-200 bg-white p-4">
              <div className="font-mono-tabular text-xs font-bold text-teal-700">
                Konsep 02 · Rangka Segitiga
              </div>
              <h4 className="mt-1 font-display text-sm font-bold text-[#0F2544]">
                Bentuk Segitiga Paling Stabil
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Sedotan diagonal (/ dan \) bersama lintasan datar membentuk segitiga yang menyalurkan gaya berat ke kedua penyangga tepi.
              </p>
            </div>
            <div className="rounded-xl border border-sky-200 bg-white p-4">
              <div className="font-mono-tabular text-xs font-bold text-[#0F2544]">
                Konsep 03 · Aturan Simulasi
              </div>
              <h4 className="mt-1 font-display text-sm font-bold text-[#0F2544]">
                Tepat 10 Sedotan & Eksperimen
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Simulasi menilai keterhubungan lintasan, tumpuan tepi, dan rangka segitiga secara transparan. Coba, amati lengkungan, lalu perbaiki!
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-slate-700">
            <p className="font-bold text-[#0F2544]">Cara Bermain:</p>
            <p className="mt-1 leading-relaxed">
              Seret (drag & drop) sedotan berwarna dari kotak alat ke area sungai, atau klik sedotan lalu klik titik garis yang menyala. Gunakan tombol <strong>Putar Sedotan</strong> untuk mengubah arah menjadi horizontal, vertikal, atau diagonal, lalu tekan <strong>Uji Kekuatan</strong>!
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setScreen('play')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-700"
            >
              <span>Mulai Merancang Jembatan</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Screen 3: Interactive Bridge Construction Area */}
      {screen === 'play' && (
        <div className="space-y-3 p-4 md:p-5">
          {/* Top Game HUD */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-200 bg-white px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display text-sm font-bold text-[#0F2544]">
                Misi 10 Sedotan
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono-tabular text-xs font-bold text-teal-700">
                Sedotan Terpakai: {placedStraws.length} / 10
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono-tabular text-xs font-semibold text-orange-600">
                Sisa: {10 - placedStraws.length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setScreen('guide')}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>Petunjuk</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleRunLoadTest}
                disabled={testPhase === 'testing'}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-orange-700 disabled:opacity-50"
              >
                <Play className="h-3.5 w-3.5" />
                <span>{testPhase === 'testing' ? 'Menguji Beban...' : 'Uji Kekuatan'}</span>
              </button>
            </div>
          </div>

          {limitNotice ? (
            <div className="flex items-center justify-between rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs text-amber-900">
              <span>{limitNotice}</span>
              <button
                type="button"
                onClick={() => setLimitNotice(null)}
                className="font-semibold underline"
              >
                Tutup
              </button>
            </div>
          ) : null}

          {/* Orientation Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-200 bg-white px-3.5 py-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-[#0F2544] mr-1">
                Arah Sedotan:
              </span>
              {ORIENTATION_ORDER.map((orient) => (
                <button
                  key={orient}
                  type="button"
                  onClick={() => setActiveOrientation(orient)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeOrientation === orient
                      ? 'bg-[#0F2544] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {ORIENTATION_LABELS[orient]}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRotateOrientation}
                className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-3 py-1 text-xs font-semibold text-white hover:bg-teal-700"
              >
                <RotateCw className="h-3.5 w-3.5" />
                <span>Putar (R)</span>
              </button>
              {selectedPlacedSlotId ? (
                <button
                  type="button"
                  onClick={() => handleRemovePlacedStraw(selectedPlacedSlotId)}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Lepas</span>
                </button>
              ) : null}
            </div>
          </div>

          {/* River & Construction Canvas */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-sky-300 bg-gradient-to-b from-sky-300 via-sky-100 to-sky-200">
            <svg
              ref={svgRef}
              viewBox="0 0 600 280"
              className="block h-auto w-full select-none touch-none"
              role="img"
              aria-label="Area konstruksi jembatan di atas sungai dengan dua penyangga"
            >
              {/* Sky, Sun, Clouds */}
              <circle cx="545" cy="38" r="22" fill="#FDE047" />
              <ellipse cx="145" cy="40" rx="34" ry="13" fill="#FFFFFF" opacity="0.9" />
              <ellipse cx="170" cy="36" rx="22" ry="11" fill="#FFFFFF" opacity="0.9" />
              <ellipse cx="395" cy="34" rx="30" ry="12" fill="#FFFFFF" opacity="0.85" />

              {/* Background Trees */}
              <rect x="26" y="122" width="10" height="48" rx="2" fill="#92400E" />
              <circle cx="31" cy="110" r="22" fill="#16A34A" />
              <rect x="66" y="132" width="8" height="38" rx="2" fill="#78350F" />
              <circle cx="70" cy="122" r="16" fill="#22C55E" />

              <rect x="526" y="128" width="8" height="42" rx="2" fill="#78350F" />
              <circle cx="530" cy="118" r="17" fill="#22C55E" />
              <rect x="560" y="120" width="10" height="50" rx="2" fill="#92400E" />
              <circle cx="565" cy="108" r="22" fill="#16A34A" />

              {/* Left & Right Riverbanks */}
              <path d="M0 170 L115 170 L132 280 L0 280 Z" fill="#16A34A" />
              <path d="M0 170 L115 170 L118 182 L0 182 Z" fill="#22C55E" />
              <path d="M485 170 L600 170 L600 280 L468 280 Z" fill="#16A34A" />
              <path d="M485 170 L600 170 L600 182 L482 182 Z" fill="#22C55E" />

              {/* River Water */}
              <path d="M115 210 L485 210 L468 280 L132 280 Z" fill="#0284C7" />
              <path d="M118 220 Q165 212 212 220 T306 220 T400 220 T482 220" fill="none" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" />
              <path d="M135 245 Q185 238 235 245 T335 245 T435 245" fill="none" stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />

              {/* Two Sturdy Bridge Supports (Penyangga Kiri & Kanan) */}
              <rect x="96" y="164" width="28" height="54" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
              <text x="110" y="196" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                KIRI
              </text>
              <rect x="476" y="164" width="28" height="54" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
              <text x="490" y="196" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                KANAN
              </text>

              {/* Construction Cone Decoration */}
              <polygon points="48,170 58,170 55,154 51,154" fill="#F97316" />
              <rect x="46" y="168" width="14" height="3" fill="#EA580C" />

              {/* Valid Click/Drop Target Guides for Current Orientation */}
              {validPlacementSlots.map((slot) => {
                const isHovered = hoveredSlotId === slot.id;
                const canPlaceMore = placedStraws.length < 10 || draggingFromSlotId !== null;
                return (
                  <g
                    key={slot.id}
                    onClick={() => {
                      if (selectedTrayStrawId !== null && canPlaceMore) {
                        placeStrawInSlot(selectedTrayStrawId, slot.id);
                      } else if (placedStraws.length >= 10) {
                        setLimitNotice('Maksimal 10 sedotan telah digunakan! Lepas atau geser sedotan terlebih dahulu.');
                      }
                    }}
                    className="cursor-pointer"
                  >
                    <line
                      x1={slot.x1}
                      y1={slot.y1}
                      x2={slot.x2}
                      y2={slot.y2}
                      stroke={isHovered ? '#0D9488' : '#0F2544'}
                      strokeWidth={isHovered ? 10 : 5}
                      strokeDasharray={isHovered ? undefined : '5 5'}
                      strokeOpacity={isHovered ? 0.85 : 0.22}
                      strokeLinecap="round"
                    />
                    <circle
                      cx={slot.cx}
                      cy={slot.cy}
                      r={isHovered ? 8 : 5}
                      fill={isHovered ? '#0D9488' : '#FFFFFF'}
                      stroke="#0F2544"
                      strokeOpacity={0.4}
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}

              {/* Grid Anchor Dots */}
              {COL_X.map((cx) =>
                ROW_Y.map((cy) => (
                  <circle
                    key={`node-${cx}-${cy}`}
                    cx={cx}
                    cy={cy + currentDeflection(cx)}
                    r="4"
                    fill="#0F2544"
                    opacity="0.45"
                  />
                ))
              )}

              {/* Placed Colorful Straws (with smooth animated deflection under load!) */}
              {placedStraws.map((placed) => {
                const slot = SLOT_MAP.get(placed.slotId);
                if (!slot) return null;
                const isSelected = selectedPlacedSlotId === placed.slotId;
                const isBeingDragged = draggingFromSlotId === placed.slotId;
                const dy1 = currentDeflection(slot.x1);
                const dy2 = currentDeflection(slot.x2);

                // If bridge fails on missing bay, simulate snapped/sagging end
                const failDrop =
                  testPhase !== 'idle' && !evaluation.passed && evaluation.weakBayIndex !== null && slot.bay === evaluation.weakBayIndex
                    ? 14 * loadFactor
                    : 0;

                return (
                  <g
                    key={placed.slotId}
                    opacity={isBeingDragged ? 0.3 : 1}
                    className="cursor-grab active:cursor-grabbing"
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      setSelectedPlacedSlotId(placed.slotId);
                      setActiveOrientation(slot.orientation);
                      setDraggingStrawId(placed.strawId);
                      setDraggingFromSlotId(placed.slotId);
                      setPointerSvgPos(toSvgCoords(e.clientX, e.clientY));
                    }}
                  >
                    {/* Outline shadow for 3D cartoon look */}
                    <line
                      x1={slot.x1}
                      y1={slot.y1 + dy1 + failDrop}
                      x2={slot.x2}
                      y2={slot.y2 + dy2 + failDrop}
                      stroke={isSelected ? '#0F2544' : '#1E293B'}
                      strokeWidth={isSelected ? 13 : 10}
                      strokeLinecap="round"
                      opacity={isSelected ? 0.9 : 0.3}
                    />
                    {/* Colorful Straw */}
                    <line
                      x1={slot.x1}
                      y1={slot.y1 + dy1 + failDrop}
                      x2={slot.x2}
                      y2={slot.y2 + dy2 + failDrop}
                      stroke={placed.color}
                      strokeWidth="7.5"
                      strokeLinecap="round"
                    />
                    {/* Highlight stripe for 3D cylinder feel */}
                    <line
                      x1={slot.x1}
                      y1={slot.y1 + dy1 + failDrop - 1.5}
                      x2={slot.x2}
                      y2={slot.y2 + dy2 + failDrop - 1.5}
                      stroke="#FFFFFF"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      opacity="0.65"
                    />
                  </g>
                );
              })}

              {/* Ghost Dragged Straw */}
              {draggingStrawId !== null && pointerSvgPos ? (
                <g pointerEvents="none">
                  {(() => {
                    const color =
                      STRAW_PALETTE.find((s) => s.id === draggingStrawId)?.color ||
                      '#EA580C';
                    const dx =
                      activeOrientation === 'horizontal'
                        ? 45
                        : activeOrientation === 'vertical'
                        ? 0
                        : 42;
                    const dy =
                      activeOrientation === 'horizontal'
                        ? 0
                        : activeOrientation === 'vertical'
                        ? 34
                        : activeOrientation === 'diag-up'
                        ? -32
                        : 32;
                    return (
                      <line
                        x1={pointerSvgPos.x - dx}
                        y1={pointerSvgPos.y - dy}
                        x2={pointerSvgPos.x + dx}
                        y2={pointerSvgPos.y + dy}
                        stroke={color}
                        strokeWidth="8"
                        strokeLinecap="round"
                        opacity="0.85"
                      />
                    );
                  })()}
                </g>
              ) : null}

              {/* Animated Test Load Cart (Mobil Uji Beban) */}
              <g
                transform={`translate(${cartX - 20}, ${142 + cartYOffset})`}
                className="transition-transform duration-75"
              >
                <rect x="2" y="4" width="36" height="18" rx="4" fill="#EA580C" stroke="#7C2D12" strokeWidth="1.5" />
                <text x="20" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800">
                  BEBAN
                </text>
                <circle cx="10" cy="24" r="4.5" fill="#0F2544" />
                <circle cx="30" cy="24" r="4.5" fill="#0F2544" />
              </g>

              {/* Water Splash if Failed */}
              {testPhase === 'tested' && !evaluation.passed ? (
                <g transform={`translate(${cartX}, 212)`}>
                  <path d="M-18 0 Q-10 -14 -2 0 M2 0 Q10 -16 18 0" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
                </g>
              ) : null}
            </svg>
          </div>

          {/* 10 Colorful Straws Drag Tray */}
          <div className="rounded-xl border border-sky-200 bg-white p-3">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#0F2544]">
                Kotak 10 Sedotan (Seret ke Sungai atau Klik lalu Klik Titik Penyangga)
              </span>
              <span className="font-mono-tabular text-xs text-slate-500">
                Tersedia: {availableStraws.length} / 10
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
              {STRAW_PALETTE.map((straw) => {
                const isUsed = usedStrawIds.has(straw.id);
                const isSelected = selectedTrayStrawId === straw.id && !isUsed;
                return (
                  <button
                    key={straw.id}
                    type="button"
                    disabled={isUsed}
                    onPointerDown={(e) => {
                      if (isUsed) return;
                      setSelectedPlacedSlotId(null);
                      setSelectedTrayStrawId(straw.id);
                      setDraggingStrawId(straw.id);
                      setDraggingFromSlotId(null);
                      setPointerSvgPos(toSvgCoords(e.clientX, e.clientY));
                    }}
                    className={`flex flex-col items-center justify-center rounded-xl border p-2 transition-all touch-none ${
                      isUsed
                        ? 'cursor-not-allowed border-slate-100 bg-slate-50 opacity-35'
                        : isSelected
                        ? 'cursor-grab border-[#0F2544] bg-sky-50 shadow-xs'
                        : 'cursor-grab border-slate-200 bg-white hover:border-sky-400'
                    }`}
                    title={isUsed ? `Sedotan #${straw.id} sedang dipakai` : `Seret Sedotan #${straw.id} (${straw.name})`}
                  >
                    <div
                      className="h-2.5 w-full rounded-full border border-black/10"
                      style={{ backgroundColor: straw.color }}
                    />
                    <span className="mt-1 font-mono-tabular text-[10px] font-bold text-slate-700">
                      #{straw.id}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Transparent Strength Indicator & Load Test Feedback */}
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <div className="rounded-xl border border-sky-200 bg-white p-3.5 lg:col-span-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F2544]">
                  Indikator Kekuatan (Aturan Simulasi)
                </span>
                <span className="font-mono-tabular text-sm font-extrabold text-teal-700">
                  {evaluation.score}%
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full transition-all ${
                    evaluation.passed
                      ? 'bg-teal-600'
                      : evaluation.score >= 50
                      ? 'bg-amber-500'
                      : 'bg-orange-600'
                  }`}
                  style={{ width: `${evaluation.score}%` }}
                />
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[11px] text-slate-600">
                <div>Dek Tersambung: {evaluation.connectedBaysCount}/4</div>
                <div>Segitiga Diagonal: {evaluation.diagonalCount}</div>
                <div>
                  Tumpuan Tepi: {evaluation.anchoredLeft && evaluation.anchoredRight ? 'Lengkap' : 'Belum'}
                </div>
                <div>Penopang Vertikal/Atas: {evaluation.verticalAndTopCount}</div>
              </div>
            </div>

            <div
              className={`flex flex-col justify-between rounded-xl border p-3.5 lg:col-span-7 ${
                testPhase === 'tested'
                  ? evaluation.passed
                    ? 'border-teal-400 bg-teal-50'
                    : 'border-orange-300 bg-orange-50'
                  : 'border-sky-200 bg-white'
              }`}
            >
              {testPhase === 'tested' ? (
                <>
                  <div className="flex items-start gap-2.5">
                    {evaluation.passed ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                    ) : (
                      <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                    )}
                    <div>
                      <h4 className="font-display text-sm font-bold text-[#0F2544]">
                        {evaluation.passed
                          ? 'Jembatan Berhasil Menahan Beban!'
                          : 'Jembatan Belum Kuat Menahan Beban'}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        {evaluation.feedbackSummary}
                      </p>
                      {evaluation.tips.length > 0 ? (
                        <p className="mt-1.5 text-xs font-medium text-orange-800">
                          Saran Perbaikan: {evaluation.tips[0]}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setTestPhase('idle')}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Perbaiki Rancangan
                    </button>
                    <button
                      type="button"
                      onClick={() => setScreen('result')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2544] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#16325B]"
                    >
                      <Award className="h-3.5 w-3.5 text-amber-300" />
                      <span>Lihat Hasil & Penghargaan</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#0F2544]">
                      Siap Menguji Rancangan?
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Susun maksimal 10 sedotan untuk menghubungkan penyangga kiri ke kanan, lalu tekan tombol <strong>Uji Kekuatan</strong> untuk melihat reaksi jembatan saat beban melintas.
                    </p>
                  </div>
                  <p className="mt-2 text-[11px] text-slate-500">
                    Catatan: Simulasi menggunakan aturan struktur permainan yang transparan (bukan perhitungan teknik sipil nyata).
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Screen 4: Results, Award & Student Reflection */}
      {screen === 'result' && (
        <div className="space-y-5 p-5 md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-200 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F2544] text-amber-300">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-teal-700">
                  Hasil Uji Konstruksi Jembatan 10 Sedotan
                </p>
                <h3 className="font-display text-xl font-extrabold text-[#0F2544]">
                  {evaluation.awardTitle}
                </h3>
              </div>
            </div>

            <div className="text-right">
              <div className="font-mono-tabular text-3xl font-extrabold text-[#EA580C]">
                {evaluation.score} / 100
              </div>
              <div className="text-xs text-slate-500">
                Sedotan digunakan: {placedStraws.length} dari 10
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-sky-200 bg-white p-4">
              <h4 className="flex items-center gap-2 font-display text-sm font-bold text-[#0F2544]">
                <Compass className="h-4 w-4 text-teal-600" />
                <span>Evaluasi Struktur Rancanganmu</span>
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                {evaluation.feedbackSummary}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                <li>• Lintasan dek tersambung: {evaluation.connectedBaysCount} / 4 segmen</li>
                <li>• Sedotan diagonal (segitiga): {evaluation.diagonalCount} batang</li>
                <li>• Penopang vertikal & sabuk atas: {evaluation.verticalAndTopCount} batang</li>
              </ul>
            </div>

            <div className="rounded-xl border border-sky-200 bg-white p-4">
              <h4 className="flex items-center gap-2 font-display text-sm font-bold text-[#0F2544]">
                <Sparkles className="h-4 w-4 text-orange-600" />
                <span>Refleksi Insinyur Muda</span>
              </h4>
              <p className="mt-1.5 text-xs text-slate-600">
                Tuliskan pengamatanmu: bagian mana yang paling kuat menahan beban, dan strategi apa yang membuat 10 sedotan cukup?
              </p>
              <textarea
                rows={3}
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="Contoh: Saat saya menambah sedotan diagonal berbentuk segitiga, bagian tengah jembatan tidak melengkung lagi..."
                className="mt-2 w-full rounded-lg border border-slate-300 p-2.5 text-xs text-slate-800 focus:border-teal-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => {
                setTestPhase('idle');
                setScreen('play');
              }}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2544] hover:bg-slate-50"
            >
              Ubah & Perbaiki Rancangan
            </button>
            <button
              type="button"
              onClick={() => {
                handleReset();
                setScreen('play');
              }}
              className="rounded-xl bg-[#0D9488] px-5 py-2.5 text-xs font-bold text-white hover:bg-teal-700"
            >
              Eksperimen Baru (10 Sedotan)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
