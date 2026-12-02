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

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  // 학생별 1회 탐험 세션 원칙: 이전 학생의 이름이 노출되지 않도록 항상 빈 값으로 시작
  const [name, setName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🚀');
  const [errorMsg, setErrorMsg] = useState('');

  const handleStart = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setErrorMsg('멋진 탐험가 별명을 입력해 주세요! (예: 별이, 별빛이, 우주용사)');
      return;
    }
    sounds.playClick();
    onStart(trimmed, selectedAvatar);
  };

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
          <div className="logo-badge">초등 2학년 2022 개정 맞춤형 스토리텔링 수학 웹앱</div>
          <h1 className="main-title">
            <span className="title-icon">🌟</span> 수학별 탐험대
          </h1>
          <p className="subtitle">
            어둠에 빠진 수학별을 구하라! 12개의 별 조각을 찾는 신나는 수학 동화 모험
          </p>
        </div>

        {/* 판타지 마스코트 안내 */}
        <div className="story-intro-bubble">
          <div className="mascot-face">🪐</div>
          <div className="bubble-text">
            "안녕, 꼬마 탐험가야! 평화롭던 우리 <strong>수학별</strong>의 12개 별 조각이 흩어졌어.
            문제를 풀면 성문이 열리고 친구를 구할 수 있단다! 함께 출발해 볼까?"
          </div>
        </div>

        {/* 1. 개인정보 보호 안내 (초등 2학년 맞춤형 문구) */}
        <div className="session-notice-box privacy-notice-card">
          <span className="notice-icon">🛡️</span>
          <div className="notice-content">
            <strong>개인정보 안심 보호 약속</strong>
            <p>
              우리 수학별은 어린이의 소중한 개인정보를 지켜요! 진짜 이름이나 학번 대신,
              나만의 멋진 <strong>별명</strong>(예: 별빛이, 우주용사, 번개대원)을 적어주세요.
            </p>
          </div>
        </div>

        {/* 2. 학생별 1회 탐험 세션 운영 방식 안내 */}
        <div className="session-notice-box session-rule-card">
          <span className="notice-icon">🎒</span>
          <div className="notice-content">
            <strong>학생별 1회 탐험 세션 안내</strong>
            <p>
              수학별 탐험대는 안전한 1회 모험으로 운영돼요. 창을 닫거나 새로고침하면 다음 친구를 위해
              기록이 초기화되니, 이번 탐험 동안 힘을 내어 12개의 별 조각을 모아봐요!
            </p>
          </div>
        </div>

        <form onSubmit={handleStart} className="explorer-form">
          <div className="form-group">
            <label className="form-label" htmlFor="explorer-name-input">
              탐험가 별명을 적어주세요 (실명 불필요)
            </label>
            <input
              id="explorer-name-input"
              type="text"
              className="name-input"
              placeholder="예: 별빛대원, 번개용사, 우주탐험가"
              value={name}
              maxLength={10}
              onChange={e => {
                setName(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              autoFocus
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
            <span>✨ 수학별 탐험 시작하기! 🚀</span>
          </button>
        </form>

        <div className="footer-credits">
          <span>2022 개정 수학과 교육과정 기반 · 교육학과 박사과정 이민경 (2023010859)</span>
        </div>
      </div>
    </div>
  );
};
