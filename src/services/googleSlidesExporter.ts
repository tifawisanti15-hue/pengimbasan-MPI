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

export interface GoogleSlidesExportProgress {
  stage: string;
  current: number;
  total: number;
}

export interface GoogleSlidesExportResult {
  presentationId: string;
  presentationUrl: string;
  title: string;
  slideCount: number;
  uploadedImagesCount: number;
}

const RGB_NAVY = { red: 15 / 255, green: 37 / 255, blue: 68 / 255 };
const RGB_NAVY_SOFT = { red: 22 / 255, green: 50 / 255, blue: 91 / 255 };
const RGB_TEAL = { red: 13 / 255, green: 148 / 255, blue: 136 / 255 };
const RGB_TEAL_LIGHT = { red: 240 / 255, green: 253 / 255, blue: 250 / 255 };
const RGB_ORANGE = { red: 234 / 255, green: 88 / 255, blue: 12 / 255 };
const RGB_WHITE = { red: 1, green: 1, blue: 1 };
const RGB_CANVAS = { red: 248 / 255, green: 250 / 255, blue: 252 / 255 };
const RGB_SLATE_900 = { red: 15 / 255, green: 23 / 255, blue: 42 / 255 };
const RGB_SLATE_600 = { red: 71 / 255, green: 85 / 255, blue: 105 / 255 };
const RGB_SLATE_200 = { red: 226 / 255, green: 232 / 255, blue: 240 / 255 };

async function uploadLocalImageToDrive(
  accessToken: string,
  imagePath: string,
  fileName: string
): Promise<string | null> {
  try {
    const imgResponse = await fetch(imagePath);
    if (!imgResponse.ok) return null;
    const blob = await imgResponse.blob();

    const metadata = {
      name: fileName,
      mimeType: blob.type || 'image/jpeg',
    };

    const boundary = `-------slides_export_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const delimiter = `\r\n--${boundary}\r\n`;
    const closeDelimiter = `\r\n--${boundary}--`;

    const metadataPart =
      delimiter +
      'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
      JSON.stringify(metadata);

    const mediaHeader =
      delimiter +
      `Content-Type: ${blob.type || 'image/jpeg'}\r\n` +
      'Content-Transfer-Encoding: base64\r\n\r\n';

    const arrayBuffer = await blob.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const base64Data = btoa(binary);

    const multipartBody = metadataPart + mediaHeader + base64Data + closeDelimiter;

    const uploadRes = await fetch(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,webContentLink',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': `multipart/related; boundary="${boundary}"`,
        },
        body: multipartBody,
      }
    );

    if (!uploadRes.ok) return null;
    const fileData = (await uploadRes.json()) as { id?: string };
    if (!fileData.id) return null;

    const permRes = await fetch(
      `https://www.googleapis.com/drive/v3/files/${fileData.id}/permissions`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          role: 'reader',
          type: 'anyone',
        }),
      }
    );

    if (!permRes.ok) return null;
    return `https://drive.google.com/uc?export=view&id=${fileData.id}`;
  } catch {
    return null;
  }
}

function buildTextBoxRequests(
  slideId: string,
  elementId: string,
  text: string,
  box: { x: number; y: number; w: number; h: number },
  style: {
    fontSize: number;
    bold?: boolean;
    color: { red: number; green: number; blue: number };
    fontFamily?: string;
    bgColor?: { red: number; green: number; blue: number };
    align?: 'START' | 'CENTER' | 'END';
  }
) {
  const requests: Record<string, unknown>[] = [
    {
      createShape: {
        objectId: elementId,
        shapeType: 'TEXT_BOX',
        elementProperties: {
          pageObjectId: slideId,
          size: {
            width: { magnitude: box.w, unit: 'PT' },
            height: { magnitude: box.h, unit: 'PT' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: box.x,
            translateY: box.y,
            unit: 'PT',
          },
        },
      },
    },
    {
      insertText: {
        objectId: elementId,
        insertionIndex: 0,
        text,
      },
    },
    {
      updateTextStyle: {
        objectId: elementId,
        textRange: { type: 'ALL' },
        style: {
          fontFamily: style.fontFamily || 'Plus Jakarta Sans',
          fontSize: { magnitude: style.fontSize, unit: 'PT' },
          bold: Boolean(style.bold),
          foregroundColor: {
            opaqueColor: { rgbColor: style.color },
          },
        },
        fields: 'fontFamily,fontSize,bold,foregroundColor',
      },
    },
  ];

  if (style.align) {
    requests.push({
      updateParagraphStyle: {
        objectId: elementId,
        textRange: { type: 'ALL' },
        style: { alignment: style.align },
        fields: 'alignment',
      },
    });
  }

  if (style.bgColor) {
    requests.push({
      updateShapeProperties: {
        objectId: elementId,
        shapeProperties: {
          shapeBackgroundFill: {
            solidFill: { color: { rgbColor: style.bgColor } },
          },
          outline: {
            propertyState: 'NOT_RENDERED',
          },
        },
        fields: 'shapeBackgroundFill,outline',
      },
    });
  }

  return requests;
}

function buildRectangleRequest(
  slideId: string,
  elementId: string,
  box: { x: number; y: number; w: number; h: number },
  fillColor: { red: number; green: number; blue: number },
  borderColor?: { red: number; green: number; blue: number }
) {
  return [
    {
      createShape: {
        objectId: elementId,
        shapeType: 'ROUND_RECTANGLE',
        elementProperties: {
          pageObjectId: slideId,
          size: {
            width: { magnitude: box.w, unit: 'PT' },
            height: { magnitude: box.h, unit: 'PT' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: box.x,
            translateY: box.y,
            unit: 'PT',
          },
        },
      },
    },
    {
      updateShapeProperties: {
        objectId: elementId,
        shapeProperties: {
          shapeBackgroundFill: {
            solidFill: { color: { rgbColor: fillColor } },
          },
          outline: borderColor
            ? {
                outlineFill: { solidFill: { color: { rgbColor: borderColor } } },
                weight: { magnitude: 1, unit: 'PT' },
              }
            : { propertyState: 'NOT_RENDERED' },
        },
        fields: 'shapeBackgroundFill,outline',
      },
    },
  ];
}

function getExtraStructuredSummary(slide: SlideDefinition): string[] {
  switch (slide.layout) {
    case 'straw-bridge-challenge':
      return [
        ...STRAW_BRIDGE_GAME.steps.map(
          (s) => `Tahap ${s.step} — ${s.title}: ${s.detail}`
        ),
        `Alat & Bahan: ${STRAW_BRIDGE_GAME.materials.join(', ')}`,
      ];
    case 'straw-bridge-game':
      return slide.keyPoints;
    case 'straw-bridge-meaning':
      return [
        ...slide.keyPoints,
        `Makna Permainan: ${STRAW_BRIDGE_GAME.reflection}`,
      ];
    case 'asset-mindset':
      return SEVEN_SCHOOL_ASSETS.map((a) => `${a.index}. ${a.name}: ${a.detail}`);
    case 'digital-literacy':
      return FOUR_LITERACY_PILLARS.map(
        (p) => `${p.title} (${p.indonesian}): ${p.summary}`
      );
    case 'mpi-development':
      return [
        'Aktivitas Pembuka: Ayo bermain game Kahoot! terlebih dahulu (buka kahoot.it dan masukkan PIN Game).',
        ...MPI_CYCLE_PHASES.map((p) => `${p.step}: ${p.shortDesc}`),
        ...MPI_CATEGORIES.map((c) => `${c.title} — ${c.desc}`),
      ];
    case 'ai-utilization':
      return AI_ASSISTANTS.map((a) => `${a.name} (${a.role}): ${a.desc}`);
    case 'workshop-practice':
      return WORKSHOP_SEVEN_STEPS.map((s) => `${s.step}. ${s.title}: ${s.detail}`);
    case 'stem-integration':
      return STEM_COMPONENTS.map((c) => `${c.letter} (${c.name}): ${c.desc}`);
    default:
      return slide.keyPoints;
  }
}

export async function exportDeckToGoogleSlides(
  accessToken: string,
  options: {
    presentationTitle?: string;
    includeImages?: boolean;
    onProgress?: (progress: GoogleSlidesExportProgress) => void;
  } = {}
): Promise<GoogleSlidesExportResult> {
  const title =
    options.presentationTitle ||
    'Penguatan Digitalisasi Pembelajaran — SMP IBU';
  const totalSteps = SLIDES.length + 3;

  options.onProgress?.({
    stage: 'Membuat presentasi baru di Google Slides...',
    current: 1,
    total: totalSteps,
  });

  const createRes = await fetch('https://slides.googleapis.com/v1/presentations', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title }),
  });

  if (!createRes.ok) {
    const errText = await createRes.text();
    throw new Error(`Gagal membuat Google Slides (${createRes.status}): ${errText}`);
  }

  const presentation = (await createRes.json()) as {
    presentationId: string;
    slides?: Array<{ objectId: string }>;
  };
  const presentationId = presentation.presentationId;
  const defaultSlideId = presentation.slides?.[0]?.objectId;

  const imageUrlMap = new Map<string, string>();
  if (options.includeImages !== false) {
    options.onProgress?.({
      stage: 'Mengunggah ilustrasi & logo sekolah ke Google Drive...',
      current: 2,
      total: totalSteps,
    });

    const uniqueImages = Array.from(
      new Set([
        PRESENTER_INFO.logoPath,
        ...SLIDES.map((s) => s.imagePath).filter((p): p is string => Boolean(p)),
      ])
    );

    for (let i = 0; i < uniqueImages.length; i++) {
      const localPath = uniqueImages[i];
      const driveUrl = await uploadLocalImageToDrive(
        accessToken,
        localPath,
        `pengimbasan_visual_${i + 1}.jpg`
      );
      if (driveUrl) {
        imageUrlMap.set(localPath, driveUrl);
      }
    }
  }

  const batchRequests: Record<string, unknown>[] = [];

  if (defaultSlideId) {
    batchRequests.push({
      deleteObject: { objectId: defaultSlideId },
    });
  }

  SLIDES.forEach((slide, idx) => {
    const slideId = `slide_${slide.id}_${idx}`;
    const isDarkSlide = slide.layout === 'cover' || slide.layout === 'reflection-closing';
    const isCover = slide.layout === 'cover';

    options.onProgress?.({
      stage: `Menyusun Slide ${slide.id}/${SLIDES.length}: ${slide.title}`,
      current: idx + 3,
      total: totalSteps,
    });

    batchRequests.push({
      createSlide: {
        objectId: slideId,
        insertionIndex: idx,
        slideLayoutReference: { predefinedLayout: 'BLANK' },
      },
    });

    batchRequests.push({
      updatePageProperties: {
        objectId: slideId,
        pageProperties: {
          pageBackgroundFill: {
            solidFill: {
              color: { rgbColor: isDarkSlide ? RGB_NAVY : RGB_CANVAS },
            },
          },
        },
        fields: 'pageBackgroundFill',
      },
    });

    // Top accent bar (Turquoise & Orange)
    batchRequests.push(
      ...buildRectangleRequest(
        slideId,
        `${slideId}_topbar`,
        { x: 0, y: 0, w: 720, h: 6 },
        RGB_TEAL
      ),
      ...buildRectangleRequest(
        slideId,
        `${slideId}_topbar_accent`,
        { x: 540, y: 0, w: 180, h: 6 },
        RGB_ORANGE
      )
    );

    const driveImageUrl = slide.imagePath ? imageUrlMap.get(slide.imagePath) : undefined;
    const driveLogoUrl = isCover ? imageUrlMap.get(PRESENTER_INFO.logoPath) : undefined;
    const hasImage = Boolean(driveImageUrl);
    const contentWidth = hasImage ? 380 : 648;

    if (isCover) {
      // Cover: SMP IBU Logo + "oleh Tifa Wisanti S.Pd, M.Pd" (NO "Sampul Presentasi · 240 Menit · Slide 01 / 13")
      if (driveLogoUrl) {
        batchRequests.push({
          createImage: {
            objectId: `${slideId}_logo`,
            url: driveLogoUrl,
            elementProperties: {
              pageObjectId: slideId,
              size: {
                width: { magnitude: 48, unit: 'PT' },
                height: { magnitude: 48, unit: 'PT' },
              },
              transform: {
                scaleX: 1,
                scaleY: 1,
                translateX: 36,
                translateY: 22,
                unit: 'PT',
              },
            },
          },
        });
      }

      batchRequests.push(
        ...buildTextBoxRequests(
          slideId,
          `${slideId}_presenter`,
          `${PRESENTER_INFO.school}\n${PRESENTER_INFO.author}`,
          { x: driveLogoUrl ? 94 : 36, y: 24, w: 320, h: 42 },
          {
            fontSize: 11,
            bold: true,
            color: { red: 94 / 255, green: 234 / 255, blue: 212 / 255 },
            fontFamily: 'Plus Jakarta Sans',
          }
        )
      );
    } else {
      // Non-cover slides keep section kicker
      const kickerParts = [
        slide.sectionLabel,
        slide.durationLabel,
        `Slide ${String(slide.id).padStart(2, '0')} / ${SLIDES.length}`,
      ].filter(Boolean);

      batchRequests.push(
        ...buildTextBoxRequests(
          slideId,
          `${slideId}_kicker`,
          kickerParts.join('  ·  '),
          { x: 36, y: 20, w: 648, h: 22 },
          {
            fontSize: 9.5,
            bold: true,
            color: isDarkSlide ? { red: 94 / 255, green: 234 / 255, blue: 212 / 255 } : RGB_TEAL,
            fontFamily: 'IBM Plex Mono',
          }
        )
      );
    }

    // Slide Title
    batchRequests.push(
      ...buildTextBoxRequests(
        slideId,
        `${slideId}_title`,
        slide.title,
        { x: 36, y: isCover ? 80 : 44, w: contentWidth, h: isCover ? 64 : 44 },
        {
          fontSize: isCover ? 23 : isDarkSlide ? 22 : 20,
          bold: true,
          color: isDarkSlide ? RGB_WHITE : RGB_NAVY,
          fontFamily: 'Plus Jakarta Sans',
        }
      )
    );

    // Subtitle
    batchRequests.push(
      ...buildTextBoxRequests(
        slideId,
        `${slideId}_subtitle`,
        slide.subtitle,
        { x: 36, y: isCover ? 146 : isDarkSlide ? 96 : 88, w: contentWidth, h: 42 },
        {
          fontSize: 11.5,
          bold: false,
          color: isDarkSlide ? RGB_SLATE_200 : RGB_SLATE_600,
          fontFamily: 'DM Sans',
        }
      )
    );

    // Structured points card
    const points = getExtraStructuredSummary(slide);
    const bodyCardY = isCover ? 196 : isDarkSlide ? 148 : 134;
    const bodyCardH = isCover ? 172 : isDarkSlide ? 218 : 235;

    batchRequests.push(
      ...buildRectangleRequest(
        slideId,
        `${slideId}_card`,
        { x: 36, y: bodyCardY, w: contentWidth, h: bodyCardH },
        isDarkSlide ? RGB_NAVY_SOFT : RGB_WHITE,
        isDarkSlide ? RGB_TEAL : RGB_SLATE_200
      )
    );

    const formattedPoints = points.map((p, i) => `${i + 1}. ${p}`).join('\n');
    batchRequests.push(
      ...buildTextBoxRequests(
        slideId,
        `${slideId}_points`,
        formattedPoints,
        { x: 48, y: bodyCardY + 12, w: contentWidth - 24, h: bodyCardH - 24 },
        {
          fontSize: points.length > 6 ? 9.5 : 10.5,
          bold: false,
          color: isDarkSlide ? RGB_WHITE : RGB_SLATE_900,
          fontFamily: 'DM Sans',
        }
      )
    );

    if (driveImageUrl) {
      batchRequests.push({
        createImage: {
          objectId: `${slideId}_img`,
          url: driveImageUrl,
          elementProperties: {
            pageObjectId: slideId,
            size: {
              width: { magnitude: 252, unit: 'PT' },
              height: { magnitude: 189, unit: 'PT' },
            },
            transform: {
              scaleX: 1,
              scaleY: 1,
              translateX: 432,
              translateY: 96,
              unit: 'PT',
            },
          },
        },
      });

      if (slide.imageCaption) {
        batchRequests.push(
          ...buildRectangleRequest(
            slideId,
            `${slideId}_cap_bg`,
            { x: 432, y: 294, w: 252, h: 48 },
            isDarkSlide ? RGB_NAVY_SOFT : RGB_TEAL_LIGHT
          ),
          ...buildTextBoxRequests(
            slideId,
            `${slideId}_cap_txt`,
            slide.imageCaption,
            { x: 440, y: 300, w: 236, h: 36 },
            {
              fontSize: 8.5,
              color: isDarkSlide ? RGB_SLATE_200 : RGB_NAVY,
              fontFamily: 'DM Sans',
            }
          )
        );
      }
    }

    // Footer bar
    batchRequests.push(
      ...buildTextBoxRequests(
        slideId,
        `${slideId}_footer`,
        isCover
          ? PRESENTER_INFO.school
          : 'Penguatan Digitalisasi Pembelajaran · Optimalisasi Aset Sekolah hingga MPI Berbasis AI & STEM',
        { x: 36, y: 380, w: 648, h: 18 },
        {
          fontSize: 8,
          color: isDarkSlide ? RGB_SLATE_200 : RGB_SLATE_600,
          fontFamily: 'DM Sans',
        }
      )
    );
  });

  const batchRes = await fetch(
    `https://slides.googleapis.com/v1/presentations/${presentationId}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ requests: batchRequests }),
    }
  );

  if (!batchRes.ok) {
    const errText = await batchRes.text();
    throw new Error(`Gagal mengisi slide ke Google Slides (${batchRes.status}): ${errText}`);
  }

  options.onProgress?.({
    stage: 'Menambahkan catatan fasilitator pada setiap slide...',
    current: totalSteps,
    total: totalSteps,
  });

  const getPresRes = await fetch(
    `https://slides.googleapis.com/v1/presentations/${presentationId}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  if (getPresRes.ok) {
    const fullPres = (await getPresRes.json()) as {
      slides?: Array<{
        slideProperties?: {
          notesPage?: {
            notesProperties?: {
              speakerNotesObjectId?: string;
            };
          };
        };
      }>;
    };

    const notesRequests: Record<string, unknown>[] = [];
    fullPres.slides?.forEach((s, index) => {
      const notesObjId = s.slideProperties?.notesPage?.notesProperties?.speakerNotesObjectId;
      const slideData = SLIDES[index];
      if (notesObjId && slideData) {
        const noteBody = slideData.isAdditionalNote
          ? `${slideData.speakerNotes}\n\n[${slideData.isAdditionalNote}]`
          : slideData.speakerNotes;
        notesRequests.push({
          insertText: {
            objectId: notesObjId,
            insertionIndex: 0,
            text: noteBody,
          },
        });
      }
    });

    if (notesRequests.length > 0) {
      await fetch(
        `https://slides.googleapis.com/v1/presentations/${presentationId}:batchUpdate`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ requests: notesRequests }),
        }
      );
    }
  }

  return {
    presentationId,
    presentationUrl: `https://docs.google.com/presentation/d/${presentationId}/edit`,
    title,
    slideCount: SLIDES.length,
    uploadedImagesCount: imageUrlMap.size,
  };
}
