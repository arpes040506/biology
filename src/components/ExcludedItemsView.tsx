import React from 'react';
import { EXCLUDED_ITEMS } from '../data/biologyData';
import { FormattedText } from './FormattedText';

export const ExcludedItemsView: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="pb-5 border-b border-[#E6E2D8]">
        <div className="text-xs text-[#71717A] mb-1">
          강의자료 필기 검수 결과 · 총 <span className="font-en tabular-nums">{EXCLUDED_ITEMS.length}</span>건 제외 반영
        </div>
        <h2 className="text-2xl font-bold text-[#18181B] tracking-tight">
          시험 제외 표시 항목 확인
        </h2>
        <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
          원본 <span className="font-en tabular-nums">75</span>페이지 강의 PDF에서 &ldquo;표 시험 X&rdquo; 또는 빨간 사선(지움 표시)이 확인된 항목들입니다. 불필요한 암기를 줄이기 위해 본문 정리본과 PDF 출력에서 자동으로 제외했습니다.
        </p>
      </div>

      <div className="divide-y divide-[#E6E2D8] border-y border-[#E6E2D8]">
        {EXCLUDED_ITEMS.map((item) => (
          <article key={item.id} className="py-6">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#71717A] mb-1.5">
              <span>{item.chapterLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-en tabular-nums font-semibold text-[#52525B]">{item.page}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#71717A]">제외 사유: {item.markType}</span>
            </div>
            <h3 className="text-lg font-bold text-[#52525B] line-through decoration-[#A1A1AA]">
              <FormattedText text={item.title} />
            </h3>
            <p className="mt-2 text-sm text-[#27272A] leading-relaxed">
              <FormattedText text={item.reason} />
            </p>
            <div className="mt-3 px-3.5 py-2.5 bg-[#F7F6F2] border border-[#E6E2D8] rounded text-[13.5px] text-[#3F3F46] leading-relaxed">
              <strong className="font-semibold text-[#18181B]">학습 참고: </strong>
              <FormattedText text={item.referenceNote} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
