import test from 'node:test';
import assert from 'node:assert/strict';
import { STUDY_CHAPTERS, EXCLUDED_ITEMS } from '../data/biologyData';
import {
  splitEnglishRuns,
  matchesSearchQuery,
  filterStudyChapters,
  computeStudyProgress,
  countDiagramSections,
  buildPdfFilename,
} from './studyGuideLogic';

test('splitEnglishRuns separates English scientific terms and formulas from Korean prose', () => {
  const runs = splitEnglishRuns('전환(transduction): Ca²⁺가 트로포닌에 결합');
  assert.deepEqual(runs, [
    { text: '전환(', isEnglish: false },
    { text: 'transduction', isEnglish: true },
    { text: '): ', isEnglish: false },
    { text: 'Ca²⁺', isEnglish: true },
    { text: '가 트로포닌에 결합', isEnglish: false },
  ]);
});

test('splitEnglishRuns handles empty strings safely', () => {
  assert.deepEqual(splitEnglishRuns(''), []);
});

test('dataset covers all 6 chapters and records all 3 explicitly excluded items', () => {
  assert.equal(STUDY_CHAPTERS.length, 6);
  assert.equal(EXCLUDED_ITEMS.length, 3);
  const excludedTitles = EXCLUDED_ITEMS.map((item) => item.title).join(' ');
  assert.match(excludedTitles, /표 17\.1/);
  assert.match(excludedTitles, /핵산/);
  assert.match(excludedTitles, /미량무기질/);
});

test('matchesSearchQuery finds English terms, handwritten notes, and table entries case-insensitively', () => {
  const visionSection = STUDY_CHAPTERS[0].sections.find((s) => s.id === 'ch1-s6');
  assert.ok(visionSection);
  assert.equal(matchesSearchQuery(visionSection, 'ROD CELL'), true);
  assert.equal(matchesSearchQuery(visionSection, '막대세포'), true);
  assert.equal(matchesSearchQuery(visionSection, '인슐린'), false);

  const tasteSection = STUDY_CHAPTERS[0].sections.find((s) => s.id === 'ch1-s4');
  assert.ok(tasteSection);
  assert.equal(matchesSearchQuery(tasteSection, '매운맛'), true);
});

test('filterStudyChapters filters by core priority, chapter ID, and search query', () => {
  const coreOnly = filterStudyChapters(STUDY_CHAPTERS, {
    onlyCore: true,
    selectedChapterId: null,
    searchQuery: '',
  });
  for (const ch of coreOnly) {
    for (const sec of ch.sections) {
      assert.equal(sec.priority, 'core');
    }
  }

  const diabetesSearch = filterStudyChapters(STUDY_CHAPTERS, {
    onlyCore: false,
    selectedChapterId: null,
    searchQuery: '당뇨병',
  });
  assert.equal(diabetesSearch.length, 1);
  assert.equal(diabetesSearch[0].id, 'ch2-endocrine');
  assert.equal(diabetesSearch[0].sections[0].id, 'ch2-s6');

  const ch5Only = filterStudyChapters(STUDY_CHAPTERS, {
    onlyCore: false,
    selectedChapterId: 'ch5-respiratory',
    searchQuery: '',
  });
  assert.equal(ch5Only.length, 1);
  assert.equal(ch5Only[0].id, 'ch5-respiratory');
});

test('computeStudyProgress calculates completed counts and rounded percentages', () => {
  const emptyStats = computeStudyProgress(STUDY_CHAPTERS, new Set());
  assert.equal(emptyStats.completedCount, 0);
  assert.equal(emptyStats.percentage, 0);
  assert.ok(emptyStats.totalCount > 25);

  const twoDone = computeStudyProgress(STUDY_CHAPTERS, new Set(['ch1-s1', 'ch2-s5']));
  assert.equal(twoDone.completedCount, 2);
  assert.equal(twoDone.percentage, Math.round((2 / twoDone.totalCount) * 100));
});

test('all 6 chapters contain explanatory diagrams totaling 21 visual illustrations', () => {
  assert.equal(countDiagramSections(STUDY_CHAPTERS), 21);
  for (const chapter of STUDY_CHAPTERS) {
    const chapterDiagrams = chapter.sections.filter((s) => Boolean(s.diagramId)).length;
    assert.ok(chapterDiagrams >= 2, `Chapter ${chapter.number} should have at least 2 diagrams`);
  }
});

test('buildPdfFilename returns appropriate Korean PDF names per scope', () => {
  assert.equal(buildPdfFilename('all'), '생명과학_기말고사_전체정리본.pdf');
  assert.equal(buildPdfFilename('core'), '생명과학_기말고사_핵심필기_요약본.pdf');
  assert.equal(buildPdfFilename('diagrams'), '생명과학_기말고사_그림도감_요약본.pdf');
  assert.equal(buildPdfFilename('comparisons'), '생명과학_기말고사_비교암기표.pdf');
});
