import React from 'react';
import { Chapter } from '../types';
import { sounds } from '../utils/audio';
import { speakKorean } from '../utils/speech';

interface StoryModalProps {
  chapter: Chapter;
  onStartQuiz: () => void;
  onClose: () => void;
  ttsEnabled: boolean;
}

export const StoryModal: React.FC<StoryModalProps> = ({
  chapter,
  onStartQuiz,
  onClose,
  ttsEnabled,
}) => {
  const handleReadStory = () => {
    sounds.playClick();
    speakKorean(`${chapter.areaName} 이야기. ${chapter.storySummary}`);
  };

  return (
    <div className="modal-overlay">
      <div className="story-modal-card">
        {/* Header */}
        <div className="story-modal-header" style={{ backgroundColor: chapter.color }}>
          <div className="header-icon-wrap">
            <span className="big-chapter-icon">{chapter.icon}</span>
          </div>
          <div className="header-title-wrap">
            <span className="sub-badge">{chapter.semester}학기 {chapter.unitNumber}단원 · {chapter.unitTitle}</span>
            <h2 className="modal-area-name">{chapter.areaName}</h2>
          </div>
          <button className="btn-modal-close" onClick={onClose} aria-label="닫기">
            ✕
          </button>
        </div>

        {/* Story Body */}
        <div className="story-modal-body">
          <div className="story-scene-box">
            <div className="story-speech-bubble">
              <p className="story-text">{chapter.storySummary}</p>
            </div>
          </div>

          <div className="mission-goal-card">
            <span className="goal-icon">🎯</span>
            <div className="goal-content">
              <strong>이번 미션의 목표</strong>
              <p>{chapter.missionGoal}</p>
            </div>
          </div>

          <div className="story-actions">
            {ttsEnabled && (
              <button type="button" className="btn-tts-listen" onClick={handleReadStory}>
                🔊 이야기 들려주기
              </button>
            )}
            <button
              type="button"
              className="btn-start-mission pulse-animation"
              onClick={() => {
                sounds.playClick();
                onStartQuiz();
              }}
            >
              🚀 미션 시작하기!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
