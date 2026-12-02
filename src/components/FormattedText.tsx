import React, { useState } from 'react';
import { splitEnglishRuns } from '../utils/studyGuideLogic';

interface FormattedTextProps {
  text: string;
  maskKeywords?: boolean;
  keywords?: string[];
  className?: string;
}

interface TextSegment {
  text: string;
  masked: boolean;
  id: string;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function splitByKeywords(text: string, keywords: string[]): TextSegment[] {
  const validKeywords = keywords
    .map((k) => k.trim())
    .filter((k) => k.length >= 2)
    .sort((a, b) => b.length - a.length);

  if (validKeywords.length === 0) {
    return [{ text, masked: false, id: '0' }];
  }

  const regex = new RegExp(`(${validKeywords.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(regex);
  const segments: TextSegment[] = [];

  parts.forEach((part, idx) => {
    if (!part) return;
    const isMatch = validKeywords.some((k) => k.toLowerCase() === part.toLowerCase());
    segments.push({
      text: part,
      masked: isMatch,
      id: `${idx}-${part}`,
    });
  });

  return segments;
}

function renderBilingualRuns(text: string, keyPrefix: string) {
  const runs = splitEnglishRuns(text);
  return runs.map((run, idx) =>
    run.isEnglish ? (
      <span key={`${keyPrefix}-${idx}`} className="font-en">
        {run.text}
      </span>
    ) : (
      <React.Fragment key={`${keyPrefix}-${idx}`}>{run.text}</React.Fragment>
    )
  );
}

export const FormattedText: React.FC<FormattedTextProps> = ({
  text,
  maskKeywords = false,
  keywords = [],
  className,
}) => {
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  if (!maskKeywords || keywords.length === 0) {
    return <span className={className}>{renderBilingualRuns(text, 'plain')}</span>;
  }

  const segments = splitByKeywords(text, keywords);

  return (
    <span className={className}>
      {segments.map((seg) => {
        if (!seg.masked) {
          return (
            <React.Fragment key={seg.id}>
              {renderBilingualRuns(seg.text, seg.id)}
            </React.Fragment>
          );
        }

        const isRevealed = revealedIds.has(seg.id);
        return (
          <button
            key={seg.id}
            type="button"
            onClick={() => toggleReveal(seg.id)}
            aria-label={isRevealed ? `키워드 다시 가리기: ${seg.text}` : '가려진 핵심 키워드 확인하기'}
            aria-pressed={isRevealed}
            className={`inline-flex items-baseline mx-0.5 px-1.5 py-0 rounded border text-[0.94em] font-semibold transition-colors align-baseline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1B3B6F] ${
              isRevealed
                ? 'bg-[#EEF2F7] border-[#1B3B6F]/30 text-[#1B3B6F]'
                : 'bg-[#18181B] border-[#18181B] text-transparent hover:bg-[#3F3F46] select-none'
            }`}
            title={isRevealed ? '클릭하여 다시 가리기' : '클릭하여 정답 확인'}
          >
            <span className={isRevealed ? '' : 'opacity-0'}>
              {renderBilingualRuns(seg.text, `kw-${seg.id}`)}
            </span>
          </button>
        );
      })}
    </span>
  );
};
