import JSZip from 'jszip';
import PptxGenJS from 'pptxgenjs';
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
  WORKSHOP_PROMPT_TEMPLATES,
  WORKSHOP_SEVEN_STEPS,
} from '../data/presentationData';

export interface ParsedSourceSlide {
  slideNumber: number;
  title: string;
  paragraphs: string[];
}

export interface ParsedSourceDocument {
  fileName: string;
  slideCount: number;
  slides: ParsedSourceSlide[];
}

export async function parseSourcePptx(file: File): Promise<ParsedSourceDocument> {
  const arrayBuffer = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(arrayBuffer);

  const slideFiles = Object.keys(zip.files)
    .filter((name) => /^ppt\/slides\/slide\d+\.xml$/i.test(name))
    .sort((a, b) => {
      const numA = parseInt(a.match(/slide(\d+)\.xml/i)?.[1] || '0', 10);
      const numB = parseInt(b.match(/slide(\d+)\.xml/i)?.[1] || '0', 10);
      return numA - numB;
    });

  const parser = new DOMParser();
  const parsedSlides: ParsedSourceSlide[] = [];

  for (let i = 0; i < slideFiles.length; i++) {
    const fileName = slideFiles[i];
    const xmlStr = await zip.files[fileName].async('text');
    const doc = parser.parseFromString(xmlStr, 'application/xml');

    const pNodes = Array.from(doc.getElementsByTagName('a:p'));
    const lines: string[] = [];

    for (const pNode of pNodes) {
      const tNodes = Array.from(pNode.getElementsByTagName('a:t'));
      const text = tNodes
        .map((t) => t.textContent || '')
        .join('')
        .trim();
      if (text) {
        lines.push(text);
      }
    }

    parsedSlides.push({
      slideNumber: i + 1,
      title: lines[0] || `Slide ${i + 1}`,
      paragraphs: lines.slice(1),
    });
  }

  return {
    fileName: file.name,
    slideCount: parsedSlides.length,
    slides: parsedSlides,
  };
}

async function fetchImageAsBase64DataUrl(path: string): Promise<string | null> {
  try {
    const res = await fetch(path);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function downloadRedesignedPptx(): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'Tifa Wisanti S.Pd, M.Pd';
  pptx.title =
    'Penguatan Digitalisasi Pembelajaran: Dari Optimalisasi Aset Sekolah hingga Pengembangan MPI Berbasis AI dan STEM';

  const NAVY = '0F2544';
  const NAVY_SOFT = '16325B';
  const TEAL = '0D9488';
  const TEAL_LIGHT = 'F0FDFA';
  const ORANGE = 'EA580C';
  const WHITE = 'FFFFFF';
  const CANVAS = 'F8FAFC';
  const SLATE_900 = '0F172A';
  const SLATE_600 = '475569';
  const SLATE_200 = 'E2E8F0';

  const logoData = await fetchImageAsBase64DataUrl(PRESENTER_INFO.logoPath);

  for (const slide of SLIDES) {
    const pptSlide = pptx.addSlide();
    const isDark = slide.layout === 'cover' || slide.layout === 'reflection-closing';
    const isCover = slide.layout === 'cover';
    pptSlide.background = { color: isDark ? NAVY : CANVAS };

    // Top accent bar
    pptSlide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 10,
      h: 0.08,
      fill: { color: TEAL },
      line: { type: 'none' },
    });
    pptSlide.addShape(pptx.ShapeType.rect, {
      x: 7.5,
      y: 0,
      w: 2.5,
      h: 0.08,
      fill: { color: ORANGE },
      line: { type: 'none' },
    });

    if (isCover) {
      if (logoData) {
        pptSlide.addImage({
          data: logoData,
          x: 0.5,
          y: 0.25,
          w: 0.7,
          h: 0.7,
        });
      }
      pptSlide.addText(`${PRESENTER_INFO.school}\n${PRESENTER_INFO.author}`, {
        x: logoData ? 1.32 : 0.5,
        y: 0.28,
        w: 4.4,
        h: 0.62,
        fontSize: 12,
        bold: true,
        color: '5EEAD4',
        fontFace: 'Plus Jakarta Sans',
      });
    } else {
      const kickerParts = [
        slide.sectionLabel,
        slide.durationLabel,
        `Slide ${String(slide.id).padStart(2, '0')} / ${SLIDES.length}`,
      ].filter(Boolean);

      pptSlide.addText(kickerParts.join('  ·  '), {
        x: 0.5,
        y: 0.25,
        w: 9,
        h: 0.3,
        fontSize: 9.5,
        bold: true,
        color: isDark ? '5EEAD4' : TEAL,
        fontFace: 'IBM Plex Mono',
      });
    }

    const imgData = slide.imagePath ? await fetchImageAsBase64DataUrl(slide.imagePath) : null;
    const textW = imgData ? 5.3 : 9.0;

    pptSlide.addText(slide.title, {
      x: 0.5,
      y: isCover ? 1.08 : 0.55,
      w: textW,
      h: isCover ? 0.9 : 0.65,
      fontSize: isCover ? 24 : 21,
      bold: true,
      color: isDark ? WHITE : NAVY,
      fontFace: 'Plus Jakarta Sans',
    });

    pptSlide.addText(slide.subtitle, {
      x: 0.5,
      y: isCover ? 2.02 : 1.2,
      w: textW,
      h: 0.52,
      fontSize: 12,
      color: isDark ? SLATE_200 : SLATE_600,
      fontFace: 'DM Sans',
    });

    let items = slide.keyPoints;
    if (slide.layout === 'straw-bridge-challenge') {
      items = [
        ...STRAW_BRIDGE_GAME.steps.map(
          (s) => `Tahap ${s.step} — ${s.title}: ${s.detail}`
        ),
        `Alat & Bahan: ${STRAW_BRIDGE_GAME.materials.join(', ')}`,
      ];
    } else if (slide.layout === 'straw-bridge-meaning') {
      items = [
        ...slide.keyPoints,
        `Makna: ${STRAW_BRIDGE_GAME.reflection}`,
      ];
    } else if (slide.layout === 'asset-mindset') {
      items = SEVEN_SCHOOL_ASSETS.map((a) => `${a.index}. ${a.name}: ${a.detail}`);
    } else if (slide.layout === 'digital-literacy') {
      items = FOUR_LITERACY_PILLARS.map((p) => `${p.title} (${p.indonesian}): ${p.summary}`);
    } else if (slide.layout === 'mpi-development') {
      items = [
        'Aktivitas Pembuka: Ayo bermain game Kahoot! terlebih dahulu (buka kahoot.it & masukkan PIN).',
        ...MPI_CYCLE_PHASES.map((p) => `${p.step}: ${p.shortDesc}`),
        ...MPI_CATEGORIES.map((c) => `${c.title}: ${c.desc}`),
      ];
    } else if (slide.layout === 'ai-utilization') {
      items = AI_ASSISTANTS.map((a) => `${a.name} (${a.role}): ${a.desc}`);
    } else if (slide.layout === 'workshop-practice') {
      items = [
        ...WORKSHOP_SEVEN_STEPS.map((s) => `${s.step}. ${s.title}: ${s.detail}`),
        `Contoh Prompt (${WORKSHOP_PROMPT_TEMPLATES[0].label}): "${WORKSHOP_PROMPT_TEMPLATES[0].promptText.slice(0, 170)}..."`,
      ];
    } else if (slide.layout === 'stem-integration') {
      items = STEM_COMPONENTS.map((c) => `${c.letter} — ${c.name} (${c.role}): ${c.desc}`);
    }

    const cardY = isCover ? 2.65 : 1.82;
    const cardH = isCover ? 2.45 : 3.25;

    pptSlide.addShape(pptx.ShapeType.roundRect, {
      x: 0.5,
      y: cardY,
      w: textW,
      h: cardH,
      rectRadius: 0.08,
      fill: { color: isDark ? NAVY_SOFT : WHITE },
      line: { color: isDark ? TEAL : SLATE_200, width: 1 },
    });

    pptSlide.addText(
      items.map((txt, idx) => ({
        text: `${idx + 1}. ${txt}`,
        options: { breakLine: true, paraSpaceAfter: 6 },
      })),
      {
        x: 0.7,
        y: cardY + 0.16,
        w: textW - 0.4,
        h: cardH - 0.32,
        fontSize: items.length > 6 ? 10 : 11.2,
        color: isDark ? WHITE : SLATE_900,
        fontFace: 'DM Sans',
        valign: 'top',
      }
    );

    if (imgData) {
      pptSlide.addImage({
        data: imgData,
        x: 6.05,
        y: 1.2,
        w: 3.45,
        h: 2.59,
      });
      if (slide.imageCaption) {
        pptSlide.addShape(pptx.ShapeType.roundRect, {
          x: 6.05,
          y: 3.9,
          w: 3.45,
          h: 0.72,
          rectRadius: 0.06,
          fill: { color: isDark ? NAVY_SOFT : TEAL_LIGHT },
          line: { type: 'none' },
        });
        pptSlide.addText(slide.imageCaption, {
          x: 6.18,
          y: 3.98,
          w: 3.2,
          h: 0.56,
          fontSize: 9,
          color: isDark ? SLATE_200 : NAVY,
          fontFace: 'DM Sans',
          valign: 'middle',
        });
      }
    }

    pptSlide.addText(
      isCover
        ? PRESENTER_INFO.school
        : 'Penguatan Digitalisasi Pembelajaran · Optimalisasi Aset Sekolah hingga MPI Berbasis AI & STEM',
      {
        x: 0.5,
        y: 5.28,
        w: 9.0,
        h: 0.25,
        fontSize: 8,
        color: isDark ? SLATE_200 : SLATE_600,
        fontFace: 'DM Sans',
      }
    );

    pptSlide.addNotes(
      slide.isAdditionalNote
        ? `${slide.speakerNotes}\n\n${slide.isAdditionalNote}`
        : slide.speakerNotes
    );
  }

  await pptx.writeFile({
    fileName: 'Penguatan-Digitalisasi-Pembelajaran-SMP-IBU.pptx',
  });
}
