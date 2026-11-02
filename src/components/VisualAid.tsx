import React from 'react';
import { VisualData } from '../types';

interface VisualAidProps {
  data?: VisualData;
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
            <svg viewBox="0 0 160 120" width="160" height="120">
              <polygon points="80,15 20,105 140,105" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="4" />
              <circle cx="80" cy="15" r="4" fill="#DC2626" />
              <circle cx="20" cy="105" r="4" fill="#DC2626" />
              <circle cx="140" cy="105" r="4" fill="#DC2626" />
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

          {data.caption && <div className="visual-caption">{data.caption}</div>}
        </div>
      );
    }

    case 'ruler': {
      const lengthCm = data.lengthCm || 5;
      return (
        <div className="visual-card visual-ruler-card">
          <div className="ruler-wrapper">
            {/* Object being measured */}
            <div className="measured-object" style={{ width: `${lengthCm * 24}px` }}>
              <span className="object-label">✏️ {data.objectName || '물건'} ({lengthCm}cm)</span>
            </div>
            {/* Ruler with ticks */}
            <div className="ruler-body">
              {Array.from({ length: 11 }).map((_, cm) => (
                <div key={cm} className="ruler-tick" style={{ left: `${cm * 24}px` }}>
                  <div className="tick-line"></div>
                  <span className="tick-number">{cm}</span>
                </div>
              ))}
              <span className="ruler-unit">단위 (cm)</span>
            </div>
          </div>
          {data.caption && <div className="visual-caption">{data.caption}</div>}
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

    case 'graph': {
      const labels = data.graphLabels || ['딸기맛', '초코맛', '바나나맛'];
      const counts = data.graphCounts || [5, 6, 4];
      const max = data.graphMax || Math.max(...counts, 6);
      const rows = Array.from({ length: max }, (_, i) => max - i);

      return (
        <div className="visual-card visual-graph-card">
          <div className="ogragh-container">
            <div className="ograph-y-axis">
              <span className="ograph-unit-label">학생 수(명)</span>
              {rows.map(num => (
                <div key={num} className="ograph-y-num">
                  {num}
                </div>
              ))}
            </div>
            <div className="ograph-grid">
              {rows.map(rowNum => (
                <div key={rowNum} className="ograph-grid-row">
                  {labels.map((_, colIdx) => {
                    const count = counts[colIdx] || 0;
                    const isFilled = count >= rowNum;
                    return (
                      <div key={colIdx} className="ograph-cell">
                        {isFilled && <span className="ograph-circle">◯</span>}
                      </div>
                    );
                  })}
                </div>
              ))}
              <div className="ograph-x-labels">
                {labels.map((lbl, idx) => (
                  <div key={idx} className="ograph-x-label">
                    {lbl}
                  </div>
                ))}
              </div>
            </div>
          </div>
          {data.caption && <div className="visual-caption">{data.caption}</div>}
        </div>
      );
    }

    case 'table_and_graph': {
      const labels = data.graphLabels || ['딸기맛', '초코맛', '바나나맛'];
      const counts = data.graphCounts || [5, 6, 4];
      const max = data.graphMax || Math.max(...counts, 6);
      const rows = Array.from({ length: max }, (_, i) => max - i);

      return (
        <div className="visual-card visual-combo-card">
          <div className="combo-visual-grid">
            {/* Table Section */}
            <div className="combo-section combo-table-section">
              <div className="combo-section-badge">📋 [1] 표</div>
              <table className="math-table">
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

            {/* O-Graph Section */}
            <div className="combo-section combo-graph-section">
              <div className="combo-section-badge">📊 [2] ◯ 그래프</div>
              <div className="ogragh-container">
                <div className="ograph-y-axis">
                  <span className="ograph-unit-label">학생 수(명)</span>
                  {rows.map(num => (
                    <div key={num} className="ograph-y-num">
                      {num}
                    </div>
                  ))}
                </div>
                <div className="ograph-grid">
                  {rows.map(rowNum => (
                    <div key={rowNum} className="ograph-grid-row">
                      {labels.map((_, colIdx) => {
                        const count = counts[colIdx] || 0;
                        const isFilled = count >= rowNum;
                        return (
                          <div key={colIdx} className="ograph-cell">
                            {isFilled && <span className="ograph-circle">◯</span>}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                  <div className="ograph-x-labels">
                    {labels.map((lbl, idx) => (
                      <div key={idx} className="ograph-x-label">
                        {lbl}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {data.caption && <div className="visual-caption">{data.caption}</div>}
        </div>
      );
    }

    default:
      return null;
  }
};
