import React from 'react';
import { UserProfile } from '../types';
import { CHAPTERS, TOTAL_STAR_PIECES } from '../data/chapters';

interface ProfileModalProps {
  profile: UserProfile;
  onClose: () => void;
  onResetData: () => void;
  onOpenWrongAll: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  profile,
  onClose,
  onResetData,
  onOpenWrongAll,
}) => {
  const starPiecesCount = Object.values(profile.chapterProgress).filter(p => p.hasStarPiece).length;
  const completedCount = Object.values(profile.chapterProgress).filter(p => p.completed).length;

  // Gather all wrong problem IDs across all chapters
  const allWrongIds = Object.values(profile.chapterProgress).flatMap(p => p.wrongProblemIds || []);

  const handleReset = () => {
    if (window.confirm('정말로 모든 탐험 기록을 초기화하시겠습니까? (이름과 획득한 별 조각이 모두 처음 상태로 돌아갑니다.)')) {
      onResetData();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="profile-modal-card">
        {/* Header */}
        <div className="profile-header">
          <div className="profile-user-info">
            <span className="profile-avatar">{profile.avatar}</span>
            <div>
              <h3>{profile.explorerName} 탐험가의 기록</h3>
              <p>수학별 수호대원 · 초등학교 2학년</p>
            </div>
          </div>
          <button className="btn-modal-close" onClick={onClose} aria-label="닫기">
            ✕
          </button>
        </div>

        <div className="profile-body">
          {/* Star Altar (12 Star Pieces Visualizer) */}
          <div className="star-altar-card">
            <div className="altar-title-row">
              <h4>✨ 수학별의 12 별 조각 복원도</h4>
              <span className="altar-count">{starPiecesCount} / {TOTAL_STAR_PIECES} 조각</span>
            </div>
            <div className="star-slots-grid">
              {CHAPTERS.map((ch, idx) => {
                const prog = profile.chapterProgress[ch.id];
                const hasPiece = prog?.hasStarPiece;
                return (
                  <div
                    key={ch.id}
                    className={`star-slot ${hasPiece ? 'collected' : 'uncollected'}`}
                    title={`${ch.semester}학기 ${ch.unitNumber}단원 [${ch.areaName}]: ${hasPiece ? '별 조각 복원 완료!' : '아직 미완료'}`}
                  >
                    <span className="slot-star">{hasPiece ? '⭐' : '☆'}</span>
                    <span className="slot-num">{idx + 1}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Badges Collection */}
          <div className="badges-section">
            <h4>🏅 획득한 모험 칭호 & 배지</h4>
            <div className="badges-list">
              {profile.badges.length > 0 ? (
                profile.badges.map((b, idx) => (
                  <span key={idx} className="badge-pill">
                    🎖️ {b}
                  </span>
                ))
              ) : (
                <p className="empty-text">아직 획득한 배지가 없어요. 첫 번째 모험을 시작해 보세요!</p>
              )}
            </div>
          </div>

          {/* Chapter Progress Summary Table */}
          <div className="chapters-summary-section">
            <h4>🗺️ 단원별 탐험 현황</h4>
            <div className="progress-list">
              {CHAPTERS.map(ch => {
                const prog = profile.chapterProgress[ch.id];
                const isDone = prog?.completed;

                return (
                  <div key={ch.id} className="chapter-progress-row">
                    <span className="row-chapter-name">
                      {ch.semester}-{ch.unitNumber} {ch.areaName} ({ch.unitTitle})
                    </span>
                    <span className="row-status">
                      {isDone ? (
                        <>
                          <span className="text-done">완료 ({prog.accuracy}%)</span>
                          {prog.levelDiagnosed === 'challenge' && <span className="chip-c">도전</span>}
                          {prog.levelDiagnosed === 'growth' && <span className="chip-g">성장</span>}
                          {prog.levelDiagnosed === 'foundation' && <span className="chip-f">기초</span>}
                        </>
                      ) : (
                        <span className="text-ready">미완료</span>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="profile-footer-actions">
            {allWrongIds.length > 0 && (
              <button type="button" className="btn-wrong-all" onClick={onOpenWrongAll}>
                ✏️ 전체 틀린 문제 모아보기 ({allWrongIds.length}개)
              </button>
            )}

            <button type="button" className="btn-reset-data" onClick={handleReset}>
              ⚙️ 학습 기록 초기화
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
