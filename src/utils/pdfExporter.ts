import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { jsPDF } from 'jspdf';
import { domToCanvas } from 'modern-screenshot';
import {
  COURSE_META,
  STUDY_CHAPTERS,
  COMPARISON_TABLES,
  type StudyChapter,
  type StudySection,
} from '../data/biologyData';
import { ScientificDiagram } from '../components/ScientificDiagrams';
import { buildPdfFilename, splitEnglishRuns } from './studyGuideLogic';

export type PdfExportScope = 'all' | 'core' | 'diagrams' | 'comparisons';

export interface PdfExportProgress {
  phase: 'preparing' | 'rendering' | 'saving';
  current: number;
  total: number;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatBilingualHtml(text: string): string {
  return splitEnglishRuns(text)
    .map((run) =>
      run.isEnglish
        ? `<span style="font-family: Arial, Helvetica, sans-serif; letter-spacing: 0.01em;">${escapeHtml(run.text)}</span>`
        : escapeHtml(run.text)
    )
    .join('');
}

function buildCoverBlockHtml(scope: PdfExportScope): string {
  const scopeTitle =
    scope === 'core'
      ? '핵심·필기 집중 요약본 (★ 출제 강조 항목 + 해설 그림)'
      : scope === 'diagrams'
        ? '그림으로 이해하는 전 단원 시각 도감 (21종 해설 그림)'
        : scope === 'comparisons'
          ? '전 단원 고빈출 비교 암기표 모음'
          : '전체 시험 범위 정리본 (해설 그림 21종 + 필기 검수 완료)';

  return `
    <div style="border-bottom: 2px solid #1B3B6F; padding-bottom: 14px; margin-bottom: 18px;">
      <div style="font-size: 10.5px; color: #52525B; margin-bottom: 6px;">
        ${escapeHtml(COURSE_META.university)} · ${escapeHtml(COURSE_META.professor)} · ${formatBilingualHtml('Noto Sans KR / Arial')}
      </div>
      <div style="font-size: 23px; font-weight: 700; color: #18181B; letter-spacing: -0.02em; line-height: 1.25;">
        ${escapeHtml(COURSE_META.courseTitle)}
      </div>
      <div style="font-size: 12.5px; font-weight: 600; color: #1B3B6F; margin-top: 5px;">
        ${formatBilingualHtml(scopeTitle)}
      </div>
      <div style="font-size: 10.5px; color: #71717A; margin-top: 6px; line-height: 1.5;">
        ※ 원본 강의자료(${formatBilingualHtml('75p')}) 필기 기준 시험 제외 표시 항목(${formatBilingualHtml('p.3 표 17.1')}, ${formatBilingualHtml('p.71 핵산 소화')}, ${formatBilingualHtml('p.74 미량무기질')})은 자동 제외되었습니다.
      </div>
    </div>
  `;
}

function buildChapterBannerHtml(chapter: StudyChapter): string {
  return `
    <div style="background: #F3F1EC; border: 1px solid #D6D3CD; border-radius: 4px; padding: 10px 14px; margin: 14px 0 10px 0;">
      <div style="font-size: 10.5px; color: #52525B; margin-bottom: 2px;">
        <span style="font-family: Arial, sans-serif; font-weight: 700; color: #1B3B6F;">CHAPTER ${escapeHtml(chapter.number)}</span>
        · <span style="font-family: Arial, sans-serif;">${escapeHtml(chapter.englishTitle)}</span>
        · <span style="font-family: Arial, sans-serif;">${escapeHtml(chapter.pageRange)}</span>
      </div>
      <div style="font-size: 16px; font-weight: 700; color: #18181B; line-height: 1.3;">
        ${escapeHtml(chapter.number)}. ${escapeHtml(chapter.title)}
      </div>
      ${
        chapter.examWeightNote
          ? `<div style="font-size: 10.5px; color: #B91C1C; font-weight: 600; margin-top: 4px;">${formatBilingualHtml(chapter.examWeightNote)}</div>`
          : ''
      }
    </div>
  `;
}

function buildDiagramHtml(diagramId: StudySection['diagramId']): string {
  if (!diagramId) return '';
  return renderToStaticMarkup(React.createElement(ScientificDiagram, { id: diagramId, forPdf: true }));
}

function buildSectionBlocksHtml(section: StudySection, label: string, diagramOnly = false): string[] {
  const isCore = section.priority === 'core';
  const blocks: string[] = [];

  const headerBlock = `
    <div style="padding: 10px 0 4px 0; border-top: 1px solid #E6E2D8;">
      <div style="font-size: 10px; color: #71717A; margin-bottom: 4px; line-height: 1.5;">
        <span style="font-family: Arial, sans-serif; font-weight: 700; color: #52525B;">${escapeHtml(label)}</span>
        · <span style="font-family: Arial, sans-serif;">${escapeHtml(section.pages)}</span>
        ${isCore ? ' · <span style="color: #B91C1C; font-weight: 700;">★ 핵심 출제</span>' : ''}
        ${section.priorityReason ? ` · ${formatBilingualHtml(section.priorityReason)}` : ''}
      </div>
      <div style="font-size: 13.5px; font-weight: 700; color: #18181B; margin-bottom: 6px; line-height: 1.45;">
        ${formatBilingualHtml(section.title)}
      </div>
      <p style="margin: 0 0 8px 0; font-size: 11px; color: #27272A; line-height: 1.72;">
        ${formatBilingualHtml(section.summary)}
      </p>
    </div>
  `;

  const diagramHtml = section.diagramId ? buildDiagramHtml(section.diagramId) : '';

  if (diagramOnly) {
    blocks.push(headerBlock + diagramHtml);
    return blocks;
  }

  // Keep header + diagram together if diagram exists so titles never separate from their illustration
  if (diagramHtml) {
    blocks.push(headerBlock + diagramHtml);
  } else {
    blocks.push(headerBlock);
  }

  const flowAndBullets = `
    <div style="padding: 2px 0 8px 0;">
      ${
        section.flowSteps && section.flowSteps.length > 0
          ? `<div style="background: #F7F6F2; border: 1px solid #E6E2D8; border-radius: 4px; padding: 8px 11px; margin: 0 0 10px 0; font-size: 10.6px; line-height: 1.7; color: #18181B;">
              <strong style="color: #1B3B6F;">[단계 순서]</strong> ${section.flowSteps
                .map((step, i) => `<span style="font-family: Arial, sans-serif; font-weight: 700; color: #1B3B6F;">${i + 1}.</span> ${formatBilingualHtml(step)}`)
                .join(' → ')}
            </div>`
          : ''
      }
      ${
        section.bullets && section.bullets.length > 0
          ? `<ul style="margin: 0; padding-left: 16px; list-style-type: disc; font-size: 10.8px; color: #27272A; line-height: 1.72;">
              ${section.bullets
                .map((b) => `<li style="margin: 0 0 5px 0;">${formatBilingualHtml(b)}</li>`)
                .join('')}
            </ul>`
          : ''
      }
    </div>
  `;
  if (
    (section.flowSteps && section.flowSteps.length > 0) ||
    (section.bullets && section.bullets.length > 0)
  ) {
    blocks.push(flowAndBullets);
  }

  if (section.table) {
    const tableHtml = `
      <div style="margin: 6px 0 10px 0;">
        ${
          section.table.caption
            ? `<div style="font-size: 10px; font-weight: 700; color: #52525B; margin-bottom: 4px; line-height: 1.5;">${formatBilingualHtml(section.table.caption)}</div>`
            : ''
        }
        <table style="width: 100%; border-collapse: collapse; font-size: 10.2px; line-height: 1.58; border: 1px solid #D6D3CD;">
          <thead>
            <tr style="background: #F3F1EC; color: #18181B;">
              ${section.table.headers
                .map(
                  (h) =>
                    `<th style="border: 1px solid #D6D3CD; padding: 5px 8px; text-align: left; font-weight: 700;">${formatBilingualHtml(h)}</th>`
                )
                .join('')}
            </tr>
          </thead>
          <tbody>
            ${section.table.rows
              .map(
                (row, rIdx) => `
                  <tr style="background: ${rIdx % 2 === 0 ? '#FFFFFF' : '#FAF9F6'};">
                    ${row
                      .map(
                        (cell, cIdx) =>
                          `<td style="border: 1px solid #E6E2D8; padding: 5px 8px; vertical-align: top; ${
                            cIdx === 0 ? 'font-weight: 700; color: #18181B; width: 24%;' : 'color: #27272A;'
                          }">${formatBilingualHtml(cell)}</td>`
                      )
                      .join('')}
                  </tr>
                `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
    blocks.push(tableHtml);
  }

  if (section.handwrittenNotes && section.handwrittenNotes.length > 0) {
    const noteHtml = `
      <div style="background: #FDF7F5; border: 1px solid #EBCAC3; border-radius: 4px; padding: 8px 11px; margin: 4px 0 10px 0; font-size: 10.4px; line-height: 1.68; color: #451A1A;">
        <div style="font-weight: 700; color: #B91C1C; margin-bottom: 3px;">[강의 필기 · 출제 포인트]</div>
        ${section.handwrittenNotes.map((n) => `<div style="margin-top: 3px;">• ${formatBilingualHtml(n)}</div>`).join('')}
      </div>
    `;
    blocks.push(noteHtml);
  }

  return blocks;
}

function buildComparisonBlockHtml(
  item: (typeof COMPARISON_TABLES)[number],
  index: number
): string {
  return `
    <div style="padding: 8px 0 12px 0; border-bottom: 1px solid #E6E2D8;">
      <div style="font-size: 10px; color: #71717A; margin-bottom: 3px;">
        <span style="font-family: Arial, sans-serif; font-weight: 700; color: #1B3B6F;">${String(index + 1).padStart(2, '0')}</span>
        · ${escapeHtml(item.chapterLabel)}
        · <span style="font-family: Arial, sans-serif;">${escapeHtml(item.pages)}</span>
        · <span style="color: #B91C1C; font-weight: 700;">${escapeHtml(item.priorityNote)}</span>
      </div>
      <div style="font-size: 13px; font-weight: 700; color: #18181B; margin-bottom: 6px;">
        ${formatBilingualHtml(item.title)}
      </div>
      <table style="width: 100%; border-collapse: collapse; font-size: 10.3px; line-height: 1.45; border: 1px solid #D6D3CD;">
        <thead>
          <tr style="background: #F3F1EC; color: #18181B;">
            ${item.headers
              .map(
                (h) =>
                  `<th style="border: 1px solid #D6D3CD; padding: 5px 7px; text-align: left; font-weight: 700;">${formatBilingualHtml(h)}</th>`
              )
              .join('')}
          </tr>
        </thead>
        <tbody>
          ${item.rows
            .map(
              (row, rIdx) => `
                <tr style="background: ${rIdx % 2 === 0 ? '#FFFFFF' : '#FAF9F6'};">
                  ${row
                    .map(
                      (cell, cIdx) =>
                        `<td style="border: 1px solid #E6E2D8; padding: 5px 7px; vertical-align: top; ${
                          cIdx === 0 ? 'font-weight: 700; color: #18181B; width: 22%;' : 'color: #27272A;'
                        }">${formatBilingualHtml(cell)}</td>`
                    )
                    .join('')}
                </tr>
              `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function createPageShell(pageNum: number, totalPages: number): {
  pageEl: HTMLDivElement;
  bodyEl: HTMLDivElement;
} {
  const pageEl = document.createElement('div');
  pageEl.dataset.pdfPageRoot = 'true';
  pageEl.style.width = '794px';
  pageEl.style.height = '1123px';
  pageEl.style.boxSizing = 'border-box';
  pageEl.style.padding = '42px 46px 40px 46px';
  pageEl.style.background = '#FFFFFF';
  pageEl.style.color = '#18181B';
  pageEl.style.display = 'flex';
  pageEl.style.flexDirection = 'column';
  pageEl.style.justifyContent = 'space-between';
  pageEl.style.fontFamily = '"Arial", "Noto Sans KR", sans-serif';
  pageEl.style.wordBreak = 'keep-all';
  pageEl.style.position = 'relative';

  const topHeader = document.createElement('div');
  topHeader.dataset.pdfPageRoot = 'true';
  topHeader.style.display = 'flex';
  topHeader.style.justifyContent = 'space-between';
  topHeader.style.alignItems = 'center';
  topHeader.style.gap = '12px';
  topHeader.style.fontSize = '9.5px';
  topHeader.style.color = '#71717A';
  topHeader.style.borderBottom = '1px solid #E6E2D8';
  topHeader.style.paddingBottom = '6px';
  topHeader.style.marginBottom = '12px';
  topHeader.innerHTML = `
    <span style="white-space: nowrap; flex-shrink: 0;">${escapeHtml(COURSE_META.university)} · ${escapeHtml(COURSE_META.courseTitle)}</span>
    <span style="font-family: Arial, sans-serif; white-space: nowrap; flex-shrink: 0;">Noto Sans KR / Arial</span>
  `;

  const bodyEl = document.createElement('div');
  bodyEl.dataset.pdfPageRoot = 'true';
  bodyEl.style.flex = '1';
  bodyEl.style.overflow = 'hidden';

  const footer = document.createElement('div');
  footer.style.display = 'flex';
  footer.style.justifyContent = 'space-between';
  footer.style.alignItems = 'center';
  footer.style.gap = '12px';
  footer.style.fontSize = '9.5px';
  footer.style.color = '#71717A';
  footer.style.borderTop = '1px solid #E6E2D8';
  footer.style.paddingTop = '6px';
  footer.style.marginTop = '10px';
  footer.innerHTML = `
    <span style="white-space: nowrap; flex-shrink: 0;">${escapeHtml(COURSE_META.professor)} 강의자료 기말 정리본</span>
    <span style="font-family: Arial, sans-serif; font-variant-numeric: tabular-nums; white-space: nowrap; flex-shrink: 0;">Page ${pageNum} / ${totalPages}</span>
  `;

  pageEl.appendChild(topHeader);
  pageEl.appendChild(bodyEl);
  pageEl.appendChild(footer);

  return { pageEl, bodyEl };
}

/**
 * Paginates HTML blocks into A4-proportioned sheets and exports a crisp multi-page PDF.
 */
export async function exportStudyGuidePdf(
  scope: PdfExportScope,
  onProgress?: (progress: PdfExportProgress) => void
): Promise<string> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready;
  }

  onProgress?.({ phase: 'preparing', current: 0, total: 1 });

  // Build ordered atomic HTML blocks so pages never slice mid-sentence or mid-row
  const htmlBlocks: string[] = [buildCoverBlockHtml(scope)];

  if (scope === 'comparisons') {
    COMPARISON_TABLES.forEach((item, idx) => {
      htmlBlocks.push(buildComparisonBlockHtml(item, idx));
    });
  } else if (scope === 'diagrams') {
    STUDY_CHAPTERS.forEach((chapter) => {
      const diagramSections = chapter.sections.filter((s) => Boolean(s.diagramId));
      if (diagramSections.length === 0) return;
      htmlBlocks.push(buildChapterBannerHtml(chapter));
      diagramSections.forEach((sec, sIdx) => {
        const label = `${chapter.number}-${sIdx + 1}`;
        htmlBlocks.push(...buildSectionBlocksHtml(sec, label, true));
      });
    });
  } else {
    const chapters = STUDY_CHAPTERS.map((ch) => ({
      ...ch,
      sections:
        scope === 'core' ? ch.sections.filter((s) => s.priority === 'core') : ch.sections,
    })).filter((ch) => ch.sections.length > 0);

    chapters.forEach((chapter) => {
      htmlBlocks.push(buildChapterBannerHtml(chapter));
      chapter.sections.forEach((sec, sIdx) => {
        const label = `${chapter.number}-${sIdx + 1}`;
        htmlBlocks.push(...buildSectionBlocksHtml(sec, label, false));
      });
    });
  }

  // Mount hidden offscreen measurement host (702px = 794px - 92px horizontal padding)
  const host = document.createElement('div');
  host.style.position = 'fixed';
  host.style.left = '-12000px';
  host.style.top = '0';
  host.style.width = '794px';
  host.style.background = '#FFFFFF';
  host.style.fontFamily = '"Arial", "Noto Sans KR", sans-serif';
  host.style.pointerEvents = 'none';
  host.style.zIndex = '-1';
  document.body.appendChild(host);

  try {
    const measureBox = document.createElement('div');
    measureBox.style.width = '702px';
    measureBox.style.fontFamily = '"Arial", "Noto Sans KR", sans-serif';
    host.appendChild(measureBox);

    // Safe body height per A4 page (leaves headroom for font-metric reflow inside SVG)
    const maxBodyHeight = 915;
    const pagesBlocks: string[][] = [];
    let currentBlocks: string[] = [];
    let currentHeight = 0;

    for (const blockHtml of htmlBlocks) {
      const probe = document.createElement('div');
      probe.innerHTML = blockHtml;
      measureBox.appendChild(probe);
      const blockHeight = Math.ceil(probe.getBoundingClientRect().height);
      measureBox.removeChild(probe);

      if (currentBlocks.length > 0 && currentHeight + blockHeight > maxBodyHeight) {
        // Avoid leaving a chapter banner orphaned at the bottom of a page
        const lastBlock = currentBlocks[currentBlocks.length - 1];
        if (currentBlocks.length > 1 && lastBlock.includes('CHAPTER ')) {
          const orphanBanner = currentBlocks.pop()!;
          pagesBlocks.push(currentBlocks);
          currentBlocks = [orphanBanner, blockHtml];
          currentHeight = blockHeight + 115;
        } else {
          pagesBlocks.push(currentBlocks);
          currentBlocks = [blockHtml];
          currentHeight = blockHeight;
        }
      } else {
        currentBlocks.push(blockHtml);
        currentHeight += blockHeight;
      }
    }

    if (currentBlocks.length > 0) {
      pagesBlocks.push(currentBlocks);
    }

    host.removeChild(measureBox);

    const totalPages = pagesBlocks.length;
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    for (let i = 0; i < totalPages; i += 1) {
      onProgress?.({ phase: 'rendering', current: i + 1, total: totalPages });

      const { pageEl, bodyEl } = createPageShell(i + 1, totalPages);
      bodyEl.innerHTML = pagesBlocks[i].join('');
      host.appendChild(pageEl);

      // Yield briefly so browser finishes layout and font metrics before capture
      await new Promise((resolve) => requestAnimationFrame(resolve));

      const canvas = await domToCanvas(pageEl, {
        scale: 2,
        backgroundColor: '#FFFFFF',
        onCloneEachNode: (cloned) => {
          if (cloned instanceof HTMLElement && cloned.dataset.pdfPageRoot !== 'true') {
            const tag = cloned.tagName;
            if (
              tag === 'P' ||
              tag === 'LI' ||
              tag === 'UL' ||
              tag === 'DIV' ||
              tag === 'TD' ||
              tag === 'TH' ||
              tag === 'TR' ||
              tag === 'TABLE'
            ) {
              cloned.style.height = 'auto';
              cloned.style.blockSize = 'auto';
            }
          }
        },
      });

      host.removeChild(pageEl);

      const imgData = canvas.toDataURL('image/jpeg', 0.94);
      if (i > 0) {
        pdf.addPage('a4', 'portrait');
      }
      pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
    }

    onProgress?.({ phase: 'saving', current: totalPages, total: totalPages });
    const filename = buildPdfFilename(scope);
    pdf.save(filename);
    return filename;
  } finally {
    if (host.parentNode) {
      host.parentNode.removeChild(host);
    }
  }
}
