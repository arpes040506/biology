import React, { useState } from 'react';
import { Download, Printer, X, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  exportStudyGuidePdf,
  type PdfExportProgress,
  type PdfExportScope,
} from '../utils/pdfExporter';

interface PdfExportModalProps {
  isOpen: boolean;
  initialScope: PdfExportScope;
  onClose: () => void;
}

const SCOPE_OPTIONS: Array<{
  id: PdfExportScope;
  title: string;
  description: string;
}> = [
  {
    id: 'all',
    title: '전체 시험 범위 정리본 (추천)',
    description: '6개 단원 전체 요약 + 해설 그림 21종 + 필기 포인트 (제외 3개 항목 자동 분리)',
  },
  {
    id: 'core',
    title: '★ 핵심·필기 집중 요약본만',
    description: '별표(★), "외우기", 큰 동그라미 최우선 출제 섹션과 핵심 그림 압축 수록',
  },
  {
    id: 'diagrams',
    title: '그림으로 이해하는 시각 도감 (21종)',
    description: '전 단원 핵심 해부도·작용 원리 그림 21종과 한눈에 이해 요약만 모아 출력',
  },
  {
    id: 'comparisons',
    title: '전 단원 비교 암기표 모음',
    description: '시험 직전 훑어보기 좋은 대조·비교 표 10종 모음',
  },
];

export const PdfExportModal: React.FC<PdfExportModalProps> = ({
  isOpen,
  initialScope,
  onClose,
}) => {
  const [scope, setScope] = useState<PdfExportScope>(initialScope);
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState<PdfExportProgress | null>(null);
  const [doneFile, setDoneFile] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setScope(initialScope);
      setDoneFile(null);
      setErrorMsg(null);
      setProgress(null);
    }
  }, [isOpen, initialScope]);

  if (!isOpen) return null;

  const handleDownloadPdf = async () => {
    setIsExporting(true);
    setDoneFile(null);
    setErrorMsg(null);

    try {
      const filename = await exportStudyGuidePdf(scope, (p) => setProgress(p));
      setDoneFile(filename);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'PDF 생성 중 오류가 발생했습니다.';
      setErrorMsg(message);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrintVectorPdf = () => {
    onClose();
    setTimeout(() => {
      window.print();
    }, 120);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
    >
      <div className="w-full max-w-lg bg-white border border-[#D6D3CD] rounded-lg shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E6E2D8]">
          <div>
            <h2 id="pdf-modal-title" className="text-base font-bold text-[#18181B]">
              정리본 PDF 다운로드
            </h2>
            <p className="text-xs text-[#71717A] mt-0.5">
              <span className="font-en">A4</span> 세로 판형 · 한글 <span className="font-en">Noto Sans KR</span> · 영문 <span className="font-en">Arial</span> 적용
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isExporting}
            aria-label="PDF 다운로드 창 닫기"
            className="p-2 text-[#52525B] hover:text-[#18181B] rounded focus-visible:outline-2 focus-visible:outline-[#1B3B6F] disabled:opacity-40"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          <fieldset className="space-y-2.5">
            <legend className="text-xs font-semibold text-[#52525B] mb-2">
              출력할 정리본 범위를 선택하세요
            </legend>
            {SCOPE_OPTIONS.map((opt) => {
              const checked = scope === opt.id;
              return (
                <label
                  key={opt.id}
                  className={`flex items-start gap-3 p-3.5 rounded-md border cursor-pointer transition-colors ${
                    checked
                      ? 'border-[#1B3B6F] bg-[#F5F8FC]'
                      : 'border-[#E6E2D8] bg-white hover:border-[#A1A1AA]'
                  }`}
                >
                  <input
                    type="radio"
                    name="pdf-scope"
                    value={opt.id}
                    checked={checked}
                    disabled={isExporting}
                    onChange={() => setScope(opt.id)}
                    className="mt-1 accent-[#1B3B6F]"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#18181B]">
                      {opt.title}
                    </div>
                    <div className="text-xs text-[#52525B] mt-0.5 leading-relaxed">
                      {opt.description}
                    </div>
                  </div>
                </label>
              );
            })}
          </fieldset>

          {/* Progress / Status */}
          {isExporting && progress && (
            <div
              className="p-3.5 bg-[#FAF9F6] border border-[#E6E2D8] rounded text-xs text-[#27272A]"
              aria-live="polite"
            >
              <div className="flex items-center justify-between font-semibold mb-1.5">
                <span>
                  {progress.phase === 'preparing' && 'A4 페이지 레이아웃 구성 중...'}
                  {progress.phase === 'rendering' && 'PDF 페이지 생성 중...'}
                  {progress.phase === 'saving' && 'PDF 파일 저장 중...'}
                </span>
                <span className="font-en tabular-nums text-[#1B3B6F]">
                  {progress.current} / {progress.total}
                </span>
              </div>
              <div className="w-full h-1.5 bg-[#E6E2D8] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1B3B6F] transition-all duration-150"
                  style={{
                    width: `${Math.max(
                      8,
                      Math.round((progress.current / Math.max(1, progress.total)) * 100)
                    )}%`,
                  }}
                />
              </div>
            </div>
          )}

          {doneFile && !isExporting && (
            <div
              className="flex items-start gap-2.5 p-3.5 bg-[#F0FDF4] border border-[#BBF7D0] rounded text-xs text-[#14532D]"
              role="status"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="font-semibold">PDF 다운로드가 완료되었습니다.</div>
                <div className="mt-0.5 text-[#166534] break-all">{doneFile}</div>
              </div>
            </div>
          )}

          {errorMsg && !isExporting && (
            <div
              className="flex items-start gap-2.5 p-3.5 bg-[#FEF2F2] border border-[#FECACA] rounded text-xs text-[#991B1B]"
              role="alert"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="font-semibold">PDF 파일 생성에 실패했습니다.</div>
                <div className="mt-0.5">{errorMsg}</div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 bg-[#FAF9F6] border-t border-[#E6E2D8]">
          <button
            type="button"
            onClick={handlePrintVectorPdf}
            disabled={isExporting}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#27272A] bg-white border border-[#D6D3CD] rounded hover:border-[#18181B] transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>브라우저 인쇄 / 벡터 PDF</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isExporting}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#1B3B6F] rounded hover:bg-[#142D56] transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isExporting ? 'PDF 생성 중...' : 'PDF 파일 다운로드'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
