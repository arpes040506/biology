import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import type { StudySection } from '../data/biologyData';
import { FormattedText } from './FormattedText';
import { ScientificDiagram } from './ScientificDiagrams';

interface StudySectionCardProps {
  section: StudySection;
  indexLabel: string;
  isCompleted: boolean;
  onToggleComplete: (id: string) => void;
  maskKeywords: boolean;
}

export const StudySectionCard: React.FC<StudySectionCardProps> = ({
  section,
  indexLabel,
  isCompleted,
  onToggleComplete,
  maskKeywords,
}) => {
  const isCore = section.priority === 'core';

  return (
    <article
      id={section.id}
      className="py-7 border-b border-[#E6E2D8] last:border-b-0 print-avoid-break"
    >
      {/* Section Header & Quiet Unboxed Metadata */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#71717A] mb-1.5">
            <span className="font-en tabular-nums font-semibold text-[#52525B]">
              {indexLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-en tabular-nums">{section.pages}</span>
            {isCore && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#B91C1C]">★ 핵심 출제</span>
              </>
            )}
            {section.priorityReason && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#52525B]">
                  <FormattedText text={section.priorityReason} />
                </span>
              </>
            )}
          </div>

          <h3 className="text-lg font-bold text-[#18181B] leading-snug tracking-tight">
            <FormattedText text={section.title} />
          </h3>
        </div>

        <button
          type="button"
          onClick={() => onToggleComplete(section.id)}
          aria-label={
            isCompleted
              ? `${section.title} 학습 완료 해제`
              : `${section.title} 학습 완료 표시`
          }
          aria-pressed={isCompleted}
          className={`no-print shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F] ${
            isCompleted
              ? 'bg-[#1B3B6F] border-[#1B3B6F] text-white'
              : 'bg-white border-[#D6D3CD] text-[#52525B] hover:border-[#1B3B6F] hover:text-[#1B3B6F]'
          }`}
        >
          <Check className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isCompleted ? '학습 완료' : '완료 체크'}</span>
        </button>
      </div>

      {/* One-sentence Core Summary */}
      <p className="mt-3 text-[15px] leading-relaxed text-[#27272A]">
        <FormattedText
          text={section.summary}
          maskKeywords={maskKeywords}
          keywords={section.keywords}
        />
      </p>

      {/* Visual-First Explanatory Diagram (Right Below Summary for Immediate Intuition) */}
      {section.diagramId && <ScientificDiagram id={section.diagramId} />}

      {/* Step-by-Step Pathway Flow */}
      {section.flowSteps && section.flowSteps.length > 0 && (
        <div className="mt-4 p-4 bg-[#F7F6F2] border border-[#E6E2D8] rounded-md">
          <div className="text-xs font-semibold text-[#1B3B6F] mb-2.5">
            단계별 전달 및 작용 순서
          </div>
          <ol className="flex flex-wrap items-center gap-y-2 gap-x-1.5 text-[13.5px] leading-snug text-[#18181B]">
            {section.flowSteps.map((step, idx) => (
              <li key={idx} className="inline-flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1.5 bg-white border border-[#E6E2D8] px-2.5 py-1 rounded">
                  <span className="font-en tabular-nums text-[11px] font-bold text-[#1B3B6F]">
                    {idx + 1}
                  </span>
                  <FormattedText
                    text={step}
                    maskKeywords={maskKeywords}
                    keywords={section.keywords}
                  />
                </span>
                {idx < section.flowSteps!.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-[#71717A] shrink-0" aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Detailed Concept Bullets */}
      {section.bullets && section.bullets.length > 0 && (
        <ul className="mt-4 space-y-2 text-[14.5px] leading-relaxed text-[#27272A]">
          {section.bullets.map((bullet, idx) => {
            const colonIdx = bullet.indexOf(':');
            const hasTermLead = colonIdx > 0 && colonIdx < 28;
            return (
              <li key={idx} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1B3B6F] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  {hasTermLead ? (
                    <>
                      <strong className="font-semibold text-[#18181B]">
                        <FormattedText
                          text={bullet.slice(0, colonIdx)}
                          maskKeywords={maskKeywords}
                          keywords={section.keywords}
                        />
                      </strong>
                      <span className="text-[#52525B]">: </span>
                      <FormattedText
                        text={bullet.slice(colonIdx + 1).trim()}
                        maskKeywords={maskKeywords}
                        keywords={section.keywords}
                      />
                    </>
                  ) : (
                    <FormattedText
                      text={bullet}
                      maskKeywords={maskKeywords}
                      keywords={section.keywords}
                    />
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* Structured Reference Table */}
      {section.table && (
        <div className="mt-5 overflow-x-auto">
          {section.table.caption && (
            <div className="text-xs font-semibold text-[#52525B] mb-2">
              <FormattedText text={section.table.caption} />
            </div>
          )}
          <table className="w-full border-collapse border border-[#D6D3CD] text-[13.5px] leading-relaxed">
            <thead>
              <tr className="bg-[#F3F1EC] text-[#18181B]">
                {section.table.headers.map((header, hIdx) => (
                  <th
                    key={hIdx}
                    scope="col"
                    className="border border-[#D6D3CD] px-3 py-2 text-left font-semibold whitespace-nowrap"
                  >
                    <FormattedText text={header} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className="odd:bg-white even:bg-[#FAF9F6]">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`border border-[#E6E2D8] px-3 py-2 align-top ${
                        cIdx === 0 ? 'font-semibold text-[#18181B] w-[24%]' : 'text-[#27272A]'
                      }`}
                    >
                      <FormattedText
                        text={cell}
                        maskKeywords={maskKeywords}
                        keywords={section.keywords}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Professor's Handwritten Notes Callout (Hairline Border, Subtle Paper Surface — No Thick Left Bar) */}
      {section.handwrittenNotes && section.handwrittenNotes.length > 0 && (
        <aside className="mt-4 px-4 py-3 bg-[#FDF7F5] border border-[#EBCAC3] rounded-md">
          <div className="text-xs font-bold text-[#B91C1C] mb-1">
            강의 필기 · 출제 포인트
          </div>
          <ul className="space-y-1 text-[13.5px] leading-relaxed text-[#451A1A]">
            {section.handwrittenNotes.map((note, nIdx) => (
              <li key={nIdx}>
                <FormattedText
                  text={note}
                  maskKeywords={maskKeywords}
                  keywords={section.keywords}
                />
              </li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  );
};
