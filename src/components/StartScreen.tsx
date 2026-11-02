import React, { useState } from 'react';
import { UserProfile } from '../types';
import { sounds } from '../utils/audio';

interface StartScreenProps {
  profile: UserProfile;
  onStart: (name: string, avatar: string) => void;
}

const AVATARS = [
  { icon: '🚀', label: '로켓' },
  { icon: '🌟', label: '별빛' },
  { icon: '🦁', label: '사자' },
  { icon: '🦉', label: '부엉이' },
  { icon: '🦊', label: '여우' },
  { icon: '🧙‍♂️', label: '마법사' },
];

export const StartScreen: React.FC<StartScreenProps> = ({ profile, onStart }) => {
  const [name, setName] = useState(profile.explorerName || '');
  const [selectedAvatar, setSelectedAvatar] = useState(profile.avatar || '🚀');
  const [errorMsg, setErrorMsg] = useState('');

  const handleStart = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setErrorMsg('탐험가 이름을 입력해 주세요! (예: 민경, 별빛이)');
      return;
    }
    sounds.playClick();
    onStart(trimmed, selectedAvatar);
  };

  const hasHistory = Object.keys(profile.chapterProgress).length > 0;
  const starCount = Object.values(profile.chapterProgress).filter(p => p.hasStarPiece).length;

  return (
    <div className="start-screen-container">
      <div className="star-particles">
        {/* Decorative background stars */}
        <span className="floating-star s1">✨</span>
        <span className="floating-star s2">⭐</span>
        <span className="floating-star s3">🌟</span>
        <span className="floating-star s4">🪐</span>
        <span className="floating-star s5">✨</span>
      </div>

      <div className="start-card">
        <div className="title-area">
          <div className="logo-badge">초등 2학년 2022 개정 수학 모험</div>
          <h1 className="main-title">
            <span className="title-icon">🌟</span> 수학별 탐험대
          </h1>
          <p className="subtitle">
            어둠에 빠진 수학별을 구하라! 12개의 별 조각을 찾는 신나는 수학 동화 모험
          </p>
        </div>

        <div className="story-intro-bubble">
          <div className="mascot-face">🪐</div>
          <div className="bubble-text">
            "안녕, 꼬마 탐험가야! 평화롭던 우리 <strong>수학별</strong>의 12개 별 조각이 흩어졌어.
            문제를 풀면 성문이 열리고 친구를 구할 수 있단다! 함께 출발해 볼까?"
          </div>
        </div>

        {hasHistory && (
          <div className="saved-history-banner">
            <span>🎉 반가워요, <strong>{profile.explorerName}</strong> 탐험가님!</span>
            <span className="saved-stars">모은 별 조각: {starCount} / 12개</span>
          </div>
        )}

        <form onSubmit={handleStart} className="explorer-form">
          <div className="form-group">
            <label className="form-label" htmlFor="explorer-name-input">
              탐험가 이름 (또는 별명)을 적어주세요
            </label>
            <input
              id="explorer-name-input"
              type="text"
              className="name-input"
              placeholder="예: 민경 탐험가, 별빛이"
              value={name}
              maxLength={10}
              onChange={e => {
                setName(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
            />
            {errorMsg && <p className="error-text">{errorMsg}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">내 탐험 아바타 고르기</label>
            <div className="avatar-picker" role="radiogroup" aria-label="탐험 아바타">
              {AVATARS.map(av => (
                <button
                  key={av.icon}
                  type="button"
                  className={`avatar-btn ${selectedAvatar === av.icon ? 'active' : ''}`}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedAvatar(av.icon);
                  }}
                  title={av.label}
                >
                  <span className="avatar-icon">{av.icon}</span>
                  <span className="avatar-label">{av.label}</span>
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-primary-large pulse-animation">
            <span>✨ {hasHistory ? '이어서 탐험하기' : '수학별 탐험 시작하기!'} 🚀</span>
          </button>
        </form>

        <div className="footer-credits">
          <span>초등학교 2학년 1·2학기 수학과 교육과정 기반</span>
        </div>
      </div>
    </div>
  );
};
