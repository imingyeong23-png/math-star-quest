import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Chapter, DiagnosisLevel, Problem } from '../types';
import { getAdaptiveProblems } from '../data/problems';
import { VisualAid } from './VisualAid';
import { FeedbackModal } from './FeedbackModal';
import { sounds } from '../utils/audio';

interface AdaptiveMissionModalProps {
  chapter: Chapter;
  level: DiagnosisLevel;
  onFinish: () => void;
  onClose: () => void;
  ttsEnabled: boolean;
  excludeIds?: string[];
  wrongProblemIds?: string[];
}

export const AdaptiveMissionModal: React.FC<AdaptiveMissionModalProps> = ({
  chapter,
  level,
  onFinish,
  onClose,
  ttsEnabled,
  excludeIds = [],
  wrongProblemIds = [],
}) => {
  const problems: Problem[] = getAdaptiveProblems(chapter.id, level, excludeIds, wrongProblemIds);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [textAnswer, setTextAnswer] = useState<string>('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isAllDone, setIsAllDone] = useState(false);

  const currentProblem = problems[currentIndex];

  const handleCheck = () => {
    if (!currentProblem) return;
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

    const correct =
      normChild === normExpected ||
      (currentProblem.displayAnswer && cleanStr(currentProblem.displayAnswer) === normChild) ||
      normChild === cleanStr(currentProblem.answer.replace(/[^\d가-힣a-z]/gi, ''));

    setIsCorrect(correct);
    setShowFeedback(true);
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

  const handleNext = () => {
    setShowFeedback(false);
    setSelectedOption(null);
    setTextAnswer('');

    if (currentIndex + 1 < problems.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsAllDone(true);
      sounds.playFanfare();
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
      });
    }
  };

  const handleRetry = () => {
    setShowFeedback(false);
    setSelectedOption(null);
    setTextAnswer('');
  };

  return (
    <div className="modal-overlay">
      <div className="adaptive-modal-card">
        {/* Header */}
        <div className="adaptive-header">
          <div className="header-titles">
            <span className="adaptive-badge">
              {level === 'challenge' && '🏆 도전 심화 미션'}
              {level === 'growth' && '🌱 성장 기본 연습'}
              {level === 'foundation' && '🛡️ 기초 다지기 미션'}
            </span>
            <h3>{chapter.areaName} 맞춤 학습</h3>
          </div>
          <button className="btn-modal-close" onClick={onClose} aria-label="닫기">
            ✕
          </button>
        </div>

        {/* Content */}
        {!isAllDone ? (
          <div className="adaptive-body">
            {/* Foundation Concept Guide Card */}
            {level === 'foundation' && currentIndex === 0 && (
              <div className="concept-guide-banner">
                <span className="guide-icon">📖</span>
                <div className="guide-text">
                  <strong>선생님의 친절한 개념 쏙쏙!</strong>
                  <p>{chapter.conceptSummary}</p>
                </div>
              </div>
            )}

            {currentProblem ? (
              <div className="adaptive-quiz-box">
                <div className="adaptive-step-indicator">
                  문제 {currentIndex + 1} / {problems.length}
                  <span className="question-type-pill">
                    {currentProblem.type === 'number' ? '✏️ 주관식 단답형' : '🔘 객관식 선택형'}
                  </span>
                </div>

                <h4 className="adaptive-question">{currentProblem.question}</h4>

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
                        }}
                      >
                        <span className="option-num-badge">{i + 1}</span>
                        <span className="option-text">{opt}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  /* Subjective Input Form + Keypad */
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
                          onChange={e => setTextAnswer(e.target.value)}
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

                <div className="adaptive-footer-actions">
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
                    확인하기 ⭐
                  </button>
                </div>
              </div>
            ) : (
              <p>문제가 준비 중입니다.</p>
            )}
          </div>
        ) : (
          /* Finished Screen */
          <div className="adaptive-complete-card">
            <div className="complete-icon">🎉</div>
            <h3>맞춤 후속 학습 완료!</h3>
            <p>
              {level === 'challenge' && '어려운 도전 문제까지 척척 풀어냈어요! 정말 대단한 실력이야!'}
              {level === 'growth' && '기본 문제를 확실하게 연습해서 실력이 한 단계 쑥 자랐어요!'}
              {level === 'foundation' && '기초 개념을 탄탄히 다졌어요! 이제 다음 모험도 자신 있어요!'}
            </p>
            <button
              type="button"
              className="btn-primary-large pulse-animation"
              onClick={onFinish}
            >
              ✨ 탐험 지도로 돌아가기
            </button>
          </div>
        )}

        {/* Feedback Modal */}
        {showFeedback && currentProblem && (
          <FeedbackModal
            isCorrect={isCorrect}
            problem={currentProblem}
            onRetry={handleRetry}
            onNext={handleNext}
            ttsEnabled={ttsEnabled}
          />
        )}
      </div>
    </div>
  );
};
