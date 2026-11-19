import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Problem } from '../types';
import { getProblemById } from '../data/problems';
import { getSimilarProblem } from '../data/similarProblems';
import { VisualAid } from './VisualAid';
import { sounds } from '../utils/audio';

interface WrongReviewModalProps {
  wrongProblemIds: string[];
  onProblemResolved: (problemId: string) => void;
  onClose: () => void;
}

export const WrongReviewModal: React.FC<WrongReviewModalProps> = ({
  wrongProblemIds,
  onProblemResolved,
  onClose,
}) => {
  const problems = wrongProblemIds
    .map(id => getProblemById(id))
    .filter((p): p is Problem => p !== undefined);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isSimilarTab, setIsSimilarTab] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [textAnswer, setTextAnswer] = useState<string>('');
  const [showHint, setShowHint] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [resultMessage, setResultMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const rawProblem = problems[activeIdx];
  const similarProblem = rawProblem ? getSimilarProblem(rawProblem.id) : undefined;
  const currentProblem = isSimilarTab && similarProblem ? similarProblem : rawProblem;

  const handleCheck = () => {
    if (!currentProblem || !rawProblem) return;
    const rawAnswer = currentProblem.type === 'choice' ? selectedOption : textAnswer;
    if (!rawAnswer || rawAnswer.trim().length === 0) return;

    const cleanStr = (s: string) => {
      let cleaned = s.replace(/[\s,:;]/g, '').toLowerCase();
      if (currentProblem.unit) {
        cleaned = cleaned.replace(new RegExp(currentProblem.unit.toLowerCase(), 'g'), '');
      }
      return cleaned;
    };

    const normChild = cleanStr(rawAnswer);
    const normExpected = cleanStr(currentProblem.answer);

    const isCorrect =
      normChild === normExpected ||
      (currentProblem.displayAnswer && cleanStr(currentProblem.displayAnswer) === normChild) ||
      normChild === cleanStr(currentProblem.answer.replace(/[^\d가-힣a-z]/gi, ''));

    if (isCorrect) {
      sounds.playCorrect();
      setIsSuccess(true);
      setResultMessage(
        isSimilarTab
          ? '정답입니다! 유사 문제까지 완벽하게 마스터했어요! ⭐'
          : '정답입니다! 완벽하게 이해했어요! ⭐'
      );
      confetti({ particleCount: 70, spread: 65 });
      onProblemResolved(rawProblem.id);
    } else {
      sounds.playWrong();
      setIsSuccess(false);
      setResultMessage('다시 한번 생각해 볼까요? 힌트와 풀이를 확인해 보세요!');
    }
  };

  const handleKeypadPress = (val: string) => {
    sounds.playClick();
    if (val === 'backspace') {
      setTextAnswer(prev => prev.slice(0, -1));
    } else if (val === 'clear') {
      setTextAnswer('');
    } else {
      setTextAnswer(prev => prev + val);
    }
  };

  const handleNextWrong = () => {
    setSelectedOption(null);
    setTextAnswer('');
    setShowHint(false);
    setShowExplanation(false);
    setResultMessage(null);
    setIsSuccess(false);
    setIsSimilarTab(false);
    if (activeIdx + 1 < problems.length) {
      setActiveIdx(prev => prev + 1);
    }
  };

  const handleSwitchTab = (toSimilar: boolean) => {
    sounds.playClick();
    setIsSimilarTab(toSimilar);
    setSelectedOption(null);
    setTextAnswer('');
    setShowHint(false);
    setShowExplanation(false);
    setResultMessage(null);
    setIsSuccess(false);
  };

  return (
    <div className="modal-overlay">
      <div className="wrong-review-card">
        <div className="wrong-header">
          <div className="wrong-title-row">
            <span className="wrong-icon">✏️</span>
            <h3>틀린 문제 & 유사 문제 학습 ({problems.length}문제)</h3>
          </div>
          <button className="btn-modal-close" onClick={onClose} aria-label="닫기">
            ✕
          </button>
        </div>

        <div className="wrong-body">
          {problems.length === 0 ? (
            <div className="all-resolved-box">
              <span className="resolved-icon">🎉</span>
              <h4>틀린 문제를 모두 해결했어요!</h4>
              <p>대단해요! 이제 틀린 문제가 하나도 없어요!</p>
              <button type="button" className="btn-primary-large" onClick={onClose}>
                닫기
              </button>
            </div>
          ) : currentProblem ? (
            <div className="wrong-problem-container">
              {/* Similar Problem Tab Switcher (PRD 핵심 요구사항) */}
              {similarProblem && (
                <div className="review-tab-switcher">
                  <button
                    type="button"
                    className={`review-tab-btn ${!isSimilarTab ? 'active' : ''}`}
                    onClick={() => handleSwitchTab(false)}
                  >
                    ✏️ 원래 틀린 문제
                  </button>
                  <button
                    type="button"
                    className={`review-tab-btn ${isSimilarTab ? 'active' : ''}`}
                    onClick={() => handleSwitchTab(true)}
                  >
                    ✨ 같은 개념 유사 문제 도전
                  </button>
                </div>
              )}

              <div className="wrong-step-indicator">
                {isSimilarTab ? '✨ 유사 문제 도전' : `오답 문제 ${activeIdx + 1} / ${problems.length}`}
                <span className="question-type-pill">
                  {currentProblem.type === 'number' ? '✏️ 주관식 단답형' : '🔘 객관식 선택형'}
                </span>
              </div>

              {currentProblem.storyContext && (
                <p className="similar-story-cue" style={{ marginBottom: '8px' }}>
                  {currentProblem.storyContext}
                </p>
              )}

              <h4 className="wrong-question-text">{currentProblem.question}</h4>

              {currentProblem.visual && <VisualAid data={currentProblem.visual} />}

              {/* Options / Input */}
              {currentProblem.type === 'choice' && currentProblem.options ? (
                <div className="options-grid">
                  {currentProblem.options.map((opt, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`option-btn ${selectedOption === opt ? 'selected' : ''}`}
                      onClick={() => {
                        sounds.playClick();
                        setSelectedOption(opt);
                        setResultMessage(null);
                      }}
                    >
                      <span className="option-num-badge">{i + 1}</span>
                      <span className="option-text">{opt}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="subjective-input-area">
                  <form
                    onSubmit={e => {
                      e.preventDefault();
                      handleCheck();
                    }}
                    className="number-input-form"
                  >
                    <div className="number-input-row">
                      <span className="input-prompt-label">내가 생각한 정답:</span>
                      <input
                        type="text"
                        className="big-number-input"
                        placeholder="숫자 입력"
                        value={textAnswer}
                        onChange={e => {
                          setTextAnswer(e.target.value);
                          setResultMessage(null);
                        }}
                        autoFocus
                      />
                      {currentProblem.unit && (
                        <span className="input-unit">{currentProblem.unit}</span>
                      )}
                    </div>
                  </form>

                  {/* Numeric Keypad for Kids */}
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
                        ⌫ 하나 지우기
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Result banner if checked */}
              {resultMessage && (
                <div className={`review-result-banner ${isSuccess ? 'success' : 'retry'}`}>
                  {resultMessage}
                </div>
              )}

              {/* Hint and Explanation */}
              <div className="review-helpers">
                <button
                  type="button"
                  className="btn-text-helper"
                  onClick={() => setShowHint(prev => !prev)}
                >
                  💡 {showHint ? '힌트 숨기기' : '힌트 보기'}
                </button>
                <button
                  type="button"
                  className="btn-text-helper"
                  onClick={() => setShowExplanation(prev => !prev)}
                >
                  📖 {showExplanation ? '풀이 숨기기' : '풀이 확인'}
                </button>
              </div>

              {showHint && (
                <div className="hint-box">
                  <strong>💡 힌트:</strong> {currentProblem.hint}
                </div>
              )}

              {showExplanation && (
                <div className="explanation-box">
                  <strong>📖 쉬운 풀이:</strong> {currentProblem.explanation}
                  <div className="correct-answer-reveal">
                    정답: <strong>{currentProblem.displayAnswer || currentProblem.answer}</strong>
                  </div>
                </div>
              )}

              {/* Footer action */}
              <div className="wrong-footer-actions">
                {!isSuccess ? (
                  <button
                    type="button"
                    className="btn-submit-answer"
                    disabled={
                      currentProblem.type === 'choice'
                        ? !selectedOption
                        : textAnswer.trim().length === 0
                    }
                    onClick={handleCheck}
                  >
                    {isSimilarTab ? '유사 문제 정답 확인 ✨' : '다시 푼 답 확인하기 ✨'}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-next-question"
                    onClick={handleNextWrong}
                  >
                    {activeIdx + 1 < problems.length ? '다음 틀린 문제로 ➡️' : '모두 해결 완료! 닫기'}
                  </button>
                )}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

