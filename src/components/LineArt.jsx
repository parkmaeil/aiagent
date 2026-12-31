import React from "react";

/*
  이츠코딩 라인 일러스트: 흰 바탕 + 민트 선.
  사진 대신 코드로 그린 그림이라 가볍고, 로고의 알약과 < / > 를 그대로 이어 씁니다.
*/
const M = "#2EC4B6"; // 민트 선
const MD = "#0F8F82"; // 진한 민트 (작은 강조)
const N = "#0B1A2A"; // 남색 (아주 작게만)
const F = "#E8F6F3"; // 연민트 면

const line = { fill: "none", stroke: M, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };

/* 첫 화면: 로고 알약 + 문서 → 벡터 → 답변으로 이어지는 흐름 */
export function HeroArt({ className = "" }) {
  return (
    <svg viewBox="0 0 760 560" className={`ic-draw ${className}`} aria-hidden="true">
      {/* 큰 알약과 </> */}
      <rect x="150" y="130" width="460" height="300" rx="150" {...line} strokeWidth="2.5" pathLength="1" />
      <g {...line} strokeWidth="14" opacity=".85">
        <path className="ic-d2" d="M318 214 L248 280 L318 346" pathLength="1" />
        <path className="ic-d3" d="M410 190 L352 370" pathLength="1" />
        <path className="ic-d4" d="M444 214 L514 280 L444 346" pathLength="1" />
      </g>

      {/* 궤도 */}
      <ellipse cx="380" cy="280" rx="350" ry="230" {...line} strokeWidth="1.25" strokeDasharray="2 9" opacity=".7" />

      {/* 문서 카드 (왼쪽 위) */}
      <g className="ic-float1">
        <rect x="40" y="60" width="132" height="96" rx="14" fill="#fff" stroke={M} strokeWidth="2" />
        <path d="M62 88 H128 M62 106 H150 M62 124 H116" {...line} />
        <rect x="132" y="80" width="22" height="22" rx="6" fill={F} />
        <text x="62" y="148" fontSize="11" fontWeight="700" fill={MD} fontFamily="Pretendard, sans-serif">manual.md</text>
      </g>

      {/* 벡터 점 (왼쪽 아래) */}
      <g className="ic-float2">
        <rect x="30" y="398" width="150" height="92" rx="14" fill="#fff" stroke={M} strokeWidth="2" />
        {[
          [56, 426], [80, 446], [104, 424], [128, 452], [152, 432],
          [64, 466], [92, 470], [120, 430], [146, 470],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 3 ? 6 : 4} fill={i === 3 ? M : F} stroke={M} strokeWidth="1.5" />
        ))}
        <path d="M104 424 L128 452 L152 432" {...line} strokeWidth="1.5" />
      </g>

      {/* 답변 말풍선 (오른쪽 위) */}
      <g className="ic-float3">
        <rect x="590" y="70" width="150" height="74" rx="16" fill="#fff" stroke={M} strokeWidth="2" />
        <path d="M614 154 L626 144 H648" {...line} />
        <path d="M612 98 H714 M612 118 H684" {...line} />
        <circle cx="722" cy="118" r="6" fill={M} />
      </g>

      {/* 서버 (오른쪽 아래) */}
      <g className="ic-float1">
        <rect x="604" y="402" width="124" height="34" rx="10" fill="#fff" stroke={M} strokeWidth="2" />
        <rect x="604" y="446" width="124" height="34" rx="10" fill="#fff" stroke={M} strokeWidth="2" />
        <circle cx="626" cy="419" r="4" fill={M} />
        <circle cx="626" cy="463" r="4" fill={M} />
        <path d="M646 419 H704 M646 463 H690" {...line} strokeWidth="1.5" />
      </g>

      {/* 연결선 */}
      <g {...line} strokeWidth="1.5" strokeDasharray="4 6" opacity=".9">
        <path d="M172 120 C 210 130 220 160 236 190" />
        <path d="M180 440 C 220 440 236 420 250 392" />
        <path d="M590 108 C 560 120 548 150 540 180" />
        <path d="M604 440 C 570 440 548 420 520 392" />
      </g>
    </svg>
  );
}

/* 사업 분야 카드 그림 */
export function BizArt({ kind }) {
  const frame = (children) => (
    <svg viewBox="0 0 400 225" className="block w-full h-auto" aria-hidden="true">
      <rect width="400" height="225" fill="#F3F9F7" />
      <circle cx="350" cy="40" r="70" fill={F} opacity=".7" />
      <circle cx="40" cy="210" r="56" fill={F} opacity=".7" />
      {children}
    </svg>
  );
  if (kind === "contents")
    return frame(
      <>
        {/* 코드 창 */}
        <rect x="120" y="42" width="200" height="132" rx="12" fill="#fff" stroke={M} strokeWidth="2" />
        <path d="M120 64 H320" {...line} strokeWidth="1.5" />
        <circle cx="136" cy="53" r="3.5" fill={M} />
        <circle cx="148" cy="53" r="3.5" fill={F} stroke={M} strokeWidth="1" />
        <circle cx="160" cy="53" r="3.5" fill={F} stroke={M} strokeWidth="1" />
        <g {...line} strokeWidth="2.5">
          <path d="M170 98 L152 114 L170 130" />
          <path d="M210 90 L196 138" />
          <path d="M236 98 L254 114 L236 130" />
        </g>
        <path d="M272 96 H300 M272 112 H292 M272 128 H304" {...line} strokeWidth="1.5" opacity=".7" />
        {/* 책 */}
        <rect x="56" y="150" width="88" height="14" rx="3" fill="#fff" stroke={M} strokeWidth="2" />
        <rect x="62" y="136" width="80" height="14" rx="3" fill={F} stroke={M} strokeWidth="2" />
        <rect x="58" y="122" width="72" height="14" rx="3" fill="#fff" stroke={M} strokeWidth="2" />
        {/* 재생 버튼 */}
        <circle cx="336" cy="160" r="20" fill="#fff" stroke={M} strokeWidth="2" />
        <path d="M331 151 L345 160 L331 169 Z" fill={M} />
      </>
    );
  if (kind === "consulting")
    return frame(
      <>
        {/* 회사 건물 */}
        <rect x="58" y="70" width="84" height="104" rx="6" fill="#fff" stroke={M} strokeWidth="2" />
        <g fill={F} stroke={M} strokeWidth="1.5">
          {[86, 110, 134].map((y) => [74, 104].map((x) => <rect key={x + "-" + y} x={x} y={y} width="20" height="14" rx="2" />))}
        </g>
        <path d="M44 174 H156" {...line} />
        {/* AI 노드 */}
        <circle cx="300" cy="112" r="44" fill="#fff" stroke={M} strokeWidth="2" />
        <circle cx="300" cy="112" r="28" fill={F} stroke={M} strokeWidth="1.5" strokeDasharray="3 5" />
        <path d="M306 94 L292 130" {...line} strokeWidth="3" />
        {[[300, 52], [356, 96], [344, 162], [258, 160]].map(([x, y], i) => (
          <g key={i}>
            <path d={`M300 112 L${x} ${y}`} {...line} strokeWidth="1.25" opacity=".6" />
            <circle cx={x} cy={y} r="6" fill="#fff" stroke={M} strokeWidth="2" />
          </g>
        ))}
        {/* 연결 */}
        <path d="M142 112 C 190 92 214 92 256 108" {...line} strokeDasharray="5 6" />
        <path d="M244 104 L256 108 L248 118" {...line} />
        <rect x="170" y="128" width="64" height="30" rx="10" fill="#fff" stroke={M} strokeWidth="1.5" />
        <path d="M182 140 H222 M182 148 H208" {...line} strokeWidth="1.25" />
      </>
    );
  return frame(
    <>
      {/* 강의 화면 */}
      <rect x="74" y="46" width="170" height="112" rx="10" fill="#fff" stroke={M} strokeWidth="2" />
      <path d="M140 84 L176 102 L140 120 Z" fill={F} stroke={M} strokeWidth="2" strokeLinejoin="round" />
      <path d="M126 158 L116 176 M192 158 L202 176 M100 176 H218" {...line} />
      {/* 성장 계단 */}
      <path d="M270 172 V146 H298 V120 H326 V94 H354 V68" {...line} strokeWidth="2.5" />
      <circle cx="354" cy="62" r="7" fill={M} />
      <path d="M262 176 H372" {...line} strokeWidth="1.5" />
      {/* 학사모 */}
      <path d="M300 44 L326 32 L352 44 L326 56 Z" fill="#fff" stroke={M} strokeWidth="2" strokeLinejoin="round" />
      <path d="M312 50 V60 C 320 66 332 66 340 60 V50" {...line} strokeWidth="1.75" />
    </>
  );
}

/* 일하는 방식: 위로 오르는 선 */
export function GrowthArt({ className = "" }) {
  return (
    <svg viewBox="0 0 520 220" className={className} aria-hidden="true">
      <path d="M20 190 C 120 186 150 150 210 140 S 320 120 360 80 S 450 40 500 26" {...line} strokeWidth="2.5" />
      <path d="M484 18 L502 25 L492 42" {...line} strokeWidth="2.5" />
      {[[70, 186], [210, 140], [360, 80]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="18" fill="#fff" stroke={M} strokeWidth="2" />
          <text x={x} y={y + 6} textAnchor="middle" fontSize="18" fontWeight="900" fill={MD} fontFamily="Pretendard, sans-serif">
            {["<", "/", ">"][i]}
          </text>
        </g>
      ))}
      <path d="M20 200 H500" stroke={M} strokeWidth="1" strokeDasharray="2 8" opacity=".6" />
    </svg>
  );
}

/* 문의 띠: 남색 위 민트 연결망 */
export function NetworkArt({ className = "" }) {
  const nodes = [
    [80, 60], [210, 40], [330, 110], [460, 50], [560, 150], [420, 220], [250, 200], [120, 170], [620, 60], [680, 230],
  ];
  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 8], [2, 4], [4, 5], [5, 6], [6, 7], [7, 0], [2, 6], [4, 9], [8, 4],
  ];
  return (
    <svg viewBox="0 0 720 280" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <g stroke={M} strokeWidth="1.25" opacity=".45">
        {edges.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
        ))}
      </g>
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 2 || i === 4 ? 7 : 4} fill={i === 2 || i === 4 ? M : N} stroke={M} strokeWidth="1.5" />
      ))}
      <rect x="286" y="78" width="88" height="64" rx="32" fill="none" stroke={M} strokeWidth="2" opacity=".8" />
      <path d="M318 98 L304 110 L318 122 M336 94 L326 126 M342 98 L356 110 L342 122" fill="none" stroke={M} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
