import React from 'react';
import { COMPARISON_TABLES } from '../data/biologyData';
import { FormattedText } from './FormattedText';

interface ComparisonTablesViewProps {
  searchQuery: string;
}

export const ComparisonTablesView: React.FC<ComparisonTablesViewProps> = ({ searchQuery }) => {
  const normalized = searchQuery.trim().toLowerCase();

  const filtered = COMPARISON_TABLES.filter((item) => {
    if (!normalized) return true;
    const text = [
      item.chapterLabel,
      item.pages,
      item.title,
      item.priorityNote,
      ...item.headers,
      ...item.rows.flat(),
    ]
      .join(' ')
      .toLowerCase();
    return text.includes(normalized);
  });

  if (filtered.length === 0) {
    return (
      <div className="py-16 text-center text-sm text-[#52525B]">
        검색어에 해당하는 비교 암기표가 없습니다. 다른 키워드로 검색해 보세요.
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="pb-5 border-b border-[#E6E2D8]">
        <div className="text-xs text-[#71717A] mb-1">
          전 단원 고빈출 비교 정리 · 총 <span className="font-en tabular-nums">{filtered.length}</span>개 표
        </div>
        <h2 className="text-2xl font-bold text-[#18181B] tracking-tight">
          시험 직전 비교 암기표 모음
        </h2>
        <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
          강의자료에서 별표(<span className="text-[#B91C1C] font-semibold">★</span>), &ldquo;외우기&rdquo;, &ldquo;차이점&rdquo;으로 체크된 대조 개념만 한눈에 비교할 수 있도록 모았습니다.
        </p>
      </div>

      {filtered.map((item, idx) => (
        <section
          key={item.id}
          className="pb-8 border-b border-[#E6E2D8] last:border-b-0 print-avoid-break"
        >
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#71717A] mb-1.5">
            <span className="font-en tabular-nums font-semibold text-[#1B3B6F]">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.chapterLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-en tabular-nums">{item.pages}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#B91C1C]">{item.priorityNote}</span>
          </div>

          <h3 className="text-lg font-bold text-[#18181B] mb-3">
            <FormattedText text={item.title} />
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-[#D6D3CD] text-[13.5px] leading-relaxed">
              <thead>
                <tr className="bg-[#F3F1EC] text-[#18181B]">
                  {item.headers.map((header, hIdx) => (
                    <th
                      key={hIdx}
                      scope="col"
                      className="border border-[#D6D3CD] px-3 py-2 text-left font-semibold"
                    >
                      <FormattedText text={header} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {item.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="odd:bg-white even:bg-[#FAF9F6]">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`border border-[#E6E2D8] px-3 py-2 align-top ${
                          cIdx === 0 ? 'font-semibold text-[#18181B] w-[22%]' : 'text-[#27272A]'
                        }`}
                      >
                        <FormattedText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
};
