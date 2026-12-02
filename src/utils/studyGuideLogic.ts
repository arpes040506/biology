import type { StudyChapter, StudySection } from '../data/biologyData';

export type StudyViewMode = 'all' | 'core' | 'diagrams' | 'comparisons' | 'excluded';

export interface TextRun {
  text: string;
  isEnglish: boolean;
}

export interface ProgressStats {
  completedCount: number;
  totalCount: number;
  percentage: number;
  coreCount: number;
}

/**
 * Splits mixed Korean/English prose into runs so English words, Latin scientific
 * terms, abbreviations, chemical formulas (Ca²⁺, O₂, CO₂), and numbers can be
 * explicitly styled in Arial while Korean renders in Noto Sans KR.
 */
export function splitEnglishRuns(input: string): TextRun[] {
  if (!input) return [];
  // Matches ASCII letters, digits, scientific superscripts/subscripts, and common Latin punctuation between them
  const pattern = /([A-Za-z0-9²³⁺⁻₂₃₉₁]+(?:[\s.,/+\-–&:()%][A-Za-z0-9²³⁺⁻₂₃₉₁]+)*)/g;
  const runs: TextRun[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      runs.push({
        text: input.slice(lastIndex, match.index),
        isEnglish: false,
      });
    }
    runs.push({
      text: match[0],
      isEnglish: true,
    });
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    runs.push({
      text: input.slice(lastIndex),
      isEnglish: false,
    });
  }

  return runs;
}

/**
 * Checks whether a study section matches a user search query (case-insensitive)
 * across title, summary, bullets, handwritten notes, flow steps, keywords, and table cells.
 */
export function matchesSearchQuery(section: StudySection, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  const haystack: string[] = [
    section.title,
    section.pages,
    section.summary,
    section.priorityReason ?? '',
    ...(section.bullets ?? []),
    ...(section.flowSteps ?? []),
    ...(section.handwrittenNotes ?? []),
    ...section.keywords,
  ];

  if (section.table) {
    haystack.push(section.table.caption ?? '');
    haystack.push(...section.table.headers);
    for (const row of section.table.rows) {
      haystack.push(...row);
    }
  }

  return haystack.some((chunk) => chunk.toLowerCase().includes(normalized));
}

/**
 * Filters chapters and their sections by selected chapter, priority mode, and search query.
 */
export function filterStudyChapters(
  chapters: StudyChapter[],
  options: {
    onlyCore: boolean;
    selectedChapterId: string | null;
    searchQuery: string;
  }
): StudyChapter[] {
  const { onlyCore, selectedChapterId, searchQuery } = options;

  return chapters
    .filter((chapter) => !selectedChapterId || chapter.id === selectedChapterId)
    .map((chapter) => {
      const filteredSections = chapter.sections.filter((section) => {
        if (onlyCore && section.priority !== 'core') {
          return false;
        }
        return matchesSearchQuery(section, searchQuery);
      });

      return {
        ...chapter,
        sections: filteredSections,
      };
    })
    .filter((chapter) => chapter.sections.length > 0);
}

/**
 * Computes study progress statistics across all exam sections.
 */
export function computeStudyProgress(
  chapters: StudyChapter[],
  completedIds: ReadonlySet<string>
): ProgressStats {
  let totalCount = 0;
  let completedCount = 0;
  let coreCount = 0;

  for (const chapter of chapters) {
    for (const section of chapter.sections) {
      totalCount += 1;
      if (section.priority === 'core') {
        coreCount += 1;
      }
      if (completedIds.has(section.id)) {
        completedCount += 1;
      }
    }
  }

  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return {
    completedCount,
    totalCount,
    percentage,
    coreCount,
  };
}

/**
 * Counts how many sections across all chapters include an explanatory diagram.
 */
export function countDiagramSections(chapters: StudyChapter[]): number {
  let count = 0;
  for (const chapter of chapters) {
    for (const section of chapter.sections) {
      if (section.diagramId) {
        count += 1;
      }
    }
  }
  return count;
}

/**
 * Builds a clean, descriptive PDF filename based on export scope.
 */
export function buildPdfFilename(scope: 'all' | 'core' | 'diagrams' | 'comparisons'): string {
  switch (scope) {
    case 'core':
      return '생명과학_기말고사_핵심필기_요약본.pdf';
    case 'diagrams':
      return '생명과학_기말고사_그림도감_요약본.pdf';
    case 'comparisons':
      return '생명과학_기말고사_비교암기표.pdf';
    case 'all':
    default:
      return '생명과학_기말고사_전체정리본.pdf';
  }
}
