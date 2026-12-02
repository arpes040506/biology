import React from 'react';
import type { DiagramId } from '../../data/biologyData';

const SVG_FONT = 'Arial, "Noto Sans KR", sans-serif';

export interface DiagramMeta {
  title: string;
  page: string;
  takeaway: string;
  ariaLabel: string;
}

export const SENSORY_ENDOCRINE_META: Partial<Record<DiagramId, DiagramMeta>> = {
  'receptor-potential': {
    title: '그림 17.2 핵심 도식 — 수용기전위 · 역치전위 · 활동전위 발생 원리',
    page: 'p. 2',
    takeaway: '자극이 역치전위(점선)를 넘어야만 활동전위가 생겨 뇌(중추신경계)가 감지합니다.',
    ariaLabel: '수용기전위가 역치전위를 초과할 때만 활동전위가 생성되는 그래프',
  },
  'chemical-senses': {
    title: '후각 · 미각 전달 경로와 시험 함정 (매운맛 · 고소한맛)',
    page: 'p. 5 – 6',
    takeaway: '미각은 짠·단·신·쓴·감칠맛 5가지만 해당하며, 매운맛은 통각, 고소한맛은 촉각입니다.',
    ariaLabel: '후각 경로와 5대 기본 미각, 매운맛은 통각이고 고소한맛은 촉각임을 보여주는 그림',
  },
  'eye-anatomy': {
    title: '★ 눈의 단면 구조와 빛의 통과 경로 (황반 · 맹점)',
    page: 'p. 7',
    takeaway: '빛은 각막→동공→수정체→유리체액→망막 순으로 통과하며, 시신경이 나가는 맹점에는 광수용기가 없습니다.',
    ariaLabel: '척추동물 눈의 단면 해부도와 빛의 이동 경로, 황반과 맹점 위치 그림',
  },
  'retina-cells': {
    title: '★ 망막 광수용기 비교 (막대세포 vs 원뿔세포) & 시각 신호 전달',
    page: 'p. 8',
    takeaway: '가장자리 막대세포(밤·흑백)와 중앙 원뿔세포(낮·색깔)에서 받은 신호는 양극세포→신경절세포→뇌로 갑니다.',
    ariaLabel: '막대세포와 원뿔세포의 위치와 기능 비교 및 망막 신호 전달 경로 도식',
  },
  'ear-hearing': {
    title: '청각 전달 경로: 고막 → 3개 귓속뼈 → 난원창 → 달팽이관 털세포',
    page: 'p. 9 – 10',
    takeaway: '음파 진동은 망치·모루·등자뼈를 거쳐 난원창을 밀고, 달팽이관 기저막 위 털세포 섬모를 구부립니다.',
    ariaLabel: '외이에서 고막, 중이 3개 귓속뼈, 난원창, 달팽이관 털세포로 이어지는 청각 전달 경로 그림',
  },
  'vestibular-balance': {
    title: '★ 평형감각 기관: 내이 전정기관 (2개 주머니 + 3개 반고리관)',
    page: 'p. 11',
    takeaway: '2개의 주머니는 직선 운동과 중력을, 액체로 찬 3개의 반고리관은 몸의 회전과 기울어짐을 감지합니다.',
    ariaLabel: '전정기관의 2개 주머니와 3개 반고리관 역할을 구분한 그림',
  },
  'hormone-mechanism': {
    title: '수용성 호르몬 vs 지용성 호르몬의 표적세포 작용 비교',
    page: 'p. 14',
    takeaway: '수용성은 세포막 통과 못해 겉 수용체+2차전령을 쓰고, 지용성은 막을 뚫고 들어가 핵의 유전자를 직접 켭니다.',
    ariaLabel: '수용성 호르몬과 지용성 호르몬이 표적세포에 작용하는 방식 비교 도식',
  },
  'pituitary-axis': {
    title: '★ 시상하부 – 뇌하수체 전엽(6종) · 후엽(2종) 호르몬 지도',
    page: 'p. 15 – 17',
    takeaway: '후엽은 시상하부에서 만든 ADH·옥시토신을 저장·분비하고, 전엽은 6가지 호르몬을 직접 생성·분비합니다.',
    ariaLabel: '시상하부와 뇌하수체 전엽 및 후엽에서 분비되는 호르몬과 표적기관 연결 지도',
  },
  'adrenal-stress': {
    title: '★ 부신 단면도 — 안쪽 수질(단기 스트레스) vs 바깥쪽 피질(장기 스트레스)',
    page: 'p. 20',
    takeaway: '안쪽 수질은 교감신경으로 즉각 에피네프린을, 바깥쪽 피질은 ACTH 자극으로 장기 코르티코이드를 분비합니다.',
    ariaLabel: '콩팥 위 부신의 수질과 피질 단면 및 단기·장기 스트레스 반응 비교 그림',
  },
  'blood-glucose': {
    title: '★ 이자 혈당 조절 시소 & 제1형 vs 제2형 당뇨병 원인 비교',
    page: 'p. 21',
    takeaway: '인슐린은 혈당을 낮추고 글루카곤은 높입니다. 1형은 인슐린 부족(열쇠 없음), 2형은 수용체 고장(자물쇠 불량)입니다.',
    ariaLabel: '인슐린과 글루카곤의 혈당 조절 과정과 제1형, 제2형 당뇨병 원인 비교 도해',
  },
};

export const renderSensoryEndocrineSvg = (id: DiagramId): React.ReactNode => {
  switch (id) {
    case 'receptor-potential':
      return (
        <svg viewBox="0 0 660 225" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={SENSORY_ENDOCRINE_META[id]?.ariaLabel}>
          {/* Axes */}
          <line x1="66" y1="22" x2="66" y2="178" stroke="#18181B" strokeWidth="1.6" />
          <line x1="66" y1="178" x2="625" y2="178" stroke="#18181B" strokeWidth="1.6" />
          {/* Sub-threshold shading */}
          <rect x="67" y="128" width="550" height="49" fill="#F4F4F5" opacity="0.55" />
          {/* Threshold dashed line */}
          <line x1="66" y1="128" x2="618" y2="128" stroke="#1B3B6F" strokeWidth="1.5" strokeDasharray="6 4" />
          {/* Weak receptor potentials */}
          <path d="M 96 164 Q 146 158, 178 148 Q 204 140, 238 164 L 270 164" fill="none" stroke="#65A30D" strokeWidth="2.2" />
          <path d="M 96 164 Q 152 152, 184 136 Q 212 130, 246 164" fill="none" stroke="#4D7C0F" strokeWidth="2.2" />
          {/* Action potential spike */}
          <path d="M 96 164 Q 210 162, 260 128 C 276 92, 286 30, 302 30 C 318 30, 330 144, 352 168 C 374 180, 405 164, 480 164" fill="none" stroke="#B91C1C" strokeWidth="2.8" />
          {/* Peak marker */}
          <circle cx="302" cy="30" r="4" fill="#B91C1C" />
          {/* Threshold highlight badge */}
          <rect x="466" y="108" width="132" height="28" rx="14" fill="#EEF2F7" stroke="#1B3B6F" strokeWidth="1.5" />
          <text x="532" y="126" fontSize="12" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            역치전위 ★ (기준선)
          </text>
          {/* Labels */}
          <text x="22" y="102" fontSize="11.5" fill="#3F3F46" transform="rotate(-90 22 102)" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            막전위 (mV)
          </text>
          <text x="345" y="204" fontSize="11.5" fill="#3F3F46" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            시간 (msec) — 자극 강도가 세질수록 수용기전위 상승
          </text>
          <text x="320" y="42" fontSize="12.5" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>
            활동전위 발생! (역치 초과 → 뇌 감지 O)
          </text>
          <text x="80" y="114" fontSize="11" fontWeight="600" fill="#4D7C0F" style={{ fontFamily: SVG_FONT }}>
            약한 자극 (역치 미만 → 뇌 감지 X)
          </text>
          <text x="80" y="156" fontSize="10.5" fill="#52525B" style={{ fontFamily: SVG_FONT }}>
            수용기전위
          </text>
        </svg>
      );

    case 'chemical-senses':
      return (
        <svg viewBox="0 0 660 220" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={SENSORY_ENDOCRINE_META[id]?.ariaLabel}>
          {/* Left Panel: Olfaction */}
          <rect x="10" y="10" width="305" height="200" rx="6" fill="#FFFFFF" stroke="#D6D3CD" strokeWidth="1.2" />
          <text x="26" y="34" fontSize="13" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>
            1. 후각 (비강 위쪽 상피)
          </text>
          {/* Flow boxes */}
          <rect x="26" y="48" width="272" height="32" rx="4" fill="#EEF2F7" stroke="#94A3B8" strokeWidth="1" />
          <text x="162" y="68" fontSize="11.5" fontWeight="600" fill="#18181B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            냄새 분자 + 수용체 단백질 결합
          </text>
          <path d="M 162 82 L 162 98" stroke="#1B3B6F" strokeWidth="1.8" />
          <polygon points="157,96 167,96 162,103" fill="#1B3B6F" />

          <rect x="26" y="104" width="272" height="32" rx="4" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1" />
          <text x="162" y="124" fontSize="11.5" fontWeight="600" fill="#14532D" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            화학신호 → 수용기 전위 전환
          </text>
          <path d="M 162 138 L 162 154" stroke="#1B3B6F" strokeWidth="1.8" />
          <polygon points="157,152 167,152 162,159" fill="#1B3B6F" />

          <rect x="26" y="160" width="272" height="34" rx="4" fill="#1B3B6F" />
          <text x="162" y="181" fontSize="12" fontWeight="700" fill="#FFFFFF" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            후각망울 → 대뇌 후각피질
          </text>

          {/* Right Panel: Taste & Exam Traps */}
          <rect x="332" y="10" width="318" height="200" rx="6" fill="#FFFFFF" stroke="#D6D3CD" strokeWidth="1.2" />
          <text x="348" y="34" fontSize="13" fontWeight="700" fill="#0F766E" style={{ fontFamily: SVG_FONT }}>
            2. 미각 (혀 유두 속 미뢰) &amp; 함정
          </text>
          {/* 5 tastes row */}
          <text x="348" y="56" fontSize="11" fontWeight="700" fill="#27272A" style={{ fontFamily: SVG_FONT }}>
            5대 기본 미각 (화학수용기):
          </text>
          {['짠맛', '단맛', '신맛', '쓴맛', '감칠맛'].map((t, idx) => (
            <g key={t}>
              <rect x={348 + idx * 58} y="66" width="52" height="28" rx="4" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1" />
              <text x={374 + idx * 58} y="84" fontSize="11" fontWeight="700" fill="#0F766E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
                {t}
              </text>
            </g>
          ))}
          <text x="580" y="108" fontSize="10" fill="#71717A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            (umami)
          </text>

          {/* Exam Trap Box */}
          <rect x="348" y="120" width="286" height="76" rx="5" fill="#FDF7F5" stroke="#EBCAC3" strokeWidth="1.3" />
          <text x="362" y="140" fontSize="11.5" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>
            ★ 필기 출제 함정 (미각이 아님!)
          </text>
          <text x="362" y="162" fontSize="11.5" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            • 매운맛  ≠ 미각  →  <tspan fontWeight="700" fill="#B91C1C">통각 (통증수용기)</tspan>
          </text>
          <text x="362" y="182" fontSize="11.5" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            • 고소한맛 ≠ 미각 →  <tspan fontWeight="700" fill="#1B3B6F">촉각 (기계수용기)</tspan>
          </text>
        </svg>
      );

    case 'eye-anatomy':
      return (
        <svg viewBox="0 0 660 265" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={SENSORY_ENDOCRINE_META[id]?.ariaLabel}>
          {/* Light rays entering from left */}
          <line x1="22" y1="108" x2="178" y2="108" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
          <line x1="22" y1="138" x2="178" y2="138" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
          <line x1="22" y1="168" x2="178" y2="168" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
          <text x="58" y="94" fontSize="11.5" fontWeight="700" fill="#B45309" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            빛 입사 →
          </text>

          {/* Outer Eyeball (Sclera) */}
          <circle cx="315" cy="138" r="96" fill="#FFFFFF" stroke="#52525B" strokeWidth="5" />
          {/* Choroid middle layer */}
          <circle cx="315" cy="138" r="90" fill="none" stroke="#991B1B" strokeWidth="3" />
          {/* Inner Retina layer (open at front & blind spot) */}
          <path d="M 250 74 A 86 86 0 1 1 250 202" fill="none" stroke="#D97706" strokeWidth="4" />

          {/* Cornea bulge on left */}
          <path d="M 225 94 Q 186 138, 225 182" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" opacity="0.85" />
          {/* Iris (top & bottom) */}
          <rect x="223" y="96" width="10" height="28" rx="4" fill="#1B3B6F" />
          <rect x="223" y="152" width="10" height="28" rx="4" fill="#1B3B6F" />
          {/* Lens */}
          <ellipse cx="248" cy="138" rx="13" ry="32" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />

          {/* Refracted light rays converging on Fovea */}
          <line x1="248" y1="112" x2="401" y2="138" stroke="#F59E0B" strokeWidth="1.8" />
          <line x1="248" y1="138" x2="401" y2="138" stroke="#F59E0B" strokeWidth="1.8" />
          <line x1="248" y1="164" x2="401" y2="138" stroke="#F59E0B" strokeWidth="1.8" />

          {/* Fovea (황반) */}
          <circle cx="401" cy="138" r="6" fill="#D97706" />

          {/* Optic Nerve exiting at Blind Spot */}
          <path d="M 392 168 L 465 186 L 458 206 L 383 186 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="1.6" />
          {/* Blind spot highlight ring */}
          <circle cx="388" cy="177" r="10" fill="none" stroke="#B91C1C" strokeWidth="2.2" strokeDasharray="3 2" />

          {/* Center label: Vitreous humor */}
          <text x="322" y="128" fontSize="11" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            유리체액
          </text>
          <text x="322" y="146" fontSize="10" fill="#71717A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            (눈 내부 채움)
          </text>

          {/* Leader lines & labels (Left side) */}
          <line x1="204" y1="120" x2="145" y2="62" stroke="#0284C7" strokeWidth="1.2" />
          <text x="140" y="56" fontSize="11.5" fontWeight="700" fill="#0369A1" textAnchor="end" style={{ fontFamily: SVG_FONT }}>
            각막 (투명·초점 도움)
          </text>

          <line x1="228" y1="104" x2="145" y2="195" stroke="#1B3B6F" strokeWidth="1.2" />
          <text x="140" y="200" fontSize="11.5" fontWeight="700" fill="#1B3B6F" textAnchor="end" style={{ fontFamily: SVG_FONT }}>
            홍채 (동공 크기 조절)
          </text>

          <line x1="228" y1="138" x2="145" y2="224" stroke="#3F3F46" strokeWidth="1.2" />
          <text x="140" y="228" fontSize="11.5" fontWeight="600" fill="#27272A" textAnchor="end" style={{ fontFamily: SVG_FONT }}>
            동공 (빛 들어오는 구멍)
          </text>

          <line x1="248" y1="170" x2="248" y2="246" stroke="#0369A1" strokeWidth="1.2" />
          <text x="248" y="259" fontSize="11.5" fontWeight="700" fill="#0369A1" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            수정체 (초점 조절)
          </text>

          {/* Leader lines & labels (Top & Right side) */}
          <line x1="335" y1="43" x2="430" y2="32" stroke="#52525B" strokeWidth="1.2" />
          <text x="436" y="36" fontSize="11.5" fontWeight="700" fill="#27272A" style={{ fontFamily: SVG_FONT }}>
            공막 (가장 바깥 백색 보호층)
          </text>

          <line x1="365" y1="68" x2="430" y2="64" stroke="#991B1B" strokeWidth="1.2" />
          <text x="436" y="68" fontSize="11" fontWeight="600" fill="#991B1B" style={{ fontFamily: SVG_FONT }}>
            맥락막 (공막·망막 사이)
          </text>

          <line x1="392" y1="100" x2="436" y2="96" stroke="#D97706" strokeWidth="1.2" />
          <text x="442" y="100" fontSize="11.5" fontWeight="700" fill="#B45309" style={{ fontFamily: SVG_FONT }}>
            망막 (광수용기·로돕신 분포)
          </text>

          <line x1="407" y1="138" x2="442" y2="134" stroke="#D97706" strokeWidth="1.4" />
          <text x="448" y="138" fontSize="11.5" fontWeight="700" fill="#B45309" style={{ fontFamily: SVG_FONT }}>
            황반 (원뿔세포 밀집 · 선명한 시력)
          </text>

          <line x1="398" y1="177" x2="478" y2="170" stroke="#B91C1C" strokeWidth="1.5" />
          <rect x="478" y="154" width="174" height="36" rx="4" fill="#FDF7F5" stroke="#EBCAC3" strokeWidth="1.2" />
          <text x="486" y="170" fontSize="11.5" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>
            ★ 맹점 (광수용기 X)
          </text>
          <text x="486" y="184" fontSize="10.5" fill="#7F1D1D" style={{ fontFamily: SVG_FONT }}>
            시신경 출구 → 빛 감지 못함
          </text>

          <line x1="452" y1="204" x2="478" y2="222" stroke="#B45309" strokeWidth="1.2" />
          <text x="484" y="226" fontSize="11.5" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            시신경 (뇌로 신호 전달)
          </text>
        </svg>
      );

    case 'retina-cells':
      return (
        <svg viewBox="0 0 660 225" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={SENSORY_ENDOCRINE_META[id]?.ariaLabel}>
          {/* Left: Rod vs Cone visual comparison */}
          <rect x="10" y="10" width="320" height="205" rx="6" fill="#FFFFFF" stroke="#D6D3CD" strokeWidth="1.2" />
          <text x="26" y="33" fontSize="12.5" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            광수용기 2종 비교 (망막 위치 &amp; 역할)
          </text>

          {/* Rod cell drawing */}
          <rect x="26" y="48" width="136" height="152" rx="5" fill="#F4F4F5" stroke="#A1A1AA" strokeWidth="1" />
          {/* Rod shape */}
          <rect x="86" y="60" width="16" height="44" rx="4" fill="#3F3F46" />
          <circle cx="94" cy="112" r="7" fill="#52525B" />
          <text x="94" y="138" fontSize="12" fontWeight="700" fill="#18181B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            막대세포 (Rod)
          </text>
          <text x="94" y="156" fontSize="10.8" fill="#3F3F46" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            위치: 망막 가장자리
          </text>
          <text x="94" y="173" fontSize="10.8" fontWeight="700" fill="#18181B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            어두운 밤 · 흑백 시각
          </text>
          <text x="94" y="190" fontSize="10" fill="#71717A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            (빛에 매우 민감)
          </text>

          {/* Cone cell drawing */}
          <rect x="176" y="48" width="138" height="152" rx="5" fill="#FEFCE8" stroke="#FDE047" strokeWidth="1" />
          {/* 3 RGB cones */}
          <polygon points="222,62 213,102 231,102" fill="#DC2626" />
          <polygon points="245,62 236,102 254,102" fill="#16A34A" />
          <polygon points="268,62 259,102 277,102" fill="#2563EB" />
          <text x="245" y="138" fontSize="12" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            원뿔세포 (Cone)
          </text>
          <text x="245" y="156" fontSize="10.8" fill="#3F3F46" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            위치: 망막 중앙(황반)
          </text>
          <text x="245" y="173" fontSize="10.8" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            밝은 낮 · 색깔 감지
          </text>
          <text x="245" y="190" fontSize="10" fill="#71717A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            (예리한 중심 시력)
          </text>

          {/* Right: Signal Transmission Pathway */}
          <rect x="344" y="10" width="306" height="205" rx="6" fill="#FFFFFF" stroke="#D6D3CD" strokeWidth="1.2" />
          <text x="360" y="33" fontSize="12.5" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>
            시각 신호 전달 순서 (로돕신 → 대뇌)
          </text>

          {[
            { y: 48, text: '1. 광수용기 빛 흡수 → 로돕신 모양 변화', bg: '#FEF3C7', fg: '#92400E' },
            { y: 90, text: '2. 망막의 양극세포 자극', bg: '#EEF2F7', fg: '#1B3B6F' },
            { y: 132, text: '3. 신경절세포로 신호 전달 (축삭 = 시신경)', bg: '#EEF2F7', fg: '#1B3B6F' },
            { y: 174, text: '4. 시상 → 대뇌 1차 시각피질 (시각 인식)', bg: '#1B3B6F', fg: '#FFFFFF' },
          ].map((step, i) => (
            <g key={step.y}>
              <rect x="360" y={step.y} width="274" height="28" rx="4" fill={step.bg} />
              <text x="497" y={step.y + 18} fontSize="11.2" fontWeight="700" fill={step.fg} textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
                {step.text}
              </text>
              {i < 3 && (
                <path d={`M 497 ${step.y + 29} L 497 ${step.y + 40}`} stroke="#71717A" strokeWidth="1.6" />
              )}
            </g>
          ))}
        </svg>
      );

    case 'ear-hearing':
      return (
        <svg viewBox="0 0 660 205" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={SENSORY_ENDOCRINE_META[id]?.ariaLabel}>
          {/* 3 Zone Backgrounds */}
          <rect x="10" y="12" width="150" height="148" rx="6" fill="#FAF9F6" stroke="#D6D3CD" />
          <rect x="172" y="12" width="210" height="148" rx="6" fill="#EEF2F7" stroke="#94A3B8" />
          <rect x="394" y="12" width="256" height="148" rx="6" fill="#FDF7F5" stroke="#EBCAC3" />

          <text x="85" y="32" fontSize="12" fontWeight="700" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            외이 (음파 수집)
          </text>
          <text x="277" y="32" fontSize="12" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            중이 (3개 귓속뼈 증폭)
          </text>
          <text x="522" y="32" fontSize="12" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            내이 (달팽이관 · 털세포)
          </text>

          {/* Sound waves */}
          <path d="M 28 80 Q 36 94, 28 108 M 40 74 Q 52 94, 40 114 M 54 68 Q 68 94, 54 120" fill="none" stroke="#0284C7" strokeWidth="2" />
          <text x="45" y="140" fontSize="10.5" fill="#0369A1" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>음파 유입</text>

          {/* Ear canal to Eardrum */}
          <line x1="74" y1="82" x2="140" y2="82" stroke="#71717A" strokeWidth="2" />
          <line x1="74" y1="108" x2="140" y2="108" stroke="#71717A" strokeWidth="2" />
          {/* Eardrum */}
          <ellipse cx="145" cy="95" rx="6" ry="20" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <text x="136" y="140" fontSize="11" fontWeight="700" fill="#92400E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>고막</text>

          {/* 3 Ossicles */}
          <rect x="184" y="74" width="54" height="36" rx="4" fill="#FFFFFF" stroke="#1B3B6F" strokeWidth="1.4" />
          <text x="211" y="96" fontSize="11" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>망치뼈</text>
          <line x1="238" y1="92" x2="250" y2="92" stroke="#1B3B6F" strokeWidth="2" />

          <rect x="250" y="74" width="54" height="36" rx="4" fill="#FFFFFF" stroke="#1B3B6F" strokeWidth="1.4" />
          <text x="277" y="96" fontSize="11" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>모루뼈</text>
          <line x1="304" y1="92" x2="316" y2="92" stroke="#1B3B6F" strokeWidth="2" />

          <rect x="316" y="74" width="54" height="36" rx="4" fill="#FFFFFF" stroke="#1B3B6F" strokeWidth="1.4" />
          <text x="343" y="96" fontSize="11" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>등자뼈</text>

          <text x="277" y="140" fontSize="10.5" fontWeight="600" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            망치 → 모루 → 등자 (순서 암기!)
          </text>

          {/* Arrow to Oval Window */}
          <line x1="370" y1="92" x2="404" y2="92" stroke="#B91C1C" strokeWidth="2.2" />
          <polygon points="402,87 411,92 402,97" fill="#B91C1C" />

          {/* Oval Window & Cochlea spiral */}
          <ellipse cx="415" cy="92" rx="5" ry="16" fill="#FCA5A5" stroke="#B91C1C" strokeWidth="1.8" />
          <text x="422" y="126" fontSize="10.5" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>난원창</text>

          {/* Cochlea schematic */}
          <path d="M 442 100 C 442 64, 498 60, 498 92 C 498 114, 466 118, 466 98 C 466 86, 482 86, 482 96" fill="none" stroke="#B91C1C" strokeWidth="3.2" />
          <text x="472" y="134" fontSize="11" fontWeight="700" fill="#18181B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>달팽이관</text>

          {/* Hair cell callout */}
          <rect x="518" y="48" width="120" height="96" rx="5" fill="#FFFFFF" stroke="#EBCAC3" strokeWidth="1.2" />
          <text x="578" y="68" fontSize="11" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            기저막 위 털세포
          </text>
          <text x="578" y="88" fontSize="10.2" fill="#27272A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            액체 진동 → 덮개막과
          </text>
          <text x="578" y="104" fontSize="10.2" fill="#27272A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            마찰로 섬모 구부러짐
          </text>
          <text x="578" y="126" fontSize="10.5" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            → 청신경 활동전위!
          </text>

          {/* Bottom summary strip cleanly below boxes */}
          <rect x="10" y="168" width="640" height="28" rx="4" fill="#F7F6F2" stroke="#E6E2D8" />
          <text x="330" y="186" fontSize="10.5" fontWeight="600" fill="#3F3F46" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            전체 순서: 외이 → 고막 → 망치·모루·등자뼈 → 난원창(oval window) → 달팽이관 기저막 털세포 → 청신경
          </text>
        </svg>
      );

    case 'vestibular-balance':
      return (
        <svg viewBox="0 0 660 200" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={SENSORY_ENDOCRINE_META[id]?.ariaLabel}>
          {/* Left card: 2 Sacs */}
          <rect x="12" y="12" width="308" height="176" rx="6" fill="#FFFFFF" stroke="#D6D3CD" strokeWidth="1.2" />
          <text x="28" y="36" fontSize="13" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>
            ① 2개의 주머니 (타원주머니 · 둥근주머니)
          </text>
          {/* Visual of 2 sacs with calcium carbonate particles */}
          <ellipse cx="92" cy="108" rx="46" ry="30" fill="#EEF2F7" stroke="#1B3B6F" strokeWidth="2" />
          <circle cx="78" cy="102" r="4" fill="#B45309" />
          <circle cx="94" cy="96" r="4" fill="#B45309" />
          <circle cx="106" cy="106" r="4" fill="#B45309" />
          <line x1="82" y1="118" x2="82" y2="132" stroke="#1B3B6F" strokeWidth="1.8" />
          <line x1="94" y1="118" x2="94" y2="132" stroke="#1B3B6F" strokeWidth="1.8" />
          <line x1="106" y1="118" x2="106" y2="132" stroke="#1B3B6F" strokeWidth="1.8" />
          <text x="92" y="156" fontSize="10" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>젤리 + 탄산칼슘 입자</text>

          <text x="156" y="84" fontSize="11.5" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>감지 대상:</text>
          <text x="156" y="106" fontSize="12" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>• 직선 방향 운동</text>
          <text x="156" y="128" fontSize="12" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>• 중력 방향</text>
          <text x="156" y="152" fontSize="10.2" fill="#52525B" style={{ fontFamily: SVG_FONT }}>(엘리베이터·앞뒤 가속)</text>

          {/* Right card: 3 Semicircular canals */}
          <rect x="338" y="12" width="310" height="176" rx="6" fill="#FFFFFF" stroke="#D6D3CD" strokeWidth="1.2" />
          <text x="354" y="36" fontSize="13" fontWeight="700" fill="#0F766E" style={{ fontFamily: SVG_FONT }}>
            ② 3개의 반고리관 (서로 직각 3축)
          </text>
          {/* 3 loops */}
          <path d="M 386 128 C 362 72, 412 56, 414 118" fill="none" stroke="#0F766E" strokeWidth="5" />
          <path d="M 412 118 C 414 58, 464 62, 444 126" fill="none" stroke="#0D9488" strokeWidth="5" />
          <path d="M 382 126 C 412 146, 456 144, 460 116" fill="none" stroke="#14B8A6" strokeWidth="5" />
          <text x="422" y="160" fontSize="10" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>액체 흐름 → 털세포 자극</text>

          <text x="482" y="84" fontSize="11.5" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>감지 대상:</text>
          <text x="482" y="106" fontSize="12" fontWeight="700" fill="#0F766E" style={{ fontFamily: SVG_FONT }}>• 몸의 회전 운동</text>
          <text x="482" y="128" fontSize="12" fontWeight="700" fill="#0F766E" style={{ fontFamily: SVG_FONT }}>• 기울어짐</text>
          <text x="482" y="152" fontSize="10.2" fill="#52525B" style={{ fontFamily: SVG_FONT }}>(팽대정 속 섬모 휨)</text>
        </svg>
      );

    case 'hormone-mechanism':
      return (
        <svg viewBox="0 0 660 225" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={SENSORY_ENDOCRINE_META[id]?.ariaLabel}>
          {/* Left: Water-soluble */}
          <rect x="10" y="10" width="312" height="205" rx="6" fill="#FFFFFF" stroke="#D6D3CD" strokeWidth="1.2" />
          <text x="26" y="33" fontSize="12.5" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>
            1. 수용성 호르몬 (단백질 · 아민)
          </text>
          {/* Cell membrane vertical band */}
          <rect x="108" y="48" width="14" height="150" fill="#E2E8F0" stroke="#94A3B8" />
          <text x="115" y="210" fontSize="9.5" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>세포막</text>
          {/* Hormone stopped at surface receptor */}
          <circle cx="52" cy="96" r="14" fill="#0284C7" />
          <text x="52" y="100" fontSize="10" fontWeight="700" fill="#FFFFFF" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>호르몬</text>
          <path d="M 68 96 L 95 96" stroke="#0284C7" strokeWidth="2" />
          {/* Surface receptor */}
          <rect x="98" y="80" width="28" height="32" rx="4" fill="#1B3B6F" />
          <text x="56" y="134" fontSize="10" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>막 통과 불가 ✕</text>
          {/* Inside cell cascade */}
          <path d="M 128 96 L 154 96" stroke="#1B3B6F" strokeWidth="2" />
          <rect x="156" y="74" width="146" height="44" rx="5" fill="#EEF2F7" stroke="#94A3B8" />
          <text x="229" y="93" fontSize="11" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>2차 전령 활성화</text>
          <text x="229" y="110" fontSize="10" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>신호 전달 연쇄 반응</text>
          <path d="M 229 120 L 229 140" stroke="#1B3B6F" strokeWidth="1.8" />
          <rect x="156" y="142" width="146" height="44" rx="5" fill="#F0FDF4" stroke="#86EFAC" />
          <text x="229" y="161" fontSize="11" fontWeight="700" fill="#14532D" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>세포질 효소 활성/반응</text>
          <text x="229" y="177" fontSize="10" fill="#166534" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>(빠른 생리 반응)</text>

          {/* Right: Lipid-soluble */}
          <rect x="336" y="10" width="314" height="205" rx="6" fill="#FFFFFF" stroke="#D6D3CD" strokeWidth="1.2" />
          <text x="352" y="33" fontSize="12.5" fontWeight="700" fill="#B45309" style={{ fontFamily: SVG_FONT }}>
            2. 지용성 호르몬 (스테로이드)
          </text>
          {/* Cell membrane */}
          <rect x="424" y="48" width="14" height="150" fill="#FEF3C7" stroke="#D97706" />
          <text x="431" y="210" fontSize="9.5" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>세포막</text>
          {/* Hormone passes straight through */}
          <polygon points="376,82 390,96 376,110 362,96" fill="#D97706" />
          <path d="M 392 96 L 474 96" stroke="#D97706" strokeWidth="2.4" />
          <polygon points="472,91 482,96 472,101" fill="#D97706" />
          <text x="380" y="134" fontSize="10" fontWeight="700" fill="#0F766E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>막 통과 가능 ○</text>
          {/* Nucleus */}
          <ellipse cx="556" cy="126" rx="78" ry="64" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="556" y="80" fontSize="10.5" fontWeight="700" fill="#92400E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>세포질 · 핵 내부</text>
          <rect x="492" y="92" width="128" height="34" rx="4" fill="#FEF3C7" stroke="#D97706" />
          <text x="556" y="113" fontSize="10.8" fontWeight="700" fill="#92400E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>내부 수용체와 결합</text>
          <path d="M 556 128 L 556 142" stroke="#B45309" strokeWidth="1.6" />
          <rect x="492" y="144" width="128" height="34" rx="4" fill="#B45309" />
          <text x="556" y="165" fontSize="10.8" fontWeight="700" fill="#FFFFFF" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>DNA 유전자 발현 조절</text>
        </svg>
      );

    case 'pituitary-axis':
      return (
        <svg viewBox="0 0 660 255" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={SENSORY_ENDOCRINE_META[id]?.ariaLabel}>
          {/* Top: Hypothalamus */}
          <rect x="150" y="10" width="360" height="44" rx="6" fill="#1B3B6F" />
          <text x="330" y="29" fontSize="12.5" fontWeight="700" fill="#FFFFFF" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            시상하부 (Hypothalamus · 총사령탑)
          </text>
          <text x="330" y="46" fontSize="10" fill="#CBD5E1" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            전엽 조절 호르몬 분비 + 후엽 호르몬(ADH·옥시토신) 직접 생성
          </text>

          {/* Branch arrows */}
          <path d="M 260 50 L 180 74" stroke="#1B3B6F" strokeWidth="2" />
          <path d="M 400 50 L 505 74" stroke="#0F766E" strokeWidth="2" />

          {/* Left: Anterior Pituitary (6+ hormones) */}
          <rect x="12" y="76" width="386" height="168" rx="6" fill="#EEF2F7" stroke="#94A3B8" strokeWidth="1.3" />
          <text x="205" y="98" fontSize="12.5" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            뇌하수체 전엽 — 자체 생성 · 분비 (6종 + 엔도르핀)
          </text>
          {[
            { x: 24, y: 112, h: 'GH (생장)', t: '전신 세포 생장' },
            { x: 148, y: 112, h: '프로락틴', t: '젖샘 · 젖 생산' },
            { x: 272, y: 112, h: 'TSH', t: '갑상샘 자극' },
            { x: 24, y: 174, h: 'ACTH', t: '부신피질 자극' },
            { x: 148, y: 174, h: 'FSH · LH', t: '난소 · 정소 자극' },
            { x: 272, y: 174, h: '엔도르핀', t: '뇌 통증 완화' },
          ].map((item) => (
            <g key={item.h}>
              <rect x={item.x} y={item.y} width="114" height="50" rx="4" fill="#FFFFFF" stroke="#CBD5E1" />
              <text x={item.x + 57} y={item.y + 21} fontSize="11.5" fontWeight="700" fill="#18181B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
                {item.h}
              </text>
              <text x={item.x + 57} y={item.y + 39} fontSize="10.2" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
                → {item.t}
              </text>
            </g>
          ))}

          {/* Right: Posterior Pituitary (2 hormones) */}
          <rect x="412" y="76" width="236" height="168" rx="6" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.3" />
          <text x="530" y="98" fontSize="12.5" fontWeight="700" fill="#0F766E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            뇌하수체 후엽 — 저장 · 분비 (2종)
          </text>

          <rect x="426" y="114" width="208" height="54" rx="4" fill="#FFFFFF" stroke="#99F6E4" />
          <text x="530" y="135" fontSize="11.5" fontWeight="700" fill="#0F766E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            항이뇨 호르몬 (ADH)
          </text>
          <text x="530" y="155" fontSize="10.5" fill="#27272A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            표적: 콩팥 → 물 재흡수 촉진
          </text>

          <rect x="426" y="178" width="208" height="54" rx="4" fill="#FFFFFF" stroke="#99F6E4" />
          <text x="530" y="199" fontSize="11.5" fontWeight="700" fill="#0F766E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            옥시토신 (Oxytocin)
          </text>
          <text x="530" y="219" fontSize="10.5" fill="#27272A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            표적: 자궁·젖샘 → 수축 · 젖 분비
          </text>
        </svg>
      );

    case 'adrenal-stress':
      return (
        <svg viewBox="0 0 660 225" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={SENSORY_ENDOCRINE_META[id]?.ariaLabel}>
          {/* Center: Kidney + Adrenal gland cross section */}
          {/* Kidney bean shape */}
          <path d="M 294 148 C 276 142, 274 202, 314 206 C 350 210, 366 190, 366 168 C 366 148, 344 144, 330 152 C 318 158, 306 152, 294 148 Z" fill="#E5D5C5" stroke="#8C6D53" strokeWidth="1.8" />
          <text x="326" y="185" fontSize="11" fontWeight="700" fill="#573D28" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>콩팥(신장)</text>

          {/* Adrenal cap: Outer Cortex */}
          <path d="M 278 134 Q 326 42, 376 134 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="2.4" />
          {/* Inner Medulla */}
          <path d="M 300 128 Q 326 78, 354 128 Z" fill="#FCA5A5" stroke="#B91C1C" strokeWidth="2" />
          <text x="327" y="118" fontSize="10.5" fontWeight="700" fill="#7F1D1D" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>수질</text>
          <text x="327" y="84" fontSize="10.5" fontWeight="700" fill="#92400E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>피질</text>
          <text x="327" y="34" fontSize="11.5" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>★ 부신 (신장 위 부착)</text>

          {/* Left Panel: Adrenal Medulla (Short-term) */}
          <line x1="252" y1="115" x2="306" y2="115" stroke="#B91C1C" strokeWidth="1.8" />
          <rect x="10" y="24" width="242" height="186" rx="6" fill="#FDF7F5" stroke="#EBCAC3" strokeWidth="1.4" />
          <text x="24" y="48" fontSize="12.5" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>
            안쪽: 부신 수질 (단기 스트레스)
          </text>
          <text x="24" y="72" fontSize="11" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            • 자극: 교감신경계 (빠름!)
          </text>
          <text x="24" y="96" fontSize="11" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>
            • 호르몬: 에피네프린,
          </text>
          <text x="34" y="114" fontSize="11" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>
            노르에피네프린
          </text>
          <text x="24" y="140" fontSize="10.8" fill="#27272A" style={{ fontFamily: SVG_FONT }}>
            • 반응: 심장박동·혈압 상승
          </text>
          <text x="34" y="160" fontSize="10.8" fill="#27272A" style={{ fontFamily: SVG_FONT }}>
            기도 확장(호흡 용이), 대사 ↑
          </text>
          <text x="34" y="180" fontSize="10.8" fill="#27272A" style={{ fontFamily: SVG_FONT }}>
            소화 지연 (투쟁·도피 반응)
          </text>

          {/* Right Panel: Adrenal Cortex (Long-term) */}
          <line x1="358" y1="95" x2="404" y2="95" stroke="#B45309" strokeWidth="1.8" />
          <rect x="404" y="24" width="246" height="186" rx="6" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="1.4" />
          <text x="418" y="48" fontSize="12.5" fontWeight="700" fill="#92400E" style={{ fontFamily: SVG_FONT }}>
            바깥쪽: 부신 피질 (장기 스트레스)
          </text>
          <text x="418" y="72" fontSize="11" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            • 자극: 뇌하수체 전엽 ACTH
          </text>
          <text x="418" y="96" fontSize="11" fontWeight="700" fill="#B45309" style={{ fontFamily: SVG_FONT }}>
            • 호르몬: 무기질코르티코이드,
          </text>
          <text x="428" y="114" fontSize="11" fontWeight="700" fill="#B45309" style={{ fontFamily: SVG_FONT }}>
            글루코코르티코이드
          </text>
          <text x="418" y="140" fontSize="10.8" fill="#27272A" style={{ fontFamily: SVG_FONT }}>
            • 무기질~: 혈액량 · 염분 균형
          </text>
          <text x="418" y="160" fontSize="10.8" fill="#27272A" style={{ fontFamily: SVG_FONT }}>
            • 글루코~: 포도당 합성 ↑, 혈압 ↑
          </text>
          <text x="428" y="180" fontSize="10.8" fontWeight="700" fill="#92400E" style={{ fontFamily: SVG_FONT }}>
            면역체계 억제 (장기 방어)
          </text>
        </svg>
      );

    case 'blood-glucose':
      return (
        <svg viewBox="0 0 660 245" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={SENSORY_ENDOCRINE_META[id]?.ariaLabel}>
          {/* Top Half: Insulin vs Glucagon Loop */}
          <rect x="10" y="8" width="640" height="114" rx="6" fill="#FFFFFF" stroke="#D6D3CD" strokeWidth="1.2" />
          <text x="26" y="28" fontSize="12" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            1. 이자(랑게르한스섬)의 혈당 항상성 조절
          </text>

          {/* High glucose path */}
          <rect x="26" y="40" width="110" height="30" rx="4" fill="#FEE2E2" stroke="#FCA5A5" />
          <text x="81" y="59" fontSize="11" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>식후 혈당 상승 ↑</text>
          <line x1="138" y1="55" x2="174" y2="55" stroke="#1B3B6F" strokeWidth="1.8" />
          <polygon points="172,50 181,55 172,60" fill="#1B3B6F" />

          <rect x="183" y="40" width="164" height="30" rx="4" fill="#EEF2F7" stroke="#94A3B8" />
          <text x="265" y="59" fontSize="11" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>β세포 → 인슐린 분비</text>
          <line x1="349" y1="55" x2="385" y2="55" stroke="#1B3B6F" strokeWidth="1.8" />
          <polygon points="383,50 392,55 383,60" fill="#1B3B6F" />

          <rect x="394" y="40" width="242" height="30" rx="4" fill="#F0FDF4" stroke="#86EFAC" />
          <text x="515" y="59" fontSize="11" fontWeight="600" fill="#14532D" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>세포 포도당 흡수 촉진 → 혈당 정상화 ↓</text>

          {/* Low glucose path */}
          <rect x="26" y="80" width="110" height="30" rx="4" fill="#E0F2FE" stroke="#7DD3FC" />
          <text x="81" y="99" fontSize="11" fontWeight="700" fill="#0369A1" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>공복 혈당 저하 ↓</text>
          <line x1="138" y1="95" x2="174" y2="95" stroke="#B45309" strokeWidth="1.8" />
          <polygon points="172,90 181,95 172,100" fill="#B45309" />

          <rect x="183" y="80" width="164" height="30" rx="4" fill="#FEF3C7" stroke="#FCD34D" />
          <text x="265" y="99" fontSize="11" fontWeight="700" fill="#92400E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>α세포 → 글루카곤 분비</text>
          <line x1="349" y1="95" x2="385" y2="95" stroke="#B45309" strokeWidth="1.8" />
          <polygon points="383,90 392,95 383,100" fill="#B45309" />

          <rect x="394" y="80" width="242" height="30" rx="4" fill="#FFFBEB" stroke="#FCD34D" />
          <text x="515" y="99" fontSize="11" fontWeight="600" fill="#78350F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>간 글리코겐 분해 방출 → 혈당 상승 ↑</text>

          {/* Bottom Half: Type 1 vs Type 2 Diabetes */}
          <rect x="10" y="132" width="314" height="104" rx="6" fill="#FDF7F5" stroke="#EBCAC3" strokeWidth="1.3" />
          <text x="24" y="154" fontSize="12" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>
            ★ 제 1형 당뇨병 (열쇠가 없음)
          </text>
          <rect x="24" y="166" width="84" height="54" rx="4" fill="#FFFFFF" stroke="#FCA5A5" />
          <text x="66" y="188" fontSize="10.5" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>이자 β세포</text>
          <text x="66" y="206" fontSize="10.5" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>인슐린 결핍 ✕</text>
          <text x="122" y="185" fontSize="11" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>이자 인슐린 분비 자체가 감소</text>
          <text x="122" y="204" fontSize="10.5" fill="#52525B" style={{ fontFamily: SVG_FONT }}>→ 인슐린 생산 결핍</text>
          <text x="122" y="220" fontSize="10.5" fill="#52525B" style={{ fontFamily: SVG_FONT }}>→ 세포로 포도당 유입 안 됨</text>

          <rect x="336" y="132" width="314" height="104" rx="6" fill="#EEF2F7" stroke="#94A3B8" strokeWidth="1.3" />
          <text x="350" y="154" fontSize="12" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>
            ★ 제 2형 당뇨병 (자물쇠가 고장)
          </text>
          <rect x="350" y="166" width="88" height="54" rx="4" fill="#FFFFFF" stroke="#94A3B8" />
          <text x="394" y="188" fontSize="10.5" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>인슐린 정상 ○</text>
          <text x="394" y="206" fontSize="10.5" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>표적세포 거부 ✕</text>
          <text x="450" y="185" fontSize="11" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>인슐린 분비는 정상이나</text>
          <text x="450" y="204" fontSize="10.5" fill="#52525B" style={{ fontFamily: SVG_FONT }}>→ 표적세포가 포도당 흡수 못함</text>
          <text x="450" y="220" fontSize="10.5" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>(인슐린 저항성)</text>
        </svg>
      );

    default:
      return null;
  }
};
