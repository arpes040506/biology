import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STUDY_CHAPTERS, type DiagramId } from '../data/biologyData';
import { matchesSearchQuery } from '../utils/studyGuideLogic';
import { FormattedText } from './FormattedText';
import { ScientificDiagram } from './ScientificDiagrams';

interface DiagramAtlasViewProps {
  searchQuery: string;
  selectedChapterId: string | null;
  onJumpToSection: (chapterId: string, sectionId: string) => void;
}

export const DiagramAtlasView: React.FC<DiagramAtlasViewProps> = ({
  searchQuery,
  selectedChapterId,
  onJumpToSection,
}) => {
  const chaptersWithDiagrams = STUDY_CHAPTERS.filter(
    (ch) => !selectedChapterId || ch.id === selectedChapterId
  )
    .map((ch) => ({
      ...ch,
      sections: ch.sections.filter(
        (sec) => Boolean(sec.diagramId) && matchesSearchQuery(sec, searchQuery)
      ),
    }))
    .filter((ch) => ch.sections.length > 0);

  const totalDiagrams = chaptersWithDiagrams.reduce((sum, ch) => sum + ch.sections.length, 0);

  return (
    <div>
      <div className="pb-5 mb-6 border-b border-[#E6E2D8]">
        <div className="text-xs text-[#71717A] mb-1">
          시각 개념 도감 · <span className="font-en tabular-nums">6</span>개 단원 핵심 그림{' '}
          <span className="font-en tabular-nums">{totalDiagrams}</span>종
        </div>
        <h2 className="text-2xl font-bold text-[#18181B] tracking-tight">
          그림으로 한눈에 이해하기
        </h2>
        <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
          복잡한 생리 과정과 해부 구조를 직관적인 도해로 먼저 익힐 수 있도록 전 단원 핵심 그림을 모았습니다.
          각 그림 우측의 &lsquo;상세 설명 보기&rsquo;를 누르면 해당 단원의 필기 정리 본문으로 바로 이동합니다.
        </p>
      </div>

      {chaptersWithDiagrams.length === 0 ? (
        <div className="py-12 text-center text-sm text-[#71717A]">
          검색어와 일치하는 그림 도해가 없습니다.
        </div>
      ) : (
        <div className="space-y-10">
          {chaptersWithDiagrams.map((chapter) => (
            <section key={chapter.id} className="space-y-6">
              <div className="pb-2.5 border-b-2 border-[#1B3B6F] flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-bold text-[#18181B]">
                  <span className="font-en tabular-nums text-[#1B3B6F] mr-1.5">
                    {chapter.number}.
                  </span>
                  {chapter.title}
                </h3>
                <span className="text-xs text-[#71717A] font-en tabular-nums whitespace-nowrap shrink-0">
                  {chapter.sections.length} diagrams · {chapter.pageRange}
                </span>
              </div>

              <div className="space-y-7">
                {chapter.sections.map((section) => (
                  <article
                    key={section.id}
                    className="pb-6 border-b border-[#E6E2D8] last:border-b-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#71717A]">
                        <span className="font-en tabular-nums">{section.pages}</span>
                        {section.priority === 'core' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#B91C1C]">★ 핵심 출제</span>
                          </>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onJumpToSection(chapter.id, section.id)}
                        className="no-print inline-flex items-center gap-1 text-xs font-semibold text-[#1B3B6F] hover:underline underline-offset-2 whitespace-nowrap shrink-0"
                      >
                        <span>상세 설명 보기</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <h4 className="text-base font-bold text-[#18181B]">
                      <FormattedText text={section.title} />
                    </h4>
                    <p className="mt-1.5 text-sm text-[#52525B] leading-relaxed">
                      <FormattedText text={section.summary} />
                    </p>

                    <ScientificDiagram id={section.diagramId as DiagramId} />
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
