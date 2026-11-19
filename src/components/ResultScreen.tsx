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
  onReplayChapter: () => void;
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
  onReplayChapter,
  onReturnToMap,
}) => {
  const hasEarnedPiece = accuracy >= 60;

  useEffect(() => {
    if (accuracy >= 80) {
      sounds.playFanfare();
      confetti({
        particleCount: 130,
        spread: 90,
        origin: { y: 0.5 },
      });
    } else if (accuracy >= 60) {
      sounds.playCorrect();
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.5 },
      });
    } else {
      sounds.playClick();
      if (accuracy === 0) {
        speakKorean('끝까지 완주한 용기가 대단해요! 선생님과 함께 기초부터 다시 시작해 봐요!');
      }
    }
  }, [accuracy]);

  // 1. 정량적 성취도에 따른 명확한 별(★) 개수 부여 기준
  // - 100%: ★★★ (3성 만점 마스터)
  // - 80%~99%: ★★☆ (2성 도전 단계 우수)
  // - 60%~79%: ★☆☆ (1성 성장 단계 통과)
  // - 0%~59%: ☆☆☆ (0성 기초 다지기 단계)
  let starDisplay = '☆☆☆';
  let starLabel = '별 0개 (기초 다지기)';
  if (accuracy === 100) {
    starDisplay = '★★★';
    starLabel = '3성 (만점 마스터)';
  } else if (accuracy >= 80) {
    starDisplay = '★★☆';
    starLabel = '2성 (도전 단계 우수)';
  } else if (accuracy >= 60) {
    starDisplay = '★☆☆';
    starLabel = '1성 (성장 단계 통과)';
  } else {
    starDisplay = '☆☆☆';
    starLabel = '0성 (기초 다지기 필요)';
  }

  // 2. 성취도별 헤더 타이틀 & 설명
  let resultTitle = '';
  let resultSubtitle = '';
  if (accuracy >= 80) {
    resultTitle = `🎉 ${chapter.areaName} 대성공! 완벽한 암호 해결!`;
    resultSubtitle = `${chapter.unitTitle}의 마법 암호를 멋지게 풀어 별 조각을 복원했습니다!`;
  } else if (accuracy >= 60) {
    resultTitle = `🌱 ${chapter.areaName} 탐험 완주! 별 조각 획득!`;
    resultSubtitle = `${chapter.unitTitle}의 기본 관문을 무사히 통과하여 성장했습니다!`;
  } else if (accuracy > 0) {
    resultTitle = `🛡️ ${chapter.areaName} 미션 완주! 기초 다지기 도전!`;
    resultSubtitle = `끝까지 포기하지 않고 5문제를 모두 푼 멋진 탐험가! 기초 개념을 채워볼까요?`;
  } else {
    // 0% 전용
    resultTitle = `🛡️ ${chapter.areaName} 1차 탐험 완주! 기초 다지기 출발!`;
    resultSubtitle = `5문제를 끝까지 포기하지 않고 풀어낸 용기가 대단해요! 선생님과 기초부터 다시 시작해 봐요.`;
  }

  // 3. 성취도별 정직하고 교육적인 동화 스토리 연출 (0% 학생에게 거짓 성공 스토리 표시 방지)
  let narrativeText = '';
  let characterQuote = '';
  let sceneArt = chapter.sceneVisual || '🌟✨🏰';

  if (accuracy >= 80) {
    narrativeText = chapter.storyEnding;
    characterQuote = chapter.characterQuote;
  } else if (accuracy >= 60) {
    narrativeText = `탐험가의 끈기 있는 도전으로 ${chapter.areaName}의 닫혀 있던 마법 관문이 열리기 시작했습니다! 몇 가지 어려운 문제가 있었지만, 침착하게 지혜를 발휘하여 마침내 희미하게 빛나던 [${chapter.areaName}의 별 조각]을 되찾아 빛을 밝혔습니다!`;
    characterQuote = `"포기하지 않고 끝까지 지혜를 모아주어 고마워! 조금만 더 연습하면 완벽한 대마법사가 될 수 있을 거야!" - ${chapter.areaName}의 지킴이`;
  } else if (accuracy === 0) {
    sceneArt = '🛡️🌱🏰';
    narrativeText = `5개의 어려운 관문을 마주하고도 끝까지 물러서지 않고 답을 적어낸 탐험가 대원의 용기, 정말 자랑스러워요! 하지만 아직 수학별의 암호가 풀리지 않아 [${chapter.areaName}의 별 조각]이 굳게 잠겨 있답니다. 실망할 필요는 전혀 없어요! 선생님의 친절한 개념 설명 카드와 쉬운 문제를 통해 기초를 다지면 잠든 별 조각을 깨울 수 있어요!`;
    characterQuote = `"처음부터 모든 암호를 풀 수 있는 탐험가는 없어! 끝까지 포기하지 않은 네가 진짜 영웅이야. 나와 함께 기초부터 하나씩 다시 풀어보자!" - ${chapter.areaName}의 수호 요정`;
  } else {
    sceneArt = '🛡️🌱🏰';
    narrativeText = `5개의 관문 중 ${score}문제를 해결하며 끝까지 완주했어요! 하지만 아직 성문 전체를 열기에는 에너지가 조금 부족하여 [${chapter.areaName}의 별 조각]이 온전히 깨어나지 못했습니다. 60% 이상 정답률을 얻거나 기초 다지기 미션을 완료하면 별 조각을 손에 넣을 수 있어요!`;
    characterQuote = `"한 걸음 더 나아가면 돼! 틀린 문제의 힌트와 풀이를 확인하고 기초를 튼튼하게 다져보자!" - ${chapter.areaName}의 수호 요정`;
  }

  const handleReadEndingStory = () => {
    sounds.playClick();
    speakKorean(`${chapter.areaName} 모험 이야기. ${narrativeText} ${characterQuote}`);
  };

  return (
    <div className="result-screen-container">
      <div className="result-card">
        {/* Top Banner */}
        <div className="result-header" style={{ borderColor: chapter.color }}>
          <div className="chapter-complete-icon">{hasEarnedPiece ? chapter.icon : '🛡️'}</div>
          <h2 className="result-title">{resultTitle}</h2>
          <p className="result-subtitle">{resultSubtitle}</p>
        </div>

        {/* Storytelling Ending Scene Card (스토리 결말 연출) */}
        <div className="story-ending-theater-card">
          <div className="theater-top-scene">
            <span className="scene-visual-art">{sceneArt}</span>
            <div
              className={`star-piece-floating-badge ${
                hasEarnedPiece ? 'badge-earned' : 'badge-pending'
              }`}
            >
              <span className="star-sparkle">{hasEarnedPiece ? '✨' : '🔒'}</span>
              <span>
                {hasEarnedPiece
                  ? `${chapter.areaName}의 별 조각 복원 완료!`
                  : `${chapter.areaName}의 별 조각 잠김 (60% 이상 또는 기초 미션 완료 시 복원)`}
              </span>
            </div>
          </div>

          <div className="theater-story-box">
            <p className="ending-narrative-text">{narrativeText}</p>
          </div>

          {characterQuote && (
            <div className="theater-character-quote">
              <span className="quote-icon">💬</span>
              <p className="quote-text">{characterQuote}</p>
            </div>
          )}

          <button
            type="button"
            className="btn-read-ending"
            onClick={handleReadEndingStory}
            title="이야기 음성으로 듣기"
          >
            🔊 {hasEarnedPiece ? '동화 결말 이야기 듣기' : '응원과 격려 이야기 듣기'}
          </button>
        </div>

        {/* Score Grid with PRD Diagnosis Formula */}
        <div className="score-summary-grid">
          <div className="score-box">
            <span className="box-label">맞힌 문제</span>
            <span className="box-val highlight-val">{score} / {total}</span>
          </div>
          <div className="score-box">
            <span className="box-label">정답률 (진단 공식)</span>
            <span className="box-val highlight-val">{accuracy}%</span>
          </div>
          <div className="score-box" title={starLabel}>
            <span className="box-label">획득한 별</span>
            <span className="box-val stars-val">{starDisplay}</span>
          </div>
        </div>
        <div className="prd-formula-caption">
          📐 산출 공식: 맞힌 문제 {score}개 ÷ 전체 {total}개 × 100 = <strong>{accuracy}%</strong> (첫 시도 정답 기준)
        </div>

        {/* PRD 핵심 요구사항: 다시 학습할 단원 추천 안내 */}
        <div className="review-recommendation-box">
          <div className="review-rec-header">
            <span className="rec-icon">{accuracy < 80 ? '🔁' : '✨'}</span>
            <strong>다시 학습할 단원 안내 (PRD 학습 지속)</strong>
          </div>
          {accuracy === 0 ? (
            <div className="rec-body need-review">
              <p>
                <strong>[{chapter.semester}학기 {chapter.unitNumber}단원 {chapter.unitTitle}]</strong> 단원에서 5문제를 모두 틀려 정답률이 <strong>0%</strong>로 진단되었습니다.
                아래의 <strong>[기초 개념 & 쉬운 문제 풀기]</strong> 후속 미션을 진행하거나, <strong>[이 단원 다시 도전하기]</strong>를 통해 60% 이상을 달성하면 별 조각을 복원할 수 있습니다!
              </p>
              <button
                type="button"
                className="btn-replay-chapter"
                onClick={() => {
                  sounds.playClick();
                  onReplayChapter();
                }}
              >
                🔄 이 단원 처음부터 다시 도전하기 (재학습)
              </button>
            </div>
          ) : accuracy < 80 ? (
            <div className="rec-body need-review">
              <p>
                <strong>[{chapter.semester}학기 {chapter.unitNumber}단원 {chapter.unitTitle}]</strong> 단원의 정답률이 <strong>{accuracy}%</strong>로 나타나 개념 복습이 권장됩니다.
              </p>
              <button
                type="button"
                className="btn-replay-chapter"
                onClick={() => {
                  sounds.playClick();
                  onReplayChapter();
                }}
              >
                🔄 이 단원 다시 도전하기 (재학습)
              </button>
            </div>
          ) : (
            <div className="rec-body mastered">
              <p>
                축하합니다! <strong>[{chapter.semester}학기 {chapter.unitNumber}단원 {chapter.unitTitle}]</strong> 단원을 80% 이상의 우수한 성취도로 마스터했습니다. 별 조각을 복원했으니 다음 지역으로 나아가세요!
              </p>
            </div>
          )}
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
