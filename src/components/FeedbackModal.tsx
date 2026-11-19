import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Problem } from '../types';
import { sounds } from '../utils/audio';
import { speakKorean } from '../utils/speech';
import { getSimilarProblem } from '../data/similarProblems';
import { VisualAid } from './VisualAid';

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

  // PRD 핵심 기능 ④ 오답·유사문제 학습 모드
  const similarProblem = getSimilarProblem(problem.id);
  const [isSimilarMode, setIsSimilarMode] = useState(false);
  const [similarSelectedOption, setSimilarSelectedOption] = useState<string | null>(null);
  const [similarTextAnswer, setSimilarTextAnswer] = useState<string>('');
  const [similarSolved, setSimilarSolved] = useState<boolean | null>(null);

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

  // Handle similar problem checking
  const handleCheckSimilar = () => {
    if (!similarProblem) return;
    const rawAnswer = similarProblem.type === 'choice' ? similarSelectedOption : similarTextAnswer;
    if (!rawAnswer || rawAnswer.trim().length === 0) return;

    const cleanStr = (s: string) => {
      let cleaned = s.replace(/[\s,:;]/g, '').toLowerCase();
      if (similarProblem.unit) {
        cleaned = cleaned.replace(new RegExp(similarProblem.unit.toLowerCase(), 'g'), '');
      }
      return cleaned;
    };

    const normChild = cleanStr(rawAnswer);
    const normExpected = cleanStr(similarProblem.answer);

    const correct =
      normChild === normExpected ||
      (similarProblem.displayAnswer && cleanStr(similarProblem.displayAnswer) === normChild) ||
      normChild === cleanStr(similarProblem.answer.replace(/[^\d가-힣a-z]/gi, ''));

    if (correct) {
      sounds.playCorrect();
      setSimilarSolved(true);
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
      });
      if (ttsEnabled) {
        speakKorean('와! 풀이를 보고 유사 문제를 완벽하게 해결했어요!');
      }
    } else {
      sounds.playWrong();
      setSimilarSolved(false);
      if (ttsEnabled) {
        speakKorean('천천히 다시 한번 풀어볼까요?');
      }
    }
  };

  const handleKeypadPress = (val: string) => {
    sounds.playClick();
    if (val === 'backspace') {
      setSimilarTextAnswer(prev => prev.slice(0, -1));
    } else if (val === 'clear') {
      setSimilarTextAnswer('');
    } else {
      setSimilarTextAnswer(prev => prev + val);
    }
  };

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
        ) : isSimilarMode && similarProblem ? (
          /* PRD Feature: Similar Problem Interactive Challenge View */
          <div className="feedback-content similar-problem-content">
            <div className="similar-header-badge">
              <span>✨ 같은 개념 유사 문제 도전 (PRD 핵심 연계)</span>
            </div>
            <h3 className="similar-title">풀이를 보고 배운 개념을 다시 확인해 볼까요?</h3>
            <p className="similar-story-cue">{similarProblem.storyContext}</p>
            
            <div className="similar-question-box">
              <h4 className="similar-question-text">{similarProblem.question}</h4>
              {similarProblem.visual && <VisualAid data={similarProblem.visual} />}

              {similarProblem.type === 'choice' && similarProblem.options ? (
                <div className="options-grid" style={{ marginTop: '14px' }}>
                  {similarProblem.options.map((opt, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`option-btn ${similarSelectedOption === opt ? 'selected' : ''}`}
                      onClick={() => {
                        sounds.playClick();
                        setSimilarSelectedOption(opt);
                        setSimilarSolved(null);
                      }}
                    >
                      <span className="option-num-badge">{i + 1}</span>
                      <span className="option-text">{opt}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="subjective-input-area" style={{ marginTop: '14px' }}>
                  <div className="number-input-row">
                    <span className="input-prompt-label">내가 생각한 정답:</span>
                    <input
                      type="text"
                      className="big-number-input"
                      placeholder="숫자 입력"
                      value={similarTextAnswer}
                      onChange={e => {
                        setSimilarTextAnswer(e.target.value);
                        setSimilarSolved(null);
                      }}
                      autoFocus
                    />
                    {similarProblem.unit && (
                      <span className="input-unit">{similarProblem.unit}</span>
                    )}
                  </div>

                  <div className="onscreen-keypad">
                    <div className="keypad-row">
                      {['1', '2', '3', '4', '5'].map(num => (
                        <button
                          key={num}
                          type="button"
                          className="keypad-btn"
                          onClick={() => handleKeypadPress(num)}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <div className="keypad-row">
                      {['6', '7', '8', '9', '0'].map(num => (
                        <button
                          key={num}
                          type="button"
                          className="keypad-btn"
                          onClick={() => handleKeypadPress(num)}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <div className="keypad-row keypad-actions-row">
                      <button
                        type="button"
                        className="keypad-btn keypad-func"
                        onClick={() => handleKeypadPress('clear')}
                      >
                        지우기
                      </button>
                      <button
                        type="button"
                        className="keypad-btn keypad-func"
                        onClick={() => handleKeypadPress('backspace')}
                      >
                        ⌫ 지우기
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {similarSolved === true && (
                <div className="similar-success-banner">
                  🎉 정답입니다! 풀이를 통해 개념을 완벽히 이해했어요! ⭐
                </div>
              )}
              {similarSolved === false && (
                <div className="similar-retry-banner">
                  아직 조금 아쉬워요! 다시 한번 천천히 계산해 볼까요?
                </div>
              )}
            </div>

            <div className="similar-actions-row">
              {similarSolved === true ? (
                <button
                  type="button"
                  className="btn-next-question pulse-animation"
                  onClick={() => {
                    sounds.playClick();
                    onNext();
                  }}
                >
                  멋져요! 다음 문제로 가기 ➡️
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-submit-answer"
                  onClick={handleCheckSimilar}
                  disabled={
                    similarProblem.type === 'choice'
                      ? !similarSelectedOption
                      : similarTextAnswer.trim().length === 0
                  }
                >
                  유사 문제 정답 확인하기 ✨
                </button>
              )}

              <button
                type="button"
                className="btn-back-feedback"
                onClick={() => {
                  sounds.playClick();
                  setIsSimilarMode(false);
                }}
              >
                ⬅️ 원래 문제 풀이로 돌아가기
              </button>
            </div>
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
                🔄 이 문제 다시 풀어보기
              </button>

              {/* PRD 핵심 요구사항: 풀이 확인 후 같은 개념의 유사 문제 제공 */}
              {similarProblem && (
                <button
                  type="button"
                  className="btn-try-similar-action pulse-animation"
                  onClick={() => {
                    sounds.playClick();
                    setIsSimilarMode(true);
                    setSimilarSolved(null);
                    setSimilarSelectedOption(null);
                    setSimilarTextAnswer('');
                  }}
                >
                  ✨ 같은 개념 유사 문제 도전하기
                </button>
              )}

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

