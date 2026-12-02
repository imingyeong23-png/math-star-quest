import React from 'react';
import { VisualData } from '../types';

interface VisualAidProps {
  data?: VisualData;
}

/**
 * 2022 개정 초등 2학년 수학 교과서 기준 가로축 분류 기준명 추론
 */
function inferCategory(labels: string[], caption?: string): string {
  const text = (labels.join(',') + ' ' + (caption || '')).toLowerCase();
  if (/장미|튤립|무궁화|백합|나팔꽃|해바라기|민들레|국화|꽃/.test(text)) return '꽃';
  if (/축구|농구|수영|배드민턴|줄넘기|달리기|피구|야구|태권도|이어달리기|줄다리기|운동|경기/.test(text)) return '운동';
  if (/사과|배|감|포도|딸기|바나나|귤|수박|복숭아|과일/.test(text)) return '과일';
  if (/봄|여름|가을|겨울|계절/.test(text)) return '계절';
  if (/강아지|고양이|토끼|햄스터|다람쥐|동물/.test(text)) return '동물';
  if (/피아노|바이올린|실로폰|탬버린|악기/.test(text)) return '악기';
  if (/미국|영국|호주|일본|독일|중국|나라/.test(text)) return '나라';
  if (/독서|게임|음악|운동|취미/.test(text)) return '취미';
  if (/생크림|치즈|초코|딸기|케이크/.test(text)) return '케이크';
  if (/빨강|파랑|노랑|초록|색깔/.test(text)) return '색깔';
  if (/로봇|미술|음악|체육|동아리/.test(text)) return '동아리';
  if (/떡볶이|김밥|만두|어묵|간식|분식/.test(text)) return '간식';
  if (/동화책|위인전|만화책|과학책|도서|책/.test(text)) return '도서';
  if (/국어|수학|바른생활|슬기로운생활|과목/.test(text)) return '과목';
  if (/맑음|흐림|비|눈|날씨/.test(text)) return '날씨';
  if (/사과맛|포도맛|오렌지맛|주스/.test(text)) return '주스';
  return '항목';
}

/**
 * 교과서 대각선 모서리 칸 세로축 항목명/단위 추론 (기본: '학생 수(명)')
 */
function inferYHeader(unit?: string, caption?: string): string {
  if (unit) {
    const clean = unit.replace(/[()]/g, '').trim();
    if (clean === '일') return '날수(일)';
    if (clean === '개') {
      if (caption && caption.includes('화분')) return '화분 수(개)';
      if (caption && caption.includes('주스')) return '주스 수(개)';
      return '개수(개)';
    }
    if (clean === '권') return '책 수(권)';
    if (clean === '그루') return '나무 수(그루)';
    if (clean === '명') return '학생 수(명)';
    return `수량(${clean})`;
  }
  if (caption && caption.includes('날씨')) return '날수(일)';
  if (caption && caption.includes('화분')) return '화분 수(개)';
  return '학생 수(명)';
}

/**
 * 교과서 표준 상단 제목 추출 (단위 및 부가설명 분리)
 */
function extractTitle(caption?: string): string {
  if (!caption) return '조사 자료 그래프';
  return (
    caption
      .replace(/\s*\([^)]*1개[^)]*\)/g, '')
      .replace(/\s*\([^)]*1명을[^)]*\)/g, '')
      .replace(/\s*\([^)]*숫자만[^)]*\)/g, '')
      .replace(/\[\s*(표|그래프|◯ 그래프|○ 그래프)\s*\]/g, '')
      .replace(/[<>[\]]/g, '')
      .trim() || '조사 자료 그래프'
  );
}

export const VisualAid: React.FC<VisualAidProps> = ({ data }) => {
  if (!data) return null;

  switch (data.type) {
    case 'clock': {
      const hour = data.hour || 12;
      const minute = data.minute || 0;
      // Calculate angles
      const minuteAngle = minute * 6; // 360 / 60
      const hourAngle = (hour % 12) * 30 + (minute / 60) * 30; // 360 / 12

      return (
        <div className="visual-card visual-clock-card">
          <svg viewBox="0 0 200 200" className="clock-svg" width="160" height="160">
            {/* Clock Face */}
            <circle cx="100" cy="100" r="90" fill="#FFFDF8" stroke="#4F46E5" strokeWidth="6" />
            <circle cx="100" cy="100" r="82" fill="none" stroke="#E0E7FF" strokeWidth="2" />

            {/* Hour Numbers 1 to 12 */}
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(num => {
              const angle = (num * 30 - 90) * (Math.PI / 180);
              const x = 100 + 68 * Math.cos(angle);
              const y = 100 + 68 * Math.sin(angle) + 5;
              return (
                <text
                  key={num}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="bold"
                  fill="#312E81"
                >
                  {num}
                </text>
              );
            })}

            {/* Hour hand (Short & Thick) */}
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="56"
              stroke="#E11D48"
              strokeWidth="6"
              strokeLinecap="round"
              transform={`rotate(${hourAngle} 100 100)`}
            />

            {/* Minute hand (Long & Sleek) */}
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="30"
              stroke="#2563EB"
              strokeWidth="4"
              strokeLinecap="round"
              transform={`rotate(${minuteAngle} 100 100)`}
            />

            {/* Center Pin */}
            <circle cx="100" cy="100" r="6" fill="#1E1B4B" />
          </svg>
          {data.caption && <div className="visual-caption">{data.caption}</div>}
        </div>
      );
    }

    case 'blocks': {
      const hundreds = data.hundreds || 0;
      const tens = data.tens || 0;
      const ones = data.ones || 0;

      return (
        <div className="visual-card visual-blocks-card">
          <div className="blocks-container">
            {hundreds > 0 && (
              <div className="block-group">
                <span className="block-group-label">백 모형 ({hundreds}개)</span>
                <div className="hundreds-wrap">
                  {Array.from({ length: hundreds }).map((_, i) => (
                    <div key={`h-${i}`} className="hundred-block" title="100 모형">
                      <div className="grid-10x10"></div>
                      <span>100</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tens > 0 && (
              <div className="block-group">
                <span className="block-group-label">십 모형 ({tens}개)</span>
                <div className="tens-wrap">
                  {Array.from({ length: tens }).map((_, i) => (
                    <div key={`t-${i}`} className="ten-block" title="10 모형">
                      <span>10</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {ones > 0 && (
              <div className="block-group">
                <span className="block-group-label">일 모형 ({ones}개)</span>
                <div className="ones-wrap">
                  {Array.from({ length: ones }).map((_, i) => (
                    <div key={`o-${i}`} className="one-block" title="1 모형">
                      1
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          {data.caption && <div className="visual-caption">{data.caption}</div>}
        </div>
      );
    }

    case 'coins': {
      const c100 = data.coins100 || 0;
      const c10 = data.coins10 || 0;
      const c1 = data.coins1 || 0;

      return (
        <div className="visual-card visual-coins-card">
          <div className="coins-container">
            {c100 > 0 && (
              <div className="coin-group">
                <div className="coin-row">
                  {Array.from({ length: c100 }).map((_, i) => (
                    <div key={`c100-${i}`} className="coin coin-100">100원</div>
                  ))}
                </div>
              </div>
            )}
            {c10 > 0 && (
              <div className="coin-group">
                <div className="coin-row">
                  {Array.from({ length: c10 }).map((_, i) => (
                    <div key={`c10-${i}`} className="coin coin-10">10원</div>
                  ))}
                </div>
              </div>
            )}
            {c1 > 0 && (
              <div className="coin-group">
                <div className="coin-row">
                  {Array.from({ length: c1 }).map((_, i) => (
                    <div key={`c1-${i}`} className="coin coin-1">1원</div>
                  ))}
                </div>
              </div>
            )}
          </div>
          {data.caption && <div className="visual-caption">{data.caption}</div>}
        </div>
      );
    }

    case 'shapes': {
      return (
        <div className="visual-card visual-shapes-card">
          {data.shapeType === 'triangle' && (
            <svg viewBox="0 0 160 120" width="160" height="120" className="shape-svg">
              <polygon points="80,15 20,105 140,105" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="4" />
              <circle cx="80" cy="15" r="4.5" fill="#DC2626" />
              <circle cx="20" cy="105" r="4.5" fill="#DC2626" />
              <circle cx="140" cy="105" r="4.5" fill="#DC2626" />
            </svg>
          )}

          {data.shapeType === 'quad' && (
            <svg viewBox="0 0 160 120" width="160" height="120" className="shape-svg">
              <rect x="25" y="20" width="110" height="80" rx="3" fill="#EFF6FF" stroke="#2563EB" strokeWidth="4" />
              <circle cx="25" cy="20" r="4.5" fill="#DC2626" />
              <circle cx="135" cy="20" r="4.5" fill="#DC2626" />
              <circle cx="25" cy="100" r="4.5" fill="#DC2626" />
              <circle cx="135" cy="100" r="4.5" fill="#DC2626" />
            </svg>
          )}

          {data.shapeType === 'circle' && (
            <svg viewBox="0 0 160 120" width="160" height="120" className="shape-svg">
              <circle cx="80" cy="60" r="46" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="4" />
            </svg>
          )}

          {data.shapeType === 'pentagon' && (
            <svg viewBox="0 0 160 130" width="160" height="130" className="shape-svg">
              <polygon points="80,15 145,55 120,115 40,115 15,55" fill="#F0FDF4" stroke="#10B981" strokeWidth="4" />
              <circle cx="80" cy="15" r="4.5" fill="#DC2626" />
              <circle cx="145" cy="55" r="4.5" fill="#DC2626" />
              <circle cx="120" cy="115" r="4.5" fill="#DC2626" />
              <circle cx="40" cy="115" r="4.5" fill="#DC2626" />
              <circle cx="15" cy="55" r="4.5" fill="#DC2626" />
            </svg>
          )}

          {data.shapeType === 'hexagon' && (
            <svg viewBox="0 0 160 130" width="160" height="130" className="shape-svg">
              <polygon points="80,12 140,42 140,98 80,128 20,98 20,42" fill="#FAF5FF" stroke="#8B5CF6" strokeWidth="4" />
              <circle cx="80" cy="12" r="4.5" fill="#DC2626" />
              <circle cx="140" cy="42" r="4.5" fill="#DC2626" />
              <circle cx="140" cy="98" r="4.5" fill="#DC2626" />
              <circle cx="80" cy="128" r="4.5" fill="#DC2626" />
              <circle cx="20" cy="98" r="4.5" fill="#DC2626" />
              <circle cx="20" cy="42" r="4.5" fill="#DC2626" />
            </svg>
          )}

          {data.shapeType === 'tangram' && (
            <div className="tangram-preview">
              <svg viewBox="0 0 160 160" width="140" height="140">
                {/* 7 tangram pieces */}
                <polygon points="0,0 160,0 80,80" fill="#EF4444" stroke="#FFF" strokeWidth="2" />
                <polygon points="0,0 0,160 80,80" fill="#3B82F6" stroke="#FFF" strokeWidth="2" />
                <polygon points="80,80 120,40 160,80" fill="#10B981" stroke="#FFF" strokeWidth="2" />
                <polygon points="80,80 80,160 40,120" fill="#F59E0B" stroke="#FFF" strokeWidth="2" />
                <polygon points="120,40 160,0 160,80" fill="#8B5CF6" stroke="#FFF" strokeWidth="2" />
                <rect x="80" y="80" width="40" height="40" transform="rotate(45 80 80)" fill="#EC4899" stroke="#FFF" strokeWidth="2" />
                <polygon points="120,120 160,160 80,160" fill="#06B6D4" stroke="#FFF" strokeWidth="2" />
              </svg>
            </div>
          )}

          {data.shapeType === 'grid_2x2' && (
            <div className="shapes-grid-wrapper" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '8px 0' }}>
              <svg viewBox="0 0 200 200" width="170" height="170" style={{ maxWidth: '100%', height: 'auto' }}>
                {/* Outer frame */}
                <rect x="15" y="15" width="170" height="170" fill="#F8FAFC" stroke="#1E293B" strokeWidth="4" rx="4" />
                {/* 4 square cells with subtle light fills */}
                <rect x="17" y="17" width="81" height="81" fill="#EEF2FF" />
                <rect x="102" y="17" width="81" height="81" fill="#F0FDF4" />
                <rect x="17" y="102" width="81" height="81" fill="#FEFCE8" />
                <rect x="102" y="102" width="81" height="81" fill="#FFF1F2" />
                {/* Cross dividing lines */}
                <line x1="100" y1="15" x2="100" y2="185" stroke="#1E293B" strokeWidth="3.5" />
                <line x1="15" y1="100" x2="185" y2="100" stroke="#1E293B" strokeWidth="3.5" />
                {/* Outer crisp outline */}
                <rect x="15" y="15" width="170" height="170" fill="none" stroke="#1E293B" strokeWidth="4" rx="4" />
              </svg>
            </div>
          )}

          {data.caption && <div className="visual-caption">{data.caption}</div>}
        </div>
      );
    }

    case 'ruler': {
      const startCm = data.startCm !== undefined ? data.startCm : 0;
      const lengthCm = data.lengthCm !== undefined ? data.lengthCm : 5;
      const endCm = data.endCm !== undefined ? data.endCm : (startCm + lengthCm);
      const objName = data.objectName || '물건';

      // SVG coordinate constants
      // 0 to 10 cm, scale: 38px per 1cm. Total length = 380px.
      // originX (0cm mark) = 55. 10cm mark = 55 + 380 = 435.
      // ruler width = 450, left = 40.
      const originX = 55;
      const cmPx = 38;
      const maxCm = Math.max(10, Math.ceil(endCm));
      const rulerTotalWidth = maxCm * cmPx + 70;
      const startX = originX + startCm * cmPx;
      const endX = originX + endCm * cmPx;
      const objectWidth = Math.max(8, endX - startX);
      const isNail = objName.includes('못');
      const isPencil = objName.includes('연필');
      const isClip = objName.includes('클립');
      const isEraser = objName.includes('지우개');

      // Clean caption to avoid answer leak: remove "(6cm)", "(1cm부터...)" etc.
      const cleanCaption = data.caption
        ? data.caption
            .replace(/\s*\([^)]*cm[^)]*\)/gi, '')
            .replace(/\s*\([^)]*눈금[^)]*\)/gi, '')
            .replace(/[0-9]+\s*cm부터\s*[0-9]+\s*cm까지\s*놓인/g, '자의 눈금 위에 놓인')
            .trim()
        : `${objName}의 길이 재기`;

      return (
        <div className="visual-card visual-ruler-card" style={{ maxWidth: '520px', margin: '0 auto', padding: '12px 14px' }}>
          {/* Header with clean unit badge */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '4px', padding: '0 8px' }}>
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#374151' }}>
              📏 {objName}
            </span>
            <span style={{ fontSize: '12px', fontWeight: 600, color: '#6B7280', background: '#F3F4F6', padding: '2px 8px', borderRadius: '12px' }}>
              단위: cm
            </span>
          </div>

          <div style={{ width: '100%', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
            <svg
              viewBox={`0 0 ${rulerTotalWidth} 145`}
              style={{ width: '100%', minWidth: `${Math.min(rulerTotalWidth, 420)}px`, height: 'auto', display: 'block' }}
            >
              <defs>
                <linearGradient id="nailGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#94A3B8" />
                  <stop offset="50%" stopColor="#CBD5E1" />
                  <stop offset="100%" stopColor="#64748B" />
                </linearGradient>
                <linearGradient id="rulerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FEF9C3" />
                  <stop offset="100%" stopColor="#FDE68A" />
                </linearGradient>
              </defs>

              {/* Vertical Guide Alignment Lines from Object Ends to Ruler Edge */}
              <line
                x1={startX}
                y1={24}
                x2={startX}
                y2={75}
                stroke="#3B82F6"
                strokeWidth="1.6"
                strokeDasharray="3 3"
              />
              <line
                x1={endX}
                y1={24}
                x2={endX}
                y2={75}
                stroke="#3B82F6"
                strokeWidth="1.6"
                strokeDasharray="3 3"
              />

              {/* Object Drawing */}
              {isNail ? (
                <g className="ruler-object-nail">
                  {/* Nail Head (at startX) */}
                  <rect
                    x={startX - 1}
                    y={40}
                    width={5}
                    height={22}
                    rx={1.5}
                    fill="#334155"
                    stroke="#0F172A"
                    strokeWidth="1.2"
                  />
                  {/* Nail Shank/Body */}
                  <rect
                    x={startX + 4}
                    y={47}
                    width={Math.max(2, objectWidth - 14)}
                    height={8}
                    fill="url(#nailGrad)"
                    stroke="#475569"
                    strokeWidth="1"
                  />
                  {/* Nail Pointed Tip (at endX) */}
                  <polygon
                    points={`${endX - 10},47 ${endX},51 ${endX - 10},55`}
                    fill="#64748B"
                    stroke="#334155"
                    strokeWidth="1"
                  />
                  {/* Subtle label above nail without length */}
                  <text
                    x={(startX + endX) / 2}
                    y={32}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="bold"
                    fill="#1E293B"
                  >
                    {objName}
                  </text>
                </g>
              ) : isPencil ? (
                <g className="ruler-object-pencil">
                  {/* Eraser at startX */}
                  <rect x={startX} y={44} width={12} height={14} rx={2} fill="#FB7185" stroke="#E11D48" strokeWidth="1" />
                  {/* Ferrule */}
                  <rect x={startX + 12} y={44} width={6} height={14} fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1" />
                  {/* Body */}
                  <rect x={startX + 18} y={44} width={Math.max(2, objectWidth - 36)} height={14} fill="#F59E0B" stroke="#D97706" strokeWidth="1" />
                  {/* Wood Cone */}
                  <polygon points={`${endX - 18},44 ${endX - 5},51 ${endX - 18},58`} fill="#FDE68A" stroke="#D97706" strokeWidth="1" />
                  {/* Lead tip at endX */}
                  <polygon points={`${endX - 5},49.5 ${endX},51 ${endX - 5},52.5`} fill="#1E293B" />
                  <text x={(startX + endX) / 2} y={32} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#1E293B">
                    {objName}
                  </text>
                </g>
              ) : isClip ? (
                <g className="ruler-object-clip">
                  <rect x={startX} y={42} width={objectWidth} height={18} rx={9} fill="none" stroke="#2563EB" strokeWidth="3" />
                  <rect x={startX + 6} y={46} width={objectWidth - 12} height={10} rx={5} fill="none" stroke="#2563EB" strokeWidth="2.5" />
                  <text x={(startX + endX) / 2} y={32} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#1E293B">
                    {objName}
                  </text>
                </g>
              ) : isEraser ? (
                <g className="ruler-object-eraser">
                  <rect x={startX} y={42} width={objectWidth} height={18} rx={4} fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2" />
                  <text x={(startX + endX) / 2} y={32} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#1E293B">
                    {objName}
                  </text>
                </g>
              ) : (
                <g className="ruler-object-default">
                  <rect
                    x={startX}
                    y={42}
                    width={objectWidth}
                    height={18}
                    rx={4}
                    fill="#FEF08A"
                    stroke="#CA8A04"
                    strokeWidth="2"
                  />
                  <text
                    x={(startX + endX) / 2}
                    y={32}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="bold"
                    fill="#1E293B"
                  >
                    {objName}
                  </text>
                </g>
              )}

              {/* Ruler Body */}
              <rect
                x={originX - 15}
                y={75}
                width={maxCm * cmPx + 30}
                height={55}
                rx={6}
                fill="url(#rulerGrad)"
                stroke="#D97706"
                strokeWidth="2"
              />

              {/* Ruler Ticks & Number Labels (0 to maxCm) */}
              {Array.from({ length: maxCm + 1 }).map((_, cm) => {
                const tickX = originX + cm * cmPx;
                return (
                  <g key={`tick-${cm}`}>
                    {/* Major cm Tick Line */}
                    <line
                      x1={tickX}
                      y1={75}
                      x2={tickX}
                      y2={97}
                      stroke="#78350F"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    {/* Half-cm Tick Line (if not last) */}
                    {cm < maxCm && (
                      <line
                        x1={tickX + cmPx / 2}
                        y1={75}
                        x2={tickX + cmPx / 2}
                        y2={89}
                        stroke="#92400E"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    )}
                    {/* Millimeter sub-ticks */}
                    {cm < maxCm && [1, 2, 3, 4, 6, 7, 8, 9].map(mm => (
                      <line
                        key={`mm-${cm}-${mm}`}
                        x1={tickX + (cmPx * mm) / 10}
                        y1={75}
                        x2={tickX + (cmPx * mm) / 10}
                        y2={83}
                        stroke="#B45309"
                        strokeWidth="0.9"
                      />
                    ))}
                    {/* Tick Number Label */}
                    <text
                      x={tickX}
                      y={118}
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="bold"
                      fill="#78350F"
                    >
                      {cm}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {cleanCaption && <div className="visual-caption" style={{ marginTop: '8px' }}>{cleanCaption}</div>}
        </div>
      );
    }

    case 'table': {
      return (
        <div className="visual-card visual-table-card">
          <table className="problem-table">
            {data.tableHeaders && (
              <thead>
                <tr>
                  {data.tableHeaders.map((th, idx) => (
                    <th key={idx}>{th}</th>
                  ))}
                </tr>
              </thead>
            )}
            {data.tableRows && (
              <tbody>
                {data.tableRows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            )}
          </table>
          {data.caption && <div className="visual-caption">{data.caption}</div>}
        </div>
      );
    }

    case 'pattern': {
      return (
        <div className="visual-card visual-pattern-card">
          <div className="pattern-row">
            {data.items?.map((item, idx) => (
              <div key={idx} className={`pattern-item ${item === '?' ? 'pattern-target' : ''}`}>
                {item}
              </div>
            ))}
          </div>
          {data.caption && <div className="visual-caption">{data.caption}</div>}
        </div>
      );
    }

    case 'number_cards': {
      const cards = data.cards || ['9', '8', '5', '0'];
      return (
        <div className="visual-card visual-number-cards-card">
          <div className="number-cards-container">
            {cards.map((c, idx) => (
              <div key={idx} className="number-card-item">
                <span className="card-number">{c}</span>
              </div>
            ))}
          </div>
          {data.caption && <div className="visual-caption">{data.caption}</div>}
        </div>
      );
    }

    case 'graph': {
      const labels = data.graphLabels || ['장미', '무궁화', '튤립', '백합'];
      const counts = data.graphCounts || [4, 2, 5, 1];
      const max = data.graphMax || Math.max(...counts, 5);
      const rows = Array.from({ length: max }, (_, i) => max - i);
      const category = data.graphCategory || inferCategory(labels, data.caption);
      const yHeader = inferYHeader(data.graphUnit, data.caption);
      const cleanTitle = extractTitle(data.caption);

      return (
        <div className="visual-card visual-graph-card">
          <div className="textbook-graph-container">
            {/* 1. 상단 중앙 그래프 제목 */}
            <div className="textbook-graph-title">&lt;{cleanTitle}&gt;</div>

            {/* 2. 교과서 원본 동일 단일 격자 표 (대각선 모서리 칸 + 학생 수 눈금 + 항목명) */}
            <table className="textbook-graph-table">
              <tbody>
                {rows.map(rowNum => (
                  <tr key={rowNum}>
                    {/* 세로축 학생 수 눈금 칸 (연한 파란색 배경) */}
                    <th scope="row" className="textbook-y-cell">
                      {rowNum}
                    </th>
                    {/* 데이터 칸 (흰색 배경, ◯ 표시) */}
                    {labels.map((_, colIdx) => {
                      const count = counts[colIdx] || 0;
                      const isFilled = count >= rowNum;
                      return (
                        <td key={colIdx} className="textbook-data-cell">
                          {isFilled && <span className="textbook-circle">◯</span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}

                {/* 3. 하단 행: 대각선 모서리 칸 + 가로축 조사 항목명 */}
                <tr>
                  {/* 왼쪽 아래 대각선 구분 칸: 학생 수(명) / 과일 */}
                  <th scope="col" className="textbook-diag-th">
                    <div className="diag-cell-wrapper">
                      <svg
                        className="diag-svg-line"
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <line
                          x1="0"
                          y1="100"
                          x2="100"
                          y2="0"
                          stroke="#1E293B"
                          strokeWidth="1.5"
                          vectorEffect="non-scaling-stroke"
                        />
                      </svg>
                      <span className="diag-y-text">{yHeader}</span>
                      <span className="diag-x-text">{category}</span>
                    </div>
                  </th>

                  {/* 가로축 조사 항목명 (사과, 포도, 귤 등) */}
                  {labels.map((lbl, idx) => (
                    <th key={idx} scope="col" className="textbook-x-cell">
                      {lbl}
                    </th>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    case 'table_and_graph': {
      const labels = data.graphLabels || ['장미', '무궁화', '튤립', '백합'];
      const counts = data.graphCounts || [4, 2, 5, 1];
      const max = data.graphMax || Math.max(...counts, 5);
      const rows = Array.from({ length: max }, (_, i) => max - i);
      const category = data.graphCategory || inferCategory(labels, data.caption);
      const yHeader = inferYHeader(data.graphUnit, data.caption);
      const cleanTitle = extractTitle(data.caption);

      return (
        <div className="visual-card visual-combo-card">
          <div className="combo-visual-grid">
            {/* [1] 표 영역 */}
            <div className="combo-section combo-table-section">
              <div className="textbook-graph-title">&lt;{cleanTitle} [표]&gt;</div>
              <table className="problem-table math-table">
                {data.tableHeaders && (
                  <thead>
                    <tr>
                      {data.tableHeaders.map((head, idx) => (
                        <th key={idx}>{head}</th>
                      ))}
                    </tr>
                  </thead>
                )}
                {data.tableRows && (
                  <tbody>
                    {data.tableRows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                )}
              </table>
            </div>

            {/* [2] 그래프 영역: 교과서 원본 동일 단일 격자 구조 */}
            <div className="combo-section combo-graph-section">
              <div className="textbook-graph-container">
                <div className="textbook-graph-title">&lt;{cleanTitle} [그래프]&gt;</div>
                <table className="textbook-graph-table">
                  <tbody>
                    {rows.map(rowNum => (
                      <tr key={rowNum}>
                        <th scope="row" className="textbook-y-cell">
                          {rowNum}
                        </th>
                        {labels.map((_, colIdx) => {
                          const count = counts[colIdx] || 0;
                          const isFilled = count >= rowNum;
                          return (
                            <td key={colIdx} className="textbook-data-cell">
                              {isFilled && <span className="textbook-circle">◯</span>}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                    <tr>
                      <th scope="col" className="textbook-diag-th">
                        <div className="diag-cell-wrapper">
                          <svg
                            className="diag-svg-line"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                          >
                            <line
                              x1="0"
                              y1="100"
                              x2="100"
                              y2="0"
                              stroke="#1E293B"
                              strokeWidth="1.5"
                              vectorEffect="non-scaling-stroke"
                            />
                          </svg>
                          <span className="diag-y-text">{yHeader}</span>
                          <span className="diag-x-text">{category}</span>
                        </div>
                      </th>
                      {labels.map((lbl, idx) => (
                        <th key={idx} scope="col" className="textbook-x-cell">
                          {lbl}
                        </th>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      );
    }

    default:
      return null;
  }
};
