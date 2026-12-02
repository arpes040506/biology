import React from 'react';
import type { DiagramId } from '../data/biologyData';
import {
  SENSORY_ENDOCRINE_META,
  renderSensoryEndocrineSvg,
  type DiagramMeta,
} from './diagrams/SensoryEndocrineDiagrams';
import {
  MUSCULO_CIRCULATORY_META,
  renderMusculoCirculatorySvg,
} from './diagrams/MusculoCirculatoryDiagrams';
import {
  RESPIRATORY_DIGESTION_META,
  renderRespiratoryDigestionSvg,
} from './diagrams/RespiratoryDigestionDiagrams';

export const ALL_DIAGRAM_META: Record<DiagramId, DiagramMeta> = {
  ...(SENSORY_ENDOCRINE_META as Record<DiagramId, DiagramMeta>),
  ...(MUSCULO_CIRCULATORY_META as Record<DiagramId, DiagramMeta>),
  ...(RESPIRATORY_DIGESTION_META as Record<DiagramId, DiagramMeta>),
};

interface ScientificDiagramProps {
  id: DiagramId;
  forPdf?: boolean;
}

export const ScientificDiagram: React.FC<ScientificDiagramProps> = ({ id, forPdf = false }) => {
  const meta = ALL_DIAGRAM_META[id];
  if (!meta) return null;

  const svgNode =
    renderSensoryEndocrineSvg(id) ??
    renderMusculoCirculatorySvg(id) ??
    renderRespiratoryDigestionSvg(id);

  if (!svgNode) return null;

  if (forPdf) {
    return (
      <div
        style={{
          border: '1px solid #D6D3CD',
          background: '#FAF9F6',
          borderRadius: '5px',
          padding: '9px 11px',
          margin: '6px 0 10px 0',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: '8px',
            marginBottom: '6px',
          }}
        >
          <span
            style={{
              flex: 1,
              minWidth: 0,
              fontSize: '10.2px',
              fontWeight: 700,
              color: '#18181B',
              lineHeight: 1.4,
            }}
          >
            {meta.title}
          </span>
          <span
            style={{
              fontSize: '9.5px',
              color: '#71717A',
              fontFamily: 'Arial, sans-serif',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {meta.page}
          </span>
        </div>
        <div style={{ background: '#FFFFFF', borderRadius: '4px', padding: '4px' }}>
          {svgNode}
        </div>
        <div
          style={{
            marginTop: '6px',
            fontSize: '9.8px',
            color: '#3F3F46',
            lineHeight: 1.55,
          }}
        >
          <strong style={{ color: '#1B3B6F' }}>그림 핵심:</strong> {meta.takeaway}
        </div>
      </div>
    );
  }

  return (
    <figure className="my-4 border border-[#E6E2D8] bg-[#FAF9F6] p-4 rounded-md print-avoid-break">
      <div className="flex items-baseline justify-between gap-4 mb-3">
        <figcaption className="text-xs font-bold text-[#18181B] leading-snug">
          {meta.title}
        </figcaption>
        <span className="text-xs text-[#71717A] font-en tabular-nums whitespace-nowrap shrink-0">
          {meta.page}
        </span>
      </div>
      <div className="bg-white border border-[#EFECE6] rounded p-2.5 overflow-x-auto">
        {svgNode}
      </div>
      <p className="mt-2.5 text-xs text-[#3F3F46] leading-relaxed">
        <span className="font-bold text-[#1B3B6F] mr-1.5">그림 핵심 이해</span>
        {meta.takeaway}
      </p>
    </figure>
  );
};
