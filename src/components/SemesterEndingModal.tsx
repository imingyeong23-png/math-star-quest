import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { UserProfile } from '../types';
import { sounds } from '../utils/audio';
import { speakKorean } from '../utils/speech';

interface SemesterEndingModalProps {
  profile: UserProfile;
  onClose: () => void;
  onGoToSemester2: () => void;
}

export const SemesterEndingModal: React.FC<SemesterEndingModalProps> = ({
  profile,
  onClose,
  onGoToSemester2,
}) => {
  const [currentScene, setCurrentScene] = useState(1);
  const totalScenes = 4;

  const sceneTitles = [
    '여섯 별의 귀환',
    '별자리의 탄생',
    '수학별의 부활',
    '새로운 모험의 시작',
  ];

  useEffect(() => {
    if (currentScene === 2) {
      sounds.playCorrect();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.5 },
      });
      if (profile.ttsEnabled) {
        speakKorean('여섯 개의 별 조각이 하나로 이어지자, 어두웠던 수학별 하늘에 아름다운 별자리가 나타났어요!');
      }
    } else if (currentScene === 3) {
      sounds.playFanfare();
      confetti({
        particleCount: 140,
        spread: 90,
        origin: { y: 0.4 },
      });
      if (profile.ttsEnabled) {
        speakKorean('와아! 수학별에 다시 빛이 돌아왔어요! 모두 탐험가 덕분이에요!');
      }
    } else if (currentScene === 4) {
      if (profile.ttsEnabled) {
        speakKorean('새로운 모험이 탐험가를 기다리고 있어요! 2학기 모험을 시작해볼까요?');
      }
    }
  }, [currentScene]);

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
    <div className="semester-ending-overlay">
      <div className="semester-ending-card">
        {/* Top Header */}
        <div className="ending-modal-header">
          <div className="ending-header-title-box">
            <span className="ending-kicker-badge">🌟 1학기 특별 대단원 완벽 정복</span>
            <h2 className="ending-main-title">수학별의 첫 번째 빛이 되살아나다!</h2>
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
                  className={`ending-step-dot ${isActive ? 'active' : ''} ${isPast ? 'completed' : ''}`}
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
              className="ending-step-bar-fill"
              style={{ width: `${((currentScene - 1) / (totalScenes - 1)) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Scene Canvas Artwork & Narrative */}
        <div className="ending-scene-stage">
          {/* ===============================================================
              장면 1: 여섯 별의 귀환 (어두운 밤하늘에 6개 별 조각 상승)
              =============================================================== */}
          {currentScene === 1 && (
            <div className="scene-view scene-1-view">
              <div className="scene-artwork-wrapper">
                <svg viewBox="0 0 600 340" className="scene-illustration-svg" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <radialGradient id="skyGrad1" cx="50%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#2E1065" />
                      <stop offset="50%" stopColor="#0F172A" />
                      <stop offset="100%" stopColor="#050814" />
                    </radialGradient>
                    <linearGradient id="stardust1" x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#F59E0B" stopOpacity="0" />
                      <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.8" />
                    </linearGradient>
                    <filter id="starGlow1" x="-30%" y="-30%" width="160%" height="160%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Sky background */}
                  <rect width="600" height="340" fill="url(#skyGrad1)" rx="16" />

                  {/* Distant mountains silhouette */}
                  <path d="M 0 340 L 0 280 Q 90 230 180 270 T 360 250 T 540 280 L 600 270 L 600 340 Z" fill="#090D1A" />
                  <path d="M 0 340 L 0 300 Q 120 270 240 295 T 480 285 L 600 310 L 600 340 Z" fill="#1E1B4B" opacity="0.6" />

                  {/* Ambient starry backdrop */}
                  {[
                    [50, 40], [120, 90], [220, 30], [310, 70], [420, 50], [520, 80],
                    [80, 160], [280, 140], [480, 170], [160, 210], [380, 200]
                  ].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="1.8" fill="#FFF" opacity="0.75" />
                  ))}

                  {/* 6 Ascending Star Crystals with Glowing Light Trails */}
                  {[
                    { cx: 100, cy: 150, color: '#EF4444', label: '1구역 세 자리 수' },
                    { cx: 180, cy: 90, color: '#F59E0B', label: '2구역 여러 도형' },
                    { cx: 270, cy: 60, color: '#10B981', label: '3구역 덧셈 뺄셈' },
                    { cx: 350, cy: 65, color: '#06B6D4', label: '4구역 길이 재기' },
                    { cx: 430, cy: 105, color: '#6366F1', label: '5구역 분류하기' },
                    { cx: 500, cy: 165, color: '#A855F7', label: '6구역 곱셈 나라' },
                  ].map((s, idx) => (
                    <g key={idx} className="ascending-star-group">
                      {/* Stardust tail */}
                      <path
                        d={`M ${s.cx} ${s.cy + 20} Q ${s.cx + (idx % 2 === 0 ? -10 : 10)} ${s.cy + 60} ${s.cx} 310`}
                        stroke={s.color}
                        strokeWidth="2.5"
                        strokeDasharray="4 6"
                        opacity="0.65"
                        fill="none"
                      />
                      {/* Outer pulse aura */}
                      <circle cx={s.cx} cy={s.cy} r="22" fill={s.color} opacity="0.25" filter="url(#starGlow1)" />
                      {/* Crystal Star Body */}
                      <polygon
                        points={`${s.cx},${s.cy - 16} ${s.cx + 5},${s.cy - 5} ${s.cx + 16},${s.cy} ${s.cx + 5},${s.cy + 5} ${s.cx},${s.cy + 16} ${s.cx - 5},${s.cy + 5} ${s.cx - 16},${s.cy} ${s.cx - 5},${s.cy - 5}`}
                        fill="#FFF"
                        stroke={s.color}
                        strokeWidth="3"
                        filter="url(#starGlow1)"
                      />
                      <circle cx={s.cx} cy={s.cy} r="4.5" fill={s.color} />
                    </g>
                  ))}

                  {/* Hero banner title */}
                  <text x="300" y="320" textAnchor="middle" fill="#FDE68A" fontSize="14" fontWeight="bold">
                    ✨ 1구역부터 6구역까지, 6개의 찬란한 별 조각이 밤하늘로 떠오릅니다 ✨
                  </text>
                </svg>
              </div>

              <div className="scene-story-box">
                <div className="scene-tag">제1장 · 여섯 별의 귀환</div>
                <h3 className="scene-heading">“탐험가 {profile.explorerName}! 정말 대단해요!”</h3>
                <p className="scene-paragraph">
                  숫자 왕국부터 곱셈 마을까지, 1학기 여섯 나라의 모든 수학 문제를 완벽하게 해결했어요.<br />
                  잃어버렸던 <strong>여섯 개의 별 조각</strong>이 수학별의 하늘로 높이 떠오르며 찬란한 빛을 내뿜기 시작했어요!
                </p>
              </div>
            </div>
          )}

          {/* ===============================================================
              장면 2: 별자리의 탄생 (여섯 별이 연결되어 황금빛 별자리 완성)
              =============================================================== */}
          {currentScene === 2 && (
            <div className="scene-view scene-2-view">
              <div className="scene-artwork-wrapper">
                <svg viewBox="0 0 600 340" className="scene-illustration-svg" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <radialGradient id="nebula2" cx="50%" cy="50%" r="65%">
                      <stop offset="0%" stopColor="#4C1D95" stopOpacity="0.9" />
                      <stop offset="45%" stopColor="#1E1B4B" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#0B0F19" />
                    </radialGradient>
                    <linearGradient id="constLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FDE68A" />
                      <stop offset="50%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#FBBF24" />
                    </linearGradient>
                    <filter id="laserGlow2" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  <rect width="600" height="340" fill="url(#nebula2)" rx="16" />

                  {/* Cosmic nebula clouds */}
                  <circle cx="300" cy="170" r="140" fill="#7C3AED" opacity="0.25" filter="url(#laserGlow2)" />
                  <circle cx="300" cy="170" r="85" fill="#F59E0B" opacity="0.2" filter="url(#laserGlow2)" />

                  {/* Sparkling background cosmos */}
                  {[
                    [60, 60], [100, 280], [530, 70], [500, 270], [200, 300], [400, 40],
                    [150, 130], [450, 140]
                  ].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="1.5" fill="#FFF" opacity="0.6" />
                  ))}

                  {/* Sacred Constellation Connecting Lines (The Great Math Compass) */}
                  <g filter="url(#laserGlow2)">
                    {/* Outer hexagon */}
                    <polygon
                      points="300,50 420,110 420,230 300,290 180,230 180,110"
                      fill="rgba(251, 191, 36, 0.08)"
                      stroke="url(#constLineGrad)"
                      strokeWidth="3.5"
                    />
                    {/* Inner star chords */}
                    <line x1="300" y1="50" x2="300" y2="290" stroke="#FDE68A" strokeWidth="2" strokeDasharray="6 4" opacity="0.8" />
                    <line x1="180" y1="110" x2="420" y2="230" stroke="#FDE68A" strokeWidth="2" strokeDasharray="6 4" opacity="0.8" />
                    <line x1="180" y1="230" x2="420" y2="110" stroke="#FDE68A" strokeWidth="2" strokeDasharray="6 4" opacity="0.8" />
                  </g>

                  {/* Center Star Altar Heart */}
                  <circle cx="300" cy="170" r="28" fill="#F59E0B" opacity="0.4" filter="url(#laserGlow2)" />
                  <circle cx="300" cy="170" r="14" fill="#FFF" filter="url(#laserGlow2)" />
                  <text x="300" y="176" textAnchor="middle" fontSize="16">✨</text>

                  {/* 6 Constellation Apex Stars */}
                  {[
                    { cx: 300, cy: 50, label: '1구역' },
                    { cx: 420, cy: 110, label: '2구역' },
                    { cx: 420, cy: 230, label: '3구역' },
                    { cx: 300, cy: 290, label: '4구역' },
                    { cx: 180, cy: 230, label: '5구역' },
                    { cx: 180, cy: 110, label: '6구역' },
                  ].map((p, i) => (
                    <g key={i}>
                      <circle cx={p.cx} cy={p.cy} r="18" fill="#FCD34D" opacity="0.3" filter="url(#laserGlow2)" />
                      <circle cx={p.cx} cy={p.cy} r="8" fill="#FFF" stroke="#F59E0B" strokeWidth="2.5" />
                      <circle cx={p.cx} cy={p.cy} r="3" fill="#D97706" />
                    </g>
                  ))}

                  {/* Constellation Name Tag */}
                  <rect x="190" y="306" width="220" height="26" rx="13" fill="rgba(15, 23, 42, 0.85)" stroke="#F59E0B" strokeWidth="1.5" />
                  <text x="300" y="323" textAnchor="middle" fill="#FDE68A" fontSize="13" fontWeight="bold">
                    ✦ 제1별자리: 「수학의 나침반」 완성 ✦
                  </text>
                </svg>
              </div>

              <div className="scene-story-box">
                <div className="scene-tag">제2장 · 별자리의 탄생</div>
                <h3 className="scene-heading">“반짝! 반짝! 잃어버린 첫 번째 별자리가 돌아왔어요!”</h3>
                <p className="scene-paragraph">
                  여섯 개의 별 조각이 밤하늘 중앙으로 모여들더니, 눈부신 황금빛 선으로 이어졌어요.<br />
                  어두웠던 수학별의 하늘에 길을 밝혀주는 전설의 <strong>「수학의 나침반 별자리」</strong>가 마침내 복원되었습니다!
                </p>
              </div>
            </div>
          )}

          {/* ===============================================================
              장면 3: 수학별의 부활 (왕국과 숲, 빛을 되찾은 수학별)
              =============================================================== */}
          {currentScene === 3 && (
            <div className="scene-view scene-3-view">
              <div className="scene-artwork-wrapper">
                <svg viewBox="0 0 600 340" className="scene-illustration-svg" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <linearGradient id="auroraSky" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#1E1B4B" />
                      <stop offset="40%" stopColor="#312E81" />
                      <stop offset="70%" stopColor="#4338CA" />
                      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="hillGreen" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#065F46" />
                    </linearGradient>
                    <linearGradient id="castleGold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFFBEB" />
                      <stop offset="50%" stopColor="#FCD34D" />
                      <stop offset="100%" stopColor="#D97706" />
                    </linearGradient>
                    <filter id="auroraGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="6" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Aurora Sky */}
                  <rect width="600" height="340" fill="url(#auroraSky)" rx="16" />

                  {/* Radiant Aurora Rays */}
                  <path d="M 0 0 Q 150 90 300 30 T 600 80 L 600 0 Z" fill="#38BDF8" opacity="0.3" filter="url(#auroraGlow)" />
                  <path d="M 0 40 Q 200 120 400 40 T 600 110 L 600 0 Z" fill="#F472B6" opacity="0.25" filter="url(#auroraGlow)" />

                  {/* Floating Giant Glowing Star in sky */}
                  <circle cx="300" cy="65" r="32" fill="#FDE68A" opacity="0.45" filter="url(#auroraGlow)" />
                  <circle cx="300" cy="65" r="18" fill="#FFF" filter="url(#auroraGlow)" />
                  <text x="300" y="72" textAnchor="middle" fontSize="20">🌟</text>

                  {/* Rolling Enchanted Green Hills */}
                  <path d="M 0 340 L 0 240 Q 140 180 300 220 T 600 190 L 600 340 Z" fill="url(#hillGreen)" />
                  <path d="M 0 340 L 0 270 Q 200 230 400 260 T 600 250 L 600 340 Z" fill="#047857" opacity="0.75" />

                  {/* Fairy-tale Crystal Castle in Center */}
                  <g transform="translate(230, 130)">
                    {/* Main Castle base */}
                    <rect x="30" y="50" width="80" height="60" fill="url(#castleGold)" rx="4" stroke="#78350F" strokeWidth="1.5" />
                    {/* Center Tower */}
                    <rect x="52" y="20" width="36" height="50" fill="url(#castleGold)" stroke="#78350F" strokeWidth="1.5" />
                    <polygon points="70,0 48,20 92,20" fill="#EF4444" stroke="#78350F" strokeWidth="1" />
                    {/* Left Tower */}
                    <rect x="20" y="32" width="22" height="40" fill="url(#castleGold)" stroke="#78350F" strokeWidth="1.5" />
                    <polygon points="31,16 16,32 46,32" fill="#3B82F6" stroke="#78350F" strokeWidth="1" />
                    {/* Right Tower */}
                    <rect x="98" y="32" width="22" height="40" fill="url(#castleGold)" stroke="#78350F" strokeWidth="1.5" />
                    <polygon points="109,16 94,32 124,32" fill="#10B981" stroke="#78350F" strokeWidth="1" />
                    {/* Castle Door */}
                    <path d="M 60 110 L 60 85 Q 70 76 80 85 L 80 110 Z" fill="#451A03" />
                    {/* Castle Windows */}
                    <circle cx="70" cy="40" r="4" fill="#FEF08A" />
                    <circle cx="31" cy="48" r="3" fill="#FEF08A" />
                    <circle cx="109" cy="48" r="3" fill="#FEF08A" />
                  </g>

                  {/* Enchanted Star Trees and Flowers */}
                  {[
                    [60, 250], [120, 270], [180, 280], [440, 270], [500, 260], [550, 280]
                  ].map(([tx, ty], i) => (
                    <g key={i}>
                      <rect x={tx - 4} y={ty} width="8" height="24" fill="#78350F" rx="2" />
                      <circle cx={tx} cy={ty - 4} r="18" fill="#34D399" opacity="0.9" />
                      <circle cx={tx} cy={ty - 4} r="12" fill="#6EE7B7" />
                      <circle cx={tx} cy={ty - 12} r="4" fill="#FDE68A" />
                    </g>
                  ))}

                  {/* Cheering Sprite Friends */}
                  {[140, 200, 400, 460].map((fx, i) => (
                    <g key={i} transform={`translate(${fx}, 285)`}>
                      <circle cx="0" cy="0" r="6" fill="#FDE68A" />
                      <path d="M -5 6 L 5 6 L 3 16 L -3 16 Z" fill="#818CF8" />
                      <line x1="-5" y1="8" x2="-10" y2="2" stroke="#FDE68A" strokeWidth="2" />
                      <line x1="5" y1="8" x2="10" y2="2" stroke="#FDE68A" strokeWidth="2" />
                    </g>
                  ))}

                  {/* Celebration Sparkles banner */}
                  <text x="300" y="325" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
                    🎉 빛을 되찾은 왕국과 숲의 모든 친구들이 환호합니다! 🎉
                  </text>
                </svg>
              </div>

              <div className="scene-story-box">
                <div className="scene-tag">제3장 · 수학별의 부활</div>
                <h3 className="scene-heading">“와아! 수학별에 다시 생명과 빛이 돌아왔어요!”</h3>
                <p className="scene-paragraph">
                  잠들어 있던 숲에는 무지갯빛 별꽃이 피어나고, 왕국의 수정 성은 환하게 반짝이며 빛나요.<br />
                  마을의 요정과 동물 친구들이 모두 모여 소리 높여 환호했어요.<br />
                  <strong>“모두 지혜롭고 용감한 탐험가 {profile.explorerName} 대원 덕분이야!”</strong>
                </p>
              </div>
            </div>
          )}

          {/* ===============================================================
              장면 4: 새로운 모험의 시작 (2학기 코스모스로 이어지는 은하수 다리)
              =============================================================== */}
          {currentScene === 4 && (
            <div className="scene-view scene-4-view">
              <div className="scene-artwork-wrapper">
                <svg viewBox="0 0 600 340" className="scene-illustration-svg" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <radialGradient id="deepCosmos4" cx="60%" cy="30%" r="75%">
                      <stop offset="0%" stopColor="#1E1B4B" />
                      <stop offset="50%" stopColor="#0F172A" />
                      <stop offset="100%" stopColor="#030712" />
                    </radialGradient>
                    <linearGradient id="rainbowBridge" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10B981" />
                      <stop offset="25%" stopColor="#38BDF8" />
                      <stop offset="50%" stopColor="#818CF8" />
                      <stop offset="75%" stopColor="#F472B6" />
                      <stop offset="100%" stopColor="#FBBF24" />
                    </linearGradient>
                    <filter id="glow4" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="6" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  <rect width="600" height="340" fill="url(#deepCosmos4)" rx="16" />

                  {/* Semester 1 Revived Green Planet (Left side) */}
                  <circle cx="80" cy="300" r="140" fill="#065F46" />
                  <circle cx="80" cy="300" r="140" fill="#10B981" opacity="0.4" filter="url(#glow4)" />
                  <text x="80" y="220" textAnchor="middle" fill="#A7F3D0" fontSize="13" fontWeight="bold">
                    1학기 신비의 대륙 (복원 완료!)
                  </text>

                  {/* Cosmic Starlight Rainbow Bridge */}
                  <path
                    d="M 120 230 C 240 180, 320 170, 480 100"
                    fill="none"
                    stroke="url(#rainbowBridge)"
                    strokeWidth="12"
                    strokeLinecap="round"
                    filter="url(#glow4)"
                  />
                  <path
                    d="M 120 230 C 240 180, 320 170, 480 100"
                    fill="none"
                    stroke="#FFF"
                    strokeWidth="3"
                    strokeDasharray="8 10"
                    className="animated-star-trail"
                  />

                  {/* Semester 2 Floating Cosmic Worlds (Right side) */}
                  <g transform="translate(480, 90)">
                    {/* Ringed Cosmic Planet */}
                    <ellipse cx="0" cy="0" rx="46" ry="14" fill="none" stroke="#FCD34D" strokeWidth="4" transform="rotate(-20)" />
                    <circle cx="0" cy="0" r="30" fill="radial-gradient(circle, #818CF8 0%, #312E81 100%)" />
                    <circle cx="0" cy="0" r="30" fill="#6366F1" opacity="0.35" filter="url(#glow4)" />
                    <text x="0" y="6" textAnchor="middle" fontSize="18">🪐</text>
                    <text x="0" y="48" textAnchor="middle" fill="#FDE68A" fontSize="13" fontWeight="bold">
                      2학기 환상의 코스모스
                    </text>
                  </g>

                  {/* Floating Stage previews of Semester 2 */}
                  {[
                    { x: 260, y: 90, label: '네 자리 수', icon: '💎' },
                    { x: 370, y: 170, label: '시각과 시간', icon: '⏰' },
                    { x: 250, y: 190, label: '표와 그래프', icon: '📊' },
                  ].map((sub, idx) => (
                    <g key={idx} transform={`translate(${sub.x}, ${sub.y})`}>
                      <circle cx="0" cy="0" r="18" fill="rgba(255, 255, 255, 0.15)" stroke="#38BDF8" strokeWidth="1.5" />
                      <text x="0" y="5" textAnchor="middle" fontSize="13">{sub.icon}</text>
                      <text x="0" y="28" textAnchor="middle" fill="#BAE6FD" fontSize="10" fontWeight="700">{sub.label}</text>
                    </g>
                  ))}

                  <text x="300" y="320" textAnchor="middle" fill="#FBBF24" fontSize="14" fontWeight="bold">
                    🚀 은하수 다리를 건너 2학기 새로운 모험으로 출발할 준비가 되셨나요? 🚀
                  </text>
                </svg>
              </div>

              {/* Special Master Badge Card */}
              <div className="ending-badge-award-card">
                <span className="ending-trophy-icon">🏆</span>
                <div className="ending-badge-text">
                  <span className="award-kicker">특별 명예 칭호 수여</span>
                  <strong className="award-badge-name">🏆 1학기 수학별 마스터</strong>
                  <p className="award-desc">
                    “1학기 6개 나라를 모두 구했어요! 수학별의 첫 번째 별자리를 완성했습니다!”
                  </p>
                </div>
              </div>

              <div className="scene-story-box">
                <div className="scene-tag">제4장 · 새로운 모험의 시작</div>
                <h3 className="scene-heading">“하지만 수학별에는 아직 6개의 별 조각이 더 남아 있어요!”</h3>
                <p className="scene-paragraph">
                  저 멀리 신비로운 은하수 다리 건너, <strong>「2학기 환상의 코스모스」</strong>가 탐험가를 부르고 있어요.<br />
                  네 자리 수의 은하, 시간의 시계탑, 규칙의 유성우가 기다리는 다음 모험에서도 수학별을 지켜줄 수 있나요?
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="ending-footer-controls">
          <div className="ending-step-nav-group">
            <button
              type="button"
              className="btn-ending-nav btn-ending-prev"
              onClick={handlePrev}
              disabled={currentScene === 1}
            >
              ◀ 이전 이야기
            </button>

            {currentScene < totalScenes ? (
              <button
                type="button"
                className="btn-ending-nav btn-ending-next pulse-animation"
                onClick={handleNext}
              >
                다음 이야기 ▶
              </button>
            ) : null}
          </div>

          {/* Final Action Buttons on Scene 4 */}
          {currentScene === totalScenes && (
            <div className="ending-final-actions-grid">
              <button
                type="button"
                className="btn-action-replay-ending"
                onClick={handleReplay}
                title="1학기 별자리 다시 보기"
              >
                🌟 1학기 별자리 다시 보기
              </button>

              <button
                type="button"
                className="btn-action-start-sem2 pulse-animation"
                onClick={onGoToSemester2}
                title="2학기 새로운 모험 시작하기"
              >
                🚀 2학기 새로운 모험 시작하기
              </button>

              <button
                type="button"
                className="btn-action-return-map"
                onClick={onClose}
                title="탐험 지도로 돌아가기"
              >
                🗺️ 탐험 지도로 돌아가기
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

