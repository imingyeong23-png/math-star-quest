import React, { useState } from 'react';
import { UserProfile, Chapter, Semester } from '../types';
import { CHAPTERS, TOTAL_STAR_PIECES } from '../data/chapters';
import { sounds } from '../utils/audio';

interface MapScreenProps {
  profile: UserProfile;
  onSelectChapter: (chapter: Chapter) => void;
  onSelectSemester: (semester: Semester) => void;
  onOpenProfile: () => void;
  onOpenTeacher: () => void;
  onToggleSound: () => void;
}

// 6개 지역 랜드마크 맵 좌표 (퍼센트 기준, 와이드 월드맵 레이아웃)
// 1구역(좌상단) -> 2구역(중앙상단) -> 3구역(우상단) -> 4구역(우하단) -> 5구역(중앙하단) -> 6구역(좌하단)
const NODE_COORDINATES = [
  { left: 16, top: 18, curvePos: 'M 160 130' },
  { left: 48, top: 14, curvePos: 'Q 320 80 480 110' },
  { left: 80, top: 26, curvePos: 'Q 640 140 800 190' },
  { left: 74, top: 68, curvePos: 'Q 860 400 740 500' },
  { left: 45, top: 76, curvePos: 'Q 600 580 450 550' },
  { left: 16, top: 64, curvePos: 'Q 300 520 160 460' },
];

export const MapScreen: React.FC<MapScreenProps> = ({
  profile,
  onSelectChapter,
  onSelectSemester,
  onOpenProfile,
  onOpenTeacher,
  onToggleSound,
}) => {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const currentSemester = profile.selectedSemester;
  const semesterChapters = CHAPTERS.filter(c => c.semester === currentSemester);

  const starPiecesCount = Object.values(profile.chapterProgress).filter(p => p.hasStarPiece).length;
  const completedCount = Object.values(profile.chapterProgress).filter(p => p.completed).length;

  // 현재 학기에서 첫 번째 미완료 단원을 "현재 탐험 목표"로 지정
  const firstUncompleted = semesterChapters.find(c => !profile.chapterProgress[c.id]?.completed);
  const currentTargetId = firstUncompleted ? firstUncompleted.id : semesterChapters[semesterChapters.length - 1]?.id;

  return (
    <div className="world-map-wrapper">
      {/* 1. 상단: 판타지 모험 탐험 현황판 (Status Board) */}
      <header className="expedition-status-board">
        <div className="status-left-group">
          {/* 탐험가 프로필 배지 */}
          <div className="explorer-badge-pill" onClick={onOpenProfile} role="button" tabIndex={0} title="내 탐험가 정보 보기">
            <div className="explorer-avatar-frame">{profile.avatar}</div>
            <div className="explorer-text-meta">
              <span className="explorer-rank-tag">수학별 정예 탐험가</span>
              <span className="explorer-name-bold">{profile.explorerName} 대원</span>
            </div>
          </div>

          {/* 복원된 별 조각 게이지 */}
          <div className="star-altar-counter" onClick={onOpenProfile} role="button" tabIndex={0} title="별 조각 복원 제단">
            <span className="altar-star-icon">⭐</span>
            <div className="altar-text-box">
              <span className="altar-label">복원한 별 조각</span>
              <span className="altar-value">{starPiecesCount} / {TOTAL_STAR_PIECES} 조각</span>
            </div>
            <div className="altar-progress-track">
              <div
                className="altar-progress-fill"
                style={{ width: `${(starPiecesCount / TOTAL_STAR_PIECES) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* 상단 우측: 편의 기능 버튼군 */}
        <div className="status-right-group">
          <button
            className="hud-btn hud-sound"
            onClick={onToggleSound}
            title={profile.soundEnabled ? '효과음 끄기' : '효과음 켜기'}
          >
            {profile.soundEnabled ? '🔊 효과음' : '🔇 무음'}
          </button>

          <button
            className="hud-btn hud-view-toggle"
            onClick={() => setViewMode(prev => (prev === 'map' ? 'list' : 'map'))}
            title="지도형 / 목록형 보기 전환"
          >
            {viewMode === 'map' ? '📜 여정 목록' : '🗺️ 월드맵'}
          </button>

          <button className="hud-btn hud-profile" onClick={onOpenProfile} title="내 탐험 수첩">
            📜 탐험 수첩
          </button>

          <button className="hud-btn hud-teacher" onClick={onOpenTeacher} title="선생님 지도 대시보드">
            👩‍🏫 선생님 모드
          </button>
        </div>
      </header>

      {/* 2. 학기 선택 대륙 탭 (신비의 대륙 vs 환상의 코스모스) */}
      <section className="semester-world-nav">
        <div className="world-title-banner">
          <h1 className="world-map-title">✨ 수학별 은하계 탐험 지도</h1>
          <p className="world-map-subtitle">
            빛을 잃어버린 수학별의 6개 지역을 순서대로 모험하며 잃어버린 별 조각을 되찾으세요!
          </p>
        </div>

        <div className="world-realm-tabs">
          <button
            className={`realm-tab realm-sem1 ${currentSemester === 1 ? 'realm-active' : ''}`}
            onClick={() => {
              sounds.playClick();
              onSelectSemester(1);
            }}
          >
            <span className="realm-icon">🌱</span>
            <div className="realm-label-group">
              <span className="realm-title">1학기 신비의 대륙</span>
              <span className="realm-sub">1구역~6구역 (세 자리 수 ~ 곱셈)</span>
            </div>
          </button>

          <button
            className={`realm-tab realm-sem2 ${currentSemester === 2 ? 'realm-active' : ''}`}
            onClick={() => {
              sounds.playClick();
              onSelectSemester(2);
            }}
          >
            <span className="realm-icon">🌌</span>
            <div className="realm-label-group">
              <span className="realm-title">2학기 환상의 코스모스</span>
              <span className="realm-sub">1구역~6구역 (네 자리 수 ~ 규칙 찾기)</span>
            </div>
          </button>
        </div>
      </section>

      {/* 3. 메인: 월드맵 모험 지도 화면 */}
      <main className="world-map-stage">
        {viewMode === 'map' ? (
          <div className="fantasy-map-canvas">
            {/* 배경 별빛 & 은하 효과 */}
            <div className="canvas-stars-layer">
              <div className="shooting-star star-1"></div>
              <div className="shooting-star star-2"></div>
              <div className="cosmic-cloud cloud-top-left"></div>
              <div className="cosmic-cloud cloud-bottom-right"></div>
            </div>

            {/* SVG 별빛 모험 이동 경로 (S자형 유기적 경로 연결) */}
            <svg
              className="map-adventure-paths"
              viewBox="0 0 1000 650"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="starlight-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.9" />
                  <stop offset="35%" stopColor="#A78BFA" stopOpacity="0.8" />
                  <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#F472B6" stopOpacity="0.9" />
                </linearGradient>

                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* 메인 별빛 경로 라인 (발광 점선) */}
              <path
                d="M 170 140 C 320 80, 360 90, 480 115 C 600 140, 720 130, 800 190 C 890 260, 880 410, 750 470 C 650 520, 560 540, 460 515 C 340 480, 260 480, 170 435"
                fill="none"
                stroke="url(#starlight-glow)"
                strokeWidth="6"
                strokeDasharray="10 14"
                strokeLinecap="round"
                filter="url(#glow)"
                className="animated-star-trail"
              />

              {/* 경로 안내 작은 반짝이 별들 */}
              {[
                { cx: 320, cy: 95 },
                { cx: 640, cy: 140 },
                { cx: 840, cy: 320 },
                { cx: 610, cy: 520 },
                { cx: 300, cy: 470 }
              ].map((pt, i) => (
                <circle
                  key={i}
                  cx={pt.cx}
                  cy={pt.cy}
                  r="5"
                  fill="#FFF"
                  filter="url(#glow)"
                  className="trail-sparkle"
                />
              ))}
            </svg>

            {/* 지도 중앙: 수학별 중심 복원 제단 (Storytelling Landmark) */}
            <div className="central-star-altar-landmark">
              <div className="altar-orb">
                <span className="altar-orb-icon">✨</span>
              </div>
              <div className="altar-speech-bubble">
                <strong>수학별 심장부</strong>
                <span>별 조각 {starPiecesCount}개 복원 완료!</span>
              </div>
            </div>

            {/* 6개 모험 지역 거점 노드들 (비대칭 월드맵 배치) */}
            {semesterChapters.map((chapter, index) => {
              const coords = NODE_COORDINATES[index] || { left: 50, top: 50 };
              const prog = profile.chapterProgress[chapter.id];
              const isCompleted = prog?.completed;
              const isCurrent = chapter.id === currentTargetId;

              return (
                <div
                  key={chapter.id}
                  className={`map-landmark-node ${isCompleted ? 'node-completed' : ''} ${
                    isCurrent ? 'node-current' : ''
                  }`}
                  style={{
                    left: `${coords.left}%`,
                    top: `${coords.top}%`,
                  }}
                  onClick={() => {
                    sounds.playClick();
                    onSelectChapter(chapter);
                  }}
                  role="button"
                  tabIndex={0}
                  title={`${chapter.unitNumber}구역: ${chapter.areaName} (${chapter.unitTitle})`}
                >
                  {/* 현재 탐험 위치 안내 마커 (둥둥 뜨는 탐험가 아바타) */}
                  {isCurrent && (
                    <div className="current-explorer-marker">
                      <div className="marker-speech">탐험 목표! 🚩</div>
                      <div className="marker-pin-avatar">
                        <span className="marker-bounce-avatar">{profile.avatar}</span>
                      </div>
                      <div className="marker-beacon-pulse"></div>
                    </div>
                  )}

                  {/* 랜드마크 아일랜드 몸체 */}
                  <div
                    className="landmark-island-body"
                    style={{
                      borderColor: isCompleted ? '#F59E0B' : isCurrent ? chapter.color : 'rgba(255,255,255,0.4)',
                      boxShadow: isCompleted
                        ? '0 10px 25px rgba(245, 158, 11, 0.4), 0 0 20px #FBBF24'
                        : isCurrent
                        ? `0 12px 30px ${chapter.color}55, 0 0 25px ${chapter.color}`
                        : '0 8px 20px rgba(0,0,0,0.25)',
                    }}
                  >
                    {/* 상단 순서 깃발 */}
                    <div className="landmark-order-flag" style={{ backgroundColor: chapter.color }}>
                      <span>{index + 1}구역</span>
                    </div>

                    {/* 대표 랜드마크 아이콘 원형 프레임 */}
                    <div
                      className="landmark-icon-crystal"
                      style={{
                        backgroundColor: `${chapter.color}25`,
                        borderColor: chapter.color,
                      }}
                    >
                      <span className="landmark-emoji">{chapter.icon}</span>
                      {isCompleted && <span className="landmark-star-seal">⭐</span>}
                    </div>

                    {/* 지역 이름 및 단원 정보 */}
                    <div className="landmark-info-box">
                      <h3 className="landmark-name">{chapter.areaName}</h3>
                      <p className="landmark-unit-name">{chapter.unitTitle}</p>
                    </div>

                    {/* 상태 라벨 */}
                    <div className="landmark-status-ribbon">
                      {isCompleted ? (
                        <span className="status-badge-done">
                          ✨ 별 조각 획득 ({prog?.accuracy}%)
                        </span>
                      ) : isCurrent ? (
                        <span className="status-badge-current">
                          🚀 지금 모험하기
                        </span>
                      ) : (
                        <span className="status-badge-ready">
                          ⚔️ 모험 입장
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* 리스트형 목록 보기 모드 (직관적 세로 여정) */
          <div className="world-journey-list">
            <div className="journey-track-header">
              <h3>📜 {currentSemester}학기 탐험 여정 순서표</h3>
              <p>1구역부터 차례대로 탐험하면 수학 실력이 쑥쑥 자라나요!</p>
            </div>

            <div className="journey-nodes-list">
              {semesterChapters.map((chapter, index) => {
                const prog = profile.chapterProgress[chapter.id];
                const isCompleted = prog?.completed;
                const isCurrent = chapter.id === currentTargetId;

                return (
                  <div
                    key={chapter.id}
                    className={`journey-list-card ${isCompleted ? 'card-completed' : ''} ${
                      isCurrent ? 'card-current' : ''
                    }`}
                    onClick={() => {
                      sounds.playClick();
                      onSelectChapter(chapter);
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="card-stage-num" style={{ backgroundColor: chapter.color }}>
                      {index + 1}구역
                    </div>

                    <div className="card-symbol-box" style={{ backgroundColor: `${chapter.color}20` }}>
                      <span>{chapter.icon}</span>
                    </div>

                    <div className="card-details">
                      <h4 className="card-area-title">{chapter.areaName}</h4>
                      <p className="card-unit-title">{chapter.unitTitle}</p>
                      <p className="card-mission-text">🎯 {chapter.missionGoal}</p>
                    </div>

                    <div className="card-action-side">
                      {isCompleted ? (
                        <div className="list-star-badge">
                          ⭐ 별 조각 완료 ({prog?.accuracy}%)
                        </div>
                      ) : isCurrent ? (
                        <button className="btn-enter-journey btn-highlight">
                          🚀 바로 도전
                        </button>
                      ) : (
                        <button className="btn-enter-journey">
                          모험 시작 ➡️
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* 4. 하단 탐험 팁 & 가이드 바 */}
      <footer className="world-map-footer">
        <div className="map-footer-guide">
          <span className="guide-icon">💡</span>
          <span className="guide-text">
            <strong>탐험대원의 길:</strong> 각 구역의 수학 문제를 모두 맞히면 잃어버린 별 조각을 얻고 새로운 동화 엔딩 극장이 열려요!
          </span>
        </div>
      </footer>
    </div>
  );
};
