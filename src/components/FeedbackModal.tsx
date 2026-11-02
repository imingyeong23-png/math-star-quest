import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Problem } from '../types';
import { sounds } from '../utils/audio';
import { speakKorean } from '../utils/speech';

interface FeedbackModalProps {
  isCorrect: boolean;
  problem: Problem;
  onRetry: () => void;
  onNext: () => void;
  ttsEnabled: boolean;
}

const PRAISE_MESSAGES = [
  '정답이야! 별빛 에너지가 반짝반짝 차올랐어! ⭐',
  '멋져! 닫혀 있던 문이 스르륵 열리고 있어! 🗝️',
  '완벽해! 친구를 구하기 위한 길이 활짝 열렸어! 🚀',
  '대단해! 수학별의 별 조각이 가까워졌어! ✨',
];

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  isCorrect,
  problem,
  onRetry,
  onNext,
  ttsEnabled,
}) => {
  const [showHint, setShowHint] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [praiseText, setPraiseText] = useState('');

  useEffect(() => {
    if (isCorrect) {
      sounds.playCorrect();
      const randomMsg = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
      setPraiseText(randomMsg);
      // Trigger festive confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
      if (ttsEnabled) {
        speakKorean(randomMsg);
      }
    } else {
      sounds.playWrong();
      if (ttsEnabled) {
        speakKorean('조금 아쉬워! 다시 한번 생각해 볼까?');
      }
    }
  }, [isCorrect]);

  return (
    <div className="feedback-modal-overlay">
      <div className={`feedback-card ${isCorrect ? 'card-correct' : 'card-wrong'}`}>
        {isCorrect ? (
          /* Correct Answer View */
          <div className="feedback-content correct-content">
            <div className="feedback-icon-bounce">⭐</div>
            <h3 className="feedback-title">정답입니다! 참 잘했어요!</h3>
            <p className="feedback-praise-msg">{praiseText}</p>

            <div className="answer-summary-box">
              <span className="summary-label">정답</span>
              <span className="summary-value">{problem.displayAnswer || problem.answer}</span>
            </div>

            <button
              type="button"
              className="btn-next-question pulse-animation"
              onClick={() => {
                sounds.playClick();
                onNext();
              }}
            >
              다음 문제로 가기 ➡️
            </button>
          </div>
        ) : (
          /* Wrong Answer View */
          <div className="feedback-content wrong-content">
            <div className="feedback-icon-gentle">🌱</div>
            <h3 className="feedback-title">조금 아쉬워요!</h3>
            <p className="feedback-encourage-msg">
              괜찮아, 천천히 다시 생각해 보면 꼭 맞힐 수 있어!
            </p>

            {/* Hint Box (Collapsible) */}
            {showHint && (
              <div className="hint-box">
                <div className="box-title">💡 힌트</div>
                <p className="box-body">{problem.hint}</p>
              </div>
            )}

            {/* Explanation Box (Collapsible) */}
            {showExplanation && (
              <div className="explanation-box">
                <div className="box-title">📖 초등 2학년 맞춤 풀이</div>
                <p className="box-body">{problem.explanation}</p>
                <div className="correct-answer-reveal">
                  정답: <strong>{problem.displayAnswer || problem.answer}</strong>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="wrong-actions">
              <button
                type="button"
                className="btn-retry-now"
                onClick={() => {
                  sounds.playClick();
                  onRetry();
                }}
              >
                🔄 다시 풀어보기
              </button>

              {!showHint && (
                <button
                  type="button"
                  className="btn-show-hint"
                  onClick={() => {
                    sounds.playClick();
                    setShowHint(true);
                  }}
                >
                  💡 힌트 보기
                </button>
              )}

              {!showExplanation && (
                <button
                  type="button"
                  className="btn-show-explanation"
                  onClick={() => {
                    sounds.playClick();
                    setShowExplanation(true);
                  }}
                >
                  📖 풀이 확인하기
                </button>
              )}

              <button
                type="button"
                className="btn-skip-next"
                onClick={() => {
                  sounds.playClick();
                  onNext();
                }}
              >
                다음 문제로 넘어가기 ➡️
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
