import React from 'react';
import type { DiagramId } from '../../data/biologyData';
import type { DiagramMeta } from './SensoryEndocrineDiagrams';

const SVG_FONT = 'Arial, "Noto Sans KR", sans-serif';

export const MUSCULO_CIRCULATORY_META: Partial<Record<DiagramId, DiagramMeta>> = {
  'skeleton-division': {
    title: '★ 척추동물 내골격 구분: 몸통골격 vs 부속지골격',
    page: 'p. 25',
    takeaway: '중심축인 몸통골격(머리뼈·척주 33개+디스크·가슴우리)과 팔다리·이음뼈인 부속지골격으로 나뉩니다.',
    ariaLabel: '인체 실루엣에서 몸통골격과 부속지골격을 색으로 구분해 설명하는 그림',
  },
  'sarcomere-sliding': {
    title: '근원섬유 마디(Sarcomere) 구조와 근수축 활주설',
    page: 'p. 31 – 33',
    takeaway: '근수축 시 굵은 미오신과 가는 액틴 섬유 자체의 길이는 변하지 않고, 서로 미끄러져 겹치며 Z선 사이가 짧아집니다.',
    ariaLabel: '이완 상태와 수축 상태에서 액틴과 미오신 필라멘트가 서로 미끄러지는 활주설 도식',
  },
  'slow-vs-fast-muscle': {
    title: '★ 지근 섬유(마라톤) vs 속근 섬유(역도) 단면 비교',
    page: 'p. 35',
    takeaway: '지근은 가늘고 붉으며(모세혈관·미오글로빈 풍부, 산소호흡) 오래 버티고, 속근은 굵고 희며(무산소) 폭발적 힘을 냅니다.',
    ariaLabel: '지근 섬유와 속근 섬유의 지름, 색, 모세혈관 및 미토콘드리아 밀도 비교 그림',
  },
  'heart-circulation': {
    title: '★ 심장 4방 · 4판막(역류방지) · 동방결절(Pacemaker) & 이중순환',
    page: 'p. 43 – 45',
    takeaway: '우심방→우심실→폐(폐순환)→좌심방→좌심실→온몸(체순환)으로 흐르며, 방실·반월판막이 역류를 막습니다.',
    ariaLabel: '심장 4개 방과 4개 판막, 동방결절 위치, 폐순환과 체순환 혈액 흐름 도식',
  },
  'blood-vessels': {
    title: '★ 3대 혈관 단면 구조 비교: 동맥 · 모세혈관 · 정맥',
    page: 'p. 42, 46 – 48',
    takeaway: '동맥은 두꺼운 근육층, 모세혈관은 얇은 단일세포(확산 용이), 정맥은 얇은 벽과 역류 방지 정맥판막이 핵심입니다.',
    ariaLabel: '동맥, 모세혈관, 정맥의 벽 두께와 내피세포, 정맥판막 단면 비교 그림',
  },
  'vessel-pressure': {
    title: '★ 출제 핵심 그래프 — 혈관별 혈압 · 혈액 속도 · 총단면적 변화',
    page: 'p. 49',
    takeaway: '모세혈관에서 총단면적이 최대이므로 혈액 속도가 가장 느려져 조직세포와 물질교환 시간이 충분히 확보됩니다.',
    ariaLabel: '동맥, 세동맥, 모세혈관, 세정맥, 정맥에 따른 혈압, 혈액 속도, 혈관 총단면적 변화 그래프',
  },
};

export const renderMusculoCirculatorySvg = (id: DiagramId): React.ReactNode => {
  switch (id) {
    case 'skeleton-division':
      return (
        <svg viewBox="0 0 660 245" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={MUSCULO_CIRCULATORY_META[id]?.ariaLabel}>
          {/* Center simplified anatomical figure */}
          {/* Head (Axial - Navy) */}
          <circle cx="330" cy="40" r="22" fill="#1B3B6F" opacity="0.9" />
          {/* Spine (Axial - Navy) */}
          <line x1="330" y1="62" x2="330" y2="148" stroke="#1B3B6F" strokeWidth="8" strokeLinecap="round" />
          {/* Discs ticks along spine */}
          {[76, 88, 100, 112, 124, 136].map((y) => (
            <line key={y} x1="325" y1={y} x2="335" y2={y} stroke="#FFFFFF" strokeWidth="1.5" />
          ))}
          {/* Ribcage (Axial - Navy) */}
          <ellipse cx="330" cy="96" rx="28" ry="24" fill="none" stroke="#1B3B6F" strokeWidth="3.5" />
          <line x1="304" y1="88" x2="356" y2="88" stroke="#1B3B6F" strokeWidth="2" />
          <line x1="302" y1="98" x2="358" y2="98" stroke="#1B3B6F" strokeWidth="2" />
          <line x1="306" y1="108" x2="354" y2="108" stroke="#1B3B6F" strokeWidth="2" />

          {/* Appendicular (Amber/Teal): Shoulders, Arms, Pelvis, Legs */}
          {/* Shoulder girdle */}
          <line x1="292" y1="70" x2="368" y2="70" stroke="#0F766E" strokeWidth="5" strokeLinecap="round" />
          {/* Arms */}
          <line x1="292" y1="70" x2="274" y2="146" stroke="#0F766E" strokeWidth="5" strokeLinecap="round" />
          <line x1="368" y1="70" x2="386" y2="146" stroke="#0F766E" strokeWidth="5" strokeLinecap="round" />
          {/* Pelvis girdle */}
          <path d="M 304 146 L 356 146 L 348 164 L 312 164 Z" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2.5" />
          {/* Legs */}
          <line x1="316" y1="164" x2="306" y2="232" stroke="#0F766E" strokeWidth="6" strokeLinecap="round" />
          <line x1="344" y1="164" x2="354" y2="232" stroke="#0F766E" strokeWidth="6" strokeLinecap="round" />

          {/* Left Box: Axial Skeleton */}
          <rect x="12" y="22" width="244" height="196" rx="6" fill="#EEF2F7" stroke="#94A3B8" strokeWidth="1.3" />
          <text x="26" y="46" fontSize="13" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>
            ① 몸통골격 (중심축 · 남색)
          </text>
          <text x="26" y="68" fontSize="11" fill="#52525B" style={{ fontFamily: SVG_FONT }}>
            필기: &ldquo;뼈대가 되는 골격&rdquo;
          </text>
          <text x="26" y="96" fontSize="11.5" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            • 머리뼈 (뇌 보호)
          </text>
          <text x="26" y="122" fontSize="11.5" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>
            • 척주 (★ 형광펜 강조!)
          </text>
          <text x="36" y="142" fontSize="10.8" fill="#27272A" style={{ fontFamily: SVG_FONT }}>
            척수 지지·보호,
          </text>
          <text x="36" y="160" fontSize="10.8" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>
            33개 등뼈(척추뼈) + 디스크
          </text>
          <text x="26" y="188" fontSize="11.5" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            • 가슴우리 (흉곽 · 심장/폐 보호)
          </text>
          <line x1="256" y1="96" x2="302" y2="96" stroke="#1B3B6F" strokeWidth="1.5" strokeDasharray="3 2" />

          {/* Right Box: Appendicular Skeleton */}
          <rect x="404" y="22" width="244" height="196" rx="6" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.3" />
          <text x="418" y="46" fontSize="13" fontWeight="700" fill="#0F766E" style={{ fontFamily: SVG_FONT }}>
            ② 부속지골격 (사지 · 청록색)
          </text>
          <text x="418" y="68" fontSize="11" fill="#52525B" style={{ fontFamily: SVG_FONT }}>
            필기: &ldquo;말단부위 (손가락, 발가락...)&rdquo;
          </text>
          <text x="418" y="98" fontSize="11.5" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            • 팔이음뼈 (어깨·쇄골)
          </text>
          <text x="418" y="124" fontSize="11.5" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            • 팔 · 손뼈 (상지)
          </text>
          <text x="418" y="150" fontSize="11.5" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            • 다리이음뼈 (골반)
          </text>
          <text x="418" y="176" fontSize="11.5" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            • 다리 · 발뼈 (하지)
          </text>
          <line x1="368" y1="100" x2="404" y2="100" stroke="#0F766E" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
      );

    case 'sarcomere-sliding':
      return (
        <svg viewBox="0 0 660 235" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={MUSCULO_CIRCULATORY_META[id]?.ariaLabel}>
          {/* Top: Relaxed Sarcomere */}
          <rect x="10" y="10" width="640" height="102" rx="6" fill="#FFFFFF" stroke="#D6D3CD" />
          <text x="26" y="30" fontSize="12" fontWeight="700" fill="#52525B" style={{ fontFamily: SVG_FONT }}>
            1. 이완 상태 (Z선 사이 넓음 · 액틴과 미오신이 적게 겹침)
          </text>
          {/* Z-lines */}
          <line x1="90" y1="42" x2="90" y2="98" stroke="#18181B" strokeWidth="4" />
          <line x1="570" y1="42" x2="570" y2="98" stroke="#18181B" strokeWidth="4" />
          <text x="72" y="75" fontSize="11" fontWeight="700" fill="#18181B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>Z선</text>
          <text x="588" y="75" fontSize="11" fontWeight="700" fill="#18181B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>Z선</text>
          {/* Thin Actin filaments (blue) */}
          {[50, 70, 90].map((y) => (
            <g key={y}>
              <line x1="92" y1={y} x2="265" y2={y} stroke="#0284C7" strokeWidth="3" />
              <line x1="395" y1={y} x2="568" y2={y} stroke="#0284C7" strokeWidth="3" />
            </g>
          ))}
          {/* Thick Myosin filaments (crimson) */}
          {[60, 80].map((y) => (
            <line key={y} x1="225" y1={y} x2="435" y2={y} stroke="#B91C1C" strokeWidth="6" strokeLinecap="round" />
          ))}
          <text x="175" y="45" fontSize="10" fontWeight="700" fill="#0369A1" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>가는 액틴 섬유</text>
          <text x="330" y="54" fontSize="10" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>굵은 미오신 섬유</text>

          {/* Center arrow */}
          <text x="330" y="126" fontSize="11" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            ▼ Ca²⁺ 방출 + ATP 분해 → 미오신 머리가 액틴을 안쪽으로 당김 (활주설) ▼
          </text>

          {/* Bottom: Contracted Sarcomere */}
          <rect x="10" y="134" width="640" height="94" rx="6" fill="#EEF2F7" stroke="#94A3B8" />
          <text x="26" y="154" fontSize="12" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>
            2. 수축 상태 (Z선이 안쪽으로 당겨져 마디 짧아짐! 단, 섬유 자체 길이는 그대로)
          </text>
          {/* Closer Z-lines */}
          <line x1="160" y1="164" x2="160" y2="216" stroke="#18181B" strokeWidth="4" />
          <line x1="500" y1="164" x2="500" y2="216" stroke="#18181B" strokeWidth="4" />
          {/* Inward arrows */}
          <text x="132" y="195" fontSize="12" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>Z선 →</text>
          <text x="528" y="195" fontSize="12" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>← Z선</text>
          {/* Actin filaments slid inward */}
          {[172, 192, 212].map((y) => (
            <g key={y}>
              <line x1="162" y1={y} x2="326" y2={y} stroke="#0284C7" strokeWidth="3" />
              <line x1="334" y1={y} x2="498" y2={y} stroke="#0284C7" strokeWidth="3" />
            </g>
          ))}
          {/* Thick Myosin same length */}
          {[182, 202].map((y) => (
            <line key={y} x1="225" y1={y} x2="435" y2={y} stroke="#B91C1C" strokeWidth="6" strokeLinecap="round" />
          ))}
        </svg>
      );

    case 'slow-vs-fast-muscle':
      return (
        <svg viewBox="0 0 660 215" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={MUSCULO_CIRCULATORY_META[id]?.ariaLabel}>
          {/* Left: Slow-twitch */}
          <rect x="10" y="10" width="312" height="195" rx="6" fill="#FDF7F5" stroke="#EBCAC3" strokeWidth="1.4" />
          <text x="26" y="34" fontSize="13" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>
            지근 섬유 (마라톤 · 지구력)
          </text>
          {/* Small dark-red cross section + lots of capillaries/mitochondria */}
          <circle cx="88" cy="112" r="34" fill="#DC2626" opacity="0.82" stroke="#7F1D1D" strokeWidth="2" />
          {/* Capillaries around it */}
          {[
            [52, 92], [124, 92], [54, 134], [122, 134], [88, 72], [88, 152],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="5.5" fill="#FCA5A5" stroke="#B91C1C" strokeWidth="1.2" />
          ))}
          {/* Mitochondria inside */}
          <ellipse cx="78" cy="106" rx="7" ry="4" fill="#FEF08A" />
          <ellipse cx="98" cy="116" rx="7" ry="4" fill="#FEF08A" />
          <ellipse cx="86" cy="124" rx="7" ry="4" fill="#FEF08A" />
          <text x="88" y="175" fontSize="10" fontWeight="700" fill="#7F1D1D" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            지름 작음 · 붉은색(미오글로빈↑)
          </text>

          <text x="148" y="76" fontSize="11.2" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>• 모세혈관·미토콘드리아 풍부</text>
          <text x="148" y="100" fontSize="11.2" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>• 대사: 산소 호흡</text>
          <text x="148" y="124" fontSize="11.2" fill="#27272A" style={{ fontFamily: SVG_FONT }}>• 에너지: 느림, 꾸준함</text>
          <text x="148" y="148" fontSize="11.2" fontWeight="700" fill="#14532D" style={{ fontFamily: SVG_FONT }}>• 지속성: 높음 (긴 단일수축)</text>

          {/* Right: Fast-twitch */}
          <rect x="338" y="10" width="312" height="195" rx="6" fill="#FFFFFF" stroke="#D6D3CD" strokeWidth="1.4" />
          <text x="354" y="34" fontSize="13" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>
            속근 섬유 (역도 · 순간 폭발력)
          </text>
          {/* Large pale/white cross section + few capillaries */}
          <circle cx="418" cy="112" r="48" fill="#F4F4F5" stroke="#71717A" strokeWidth="2.2" />
          <circle cx="372" cy="84" r="5" fill="#FCA5A5" stroke="#B91C1C" strokeWidth="1" />
          <circle cx="464" cy="138" r="5" fill="#FCA5A5" stroke="#B91C1C" strokeWidth="1" />
          <ellipse cx="418" cy="112" rx="7" ry="4" fill="#FDE047" />
          <text x="418" y="178" fontSize="10" fontWeight="700" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            지름 큼 · 백색(미오글로빈 적음)
          </text>

          <text x="484" y="76" fontSize="11.2" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>• 모세혈관·미오글로빈 적음</text>
          <text x="484" y="100" fontSize="11.2" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>• 대사: 무산소 대사</text>
          <text x="484" y="124" fontSize="11.2" fill="#27272A" style={{ fontFamily: SVG_FONT }}>• 에너지: 빠름, 폭발적</text>
          <text x="484" y="148" fontSize="11.2" fontWeight="700" fill="#B45309" style={{ fontFamily: SVG_FONT }}>• 지속성: 낮음 (짧은 단일수축)</text>
        </svg>
      );

    case 'heart-circulation':
      return (
        <svg viewBox="0 0 660 265" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={MUSCULO_CIRCULATORY_META[id]?.ariaLabel}>
          {/* Top: Lungs */}
          <rect x="235" y="10" width="190" height="36" rx="18" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.6" />
          <text x="330" y="33" fontSize="12" fontWeight="700" fill="#0F766E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            폐 (CO₂ 배출 · O₂ 획득)
          </text>

          {/* Bottom: Body tissues */}
          <rect x="215" y="220" width="230" height="36" rx="18" fill="#FAF9F6" stroke="#52525B" strokeWidth="1.6" />
          <text x="330" y="242" fontSize="12" fontWeight="700" fill="#18181B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            온몸 조직 (O₂ 공급 · CO₂ 회수)
          </text>

          {/* Heart 4 Chambers Box */}
          {/* Right Side of Heart (Viewer's Left) = Deoxygenated Blue */}
          <rect x="218" y="72" width="108" height="56" rx="4" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
          <text x="272" y="96" fontSize="12" fontWeight="700" fill="#1E3A8A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>우심방</text>
          <text x="272" y="114" fontSize="9.8" fill="#1D4ED8" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>★ 동방결절(Pacemaker)</text>
          {/* Pacemaker star dot */}
          <circle cx="230" cy="84" r="5" fill="#EAB308" stroke="#854D0E" strokeWidth="1.2" />

          <rect x="218" y="138" width="108" height="58" rx="4" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
          <text x="272" y="166" fontSize="12" fontWeight="700" fill="#1E3A8A" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>우심실</text>
          <text x="272" y="184" fontSize="10" fill="#1D4ED8" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>폐로 펌프질</text>

          {/* Left Side of Heart (Viewer's Right) = Oxygenated Red */}
          <rect x="334" y="72" width="108" height="56" rx="4" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="2" />
          <text x="388" y="96" fontSize="12" fontWeight="700" fill="#7F1D1D" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>좌심방</text>
          <text x="388" y="114" fontSize="10" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>폐정맥(산소혈)</text>

          <rect x="334" y="138" width="108" height="58" rx="4" fill="#FECACA" stroke="#B91C1C" strokeWidth="2" />
          <text x="388" y="166" fontSize="12" fontWeight="700" fill="#7F1D1D" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>좌심실</text>
          <text x="388" y="184" fontSize="10" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>대동맥(온몸 펌프)</text>

          {/* AV Valves badges */}
          <rect x="242" y="126" width="60" height="15" rx="3" fill="#18181B" />
          <text x="272" y="137" fontSize="9.5" fontWeight="700" fill="#FFFFFF" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>방실판막</text>
          <rect x="358" y="126" width="60" height="15" rx="3" fill="#18181B" />
          <text x="388" y="137" fontSize="9.5" fontWeight="700" fill="#FFFFFF" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>방실판막</text>

          {/* Pulmonary Circulation Arrows (Right Ventricle -> Lungs -> Left Atrium) */}
          <path d="M 218 166 L 148 166 L 148 28 L 232 28" fill="none" stroke="#1D4ED8" strokeWidth="2.4" />
          <polygon points="228,23 237,28 228,33" fill="#1D4ED8" />
          <text x="156" y="64" fontSize="11" fontWeight="700" fill="#1D4ED8" style={{ fontFamily: SVG_FONT }}>폐동맥</text>
          <text x="156" y="79" fontSize="9.8" fill="#52525B" style={{ fontFamily: SVG_FONT }}>(반월판막)</text>

          <path d="M 426 28 L 512 28 L 512 98 L 446 98" fill="none" stroke="#B91C1C" strokeWidth="2.4" />
          <polygon points="450,93 441,98 450,103" fill="#B91C1C" />
          <text x="522" y="66" fontSize="11" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>폐순환 귀환</text>
          <text x="522" y="82" fontSize="10" fill="#52525B" style={{ fontFamily: SVG_FONT }}>(폐정맥 · O₂ 풍부)</text>

          {/* Systemic Circulation Arrows (Left Ventricle -> Body -> Right Atrium) */}
          <path d="M 442 166 L 512 166 L 512 238 L 448 238" fill="none" stroke="#B91C1C" strokeWidth="2.6" />
          <polygon points="452,233 443,238 452,243" fill="#B91C1C" />
          <text x="522" y="198" fontSize="11" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>체순환 출발</text>
          <text x="522" y="214" fontSize="10" fill="#52525B" style={{ fontFamily: SVG_FONT }}>(대동맥 · 반월판막)</text>

          <path d="M 215 238 L 96 238 L 96 98 L 214 98" fill="none" stroke="#1D4ED8" strokeWidth="2.4" />
          <polygon points="210,93 219,98 210,103" fill="#1D4ED8" />
          <text x="88" y="176" fontSize="11" fontWeight="700" fill="#1D4ED8" textAnchor="end" style={{ fontFamily: SVG_FONT }}>대정맥</text>
          <text x="88" y="192" fontSize="9.8" fill="#52525B" textAnchor="end" style={{ fontFamily: SVG_FONT }}>(온몸 → 우심방)</text>

          {/* Valve rule note */}
          <text x="14" y="40" fontSize="10.5" fontWeight="700" fill="#18181B" style={{ fontFamily: SVG_FONT }}>
            4개 판막 공통기능:
          </text>
          <text x="14" y="56" fontSize="11" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>
            &ldquo;혈액 역류 방지!&rdquo;
          </text>
        </svg>
      );

    case 'blood-vessels':
      return (
        <svg viewBox="0 0 660 220" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={MUSCULO_CIRCULATORY_META[id]?.ariaLabel}>
          {/* 1. Artery */}
          <rect x="10" y="10" width="204" height="200" rx="6" fill="#FDF7F5" stroke="#EBCAC3" strokeWidth="1.3" />
          <text x="112" y="34" fontSize="13" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            1. 동맥 (심장 출발)
          </text>
          {/* Thick smooth muscle ring */}
          <circle cx="112" cy="100" r="42" fill="#FCA5A5" stroke="#B91C1C" strokeWidth="2.5" />
          <circle cx="112" cy="100" r="22" fill="#FFFFFF" stroke="#991B1B" strokeWidth="1.5" />
          <text x="112" y="104" fontSize="9.5" fontWeight="700" fill="#991B1B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>높은 혈압</text>
          <text x="112" y="164" fontSize="11.2" fontWeight="700" fill="#18181B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            두꺼운 평활근(근육층)
          </text>
          <text x="112" y="184" fontSize="10.2" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            심장에서 뿜는 높은 압력 견딤
          </text>

          {/* 2. Capillary */}
          <rect x="228" y="10" width="204" height="200" rx="6" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.3" />
          <text x="330" y="34" fontSize="13" fontWeight="700" fill="#0F766E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            2. 모세혈관 (그물망)
          </text>
          {/* Single-cell thin wall + diffusion arrows */}
          <circle cx="330" cy="100" r="20" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.2" strokeDasharray="6 2" />
          <text x="330" y="104" fontSize="9.5" fontWeight="700" fill="#0F766E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>단일세포</text>
          {/* Diffusion arrows */}
          <line x1="278" y1="100" x2="306" y2="100" stroke="#0F766E" strokeWidth="1.8" />
          <line x1="354" y1="100" x2="382" y2="100" stroke="#0F766E" strokeWidth="1.8" />
          <text x="276" y="88" fontSize="9.5" fontWeight="700" fill="#0F766E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>O₂·영양</text>
          <text x="386" y="88" fontSize="9.5" fontWeight="700" fill="#0F766E" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>CO₂ 교환</text>
          <text x="330" y="164" fontSize="11.2" fontWeight="700" fill="#18181B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            한 층의 내피세포(단일세포)
          </text>
          <text x="330" y="184" fontSize="10.2" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            영양소 · 기체 안팎으로 쉽게 확산
          </text>

          {/* 3. Vein */}
          <rect x="446" y="10" width="204" height="200" rx="6" fill="#EEF2F7" stroke="#94A3B8" strokeWidth="1.3" />
          <text x="548" y="34" fontSize="13" fontWeight="700" fill="#1B3B6F" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            3. 정맥 (심장 귀환)
          </text>
          {/* Longitudinal vein tube with valve flaps */}
          <rect x="524" y="54" width="48" height="84" rx="4" fill="#FFFFFF" stroke="#1B3B6F" strokeWidth="2.2" />
          {/* Valve flaps pointing UP */}
          <path d="M 526 106 L 544 86 M 570 106 L 552 86" stroke="#B91C1C" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 548 128 L 548 64" stroke="#1D4ED8" strokeWidth="1.8" strokeDasharray="3 2" />
          <polygon points="543,68 548,58 553,68" fill="#1D4ED8" />
          <text x="598" y="96" fontSize="10" fontWeight="700" fill="#B91C1C" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>정맥판막</text>
          <text x="548" y="164" fontSize="11.2" fontWeight="700" fill="#18181B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            얇은 벽 + ★ 정맥판막
          </text>
          <text x="548" y="184" fontSize="10.2" fill="#52525B" textAnchor="middle" style={{ fontFamily: SVG_FONT }}>
            낮은 혈압 → 역류 방지 · 골격근 도움
          </text>
        </svg>
      );

    case 'vessel-pressure':
      return (
        <svg viewBox="0 0 660 250" width="100%" className="block max-w-[640px] mx-auto h-auto" role="img" aria-label={MUSCULO_CIRCULATORY_META[id]?.ariaLabel}>
          {['동맥', '세동맥', '모세혈관', '세정맥', '정맥'].map((label, i) => {
            const x = 110 + i * 105;
            return (
              <g key={label}>
                {i === 2 && (
                  <rect x={x - 52} y="24" width="104" height="206" fill="#EEF2F7" opacity="0.85" />
                )}
                <line x1={x - 52} y1="24" x2={x - 52} y2="230" stroke="#D6D3CD" strokeWidth="1" />
                <text x={x} y="16" textAnchor="middle" fontSize="12" fontWeight={i === 2 ? '700' : '600'} fill={i === 2 ? '#1B3B6F' : '#18181B'} style={{ fontFamily: SVG_FONT }}>
                  {label}
                </text>
              </g>
            );
          })}
          <line x1="582" y1="24" x2="582" y2="230" stroke="#D6D3CD" strokeWidth="1" />
          <line x1="16" y1="24" x2="582" y2="24" stroke="#18181B" strokeWidth="1.2" />
          <line x1="16" y1="92" x2="582" y2="92" stroke="#D6D3CD" strokeWidth="1" />
          <line x1="16" y1="160" x2="582" y2="160" stroke="#D6D3CD" strokeWidth="1" />
          <line x1="16" y1="230" x2="582" y2="230" stroke="#18181B" strokeWidth="1.2" />

          <text x="18" y="62" fontSize="12" fontWeight="700" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>혈압</text>
          <text x="18" y="130" fontSize="11.5" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>혈액 속도</text>
          <text x="18" y="192" fontSize="11.5" fontWeight="700" fill="#0F766E" style={{ fontFamily: SVG_FONT }}>혈관의</text>
          <text x="18" y="208" fontSize="11.5" fontWeight="700" fill="#0F766E" style={{ fontFamily: SVG_FONT }}>총단면적</text>

          <path d="M 65 44 L 82 32 L 96 52 L 112 34 L 128 54 L 146 40 L 165 60 L 185 52 L 205 68 C 245 76, 300 80, 380 83 L 570 86" fill="none" stroke="#B91C1C" strokeWidth="2.4" />
          <text x="110" y="82" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>높음 (맥동)</text>
          <text x="530" y="77" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="#B91C1C" style={{ fontFamily: SVG_FONT }}>낮음 (최저)</text>

          <path d="M 65 106 C 140 104, 210 112, 265 138 C 300 152, 345 152, 380 144 C 440 132, 505 122, 570 114" fill="none" stroke="#1B3B6F" strokeWidth="2.4" />
          <text x="110" y="126" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>높음</text>
          <text x="320" y="137" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>최저 (확산 유리)</text>
          <text x="530" y="138" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="#1B3B6F" style={{ fontFamily: SVG_FONT }}>중간</text>

          <path d="M 65 222 C 150 220, 225 212, 275 186 C 305 168, 338 168, 370 186 C 425 212, 495 220, 570 222" fill="none" stroke="#0F766E" strokeWidth="2.4" />
          <text x="110" y="212" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="#0F766E" style={{ fontFamily: SVG_FONT }}>낮음</text>
          <text x="320" y="206" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#0F766E" style={{ fontFamily: SVG_FONT }}>최고 (최대 표면적)</text>
          <text x="530" y="212" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="#0F766E" style={{ fontFamily: SVG_FONT }}>낮음</text>

          <text x="594" y="128" fontSize="11" fill="#52525B" style={{ fontFamily: SVG_FONT }}>혈류 →</text>
        </svg>
      );

    default:
      return null;
  }
};
