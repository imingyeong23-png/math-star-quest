import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { UserProfile } from '../types';
import { sounds } from '../utils/audio';
import { speakKorean } from '../utils/speech';

interface GrandEndingModalProps {
  profile: UserProfile;
  onClose: () => void;
  onOpenCertificate: () => void;
  onExitSession?: () => void;
}

export const GrandEndingModal: React.FC<GrandEndingModalProps> = ({
  profile,
  onClose,
  onOpenCertificate,
  onExitSession,
}) => {
  const [currentScene, setCurrentScene] = useState(1);
  const totalScenes = 5;

  const sceneTitles = [
    '마지막 별 조각의 귀환',
    '열두 별의 대집결',
    '수학별의 완전한 부활',
    '수학별 친구들의 축하',
    '전설의 탐험가 탄생',
  ];

  useEffect(() => {
    if (currentScene === 1) {
      sounds.playCorrect();
      if (profile.ttsEnabled) {
        speakKorean(`탐험가 ${profile.explorerName || '친구'}! 드디어 마지막 열두 번째 별 조각을 찾았어!`);
      }
    } else if (currentScene === 2) {
      sounds.playCorrect();
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
      });
      if (profile.ttsEnabled) {
        speakKorean('하나, 둘, 셋… 열둘! 열두 개의 별 조각이 모여 거대한 별자리가 완성되었어!');
      }
    } else if (currentScene === 3) {
      sounds.playFanfare();
      confetti({
        particleCount: 160,
        spread: 100,
        origin: { y: 0.4 },
      });
      if (profile.ttsEnabled) {
        speakKorean('우와! 수학별이 다시 눈부시게 빛나기 시작했어! 탐험가가 수학별을 구한 거야!');
      }
    } else if (currentScene === 4) {
      sounds.playFanfare();
      confetti({
        particleCount: 140,
        spread: 90,
        origin: { y: 0.6 },
      });
      if (profile.ttsEnabled) {
        speakKorean('모든 마을의 친구들이 모여 탐험가를 축하하고 있어! 정말 고마워!');
      }
    } else if (currentScene === 5) {
      sounds.playFanfare();
      confetti({
        particleCount: 220,
        spread: 120,
        origin: { y: 0.5 },
      });
      if (profile.ttsEnabled) {
        speakKorean(`축하해! 오늘부터 넌 수학별의 가장 자랑스러운 전설적인 탐험가야!`);
      }
    }
  }, [currentScene, profile.explorerName, profile.ttsEnabled]);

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
    <div className="modal-overlay grand-ending-overlay">
      <div className="grand-ending-card">
        {/* 1. Header with Title and Close Button (Fixed Top) */}
        <div className="grand-ending-header">
          <div className="grand-ending-title-group">
            <span className="grand-ending-badge">🌌 전설의 그랜드 엔딩</span>
            <h2 className="grand-ending-main-title">「수학별 탐험대: 열두 별의 기적」</h2>
          </div>
          <button className="btn-modal-close" onClick={onClose} aria-label="닫기">
            ✕
          </button>
        </div>

        {/* 2. Scene Stepper Indicators (Fixed Subheader) */}
        <div className="grand-ending-stepper-wrap">
          <div className="grand-ending-stepper-info">
            <span className="current-scene-badge">
              제{currentScene}장 · {sceneTitles[currentScene - 1]}
            </span>
            <span className="current-scene-counter">
              {currentScene} / {totalScenes} 장면
            </span>
          </div>
          <div className="grand-ending-dots-row">
            {sceneTitles.map((title, idx) => {
              const step = idx + 1;
              const isActive = step === currentScene;
              const isDone = step < currentScene;
              return (
                <button
                  key={step}
                  type="button"
                  className={`grand-step-dot ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
                  onClick={() => {
                    sounds.playClick();
                    setCurrentScene(step);
                  }}
                  title={`제${step}장: ${title}`}
                  aria-label={`제${step}장: ${title}`}
                >
                  <span className="dot-num">{step}</span>
                  <span className="dot-label">{title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Scrollable Scene Body (Flexible Middle with High Contrast) */}
        <div className="grand-scene-body">
          {/* ========================================================= */}
          {/* SCENE 1: 마지막 별 조각의 귀환                             */}
          {/* ========================================================= */}
          {currentScene === 1 && (
            <div className="scene-content scene-fade-in">
              <div className="scene-artwork-frame">
                <svg viewBox="0 0 700 360" className="scene-illustration-svg">
                  <defs>
                    <radialGradient id="space-grad-1" cx="50%" cy="40%" r="70%">
                      <stop offset="0%" stopColor="#1e1347" />
                      <stop offset="60%" stopColor="#0b0a21" />
                      <stop offset="100%" stopColor="#03020b" />
                    </radialGradient>
                    <radialGradient id="twelfth-star-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="25%" stopColor="#FDE68A" />
                      <stop offset="60%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="transparent" />
                    </radialGradient>
                    <filter id="star-beam-glow">
                      <feGaussianBlur stdDeviation="8" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Dark Cosmic Sky */}
                  <rect width="700" height="360" fill="url(#space-grad-1)" />

                  {/* Distant stars */}
                  {[
                    [50, 40], [120, 80], [200, 30], [280, 90], [380, 45], [480, 70], [580, 35], [640, 85],
                    [80, 160], [160, 220], [540, 180], [620, 230], [100, 280], [590, 290]
                  ].map(([x, y], i) => (
                    <circle key={i} cx={x} cy={y} r={(i % 3) + 1.2} fill="#FDE68A" opacity={0.6 + ((i % 4) * 0.1)} />
                  ))}

                  {/* Dark Sleeping Planet Math Star below */}
                  <ellipse cx="350" cy="480" rx="360" ry="200" fill="#0E162B" stroke="#253556" strokeWidth="3" />
                  <ellipse cx="350" cy="480" rx="340" ry="180" fill="#080C1A" opacity="0.8" />

                  {/* Golden Starlight Beams Ascending */}
                  <g filter="url(#star-beam-glow)">
                    <line x1="350" y1="360" x2="350" y2="100" stroke="#FBBF24" strokeWidth="4" strokeDasharray="12 8" opacity="0.8" />
                    <line x1="350" y1="360" x2="250" y2="120" stroke="#F59E0B" strokeWidth="2" strokeDasharray="8 6" opacity="0.6" />
                    <line x1="350" y1="360" x2="450" y2="120" stroke="#F59E0B" strokeWidth="2" strokeDasharray="8 6" opacity="0.6" />
                  </g>

                  {/* The 12th Star Piece Floating Magnificently in Center */}
                  <circle cx="350" cy="140" r="90" fill="url(#twelfth-star-glow)" />

                  {/* Golden Starlight Rays */}
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(deg => (
                    <line
                      key={deg}
                      x1="350"
                      y1="140"
                      x2={350 + Math.cos((deg * Math.PI) / 180) * 85}
                      y2={140 + Math.sin((deg * Math.PI) / 180) * 85}
                      stroke="#FEF3C7"
                      strokeWidth="2.5"
                      opacity="0.85"
                    />
                  ))}

                  {/* 12th Gem Star Piece */}
                  <g transform="translate(350, 140)">
                    <polygon points="0,-48 14,-14 48,0 14,14 0,48 -14,14 -48,0 -14,-14" fill="#FBBF24" stroke="#B45309" strokeWidth="3" />
                    <polygon points="0,-32 9,-9 32,0 9,9 0,32 -9,9 -32,0 -9,-9" fill="#FFFBEB" />
                    <circle r="12" fill="#D97706" />
                    <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFFFFF">12</text>
                  </g>

                  {/* Starlight particles floating around */}
                  {[
                    [290, 90, 14], [410, 85, 12], [280, 190, 10], [420, 195, 15],
                    [350, 60, 16], [320, 230, 8], [380, 235, 11]
                  ].map(([px, py, pr], idx) => (
                    <g key={idx} transform={`translate(${px}, ${py})`}>
                      <polygon points="0,-8 2,-2 8,0 2,2 0,8 -2,2 -8,0 -2,-2" fill="#FEF3C7" />
                    </g>
                  ))}
                </svg>
              </div>

              <div className="scene-text-card">
                <span className="scene-tag">제1장 · 마지막 별 조각의 귀환</span>
                <h3 className="scene-heading">어둠을 뚫고 솟아오른 열두 번째 별빛</h3>
                <div className="scene-prose">
                  <p className="lead-paragraph">
                    "탐험가 <strong>{profile.explorerName || '친구'}</strong>! 드디어 마지막 열두 번째 별 조각을 찾았어!"
                  </p>
                  <p>
                    1학기 숫자 왕국부터 2학기 규칙의 미궁까지, 열두 나라의 모든 모험을 멋지게 완성했구나!
                    마지막 별 조각이 어두웠던 수학별 하늘로 찬란한 황금빛을 내뿜으며 떠오르기 시작했어.
                  </p>
                  <p className="scene-cue-highlight">
                    ✨ 이제 수학별에 상상조차 못 했던 놀라운 기적이 일어날 거야!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* SCENE 2: 열두 별의 대집결                                   */}
          {/* ========================================================= */}
          {currentScene === 2 && (
            <div className="scene-content scene-fade-in">
              <div className="scene-artwork-frame">
                <svg viewBox="0 0 700 360" className="scene-illustration-svg">
                  <defs>
                    <radialGradient id="space-grad-2" cx="50%" cy="50%" r="75%">
                      <stop offset="0%" stopColor="#281158" />
                      <stop offset="55%" stopColor="#110d32" />
                      <stop offset="100%" stopColor="#040212" />
                    </radialGradient>
                    <linearGradient id="constellation-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FDE68A" />
                      <stop offset="50%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#38BDF8" />
                    </linearGradient>
                    <filter id="zodiac-glow">
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  <rect width="700" height="360" fill="url(#space-grad-2)" />

                  {/* Golden Starlight Ring Trail */}
                  <circle cx="350" cy="180" r="130" fill="none" stroke="rgba(251, 191, 36, 0.25)" strokeWidth="4" strokeDasharray="6 8" />
                  <circle cx="350" cy="180" r="75" fill="none" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="2" strokeDasharray="4 4" />

                  {/* 12-Star Geometric Connection Constellation Web */}
                  <g filter="url(#zodiac-glow)" stroke="url(#constellation-gold)" strokeWidth="2.5" opacity="0.9">
                    {/* Outer 12-polygon ring */}
                    <polygon
                      points={Array.from({ length: 12 }).map((_, i) => {
                        const rad = ((i * 30 - 90) * Math.PI) / 180;
                        return `${350 + Math.cos(rad) * 130},${180 + Math.sin(rad) * 130}`;
                      }).join(' ')}
                      fill="none"
                    />
                    {/* Cross-constellation stars connection */}
                    {Array.from({ length: 6 }).map((_, i) => {
                      const rad1 = ((i * 30 - 90) * Math.PI) / 180;
                      const rad2 = (((i + 6) * 30 - 90) * Math.PI) / 180;
                      return (
                        <line
                          key={i}
                          x1={350 + Math.cos(rad1) * 130}
                          y1={180 + Math.sin(rad1) * 130}
                          x2={350 + Math.cos(rad2) * 130}
                          y2={180 + Math.sin(rad2) * 130}
                          stroke="#FCD34D"
                          strokeWidth="1.5"
                          opacity="0.6"
                        />
                      );
                    })}
                  </g>

                  {/* Central Radiant Galaxy Core */}
                  <circle cx="350" cy="180" r="42" fill="url(#twelfth-star-glow)" />
                  <g transform="translate(350, 180)">
                    <polygon points="0,-28 7,-7 28,0 7,7 0,28 -7,7 -28,0 -7,-7" fill="#FFFFFF" />
                    <circle r="9" fill="#F59E0B" />
                  </g>

                  {/* 12 Distinct Star Pieces Around the Zodiac Circle */}
                  {[
                    { label: '1', color: '#10B981', name: '세자리수' },
                    { label: '2', color: '#6366F1', name: '도형' },
                    { label: '3', color: '#EF4444', name: '덧셈뺄셈' },
                    { label: '4', color: '#38BDF8', name: '길이재기' },
                    { label: '5', color: '#F59E0B', name: '분류하기' },
                    { label: '6', color: '#EC4899', name: '곱셈' },
                    { label: '7', color: '#8B5CF6', name: '네자리수' },
                    { label: '8', color: '#F97316', name: '곱셈구구' },
                    { label: '9', color: '#14B8A6', name: '길이m' },
                    { label: '10', color: '#3B82F6', name: '시간' },
                    { label: '11', color: '#EAB308', name: '표그래프' },
                    { label: '12', color: '#A855F7', name: '규칙' },
                  ].map((st, i) => {
                    const rad = ((i * 30 - 90) * Math.PI) / 180;
                    const sx = 350 + Math.cos(rad) * 130;
                    const sy = 180 + Math.sin(rad) * 130;
                    return (
                      <g key={i} transform={`translate(${sx}, ${sy})`}>
                        <circle r="17" fill={st.color} opacity="0.3" />
                        <circle r="13" fill="#FFFFFF" stroke={st.color} strokeWidth="3" />
                        <polygon points="0,-10 3,-3 10,0 3,3 0,10 -3,3 -10,0 -3,-3" fill={st.color} />
                        <text x="0" y="3.5" textAnchor="middle" fontSize="9" fontWeight="900" fill="#FFFFFF">
                          {st.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="scene-text-card">
                <span className="scene-tag">제2장 · 열두 별의 대집결</span>
                <h3 className="scene-heading">열두 별이 완성한 우주 최대의 별자리</h3>
                <div className="scene-prose">
                  <p className="lead-paragraph">
                    "하나, 둘, 셋, 넷… 아홉, 열, 열하나, 열둘!"
                  </p>
                  <p>
                    지금까지 획득한 열두 개의 별 조각이 우주 하늘 높이 날아올랐어.
                    각각의 별 조각들이 황금빛 선으로 하나씩 이어지자,
                    어둡던 수학별 하늘에 전설로만 내려오던 <strong>『수학의 대수호 성좌』</strong>가 그 웅장한 모습을 드러냈단다!
                  </p>
                  <p className="scene-cue-highlight">
                    🌟 열두 개의 별빛이 하나가 되어 눈이 부실 만큼 거대한 빛을 발하기 시작했어!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* SCENE 3: 수학별의 완전한 부활                               */}
          {/* ========================================================= */}
          {currentScene === 3 && (
            <div className="scene-content scene-fade-in">
              <div className="scene-artwork-frame">
                <svg viewBox="0 0 700 360" className="scene-illustration-svg">
                  <defs>
                    <radialGradient id="sky-restored" cx="50%" cy="30%" r="80%">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="35%" stopColor="#818CF8" />
                      <stop offset="70%" stopColor="#4338CA" />
                      <stop offset="100%" stopColor="#1E1B4B" />
                    </radialGradient>
                    <linearGradient id="rainbow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#EF4444" stopOpacity="0.85" />
                      <stop offset="20%" stopColor="#F59E0B" stopOpacity="0.85" />
                      <stop offset="40%" stopColor="#FBBF24" stopOpacity="0.85" />
                      <stop offset="60%" stopColor="#10B981" stopOpacity="0.85" />
                      <stop offset="80%" stopColor="#38BDF8" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.85" />
                    </linearGradient>
                  </defs>

                  {/* Radiant Restored Sky */}
                  <rect width="700" height="360" fill="url(#sky-restored)" />

                  {/* Arched Rainbow across planet */}
                  <path d="M 40 340 Q 350 40 660 340" fill="none" stroke="url(#rainbow-grad)" strokeWidth="16" />

                  {/* Golden Starlight Aurora */}
                  <path d="M 0 160 Q 180 90 350 140 T 700 110 L 700 0 L 0 0 Z" fill="rgba(254, 240, 138, 0.25)" />

                  {/* Restored Blooming Emerald Hills */}
                  <ellipse cx="180" cy="380" rx="260" ry="120" fill="#059669" />
                  <ellipse cx="520" cy="380" rx="280" ry="130" fill="#10B981" />
                  <ellipse cx="350" cy="390" rx="320" ry="110" fill="#34D399" />

                  {/* Golden Crystal Palace on center hill */}
                  <g transform="translate(350, 180)">
                    {/* Palace Towers */}
                    <rect x="-60" y="30" width="120" height="80" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2.5" rx="4" />
                    <polygon points="-60,30 -40,-25 -20,30" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
                    <polygon points="20,30 40,-25 60,30" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
                    <polygon points="-25,30 0,-45 25,30" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />

                    {/* Palace Windows & Door */}
                    <rect x="-16" y="65" width="32" height="45" fill="#3B82F6" rx="16" />
                    <circle cx="-35" cy="55" r="8" fill="#FDE68A" />
                    <circle cx="35" cy="55" r="8" fill="#FDE68A" />
                    <circle cx="0" cy="15" r="9" fill="#FEF3C7" />

                    {/* Ringing Golden Bells atop towers */}
                    <circle cx="0" cy="-52" r="7" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />
                  </g>

                  {/* Sparkling Flowers in the fields */}
                  {([
                    [90, 310, '#EC4899'], [150, 330, '#F59E0B'], [220, 315, '#8B5CF6'],
                    [480, 320, '#EC4899'], [560, 310, '#FBBF24'], [620, 335, '#38BDF8'],
                    [270, 340, '#FFFFFF'], [420, 335, '#FFFFFF']
                  ] as [number, number, string][]).map(([fx, fy, col], idx) => (
                    <g key={idx} transform={`translate(${fx}, ${fy})`}>
                      <circle cx="0" cy="0" r="6" fill={col} />
                      <circle cx="0" cy="0" r="2.5" fill="#FFFFFF" />
                      <line x1="0" y1="6" x2="0" y2="16" stroke="#047857" strokeWidth="2" />
                    </g>
                  ))}

                  {/* Joyous Fireworks in the restored sky */}
                  {([
                    [140, 90, '#FDE68A'], [560, 80, '#F472B6'], [350, 60, '#38BDF8']
                  ] as [number, number, string][]).map(([fwx, fwy, fwcol], idx) => (
                    <g key={idx} transform={`translate(${fwx}, ${fwy})`}>
                      {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
                        <circle
                          key={deg}
                          cx={Math.cos((deg * Math.PI) / 180) * 24}
                          cy={Math.sin((deg * Math.PI) / 180) * 24}
                          r="2.5"
                          fill={fwcol}
                        />
                      ))}
                    </g>
                  ))}
                </svg>
              </div>

              <div className="scene-text-card">
                <span className="scene-tag">제3장 · 수학별의 완전한 부활</span>
                <h3 className="scene-heading">무지개와 황금빛으로 깨어난 기적의 행성</h3>
                <div className="scene-prose">
                  <p className="lead-paragraph">
                    "와아아! 수학별 전체에 찬란한 빛이 되돌아왔어!"
                  </p>
                  <p>
                    어둠에 갇혀 잠들어 있던 숲에는 무지갯빛 꽃들이 일제히 피어나고,
                    왕국의 황금 성벽 위에서는 평화를 알리는 기쁨의 종소리가 맑게 울려 퍼졌어.
                    모든 바다와 산, 구름 위까지 수학별의 모든 땅이 생명력으로 반짝이기 시작했단다!
                  </p>
                  <p className="scene-cue-highlight">
                    🏰 탐험가 <strong>{profile.explorerName || '친구'}</strong>의 지혜와 끈기가 마침내 수학별을 구원해 낸 거야!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* SCENE 4: 수학별 친구들의 축하                               */}
          {/* ========================================================= */}
          {currentScene === 4 && (
            <div className="scene-content scene-fade-in">
              <div className="scene-artwork-frame">
                <svg viewBox="0 0 700 360" className="scene-illustration-svg">
                  <defs>
                    <radialGradient id="plaza-grad" cx="50%" cy="40%" r="75%">
                      <stop offset="0%" stopColor="#FEF3C7" />
                      <stop offset="40%" stopColor="#FDE68A" />
                      <stop offset="85%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#D97706" />
                    </radialGradient>
                  </defs>

                  {/* Festive Plaza Background */}
                  <rect width="700" height="360" fill="url(#plaza-grad)" />

                  {/* Confetti Garlands across the sky */}
                  <path d="M 0 30 Q 175 90 350 40 T 700 30" fill="none" stroke="#EF4444" strokeWidth="3" strokeDasharray="10 14" />
                  <path d="M 0 70 Q 175 130 350 80 T 700 70" fill="none" stroke="#3B82F6" strokeWidth="3" strokeDasharray="10 14" />

                  {/* Cheering Crowd Floor */}
                  <rect x="0" y="260" width="700" height="100" fill="#92400E" />
                  <rect x="0" y="250" width="700" height="15" fill="#B45309" />

                  {/* The Golden Royal Crown & Grand Master Medal in the air */}
                  <g transform="translate(350, 115)">
                    {/* Glowing Sunburst */}
                    <circle r="60" fill="rgba(255, 255, 255, 0.4)" />
                    {/* Royal Crown */}
                    <path d="M -40 10 L -48 -20 L -18 -5 L 0 -35 L 18 -5 L 48 -20 L 40 10 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
                    <circle cx="-48" cy="-20" r="4.5" fill="#EF4444" />
                    <circle cx="0" cy="-35" r="5.5" fill="#3B82F6" />
                    <circle cx="48" cy="-20" r="4.5" fill="#10B981" />
                    {/* Ribbon */}
                    <path d="M -15 10 L -25 45 L 0 35 L 25 45 L 15 10 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
                  </g>

                  {/* Diverse Friends of Math Star Cheering */}
                  {/* Left: Star Fairy & Brave Lion */}
                  <g transform="translate(140, 220)">
                    <circle cx="0" cy="0" r="26" fill="#FBCFE8" stroke="#DB2777" strokeWidth="2" />
                    <text x="0" y="9" textAnchor="middle" fontSize="26">🌟</text>
                    <text x="0" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">별빛 요정</text>
                  </g>
                  <g transform="translate(230, 215)">
                    <circle cx="0" cy="0" r="28" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
                    <text x="0" y="9" textAnchor="middle" fontSize="28">🦁</text>
                    <text x="0" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">용기 사자</text>
                  </g>

                  {/* Center: Hero Explorer Mascot */}
                  <g transform="translate(350, 205)">
                    <circle cx="0" cy="0" r="34" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="3" />
                    <text x="0" y="12" textAnchor="middle" fontSize="36">{profile.avatar || '🚀'}</text>
                    <rect x="-45" y="40" width="90" height="22" rx="11" fill="#4F46E5" />
                    <text x="0" y="55" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">
                      {profile.explorerName || '탐험대장'}
                    </text>
                  </g>

                  {/* Right: Wise Owl & Wizard */}
                  <g transform="translate(470, 215)">
                    <circle cx="0" cy="0" r="28" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
                    <text x="0" y="9" textAnchor="middle" fontSize="28">🦉</text>
                    <text x="0" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">지혜 부엉이</text>
                  </g>
                  <g transform="translate(560, 220)">
                    <circle cx="0" cy="0" r="26" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2" />
                    <text x="0" y="9" textAnchor="middle" fontSize="26">🧙‍♂️</text>
                    <text x="0" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">수학 마법사</text>
                  </g>

                  {/* Cheering dialog bubbles */}
                  <g transform="translate(140, 140)">
                    <rect x="-50" y="-18" width="100" height="28" rx="14" fill="#FFFFFF" stroke="#DB2777" strokeWidth="1.5" />
                    <text x="0" y="0" textAnchor="middle" fontSize="11" fontWeight="700" fill="#BE185D">"고마워! ✨"</text>
                  </g>
                  <g transform="translate(560, 140)">
                    <rect x="-60" y="-18" width="120" height="28" rx="14" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
                    <text x="0" y="0" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6D28D9">"최고의 영웅이야! 🎉"</text>
                  </g>
                </svg>
              </div>

              <div className="scene-text-card">
                <span className="scene-tag">제4장 · 수학별 친구들의 축하</span>
                <h3 className="scene-heading">열두 나라 친구들이 전하는 감사의 선물</h3>
                <div className="scene-prose">
                  <p className="lead-paragraph">
                    "모든 마을의 친구들이 중앙 광장으로 달려왔어!"
                  </p>
                  <p>
                    '탐험가 <strong>{profile.explorerName || '친구'}</strong>! 네 덕분에 우리 수학별에 다시 웃음과 빛이 가득해졌어!'<br />
                    도형 숲의 요정도, 시간의 나라 친구들도, 구구단 화산의 친구들도 모두 손을 흔들며 환호했어.
                    그리고 가장 순수한 황금빛으로 빚어진 특별한 메달과 왕관을 탐험가에게 선물했단다.
                  </p>
                  <p className="scene-cue-highlight">
                    👑 온 은하계 친구들이 탐험가의 이름을 부르며 기뻐하고 있어!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* SCENE 5: 전설의 탐험가 탄생                                 */}
          {/* ========================================================= */}
          {currentScene === 5 && (
            <div className="scene-content scene-fade-in scene-grand-finale">
              <div className="scene-artwork-frame finale-frame">
                <svg viewBox="0 0 700 360" className="scene-illustration-svg">
                  <defs>
                    <radialGradient id="finale-gold-grad" cx="50%" cy="45%" r="65%">
                      <stop offset="0%" stopColor="#FEF3C7" />
                      <stop offset="30%" stopColor="#FDE68A" />
                      <stop offset="65%" stopColor="#F59E0B" />
                      <stop offset="90%" stopColor="#B45309" />
                      <stop offset="100%" stopColor="#78350F" />
                    </radialGradient>
                  </defs>

                  <rect width="700" height="360" fill="url(#finale-gold-grad)" />

                  {/* Golden Laurel Wreath */}
                  <g transform="translate(350, 160)">
                    {/* Laurel Leaves Left */}
                    <path d="M -60 70 C -120 40 -120 -50 -40 -100" fill="none" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
                    {/* Laurel Leaves Right */}
                    <path d="M 60 70 C 120 40 120 -50 40 -100" fill="none" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />

                    {/* Central Grand Trophy Emblem */}
                    <circle r="75" fill="#FFFFFF" stroke="#B45309" strokeWidth="4" />
                    <circle r="68" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 3" />

                    {/* Golden Trophy Icon */}
                    <text x="0" y="24" textAnchor="middle" fontSize="66">🏆</text>

                    {/* Crown on Top */}
                    <g transform="translate(0, -82)">
                      <text x="0" y="0" textAnchor="middle" fontSize="36">👑</text>
                    </g>

                    {/* 12 Mini Gems Embedded around medal */}
                    {Array.from({ length: 12 }).map((_, i) => {
                      const deg = (i * 30 * Math.PI) / 180;
                      return (
                        <circle
                          key={i}
                          cx={Math.cos(deg) * 68}
                          cy={Math.sin(deg) * 68}
                          r="4.5"
                          fill="#D97706"
                          stroke="#FFFFFF"
                          strokeWidth="1"
                        />
                      );
                    })}
                  </g>
                </svg>
              </div>

              {/* Big Celebration Banner */}
              <div className="finale-triumph-card">
                <div className="triumph-title-group">
                  <h3 className="triumph-headline">🌟 수학별 전체 복원 대성공! 🌟</h3>
                  <h2 className="triumph-title">
                    🏆 전설의 수학별 탐험가 탄생! 🏆
                  </h2>
                </div>

                <div className="triumph-explorer-badge">
                  <span className="triumph-avatar">{profile.avatar || '🚀'}</span>
                  <div className="triumph-meta">
                    <span className="triumph-name"><strong>{profile.explorerName}</strong> 탐험대장님</span>
                    <span className="triumph-record">12 / 12개 전 단원 완주 · 12 / 12개 별 조각 전체 복원</span>
                  </div>
                </div>

                <div className="triumph-prose">
                  <p>
                    어려운 문제 앞에서도 포기하지 않고, 끝까지 지혜롭게 도전한 <strong>{profile.explorerName}</strong> 대원!
                  </p>
                  <p>
                    그 누구도 해내지 못했던 열두 개의 별 조각을 모두 되찾아
                    어둠에 빠진 수학별에 영원히 꺼지지 않는 눈부신 빛을 선물해 주었어.
                    오늘부터 온 은하계가 너를 <strong>『전설의 수학별 탐험가』</strong>로 기억할 거야!
                  </p>
                </div>

                {/* Final Action Buttons Grid */}
                <div className="finale-actions-grid">
                  <button
                    type="button"
                    className="btn-finale-action btn-open-cert pulse-animation"
                    onClick={onOpenCertificate}
                  >
                    <span>📜 나의 탐험 수료증 보기 & 인쇄</span>
                  </button>
                  <button
                    type="button"
                    className="btn-finale-action btn-replay-all"
                    onClick={handleReplay}
                  >
                    <span>🌌 최종 엔딩 처음부터 다시 보기</span>
                  </button>
                  <button
                    type="button"
                    className="btn-finale-action btn-back-world-map"
                    onClick={onClose}
                  >
                    <span>🗺️ 완성된 수학별 지도 감상하기</span>
                  </button>
                  {onExitSession && (
                    <button
                      type="button"
                      className="btn-finale-action btn-new-student-session"
                      onClick={onExitSession}
                    >
                      <span>🚀 새로운 탐험 시작하기 (새 친구)</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4. Footer Navigation (Fixed Bottom - Available on All Scenes) */}
        <div className="grand-ending-footer">
          <button
            type="button"
            className="btn-scene-nav btn-scene-prev"
            onClick={handlePrev}
            disabled={currentScene === 1}
          >
            ⬅️ 이전 이야기
          </button>
          <span className="scene-counter-pill">
            제 {currentScene} 장 / 총 {totalScenes} 장
          </span>
          {currentScene < totalScenes ? (
            <button
              type="button"
              className="btn-scene-nav btn-scene-next pulse-animation"
              onClick={handleNext}
            >
              다음 이야기 ➡️
            </button>
          ) : (
            <button
              type="button"
              className="btn-scene-nav btn-scene-cert pulse-animation"
              onClick={onOpenCertificate}
            >
              📜 나의 수료증 보기 ➡️
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
