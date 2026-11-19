import React, { useState } from 'react';
import { Chapter, Problem } from '../types';
import { VisualAid } from './VisualAid';
import { FeedbackModal } from './FeedbackModal';
import { sounds } from '../utils/audio';
import { speakKorean } from '../utils/speech';

interface QuizScreenProps {
  chapter: Chapter;
  problems: Problem[];
  onCompleteQuiz: (
    score: number,
    total: number,
    wrongIds: string[],
    solvedIds: string[],
    firstAttemptMap?: Record<string, boolean>
  ) => void;
  onExitToMap: () => void;
  ttsEnabled: boolean;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  chapter,
  problems,
  onCompleteQuiz,
  onExitToMap,
  ttsEnabled,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [textAnswer, setTextAnswer] = useState<string>('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCurrentCorrect, setIsCurrentCorrect] = useState(false);

  // Keep track of first-try correctness
  const [hasAttemptedCurrent, setHasAttemptedCurrent] = useState(false);
  const [firstAttemptMap, setFirstAttemptMap] = useState<Record<string, boolean>>({});
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongProblemIds, setWrongProblemIds] = useState<string[]>([]);
  const [solvedProblemIds, setSolvedProblemIds] = useState<string[]>([]);

  const currentProblem = problems[currentIndex];
  const total = problems.length;
  const progressPercent = ((currentIndex + 1) / total) * 100;

  // Read question aloud
  const handleTTS = () => {
    sounds.playClick();
    speakKorean(currentProblem.question);
  };

  // Submit Answer Check
  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const rawAnswer = currentProblem.type === 'choice' ? selectedOption : textAnswer;
    if (!rawAnswer || rawAnswer.trim().length === 0) return;

    // Normalize for flexible comparison:
    // 1. Remove all spaces, commas, colons
    // 2. Remove unit suffixes if student typed them (e.g. "개", "cm", "m", "시", "분", "원", "권")
    const cleanStr = (s: string) => {
      let cleaned = s.replace(/[\s,:;]/g, '').toLowerCase();
      if (currentProblem.unit) {
        cleaned = cleaned.replace(new RegExp(currentProblem.unit.toLowerCase(), 'g'), '');
      }
      return cleaned;
    };

    const normChild = cleanStr(rawAnswer);
    const normExpected = cleanStr(currentProblem.answer);

    // Also check if matches displayAnswer or standard alternative
    const isCorrect =
      normChild === normExpected ||
      (currentProblem.displayAnswer && cleanStr(currentProblem.displayAnswer) === normChild) ||
      normChild === cleanStr(currentProblem.answer.replace(/[^\d가-힣a-z]/gi, ''));

    setIsCurrentCorrect(isCorrect);
    setShowFeedback(true);

    if (!hasAttemptedCurrent) {
      setHasAttemptedCurrent(true);
      setFirstAttemptMap(prev => ({
        ...prev,
        [currentProblem.id]: isCorrect,
      }));
      if (isCorrect) {
        setCorrectCount(prev => prev + 1);
        setSolvedProblemIds(prev => [...prev, currentProblem.id]);
      } else {
        setWrongProblemIds(prev => Array.from(new Set([...prev, currentProblem.id])));
      }
    }
  };

  // On-screen number pad button click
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

  // Retry same question
  const handleRetryCurrent = () => {
    setShowFeedback(false);
    setSelectedOption(null);
    setTextAnswer('');
  };

  // Move to next question or complete
  const handleNext = () => {
    setShowFeedback(false);
    setSelectedOption(null);
    setTextAnswer('');
    setHasAttemptedCurrent(false);

    if (currentIndex + 1 < total) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onCompleteQuiz(correctCount, total, wrongProblemIds, solvedProblemIds, firstAttemptMap);
    }
  };

  return (
    <div className="quiz-screen-container">
      {/* Top Header */}
      <header className="quiz-top-bar">
        <button
          type="button"
          className="btn-back-map"
          onClick={() => {
            sounds.playClick();
            onExitToMap();
          }}
        >
          🗺️ 지도로 나가기
        </button>

        <div className="quiz-header-center">
          <span className="quiz-chapter-tag" style={{ borderColor: chapter.color }}>
            {chapter.icon} {chapter.areaName} ({chapter.unitTitle})
          </span>
        </div>

        <div className="quiz-progress-indicator">
          <span className="progress-number">
            문제 <strong>{currentIndex + 1}</strong> / {total}
          </span>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
      </header>

      {/* Main Quiz Area */}
      <main className="quiz-main-content">
        <div className="quiz-question-card">
          {/* Story cue banner */}
          {currentProblem.storyContext && (
            <div className="question-story-context">
              <span className="cue-icon">✨</span>
              <span className="cue-text">{currentProblem.storyContext}</span>
              <span className="question-type-pill">
                {currentProblem.type === 'number' ? '✏️ 주관식 단답형' : '🔘 객관식 선택형'}
              </span>
            </div>
          )}

          {/* Question Text */}
          <div className="question-text-row">
            <h2 className="question-heading">{currentProblem.question}</h2>
            {ttsEnabled && (
              <button
                type="button"
                className="btn-sound-question"
                onClick={handleTTS}
                title="음성으로 문제 듣기"
              >
                🔊
              </button>
            )}
          </div>

          {/* Visual Component */}
          {currentProblem.visual && <VisualAid data={currentProblem.visual} />}

          {/* Options / Input */}
          <div className="answer-section">
            {currentProblem.type === 'choice' && currentProblem.options ? (
              <div className="options-grid">
                {currentProblem.options.map((option, idx) => {
                  const isSelected = selectedOption === option;
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`option-btn ${isSelected ? 'selected' : ''}`}
                      onClick={() => {
                        sounds.playClick();
                        setSelectedOption(option);
                      }}
                    >
                      <span className="option-num-badge">{idx + 1}</span>
                      <span className="option-text">{option}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Subjective Input Form + Child Friendly On-Screen Keypad */
              <div className="subjective-input-area">
                <form onSubmit={handleSubmit} className="number-input-form">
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

                {/* Friendly On-Screen Numeric Keypad for 2nd Graders */}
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
                      title="지우기"
                    >
                      지우기
                    </button>
                    <button
                      type="button"
                      className="keypad-btn keypad-func"
                      onClick={() => handleKeypadPress('backspace')}
                      title="한 글자 지우기"
                    >
                      ⌫ 하나 지우기
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Submit Action */}
          <div className="quiz-footer-actions">
            <button
              type="button"
              className="btn-submit-answer"
              disabled={
                currentProblem.type === 'choice'
                  ? selectedOption === null
                  : textAnswer.trim().length === 0
              }
              onClick={handleSubmit}
            >
              ⭐ 정답 확인하기
            </button>
          </div>
        </div>
      </main>

      {/* Feedback Modal */}
      {showFeedback && (
        <FeedbackModal
          isCorrect={isCurrentCorrect}
          problem={currentProblem}
          onRetry={handleRetryCurrent}
          onNext={handleNext}
          ttsEnabled={ttsEnabled}
        />
      )}
    </div>
  );
};
