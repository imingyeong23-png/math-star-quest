import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Chapter, DiagnosisLevel } from '../types';
import { sounds } from '../utils/audio';
import { speakKorean } from '../utils/speech';

interface ResultScreenProps {
  chapter: Chapter;
  score: number;
  total: number;
  accuracy: number;
  level: DiagnosisLevel;
  wrongCount: number;
  onStartAdaptive: (level: DiagnosisLevel) => void;
  onReviewWrong: () => void;
  onReturnToMap: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  chapter,
  score,
  total,
  accuracy,
  level,
  wrongCount,
  onStartAdaptive,
  onReviewWrong,
  onReturnToMap,
}) => {
  useEffect(() => {
    sounds.playFanfare();
    confetti({
      particleCount: 130,
      spread: 90,
      origin: { y: 0.5 },
    });
  }, []);

  const handleReadEndingStory = () => {
    sounds.playClick();
    speakKorean(`${chapter.areaName} 모험 이야기. ${chapter.storyEnding} ${chapter.characterQuote}`);
  };

  // Compute stars
  let starDisplay = '★☆☆';
  if (accuracy >= 80) starDisplay = '★★★';
  else if (accuracy >= 60) starDisplay = '★★☆';

  return (
    <div className="result-screen-container">
      <div className="result-card">
        {/* Top Banner */}
        <div className="result-header" style={{ borderColor: chapter.color }}>
          <div className="chapter-complete-icon">{chapter.icon}</div>
          <h2 className="result-title">{chapter.areaName} 탐험 완료!</h2>
          <p className="result-subtitle">
            {chapter.unitTitle} 미션을 훌륭하게 수행했습니다!
          </p>
        </div>

        {/* Storytelling Ending Scene Card (스토리 결말 연출) */}
        <div className="story-ending-theater-card">
          <div className="theater-top-scene">
            <span className="scene-visual-art">{chapter.sceneVisual || '🌟✨🏰'}</span>
            <div className="star-piece-floating-badge">
              <span className="star-sparkle">✨</span>
              <span>{chapter.areaName}의 별 조각 복원!</span>
            </div>
          </div>

          <div className="theater-story-box">
            <p className="ending-narrative-text">{chapter.storyEnding}</p>
          </div>

          {chapter.characterQuote && (
            <div className="theater-character-quote">
              <span className="quote-icon">💬</span>
              <p className="quote-text">{chapter.characterQuote}</p>
            </div>
          )}

          <button
            type="button"
            className="btn-read-ending"
            onClick={handleReadEndingStory}
            title="이야기 음성으로 듣기"
          >
            🔊 동화 결말 이야기 듣기
          </button>
        </div>

        {/* Score Grid */}
        <div className="score-summary-grid">
          <div className="score-box">
            <span className="box-label">맞힌 문제</span>
            <span className="box-val highlight-val">{score} / {total}</span>
          </div>
          <div className="score-box">
            <span className="box-label">정답률</span>
            <span className="box-val highlight-val">{accuracy}%</span>
          </div>
          <div className="score-box">
            <span className="box-label">획득한 별</span>
            <span className="box-val stars-val">{starDisplay}</span>
          </div>
        </div>

        {/* 3-tier Diagnosis Section */}
        <div className={`diagnosis-card diagnosis-${level}`}>
          <div className="diagnosis-badge-row">
            <span className="diagnosis-chip">맞춤 학습 추천</span>
            <h3 className="diagnosis-level-title">
              {level === 'challenge' && '🏆 도전 단계'}
              {level === 'growth' && '🌱 성장 단계'}
              {level === 'foundation' && '🛡️ 기초 다지기 단계'}
            </h3>
          </div>

          <p className="diagnosis-message">
            {level === 'challenge' &&
              '대단해! 이 지역의 수학을 아주 잘 이해하고 있어. 조금 더 생각해야 하는 도전 미션에 도전해 볼까?'}
            {level === 'growth' &&
              '잘하고 있어! 몇 문제만 더 연습하면 완벽할 것 같아. 기본 유형을 조금 더 연습해 보자!'}
            {level === 'foundation' &&
              '괜찮아! 기본 개념부터 하나씩 다시 살펴보자. 쉬운 문제로 자신감을 채워볼까?'}
          </p>

          <button
            type="button"
            className="btn-adaptive-mission pulse-animation"
            onClick={() => {
              sounds.playClick();
              onStartAdaptive(level);
            }}
          >
            {level === 'challenge' && '🔥 도전 미션 시작하기 (2문제)'}
            {level === 'growth' && '🌱 맞춤 연습 문제 풀기 (2문제)'}
            {level === 'foundation' && '🛡️ 기초 개념 & 쉬운 문제 풀기'}
          </button>
        </div>

        {/* Secondary Actions */}
        <div className="result-action-buttons">
          {wrongCount > 0 && (
            <button
              type="button"
              className="btn-review-wrong"
              onClick={() => {
                sounds.playClick();
                onReviewWrong();
              }}
            >
              🔄 틀린 문제 다시 보기 ({wrongCount}개)
            </button>
          )}

          <button
            type="button"
            className="btn-return-map"
            onClick={() => {
              sounds.playClick();
              onReturnToMap();
            }}
          >
            🗺️ 탐험 지도로 돌아가기
          </button>
        </div>
      </div>
    </div>
  );
};
