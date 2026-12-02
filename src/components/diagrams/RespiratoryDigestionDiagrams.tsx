import React from 'react';
import type { DiagramId } from '../../data/biologyData';
import type { DiagramMeta } from './SensoryEndocrineDiagrams';

const SVG_FONT = 'Arial, "Noto Sans KR", sans-serif';

export const RESPIRATORY_DIGESTION_META: Partial<Record<DiagramId, DiagramMeta>> = {
  'breathing-cycle': {
    title: '★ 들숨(흡기) vs 날숨(호기) — 흉곽 · 폐 · 횡격막 움직임 그림',
    page: 'p. 59',
    takeaway: '들숨은 근육 수축→부피↑→압력↓(공기 유입), 날숨은 근육 이완→부피↓→압력↑(공기 배출)로 부피와 압력이 반비례합니다.',
    ariaLabel: '들숨과 날숨 시 흉곽과 횡격막의 수축, 이완 및 공기 이동 방향을 비교한 해부 도식',
  },
  'gas-transport-co2': {
    title: '★ 헤모글로빈(O₂ 4개 결합) & 혈중 CO₂에 의한 호흡속도 조절 피드백',
    page: 'p. 60 – 61',
    takeaway: '산소 99%는 적혈구 헤모글로빈(최대 4개 O₂)이 운반하고, 호흡속도는 산소보다 혈중 CO₂와 pH가 핵심 매개체입니다.',
    ariaLabel: '헤모글로빈의 4개 산소 결합 소단위체와 혈중 이산화탄소 증가에 따른 연수 호흡 조절 피드백 그림',
  },
  'stomach-cells': {
    title: '★ 위(Stomach) 단면과 위벽 3종 세포 · 위산(HCl) 3가지 역할',
    page: 'p. 67 – 68',
    takeaway: '점액세포(위벽 보호), 주세포(펩신 생성), 벽세포(가스트린 자극→염산 HCl 분비)의 역할이 최빈출입니다.',
    ariaLabel: 'J자 모양 위의 구조와 점액세포, 주세포, 벽세포 및 위산 3가지 기능 도식',
  },
  'small-intestine-organs': {
    title: '★ 간 · 쓸개 · 이자(★) 협력 소화 & 작은창자 융모 · 미세융모(표면적 600배)',
    page: 'p. 69 – 70',
    takeaway: '간이 만든 쓸개즙을 쓸개가 저장해 지방을 유화하고, 이자가 소화효소·중탄산소듐을 분비하며, 융모가 영양소를 흡수합니다.',
    ariaLabel: '간, 쓸개, 이자가 십이지장으로 소화액을 보내는 구조와 작은창자 융모, 미세융모 확대 도식',
  },
  'vitamin-deficiency': {
    title: '★ 비타민 A · B · C · D · E · K 결핍증 인체 부위 암기 그림',
    page: 'p. 75',
    takeaway: '눈=A(야맹증), 입=C(괴혈병), 척추=D(구루병), 다리=B(각기병), 생식=E(불임), 혈액=K(출혈)로 부위별로 암기하세요!',
    ariaLabel: '인체 부위별 비타민 A, B, C, D, E, K 대표 결핍증을 연결한 암기 일러스트',
  },
};

export const renderRespiratoryDigestionSvg = (id: DiagramId): React.ReactNode => {
  switch (id) {
    case 'breathing-cycle':
      return (
        <svg viewBox="0 0 660 230" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={RESPIRATORY_DIGESTION_META[id]?.ariaLabel}>
          {/* Left: Inhalation */}
          <rect x="10" y="10" width="312" height="210" rx="6" fill="#EEF2F7" stroke="#94A3B8" strokeWidth="1.4" />
          <text x="166" y="34" fontSize="13" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            1. 들숨 (흡기 · 공기 유입 ↓)
          </text>
          {/* Trachea & expanded lungs */}
          <rect x="90" y="54" width="12" height="28" fill="#64748B" />
          <path d="M 90 78 C 52 80, 44 134, 62 152 C 74 162, 92 150, 92 134 Z" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
          <path d="M 102 78 C 140 80, 148 134, 130 152 C 118 162, 100 150, 100 134 Z" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
          {/* Air IN arrow */}
          <line x1="96" y1="40" x2="96" y2="66" stroke="#1D4ED8" strokeWidth="2.5" />
          <polygon points="91,62 96,72 101,62" fill="#1D4ED8" />
          {/* Outward chest arrows */}
          <text x="36" y="122" fontSize="13" fontWeight="700" fill="#1D4ED8" style={{ fontFamily: SVG_FONT }}>←</text>
          <text x="148" y="122" fontSize="13" fontWeight="700" fill="#1D4ED8" style={{ fontFamily: SVG_FONT }}>→</text>
          {/* Flat contracted diaphragm */}
          <path d="M 48 168 Q 96 164, 144 168" fill="none" stroke="#B91C1C" strokeWidth="4" />
          <text x="96" y="186" fontSize="10.5" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>횡격막 수축 (하강 ↓)</text>

          {/* Steps */}
          <text x="172" y="76" fontSize="11.2" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>① 흉곽·횡격막 <tspan fill="#1D4ED8">수축</tspan></text>
          <text x="172" y="102" fontSize="11.2" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>② 흉강 팽창 (부피 ↑)</text>
          <text x="172" y="128" fontSize="11.2" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>③ 폐포 압력 낮아짐 ↓</text>
          <text x="172" y="154" fontSize="11.2" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>④ 공기가 폐로 유입!</text>
          <text x="172" y="186" fontSize="10" fill="#52525B" style={{ fontFamily: SVG_FONT }}>(폐포압 &lt; 대기압)</text>

          {/* Right: Exhalation */}
          <rect x="338" y="10" width="312" height="210" rx="6" fill="#FDF7F5" stroke="#EBCAC3" strokeWidth="1.4" />
          <text x="494" y="34" fontSize="13" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            2. 날숨 (호기 · 공기 배출 ↑)
          </text>
          {/* Trachea & smaller lungs */}
          <rect x="418" y="54" width="12" height="28" fill="#64748B" />
          <path d="M 418 82 C 392 86, 388 128, 400 140 C 408 146, 418 138, 418 128 Z" fill="#FECACA" stroke="#B91C1C" strokeWidth="2" />
          <path d="M 430 82 C 456 86, 460 128, 448 140 C 440 146, 430 138, 430 128 Z" fill="#FECACA" stroke="#B91C1C" strokeWidth="2" />
          {/* Air OUT arrow */}
          <line x1="424" y1="68" x2="424" y2="44" stroke="#B91C1C" strokeWidth="2.5" />
          <polygon points="419,48 424,38 429,48" fill="#B91C1C" />
          {/* Inward chest arrows */}
          <text x="372" y="118" fontSize="13" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>→</text>
          <text x="462" y="118" fontSize="13" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>←</text>
          {/* Domed relaxed diaphragm */}
          <path d="M 380 168 Q 424 140, 468 168" fill="none" stroke="#1B3B6F" strokeWidth="4" />
          <text x="424" y="186" fontSize="10.5" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>횡격막 이완 (상승 ↑)</text>

          {/* Steps */}
          <text x="498" y="76" fontSize="11.2" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>① 흉곽·횡격막 <tspan fill="#B91C1C">이완</tspan></text>
          <text x="498" y="102" fontSize="11.2" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>② 흉강 축소 (부피 ↓)</text>
          <text x="498" y="128" fontSize="11.2" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>③ 폐포 압력 높아짐 ↑</text>
          <text x="498" y="154" fontSize="11.2" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>④ 공기가 밖으로 배출!</text>
          <text x="498" y="186" fontSize="10" fill="#52525B" style={{ fontFamily: SVG_FONT }}>(폐포압 &gt; 대기압)</text>
        </svg>
      );

    case 'gas-transport-co2':
      return (
        <svg viewBox="0 0 660 220" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={RESPIRATORY_DIGESTION_META[id]?.ariaLabel}>
          {/* Left: Hemoglobin 4 subunits */}
          <rect x="10" y="10" width="275" height="200" rx="6" fill="#FDF7F5" stroke="#EBCAC3" strokeWidth="1.3" />
          <text x="147" y="34" fontSize="12.5" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            1. 헤모글로빈 (O₂ 99% 운반)
          </text>
          {/* 4 subunit circles with Fe & O2 */}
          {[
            { cx: 112, cy: 84 },
            { cx: 182, cy: 84 },
            { cx: 112, cy: 136 },
            { cx: 182, cy: 136 },
          ].map((pt, idx) => (
            <g key={idx}>
              <circle cx={pt.cx} cy={pt.cy} r="23" fill="#FCA5A5" stroke="#B91C1C" strokeWidth="1.8" />
              <circle cx={pt.cx} cy={pt.cy} r="9" fill="#B91C1C" />
              <text x={pt.cx} y={pt.cy + 3.5} fontSize="8.5" fontWeight="700" fill="#FFFFFF" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>Fe</text>
              <circle cx={pt.cx + 17} cy={pt.cy - 15} r="10" fill="#0284C7" />
              <text x={pt.cx + 17} y={pt.cy - 11.5} fontSize="8.5" fontWeight="700" fill="#FFFFFF" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>O₂</text>
            </g>
          ))}
          <text x="147" y="182" fontSize="10.8" fontWeight="700" fill="#18181B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            1개 헤모글로빈(4소단위체) = 최대 O₂ 4개!
          </text>
          <text x="147" y="198" fontSize="10" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            (혈장 용해 1% · 적혈구 결합 99%)
          </text>

          {/* Right: CO2 / pH Breathing Rate Feedback */}
          <rect x="300" y="10" width="350" height="200" rx="6" fill="#FFFFFF" stroke="#D6D3CD" strokeWidth="1.3" />
          <text x="475" y="34" fontSize="12.5" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            2. ★ 호흡속도 조절 매개체 = 혈중 CO₂ · pH
          </text>

          {[
            { y: 48, text: '혈중 CO₂ 농도 증가 ↑ (운동 등)', bg: '#FEF3C7', fg: '#92400E' },
            { y: 88, text: '혈액 pH 감소 ↓ (산성화)', bg: '#FEE2E2', fg: '#B91C1C' },
            { y: 128, text: '화학수용기(연수·목동맥·대동맥) 감지 → 연수', bg: '#EEF2F7', fg: '#1B3B6F' },
            { y: 168, text: '호흡근육 자극 → 호흡률 증가 ↑ (CO₂ 배출)', bg: '#1B3B6F', fg: '#FFFFFF' },
          ].map((box, i) => (
            <g key={box.y}>
              <rect x="320" y={box.y} width="310" height="28" rx="4" fill={box.bg} />
              <text x="475" y={box.y + 18} fontSize="11.2" fontWeight="700" fill={box.fg} textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
                {box.text}
              </text>
              {i < 3 && (
                <path d={`M 475 ${box.y + 29} L 475 ${box.y + 39}`} stroke="#71717A" strokeWidth="1.8" />
              )}
            </g>
          ))}
        </svg>
      );

    case 'stomach-cells':
      return (
        <svg viewBox="0 0 660 235" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={RESPIRATORY_DIGESTION_META[id]?.ariaLabel}>
          {/* Left: J-shaped Stomach schematic */}
          <rect x="10" y="10" width="222" height="215" rx="6" fill="#FAF9F6" stroke="#D6D3CD" strokeWidth="1.2" />
          <text x="121" y="32" fontSize="12.5" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            J자 모양 위 (Stomach)
          </text>
          {/* Esophagus top */}
          <rect x="86" y="42" width="18" height="32" fill="#E5D5C5" stroke="#8C6D53" strokeWidth="1.5" />
          <text x="112" y="60" fontSize="10" fill="#52525B" style={{ fontFamily: SVG_FONT }}>식도 유입</text>
          {/* J-bag */}
          <path d="M 86 74 C 46 80, 38 158, 86 184 C 128 206, 178 182, 186 144 C 190 128, 170 124, 158 134 C 146 146, 128 156, 114 142 C 102 128, 108 94, 104 74 Z" fill="#FECACA" stroke="#B91C1C" strokeWidth="2.4" />
          <text x="102" y="158" fontSize="11" fontWeight="700" fill="#7F1D1D" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>유미죽</text>
          <text x="102" y="172" fontSize="9.5" fill="#7F1D1D" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>(chyme)</text>
          {/* Pyloric exit */}
          <text x="184" y="118" fontSize="10" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>유문괄약근 →</text>
          <text x="184" y="198" fontSize="10" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>십이지장으로</text>

          {/* Right Top: 3 Gastric Cells */}
          <rect x="246" y="10" width="404" height="122" rx="6" fill="#FFFFFF" stroke="#D6D3CD" strokeWidth="1.2" />
          <text x="262" y="32" fontSize="12.5" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            ★ 위벽의 3가지 핵심 세포 (p. 67 큰 빨간 동그라미!)
          </text>
          {[
            { x: 260, title: '점액세포', sub: '점액 생성', desc: '강한 위산으로부터\n위벽 보호', bg: '#F0FDF4', fg: '#14532D', bd: '#86EFAC' },
            { x: 392, title: '주세포', sub: '펩신(전구체)', desc: '단백질 분해 효소\n생산 및 분비', bg: '#EEF2F7', fg: '#1B3B6F', bd: '#94A3B8' },
            { x: 524, title: '벽세포', sub: '염산(HCl)', desc: '가스트린 자극 →\n강산성 위산 분비', bg: '#FDF7F5', fg: '#B91C1C', bd: '#EBCAC3' },
          ].map((c) => (
            <g key={c.title}>
              <rect x={c.x} y="44" width="120" height="76" rx="5" fill={c.bg} stroke={c.bd} strokeWidth="1.2" />
              <text x={c.x + 60} y="63" fontSize="12" fontWeight="700" fill={c.fg} textAnchor="middle" style={{ fontFamily: SVG_FONT }}>{c.title}</text>
              <text x={c.x + 60} y="80" fontSize="10.5" fontWeight="700" fill="#18181B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>{c.sub}</text>
              {c.desc.split('\n').map((line, i) => (
                <text key={i} x={c.x + 60} y={96 + i * 14} fontSize="9.8" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>{line}</text>
              ))}
            </g>
          ))}

          {/* Right Bottom: 3 Roles of Stomach Acid */}
          <rect x="246" y="142" width="404" height="83" rx="6" fill="#FDF7F5" stroke="#EBCAC3" strokeWidth="1.3" />
          <text x="262" y="164" fontSize="12" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>
            ★ 위산(낮은 pH · 강산성)의 3가지 역할
          </text>
          <text x="262" y="186" fontSize="11" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            ① 음식물 단백질 변성   ② 대부분 병원성 생물 사멸
          </text>
          <text x="262" y="208" fontSize="11" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>
            ③ 단백질 소화를 시작하도록 펩신 활성화!
          </text>
        </svg>
      );

    case 'small-intestine-organs':
      return (
        <svg viewBox="0 0 660 235" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={RESPIRATORY_DIGESTION_META[id]?.ariaLabel}>
          {/* Left: Liver + Gallbladder + Pancreas -> Duodenum */}
          <rect x="10" y="10" width="374" height="215" rx="6" fill="#FFFFFF" stroke="#D6D3CD" strokeWidth="1.2" />
          <text x="26" y="33" fontSize="12.5" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            1. 부속 소화기관 3총사 (★ p. 70 별표)
          </text>

          {/* Liver */}
          <rect x="24" y="48" width="150" height="58" rx="5" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.3" />
          <text x="99" y="68" fontSize="12" fontWeight="700" fill="#991B1B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>간 (Liver ★)</text>
          <text x="99" y="85" fontSize="10" fill="#27272A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>쓸개즙 생성 · 해독</text>
          <text x="99" y="99" fontSize="10" fill="#27272A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>글리코겐 저장 · 간문맥</text>

          {/* Gallbladder */}
          <rect x="24" y="122" width="150" height="58" rx="5" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1.3" />
          <text x="99" y="142" fontSize="12" fontWeight="700" fill="#14532D" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>쓸개 (Gallbladder ★)</text>
          <text x="99" y="159" fontSize="10" fill="#27272A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>쓸개즙 저장·분비</text>
          <text x="99" y="173" fontSize="10" fontWeight="700" fill="#15803D" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>지방 유화 (효소 X!)</text>

          {/* Arrow Liver -> Gallbladder */}
          <line x1="99" y1="106" x2="99" y2="120" stroke="#15803D" strokeWidth="1.8" />

          {/* Pancreas */}
          <rect x="206" y="48" width="164" height="84" rx="5" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="1.3" />
          <text x="288" y="68" fontSize="12" fontWeight="700" fill="#92400E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>이자 (Pancreas ★)</text>
          <text x="288" y="86" fontSize="10.2" fill="#27272A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>① 트립신·키모트립신(단백질)</text>
          <text x="288" y="102" fontSize="10.2" fill="#27272A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>② 리파아제 (지방 분해)</text>
          <text x="288" y="118" fontSize="10.2" fontWeight="700" fill="#92400E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>③ 중탄산소듐 (위산 중화)</text>

          {/* Duodenum convergence */}
          <line x1="174" y1="158" x2="210" y2="178" stroke="#15803D" strokeWidth="2" />
          <line x1="288" y1="132" x2="288" y2="156" stroke="#B45309" strokeWidth="2" />
          <rect x="206" y="158" width="164" height="50" rx="6" fill="#1B3B6F" />
          <text x="288" y="180" fontSize="12" fontWeight="700" fill="#FFFFFF" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>십이지장 (작은창자 시작)</text>
          <text x="288" y="197" fontSize="10" fill="#CBD5E1" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>탄·단·지 3대 영양소 최종 소화!</text>

          {/* Right: Villi & Microvilli absorption */}
          <rect x="398" y="10" width="252" height="215" rx="6" fill="#EEF2F7" stroke="#94A3B8" strokeWidth="1.3" />
          <text x="524" y="33" fontSize="12.5" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            2. 작은창자 융모 · 미세융모
          </text>
          {/* Wavy villi fingers */}
          <path d="M 424 148 L 424 88 C 424 64, 456 64, 456 88 L 456 148 L 478 148 L 478 88 C 478 64, 510 64, 510 88 L 510 148 L 532 148 L 532 88 C 532 64, 564 64, 564 88 L 564 148 L 586 148 L 586 88 C 586 64, 618 64, 618 88 L 618 148" fill="#FFFFFF" stroke="#1B3B6F" strokeWidth="2.4" />
          {/* Microvilli brush ticks on middle villus */}
          {[482, 488, 494, 500, 506].map((x) => (
            <line key={x} x1={x} y1="62" x2={x} y2="70" stroke="#B91C1C" strokeWidth="1.8" />
          ))}
          {/* Capillary inside villus */}
          <path d="M 494 146 L 494 84" stroke="#B91C1C" strokeWidth="2" strokeDasharray="3 2" />
          <text x="494" y="56" fontSize="10" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>미세융모</text>
          <text x="524" y="176" fontSize="11.5" fontWeight="700" fill="#18181B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            표면적 600배 이상 극대화!
          </text>
          <text x="524" y="196" fontSize="10.2" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            수백만 개 융모 → 영양소 빠른 흡수
          </text>
          <text x="524" y="212" fontSize="10" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            (이후 큰창자에서 물·염분 회수)
          </text>
        </svg>
      );

    case 'vitamin-deficiency':
      return (
        <svg viewBox="0 0 660 250" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={RESPIRATORY_DIGESTION_META[id]?.ariaLabel}>
          {/* Center Human Body Silhouette */}
          {/* Head */}
          <circle cx="330" cy="48" r="24" fill="#FAF9F6" stroke="#52525B" strokeWidth="2" />
          {/* Eyes & Mouth indicators */}
          <circle cx="322" cy="44" r="3" fill="#1B3B6F" />
          <circle cx="338" cy="44" r="3" fill="#1B3B6F" />
          <path d="M 322 57 Q 330 63, 338 57" fill="none" stroke="#B91C1C" strokeWidth="2" />
          {/* Torso + Spine */}
          <rect x="304" y="76" width="52" height="74" rx="14" fill="#FAF9F6" stroke="#52525B" strokeWidth="2" />
          <line x1="330" y1="84" x2="330" y2="142" stroke="#B45309" strokeWidth="4" strokeDasharray="4 3" />
          {/* Pelvis / Reproductive area */}
          <circle cx="330" cy="148" r="7" fill="#EC4899" opacity="0.7" />
          {/* Legs */}
          <line x1="316" y1="150" x2="310" y2="232" stroke="#52525B" strokeWidth="8" strokeLinecap="round" />
          <line x1="344" y1="150" x2="350" y2="232" stroke="#52525B" strokeWidth="8" strokeLinecap="round" />

          {/* LEFT CALLOUTS: A, D, B */}
          {/* Vitamin A -> Eyes */}
          <line x1="252" y1="44" x2="315" y2="44" stroke="#1B3B6F" strokeWidth="1.6" />
          <rect x="12" y="16" width="240" height="58" rx="5" fill="#EEF2F7" stroke="#94A3B8" strokeWidth="1.3" />
          <text x="26" y="38" fontSize="12.5" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>
            비타민 A (눈) → 야맹증
          </text>
          <text x="26" y="58" fontSize="10.5" fill="#3F3F46" style={{ fontFamily: SVG_FONT }}>
            지용성 · 어두운 곳에서 안 보임
          </text>

          {/* Vitamin D -> Spine/Bones */}
          <line x1="252" y1="112" x2="324" y2="112" stroke="#B45309" strokeWidth="1.6" />
          <rect x="12" y="86" width="240" height="58" rx="5" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="1.3" />
          <text x="26" y="108" fontSize="12.5" fontWeight="700" fill="#92400E" style={{ fontFamily: SVG_FONT }}>
            비타민 D (척추·뼈) → 구루병
          </text>
          <text x="26" y="128" fontSize="10.5" fill="#3F3F46" style={{ fontFamily: SVG_FONT }}>
            지용성 · 칼슘 흡수 ↓, 척추 굽음
          </text>

          {/* Vitamin B1 -> Legs */}
          <line x1="252" y1="196" x2="306" y2="196" stroke="#0F766E" strokeWidth="1.6" />
          <rect x="12" y="164" width="240" height="64" rx="5" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.3" />
          <text x="26" y="186" fontSize="12.5" fontWeight="700" fill="#0F766E" style={{ fontFamily: SVG_FONT }}>
            비타민 B₁ (다리) → 각기병
          </text>
          <text x="26" y="205" fontSize="10.5" fill="#3F3F46" style={{ fontFamily: SVG_FONT }}>
            수용성 · 다리 부종·근육약화
          </text>
          <text x="26" y="220" fontSize="9.8" fill="#52525B" style={{ fontFamily: SVG_FONT }}>
            (B₃ 펠라그라 / B₉·B₁₂ 빈혈)
          </text>

          {/* RIGHT CALLOUTS: C, E, K */}
          {/* Vitamin C -> Mouth/Gums */}
          <line x1="342" y1="58" x2="408" y2="44" stroke="#B91C1C" strokeWidth="1.6" />
          <rect x="408" y="16" width="240" height="58" rx="5" fill="#FDF7F5" stroke="#EBCAC3" strokeWidth="1.3" />
          <text x="422" y="38" fontSize="12.5" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>
            비타민 C (입·잇몸) → 괴혈병
          </text>
          <text x="422" y="58" fontSize="10.5" fill="#3F3F46" style={{ fontFamily: SVG_FONT }}>
            수용성 · 잇몸 출혈, 쇠약
          </text>

          {/* Vitamin E -> Fertility */}
          <line x1="340" y1="148" x2="408" y2="116" stroke="#BE185D" strokeWidth="1.6" />
          <rect x="408" y="86" width="240" height="58" rx="5" fill="#FDF2F8" stroke="#F9A8D4" strokeWidth="1.3" />
          <text x="422" y="108" fontSize="12.5" fontWeight="700" fill="#9D174D" style={{ fontFamily: SVG_FONT }}>
            비타민 E → 불임 (&ldquo;애(E) 못 낳는다&rdquo;)
          </text>
          <text x="422" y="128" fontSize="10.5" fill="#3F3F46" style={{ fontFamily: SVG_FONT }}>
            지용성 · 항산화 작용
          </text>

          {/* Vitamin K -> Blood clotting */}
          <line x1="354" y1="184" x2="408" y2="196" stroke="#7F1D1D" strokeWidth="1.6" />
          <rect x="408" y="164" width="240" height="64" rx="5" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.3" />
          <text x="422" y="186" fontSize="12.5" fontWeight="700" fill="#7F1D1D" style={{ fontFamily: SVG_FONT }}>
            비타민 K (혈액) → 내부 출혈
          </text>
          <text x="422" y="205" fontSize="10.5" fill="#3F3F46" style={{ fontFamily: SVG_FONT }}>
            지용성 · 혈액응고 필수
          </text>
          <text x="422" y="220" fontSize="9.8" fill="#52525B" style={{ fontFamily: SVG_FONT }}>
            (수용성: B·C / 지용성: A·D·E·K)
          </text>
        </svg>
      );

    default:
      return null;
  }
};
