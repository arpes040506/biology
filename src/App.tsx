import React, { useEffect, useMemo, useState } from 'react';
import {
  Download,
  Eye,
  EyeOff,
  Search,
  X,
  RotateCcw,
} from 'lucide-react';
import {
  COURSE_META,
  EXCLUDED_ITEMS,
  STUDY_CHAPTERS,
} from './data/biologyData';
import {
  computeStudyProgress,
  countDiagramSections,
  filterStudyChapters,
  type StudyViewMode,
} from './utils/studyGuideLogic';
import type { PdfExportScope } from './utils/pdfExporter';
import { FormattedText } from './components/FormattedText';
import { StudySectionCard } from './components/StudySectionCard';
import { DiagramAtlasView } from './components/DiagramAtlasView';
import { ComparisonTablesView } from './components/ComparisonTablesView';
import { ExcludedItemsView } from './components/ExcludedItemsView';
import { PdfExportModal } from './components/PdfExportModal';

const STORAGE_KEY = 'gnu-bio-final-completed-sections-v1';

function loadCompletedSections(): Set<string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
    return new Set();
  } catch {
    return new Set();
  }
}

export default function App() {
  const [viewMode, setViewMode] = useState<StudyViewMode>('all');
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [maskKeywords, setMaskKeywords] = useState(false);
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => loadCompletedSections());
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(completedIds)));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [completedIds]);

  const progress = useMemo(
    () => computeStudyProgress(STUDY_CHAPTERS, completedIds),
    [completedIds]
  );

  const visibleChapters = useMemo(
    () =>
      filterStudyChapters(STUDY_CHAPTERS, {
        onlyCore: viewMode === 'core',
        selectedChapterId,
        searchQuery,
      }),
    [viewMode, selectedChapterId, searchQuery]
  );

  const visibleSectionCount = useMemo(
    () => visibleChapters.reduce((sum, ch) => sum + ch.sections.length, 0),
    [visibleChapters]
  );

  const toggleComplete = (sectionId: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });
  };

  const handleResetProgress = () => {
    setCompletedIds(new Set());
  };

  const totalDiagramCount = useMemo(() => countDiagramSections(STUDY_CHAPTERS), []);

  const handleJumpToSection = (chapterId: string, sectionId: string) => {
    setViewMode('all');
    setSelectedChapterId(chapterId);
    setSearchQuery('');
    setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  };

  const handleSelectNavMode = (mode: StudyViewMode) => {
    setViewMode(mode);
    if (mode === 'comparisons' || mode === 'excluded') {
      setSelectedChapterId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activePdfScope: PdfExportScope =
    viewMode === 'core'
      ? 'core'
      : viewMode === 'diagrams'
        ? 'diagrams'
        : viewMode === 'comparisons'
          ? 'comparisons'
          : 'all';

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#18181B]">
      {/* Top Bar Contract: Exactly 3 zones separated by gap-8 (Brand · 4 Nav Links · 1 Primary CTA) */}
      <header className="no-print sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          <a
            href="#document-top"
            onClick={(e) => {
              e.preventDefault();
              setViewMode('all');
              setSelectedChapterId(null);
              setSearchQuery('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-base font-bold tracking-tight text-[#18181B] whitespace-nowrap shrink-0"
          >
            생명과학 기말 정리본
          </a>

          <nav
            aria-label="정리본 주요 보기"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#52525B]"
          >
            <button
              type="button"
              onClick={() => handleSelectNavMode('all')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'all'
                  ? 'border-[#1B3B6F] text-[#18181B] font-semibold'
                  : 'border-transparent hover:text-[#18181B]'
              }`}
            >
              전체 정리
            </button>
            <button
              type="button"
              onClick={() => handleSelectNavMode('core')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'core'
                  ? 'border-[#1B3B6F] text-[#18181B] font-semibold'
                  : 'border-transparent hover:text-[#18181B]'
              }`}
            >
              핵심 요약
            </button>
            <button
              type="button"
              onClick={() => handleSelectNavMode('diagrams')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'diagrams'
                  ? 'border-[#1B3B6F] text-[#18181B] font-semibold'
                  : 'border-transparent hover:text-[#18181B]'
              }`}
            >
              그림 모아보기
            </button>
            <button
              type="button"
              onClick={() => handleSelectNavMode('comparisons')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'comparisons'
                  ? 'border-[#1B3B6F] text-[#18181B] font-semibold'
                  : 'border-transparent hover:text-[#18181B]'
              }`}
            >
              비교 암기표
            </button>
            <button
              type="button"
              onClick={() => handleSelectNavMode('excluded')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'excluded'
                  ? 'border-[#1B3B6F] text-[#18181B] font-semibold'
                  : 'border-transparent hover:text-[#18181B]'
              }`}
            >
              제외 항목
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setIsPdfModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1B3B6F] rounded hover:bg-[#142D56] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>PDF 다운로드</span>
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <div id="document-top" className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 lg:py-10">
        {/* Institutional Monograph Header */}
        <section className="mb-8 pb-6 border-b border-[#D6D3CD]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#52525B] mb-2">
            <span>{COURSE_META.university}</span>
            <span aria-hidden="true">·</span>
            <span>{COURSE_META.professor}</span>
            <span aria-hidden="true">·</span>
            <span>
              총 <span className="font-en tabular-nums">{COURSE_META.totalChapters}</span>단원 (<span className="font-en tabular-nums">{COURSE_META.totalPages}p</span> 강의자료 필기 검수 완료)
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#1B3B6F] font-medium">
              <FormattedText text={COURSE_META.fontNote} />
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#18181B] tracking-tight leading-tight [text-wrap:balance]">
                생명과학 기말고사 핵심 정리본
              </h1>
              <p className="mt-2 text-sm sm:text-[15px] text-[#52525B] leading-relaxed">
                전 단원 핵심 해부도와 작동 원리를 <strong className="text-[#18181B] font-semibold">해설 그림 <span className="font-en tabular-nums">{totalDiagramCount}</span>종</strong>으로 먼저 이해할 수 있게 구성했습니다.
                별표(<span className="text-[#B91C1C] font-semibold">★</span>)·&ldquo;외우기&rdquo;·수업 보충 필기를 반영했고, 시험 제외 <span className="font-en tabular-nums">3</span>개 항목은 자동 분리했습니다.
              </p>
            </div>

            {/* Study Completion Metric */}
            <div className="no-print shrink-0 flex flex-col sm:items-end gap-1.5">
              <div className="flex items-center gap-3 text-xs text-[#52525B]">
                <span>
                  학습 진도{' '}
                  <strong className="font-en tabular-nums text-[#18181B]">
                    {progress.completedCount} / {progress.totalCount}
                  </strong>{' '}
                  (<span className="font-en tabular-nums font-semibold text-[#1B3B6F]">{progress.percentage}%</span>)
                </span>
                {progress.completedCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetProgress}
                    className="inline-flex items-center gap-1 text-[#71717A] hover:text-[#18181B] underline underline-offset-2"
                    aria-label="학습 완료 체크 초기화"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>초기화</span>
                  </button>
                )}
              </div>
              <div className="w-48 h-1.5 bg-[#E6E2D8] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1B3B6F] transition-all duration-200"
                  style={{ width: `${progress.percentage}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Workspace Control Toolbar (Mobile 2x2 View Switcher + Desktop Quick Scope Status + Search + Keyword Mask) */}
        <section
          aria-label="학습 도구 모음"
          className="no-print mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3"
        >
          {/* Mobile View Switcher (since top bar nav links are hidden on < md) */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#EFECE6] rounded-md md:hidden">
            {(
              [
                { id: 'all', label: `전체 정리 (${progress.totalCount})`, span2: false },
                { id: 'core', label: `★ 핵심 요약 (${progress.coreCount})`, span2: false },
                { id: 'diagrams', label: `그림 모아보기 (${totalDiagramCount}종)`, span2: true },
                { id: 'comparisons', label: '비교 암기표 (10)', span2: false },
                { id: 'excluded', label: `제외 항목 (${EXCLUDED_ITEMS.length})`, span2: false },
              ] as const
            ).map((tab) => {
              const active = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectNavMode(tab.id)}
                  className={`${tab.span2 ? 'col-span-2' : ''} px-2.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#18181B] font-semibold shadow-xs'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Desktop Active Scope Summary (eliminates duplicating top nav links) */}
          <div className="hidden md:flex items-center gap-2 text-xs text-[#52525B]">
            <span>현재 보기:</span>
            <strong className="text-[#18181B]">
              {viewMode === 'all' && `전체 정리 (${progress.totalCount}개 주제 · 그림 ${totalDiagramCount}종)`}
              {viewMode === 'core' && `★ 핵심·필기 집중 (${progress.coreCount}개 주제)`}
              {viewMode === 'diagrams' && `그림으로 한눈에 보기 (${totalDiagramCount}종 도감)`}
              {viewMode === 'comparisons' && '전 단원 비교 암기표 (10종)'}
              {viewMode === 'excluded' && `시험 제외 항목 (${EXCLUDED_ITEMS.length}건)`}
            </strong>
            {viewMode === 'all' && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => handleSelectNavMode('diagrams')}
                  className="text-[#1B3B6F] font-semibold hover:underline underline-offset-2 whitespace-nowrap"
                >
                  그림만 모아보기
                </button>
              </>
            )}
            {(viewMode === 'core' || viewMode === 'diagrams') && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => handleSelectNavMode('all')}
                  className="text-[#1B3B6F] font-semibold hover:underline underline-offset-2 whitespace-nowrap"
                >
                  전체 범위로 돌아가기
                </button>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search Input */}
            {(viewMode === 'all' ||
              viewMode === 'core' ||
              viewMode === 'diagrams' ||
              viewMode === 'comparisons') && (
              <div className="relative flex-1 sm:flex-initial sm:w-64">
                <label htmlFor="study-search-input" className="sr-only">
                  개념 또는 영문 용어 검색
                </label>
                <Search
                  className="w-3.5 h-3.5 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="study-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="용어 검색 (예: 당뇨병, PTH, 지근)"
                  className="w-full pl-8 pr-8 py-1.5 text-xs bg-white border border-[#D6D3CD] rounded text-[#18181B] placeholder:text-[#71717A] focus:outline-none focus:border-[#1B3B6F]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="검색어 지우기"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#71717A] hover:text-[#18181B]"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}

            {/* Interactive Memorization Mask Toggle */}
            {(viewMode === 'all' || viewMode === 'core') && (
              <button
                type="button"
                onClick={() => setMaskKeywords((prev) => !prev)}
                aria-pressed={maskKeywords}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
                  maskKeywords
                    ? 'bg-[#18181B] border-[#18181B] text-white'
                    : 'bg-white border-[#D6D3CD] text-[#27272A] hover:border-[#18181B]'
                }`}
              >
                {maskKeywords ? (
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{maskKeywords ? '키워드 가리기 켜짐' : '키워드 가리기'}</span>
              </button>
            )}
          </div>
        </section>

        {/* Two-Column Editorial Reading Layout (Desktop Sidebar TOC + Archival Monograph Sheet) */}
        <div className="grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] gap-8 items-start">
          {/* Left Sticky Chapter Rail */}
          <aside className="no-print lg:sticky lg:top-20 space-y-6">
            <div>
              <div className="text-xs font-semibold text-[#71717A] mb-2.5 px-1">
                단원별 목차
              </div>
              <nav aria-label="단원 목차" className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
                <button
                  type="button"
                  onClick={() => {
                    if (viewMode === 'comparisons' || viewMode === 'excluded') {
                      setViewMode('all');
                    }
                    setSelectedChapterId(null);
                  }}
                  className={`flex items-center justify-between gap-2 px-3 py-2 text-xs rounded text-left transition-colors whitespace-nowrap shrink-0 ${
                    selectedChapterId === null &&
                    (viewMode === 'all' || viewMode === 'core' || viewMode === 'diagrams')
                      ? 'bg-[#1B3B6F] text-white font-semibold'
                      : 'text-[#3F3F46] hover:bg-[#EFECE6]'
                  }`}
                >
                  <span>전 단원 모아보기</span>
                  <span className="font-en tabular-nums opacity-80">6</span>
                </button>

                {STUDY_CHAPTERS.map((ch) => {
                  const isActive =
                    selectedChapterId === ch.id &&
                    (viewMode === 'all' || viewMode === 'core' || viewMode === 'diagrams');
                  const doneInChapter = ch.sections.filter((s) => completedIds.has(s.id)).length;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        if (viewMode === 'comparisons' || viewMode === 'excluded') {
                          setViewMode('all');
                        }
                        setSelectedChapterId(ch.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`flex items-center justify-between gap-2 px-3 py-2 text-xs rounded text-left transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#1B3B6F] text-white font-semibold'
                          : 'text-[#3F3F46] hover:bg-[#EFECE6]'
                      }`}
                    >
                      <span className="truncate">
                        <span className="font-en tabular-nums mr-1.5 opacity-80">
                          {ch.number}.
                        </span>
                        {ch.title}
                      </span>
                      <span className="font-en tabular-nums text-[11px] opacity-75">
                        {doneInChapter}/{ch.sections.length}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Study Legend & Font Note (Desktop only) */}
            <div className="hidden lg:block p-4 bg-white border border-[#E6E2D8] rounded-md text-xs space-y-2.5 text-[#52525B]">
              <div className="font-semibold text-[#18181B]">필기 기호 정리 기준</div>
              <div className="space-y-1.5 leading-relaxed">
                <div>
                  <span className="font-semibold text-[#B91C1C]">★ 핵심 출제</span>: PDF에 별표, &ldquo;외우기&rdquo;, 큰 동그라미 표시
                </div>
                <div>
                  <span className="font-semibold text-[#18181B]">강의 필기 박스</span>: 수업 중 추가된 구두 설명·출제 함정
                </div>
                <div>
                  <span className="font-semibold text-[#71717A]">제외 항목</span>: &ldquo;표 시험 X&rdquo; 및 빨간 사선 3건 분리
                </div>
              </div>
            </div>
          </aside>

          {/* Right Archival Paper Study Sheet */}
          <main className="print-sheet bg-white border border-[#E6E2D8] rounded-md px-5 sm:px-9 py-7 sm:py-9 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            {viewMode === 'diagrams' ? (
              <DiagramAtlasView
                searchQuery={searchQuery}
                selectedChapterId={selectedChapterId}
                onJumpToSection={handleJumpToSection}
              />
            ) : viewMode === 'comparisons' ? (
              <ComparisonTablesView searchQuery={searchQuery} />
            ) : viewMode === 'excluded' ? (
              <ExcludedItemsView />
            ) : visibleChapters.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <p className="text-sm font-medium text-[#18181B]">
                  조건에 맞는 정리 내용이 없습니다.
                </p>
                <p className="text-xs text-[#71717A]">
                  검색어나 단원 필터를 초기화하면 전체 시험 범위 정리본을 볼 수 있습니다.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedChapterId(null);
                    setViewMode('all');
                  }}
                  className="inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-[#1B3B6F] rounded hover:bg-[#142D56]"
                >
                  전체 정리본 다시 보기
                </button>
              </div>
            ) : (
              <div>
                {/* Active Filter Info Bar */}
                <div className="no-print flex flex-wrap items-center justify-between gap-2 pb-5 mb-2 border-b border-[#E6E2D8] text-xs text-[#71717A]">
                  <div>
                    현재 표시 중:{' '}
                    <strong className="text-[#18181B]">
                      {viewMode === 'core' ? '★ 핵심·필기 집중 섹션' : '전체 시험 범위'}
                    </strong>{' '}
                    · <span className="font-en tabular-nums">{visibleChapters.length}</span>개 단원 ·{' '}
                    <span className="font-en tabular-nums">{visibleSectionCount}</span>개 주제
                  </div>
                  {maskKeywords && (
                    <span className="text-[#1B3B6F] font-medium">
                      검은 빈칸을 클릭하면 정답 키워드가 표시됩니다
                    </span>
                  )}
                </div>

                {/* Chapters Loop */}
                {visibleChapters.map((chapter) => (
                  <section
                    key={chapter.id}
                    aria-labelledby={`heading-${chapter.id}`}
                    className="print-chapter-break pt-6 first:pt-2 pb-4"
                  >
                    {/* Chapter Header */}
                    <div className="pb-4 border-b-2 border-[#1B3B6F]">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#71717A] mb-1">
                        <span className="font-en tabular-nums font-bold text-[#1B3B6F]">
                          CHAPTER {chapter.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-en">{chapter.englishTitle}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-en tabular-nums">{chapter.pageRange}</span>
                      </div>

                      <h2
                        id={`heading-${chapter.id}`}
                        className="text-2xl font-bold text-[#18181B] tracking-tight"
                      >
                        <span className="font-en tabular-nums mr-1.5">{chapter.number}.</span>
                        {chapter.title}
                      </h2>

                      <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                        <FormattedText text={chapter.overview} />
                      </p>

                      {chapter.examWeightNote && (
                        <p className="mt-2 text-xs font-semibold text-[#B91C1C]">
                          <FormattedText text={`출제 초점: ${chapter.examWeightNote}`} />
                        </p>
                      )}
                    </div>

                    {/* Sections */}
                    <div>
                      {chapter.sections.map((section, sIdx) => (
                        <StudySectionCard
                          key={section.id}
                          section={section}
                          indexLabel={`${chapter.number}-${sIdx + 1}`}
                          isCompleted={completedIds.has(section.id)}
                          onToggleComplete={toggleComplete}
                          maskKeywords={maskKeywords}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </main>
        </div>

        {/* Quiet Editorial Footer */}
        <footer className="no-print mt-12 pt-6 border-t border-[#E6E2D8] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#71717A]">
          <div>
            {COURSE_META.university} · {COURSE_META.courseTitle} ({COURSE_META.professor})
          </div>
          <div className="font-en">
            Typography: Noto Sans KR (Korean) + Arial (English)
          </div>
        </footer>
      </div>

      {/* PDF Export Options & Downloader Modal */}
      <PdfExportModal
        isOpen={isPdfModalOpen}
        initialScope={activePdfScope}
        onClose={() => setIsPdfModalOpen(false)}
      />
    </div>
  );
}
