import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { UserProfile } from '../types';
import { sounds } from '../utils/audio';
import { speakKorean } from '../utils/speech';

interface Semester2EndingModalProps {
  profile: UserProfile;
  isAll12Master: boolean;
  onClose: () => void;
  onGoToGrandEnding?: () => void;
  onGoToSemester1?: () => void;
  onExitSession?: () => void;
}

export const Semester2EndingModal: React.FC<Semester2EndingModalProps> = ({
  profile,
  isAll12Master,
  onClose,
  onGoToGrandEnding,
  onGoToSemester1,
  onExitSession,
}) => {
  const [currentScene, setCurrentScene] = useState(1);
  const totalScenes = 4;

  const sceneTitles = [
    '코스모스 여섯 별의 귀환',
    '코스모스 대성좌의 탄생',
    '코스모스 행성의 부활',
    '새로운 영광의 여정',
  ];

  useEffect(() => {
    if (currentScene === 1) {
      sounds.playCorrect();
      if (profile.ttsEnabled) {
        speakKorean(`탐험가 ${profile.explorerName || '친구'}! 네 자리 수부터 규칙의 미궁까지 2학기 여섯 나라의 모든 문제를 해결했어요!`);
      }
    } else if (currentScene === 2) {
      sounds.playCorrect();
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.5 },
      });
      if (profile.ttsEnabled) {
        speakKorean('여섯 개의 코스모스 별 조각이 이어지며, 환상의 코스모스 대성좌가 눈부시게 완성되었어요!');
      }
    } else if (currentScene === 3) {
      sounds.playFanfare();
      confetti({
        particleCount: 150,
        spread: 95,
        origin: { y: 0.4 },
      });
      if (profile.ttsEnabled) {
        speakKorean('와아! 어두웠던 코스모스 행성에 다시 아름다운 빛과 평화가 찾아왔어요!');
      }
    } else if (currentScene === 4) {
      if (profile.ttsEnabled) {
        if (isAll12Master) {
          speakKorean('정말 놀라워요! 1학기와 2학기 열두 별을 모두 모았으니, 이제 수학별 전체 복원의 기적을 만나볼 시간이에요!');
        } else {
          speakKorean('2학기 코스모스를 멋지게 지켜냈어요! 1학기 신비의 대륙 탐험도 이어서 도전해 볼까요?');
        }
      }
    }
  }, [currentScene, isAll12Master, profile.explorerName, profile.ttsEnabled]);

  const handleNext = () => {
    sounds.playClick();
    if (currentScene < totalScenes) {
      setCurrentScene(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    sounds.playClick();
    if (currentScene > 1) {
      setCurrentScene(prev => prev - 1);
    }
  };

  const handleReplay = () => {
    sounds.playClick();
    setCurrentScene(1);
  };

  return (
    <div className="semester-ending-overlay sem2-ending-overlay">
      <div className="semester-ending-card sem2-ending-card">
        {/* Top Header */}
        <div className="ending-modal-header sem2-ending-header">
          <div className="ending-header-title-box">
            <span className="ending-kicker-badge sem2-kicker">🌌 2학기 환상의 코스모스 정복</span>
            <h2 className="ending-main-title">수학별 환상의 코스모스를 밝히다!</h2>
          </div>
          <button className="btn-modal-close" onClick={onClose} aria-label="닫기">
            ✕
          </button>
        </div>

        {/* Stepper Progress */}
        <div className="ending-stepper-wrap">
          <div className="ending-steps-indicator">
            {sceneTitles.map((title, idx) => {
              const stepNum = idx + 1;
              const isActive = stepNum === currentScene;
              const isPast = stepNum < currentScene;
              return (
                <button
                  key={idx}
                  type="button"
                  className={`ending-step-dot sem2-step-dot ${isActive ? 'active' : ''} ${isPast ? 'completed' : ''}`}
                  onClick={() => {
                    sounds.playClick();
                    setCurrentScene(stepNum);
                  }}
                  title={`${stepNum}장: ${title}`}
                >
                  <span className="dot-number">{stepNum}</span>
                  <span className="dot-label">{title}</span>
                </button>
              );
            })}
          </div>
          <div className="ending-step-bar-track">
            <div
              className="ending-step-bar-fill sem2-step-bar-fill"
              style={{ width: `${((currentScene - 1) / (totalScenes - 1)) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Scene Canvas Artwork & Narrative */}
        <div className="ending-scene-stage">
          {/* ===============================================================
              장면 1: 코스모스 여섯 별의 귀환
              =============================================================== */}
          {currentScene === 1 && (
            <div className="scene-view scene-1-view">
              <div className="scene-artwork-wrapper">
                <svg viewBox="0 0 600 340" className="scene-illustration-svg" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <radialGradient id="skyGradSem2" cx="50%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#4C1D95" />
                      <stop offset="50%" stopColor="#1E1B4B" />
                      <stop offset="100%" stopColor="#0B0F19" />
                    </radialGradient>
                    <linearGradient id="auroraGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
                      <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>

                  {/* Deep Cosmic Sky */}
                  <rect width="600" height="340" fill="url(#skyGradSem2)" rx="16" />

                  {/* Distant Crystal Peaks */}
                  <path d="M 0 340 L 0 270 Q 100 220 200 260 T 400 230 T 600 260 L 600 340 Z" fill="#13112E" />

                  {/* 6 Rising Cosmos Star Pieces */}
                  {[
                    { x: 90, y: 160, color: '#8B5CF6', label: '1.네자리수', unit: '네 자리 수' },
                    { x: 180, y: 110, color: '#F97316', label: '2.곱셈구구', unit: '곱셈구구' },
                    { x: 270, y: 80, color: '#14B8A6', label: '3.길이', unit: '길이 재기' },
                    { x: 350, y: 75, color: '#3B82F6', label: '4.시간', unit: '시각과 시간' },
                    { x: 440, y: 115, color: '#EAB308', label: '5.표그래프', unit: '표와 그래프' },
                    { x: 520, y: 165, color: '#A855F7', label: '6.규칙', unit: '규칙 찾기' },
                  ].map((s, idx) => (
                    <g key={idx} className="floating-star-node">
                      <line x1={s.x} y1={s.y + 45} x2={s.x} y2={s.y + 10} stroke={s.color} strokeWidth="2.5" opacity="0.6" strokeDasharray="3 3" />
                      <circle cx={s.x} cy={s.y} r="22" fill={s.color} opacity="0.25" />
                      <circle cx={s.x} cy={s.y} r="16" fill={s.color} opacity="0.5" />
                      <polygon
                        points={`${s.x},${s.y - 12} ${s.x + 3},${s.y - 3} ${s.x + 12},${s.y} ${s.x + 3},${s.y + 3} ${s.x},${s.y + 12} ${s.x - 3},${s.y + 3} ${s.x - 12},${s.y} ${s.x - 3},${s.y - 3}`}
                        fill="#FFFFFF"
                      />
                      <rect x={s.x - 32} y={s.y + 16} width="64" height="18" rx="9" fill="rgba(15, 23, 42, 0.85)" stroke={s.color} strokeWidth="1" />
                      <text x={s.x} y={s.y + 29} textAnchor="middle" fontSize="10" fontWeight="800" fill="#F8FAFC">
                        {s.label}
                      </text>
                    </g>
                  ))}

                  {/* Explorer Silhouette Looking Up */}
                  <g transform="translate(300, 275)">
                    <circle cx="0" cy="-22" r="14" fill="#E2E8F0" />
                    <text x="0" y="-14" textAnchor="middle" fontSize="16">{profile.avatar || '🪐'}</text>
                    <path d="M -14 0 Q 0 -12 14 0 L 10 24 L -10 24 Z" fill="#6D28D9" />
                  </g>
                </svg>
              </div>

              <div className="scene-story-box">
                <span className="scene-chapter-badge">제1장 · 코스모스 여섯 별의 귀환</span>
                <h3 className="scene-heading">어둠을 뚫고 솟아오른 2학기 환상의 별빛</h3>
                <p className="scene-paragraph">
                  "탐험가 <strong>{profile.explorerName || '친구'}</strong>! 정말 대단해요!<br />
                  네 자리 수의 은하부터 곱셈구구 화산, 시각과 시간의 회중시계탑을 지나 규칙의 미궁까지,
                  2학기 환상의 코스모스 여섯 나라의 모든 수학 문제를 멋지게 해결했어요.
                  어둠에 잠겨 있던 여섯 개의 별 조각이 우주 하늘로 날아오릅니다!"
                </p>
              </div>
            </div>
          )}

          {/* ===============================================================
              장면 2: 코스모스 대성좌의 탄생
              =============================================================== */}
          {currentScene === 2 && (
            <div className="scene-view scene-2-view">
              <div className="scene-artwork-wrapper">
                <svg viewBox="0 0 600 340" className="scene-illustration-svg" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <radialGradient id="nebulaGrad" cx="50%" cy="50%" r="65%">
                      <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.7" />
                      <stop offset="45%" stopColor="#2563EB" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#0B0F19" stopOpacity="0.95" />
                    </radialGradient>
                  </defs>

                  <rect width="600" height="340" fill="#090D1A" rx="16" />
                  <ellipse cx="300" cy="170" rx="270" ry="140" fill="url(#nebulaGrad)" />

                  {/* Constellation Golden Linking Lines */}
                  <path
                    d="M 120 180 L 190 100 L 300 80 L 410 105 L 480 185 L 300 240 Z"
                    fill="none"
                    stroke="#FDE68A"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                  />
                  <line x1="190" y1="100" x2="300" y2="240" stroke="#FDE68A" strokeWidth="1.5" opacity="0.6" />
                  <line x1="410" y1="105" x2="300" y2="240" stroke="#FDE68A" strokeWidth="1.5" opacity="0.6" />

                  {/* 6 Constellation Nodes */}
                  {[
                    { cx: 120, cy: 180, name: '네 자리 수' },
                    { cx: 190, cy: 100, name: '곱셈구구' },
                    { cx: 300, cy: 80, name: '길이 재기' },
                    { cx: 410, cy: 105, name: '시각과 시간' },
                    { cx: 480, cy: 185, name: '표와 그래프' },
                    { cx: 300, cy: 240, name: '규칙 찾기' },
                  ].map((p, idx) => (
                    <g key={idx}>
                      <circle cx={p.cx} cy={p.cy} r="18" fill="#F59E0B" opacity="0.3" />
                      <circle cx={p.cx} cy={p.cy} r="9" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2.5" />
                      <text x={p.cx} y={p.cy + 22} textAnchor="middle" fontSize="11" fontWeight="800" fill="#FDE68A">
                        {p.name}
                      </text>
                    </g>
                  ))}

                  {/* Constellation Name Emblem */}
                  <g transform="translate(300, 160)">
                    <rect x="-85" y="-16" width="170" height="32" rx="16" fill="rgba(15, 23, 42, 0.85)" stroke="#FDE68A" strokeWidth="1.5" />
                    <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FEF08A">
                      ✨ 환상의 코스모스 대성좌 ✨
                    </text>
                  </g>
                </svg>
              </div>

              <div className="scene-story-box">
                <span className="scene-chapter-badge">제2장 · 코스모스 대성좌의 탄생</span>
                <h3 className="scene-heading">여섯 별빛이 하나로 이어져 찬란한 성좌를 이루다</h3>
                <p className="scene-paragraph">
                  "보라빛과 푸른빛의 은하수 속에서 여섯 별 조각이 차례로 빛의 선으로 이어졌어요.<br />
                  하늘 높이 환하게 떠오른 <strong>『환상의 코스모스 대성좌』</strong>가 눈부신 황금빛을 뿜어냅니다!
                  수학별의 두 번째 행성에 잠들어 있던 모든 기억과 지혜가 깨어났어요!"
                </p>
              </div>
            </div>
          )}

          {/* ===============================================================
              장면 3: 코스모스 행성의 부활 & 배지 수여
              =============================================================== */}
          {currentScene === 3 && (
            <div className="scene-view scene-3-view">
              <div className="scene-artwork-wrapper">
                <svg viewBox="0 0 600 340" className="scene-illustration-svg" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <radialGradient id="rebornGrad2" cx="50%" cy="30%" r="80%">
                      <stop offset="0%" stopColor="#A78BFA" />
                      <stop offset="40%" stopColor="#4338CA" />
                      <stop offset="80%" stopColor="#1E1B4B" />
                      <stop offset="100%" stopColor="#0B0F19" />
                    </radialGradient>
                  </defs>

                  <rect width="600" height="340" fill="url(#rebornGrad2)" rx="16" />

                  {/* Radiant Aurora Ribbon */}
                  <path d="M 0 120 Q 150 40 300 90 T 600 60" fill="none" stroke="#FDE68A" strokeWidth="12" opacity="0.6" />
                  <path d="M 0 140 Q 150 70 300 120 T 600 80" fill="none" stroke="#67E8F9" strokeWidth="8" opacity="0.7" />

                  {/* Resplendent Cosmos Crystal Palace */}
                  <g transform="translate(300, 180)">
                    <ellipse cx="0" cy="110" rx="250" ry="70" fill="#4C1D95" />
                    <ellipse cx="0" cy="100" rx="210" ry="50" fill="#5B21B6" />
                    {/* Palace Structure */}
                    <rect x="-60" y="0" width="120" height="90" fill="#EDE9FE" rx="4" />
                    <polygon points="-60,0 -30,-50 0,0" fill="#8B5CF6" />
                    <polygon points="0,0 30,-50 60,0" fill="#8B5CF6" />
                    <polygon points="-25,0 0,-70 25,0" fill="#C4B5FD" />
                    <circle cx="0" cy="-70" r="7" fill="#FDE68A" />
                  </g>

                  {/* Cheering Mascots */}
                  <g transform="translate(160, 240)">
                    <circle cx="0" cy="0" r="22" fill="#FEF08A" />
                    <text x="0" y="8" textAnchor="middle" fontSize="22">🌟</text>
                  </g>
                  <g transform="translate(440, 240)">
                    <circle cx="0" cy="0" r="22" fill="#E0E7FF" />
                    <text x="0" y="8" textAnchor="middle" fontSize="22">🦉</text>
                  </g>
                  <g transform="translate(300, 245)">
                    <circle cx="0" cy="0" r="26" fill="#DDD6FE" stroke="#8B5CF6" strokeWidth="2" />
                    <text x="0" y="9" textAnchor="middle" fontSize="26">{profile.avatar || '🚀'}</text>
                  </g>
                </svg>
              </div>

              <div className="ending-badge-award-card sem2-award-card">
                <div className="ending-trophy-icon">🪐</div>
                <div className="ending-award-text">
                  <span className="award-kicker">2학기 환상의 코스모스 정복 보상</span>
                  <h4 className="award-badge-name">2학기 코스모스 수호자</h4>
                  <p className="award-desc">
                    네 자리 수부터 규칙 찾기까지, 2학기 6개 지역의 수학 문제를 모두 해결하고
                    코스모스 행성에 찬란한 빛을 되찾아준 용감한 탐험가에게 수여합니다!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ===============================================================
              장면 4: 새로운 영광의 여정 & 분기 (12개 완료 여부에 따른 연동)
              =============================================================== */}
          {currentScene === 4 && (
            <div className="scene-view scene-4-view">
              <div className="scene-story-box sem2-finale-box">
                <span className="scene-chapter-badge">제4장 · 우주 영웅의 영광</span>
                <h3 className="scene-heading">
                  {isAll12Master
                    ? '🎉 열두 별의 기적이 눈앞에! 수학별 전체 복원 달성!'
                    : '🌱 2학기 코스모스 수호 성공! 다음 탐험이 기다려요!'}
                </h3>
                <p className="scene-paragraph">
                  {isAll12Master ? (
                    <>
                      놀라워요, 탐험가 <strong>{profile.explorerName || '친구'}</strong>!<br />
                      1학기 6개 나라에 이어 2학기 6개 나라까지, <strong>총 12개 전 단원의 탐험을 완벽하게 완수</strong>했습니다!<br />
                      이제 잃어버렸던 열두 개의 별 조각이 모두 모여, 수학별 전체가 완전하게 되살아나는
                      <strong>『수학별 전체 복원 그랜드 엔딩』</strong>을 감상할 수 있습니다!
                    </>
                  ) : (
                    <>
                      훌륭해요, 탐험가 <strong>{profile.explorerName || '친구'}</strong>!<br />
                      2학기 환상의 코스모스를 빛으로 가득 채웠습니다.<br />
                      아직 1학기 신비의 대륙(세 자리 수, 여러 가지 도형, 곱셈 등)에 흩어진 별 조각이 남아있다면,
                      1학기 탐험도 이어서 도전하여 <strong>열두 별 전체 복원의 대기적</strong>을 완성해 보세요!
                    </>
                  )}
                </p>

                {/* Branching Action Buttons */}
                <div className="sem2-finale-actions">
                  {isAll12Master && onGoToGrandEnding ? (
                    <button
                      type="button"
                      className="btn-action-grand-finale pulse-animation"
                      onClick={() => {
                        sounds.playClick();
                        onGoToGrandEnding();
                      }}
                    >
                      👑 🌌 [수학별 전체 복원 그랜드 엔딩 극장 보기 (열두 별의 기적)]
                    </button>
                  ) : (
                    onGoToSemester1 && (
                      <button
                        type="button"
                        className="btn-action-goto-sem1 pulse-animation"
                        onClick={() => {
                          sounds.playClick();
                          onGoToSemester1();
                        }}
                      >
                        🌱 1학기 신비의 대륙 탐험하러 가기 (1~6구역) ➡️
                      </button>
                    )
                  )}

                  <div className="sub-actions-row">
                    <button
                      type="button"
                      className="btn-sub-map-view"
                      onClick={() => {
                        sounds.playClick();
                        onClose();
                      }}
                    >
                      🗺️ 2학기 탐험 지도 보기
                    </button>

                    <button
                      type="button"
                      className="btn-sub-replay-ending"
                      onClick={handleReplay}
                    >
                      🔄 2학기 엔딩 다시 보기
                    </button>

                    {onExitSession && (
                      <button
                        type="button"
                        className="btn-sub-exit-session"
                        onClick={onExitSession}
                      >
                        🚪 탐험 종료
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation (Scenes 1~3) */}
        {currentScene < totalScenes && (
          <div className="ending-footer-controls">
            <button
              type="button"
              className="btn-ending-nav btn-ending-prev"
              onClick={handlePrev}
              disabled={currentScene === 1}
            >
              ⬅️ 이전 이야기
            </button>
            <span className="scene-step-counter">
              {currentScene} / {totalScenes}
            </span>
            <button
              type="button"
              className="btn-ending-nav btn-ending-next pulse-animation"
              onClick={handleNext}
            >
              다음 이야기 ➡️
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
