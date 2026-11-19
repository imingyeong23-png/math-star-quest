# Python script to update src/index.css with comprehensive responsive rules
import re

css_path = 'c:/Users/iming/수학별 탐험대/src/index.css'
with open(css_path, 'r', encoding='utf-8') as f:
    css = f.read()

# 1. Update .feedback-card and .story-modal-card to always allow scrolling
css = css.replace(
    """.feedback-card {
  width: 100%;
  max-width: 480px;
  background: white;
  border-radius: var(--radius-lg);
  padding: 36px 28px;
  text-align: center;
  box-shadow: var(--shadow-lg);
  animation: popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}""",
    """.feedback-card {
  width: 100%;
  max-width: 480px;
  max-height: 88vh;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-y: contain;
  background: white;
  border-radius: var(--radius-lg);
  padding: 36px 28px;
  text-align: center;
  box-shadow: var(--shadow-lg);
  animation: popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}"""
)

css = css.replace(
    """.story-modal-card {
  width: 100%;
  max-width: 540px;
  background: white;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  animation: popIn 0.3s ease-out;
}""",
    """.story-modal-card {
  width: 100%;
  max-width: 540px;
  max-height: 88vh;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-y: contain;
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  animation: popIn 0.3s ease-out;
}"""
)

# 2. Append mobile map styles & media queries
responsive_styles = """
/* ==========================================================================
   MOBILE & RESPONSIVE COMPREHENSIVE OPTIMIZATION
   - 320px, 360px, 375px, 390px, 430px Mobile
   - 768px Tablet
   - 1280px+ PC
   ========================================================================== */

/* 1. Mobile Exploration World Map */
.mobile-map-scroll-hint {
  position: sticky;
  top: 8px;
  z-index: 40;
  margin: 6px auto;
  padding: 6px 14px;
  background: rgba(15, 23, 42, 0.88);
  border: 1.5px solid #FCD34D;
  border-radius: var(--radius-full);
  color: #FDE68A;
  font-size: 11.5px;
  font-weight: 700;
  text-align: center;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(8px);
  pointer-events: none;
  animation: pulseHint 2s infinite ease-in-out;
  width: fit-content;
  max-width: 90%;
}

@keyframes pulseHint {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.03); }
}

.fantasy-map-canvas.fantasy-map-mobile {
  height: 1080px;
  border-radius: 24px;
  background: radial-gradient(circle at 50% 30%, rgba(30, 27, 75, 0.85) 0%, rgba(15, 23, 42, 0.98) 85%);
  box-shadow: inset 0 0 40px rgba(0, 0, 0, 0.7), 0 10px 30px rgba(0, 0, 0, 0.5);
}

.fantasy-map-mobile .landmark-island-body {
  width: 138px;
  padding: 8px 6px 8px;
  border-radius: 16px;
}

.fantasy-map-mobile .landmark-order-flag {
  font-size: 10px;
  padding: 1px 8px;
  top: -10px;
}

.fantasy-map-mobile .landmark-icon-crystal {
  width: 38px;
  height: 38px;
  margin-top: 2px;
  margin-bottom: 3px;
}

.fantasy-map-mobile .landmark-emoji {
  font-size: 20px;
}

.fantasy-map-mobile .landmark-star-seal {
  font-size: 13px;
  bottom: -3px;
  right: -3px;
}

.fantasy-map-mobile .landmark-info-box {
  gap: 1px;
  margin-bottom: 5px;
}

.fantasy-map-mobile .landmark-name {
  font-size: 12.5px;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 124px;
}

.fantasy-map-mobile .landmark-unit-name {
  font-size: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 124px;
}

.fantasy-map-mobile .status-badge-done,
.fantasy-map-mobile .status-badge-current,
.fantasy-map-mobile .status-badge-ready {
  font-size: 9.5px;
  padding: 2px 4px;
  white-space: nowrap;
}

.fantasy-map-mobile .current-explorer-marker {
  top: -46px;
}

.fantasy-map-mobile .marker-speech {
  font-size: 9px;
  padding: 1px 6px;
}

.fantasy-map-mobile .marker-pin-avatar {
  width: 28px;
  height: 28px;
  font-size: 15px;
}

.fantasy-map-mobile .central-star-altar-landmark .altar-orb {
  width: 46px;
  height: 46px;
}

.fantasy-map-mobile .central-star-altar-landmark .altar-orb-icon {
  font-size: 20px;
}

.fantasy-map-mobile .central-star-altar-landmark .altar-speech-bubble {
  padding: 3px 8px;
}

.fantasy-map-mobile .central-star-altar-landmark .altar-speech-bubble strong {
  font-size: 10px;
}

.fantasy-map-mobile .central-star-altar-landmark .altar-speech-bubble span {
  font-size: 9px;
}

/* 2. Responsive Rules for Tablet and Mobile (<= 768px) */
@media (max-width: 768px) {
  /* Expedition Header */
  .expedition-status-board {
    flex-direction: column;
    padding: 10px 12px;
    gap: 8px;
    align-items: stretch;
  }

  .status-left-group {
    width: 100%;
    justify-content: space-between;
    gap: 8px;
  }

  .explorer-badge-pill {
    padding: 4px 10px 4px 6px;
    gap: 8px;
    flex: 1;
    min-width: 0;
  }

  .explorer-avatar-frame {
    width: 36px;
    height: 36px;
    font-size: 20px;
    flex-shrink: 0;
  }

  .explorer-name-bold {
    font-size: 14px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .explorer-rank-tag {
    font-size: 10px;
  }

  .star-altar-counter {
    padding: 4px 10px;
    gap: 6px;
    flex-shrink: 0;
  }

  .altar-star-icon {
    font-size: 18px;
  }

  .altar-label {
    display: none;
  }

  .altar-value {
    font-size: 13px;
  }

  .altar-progress-track {
    width: 45px;
    height: 6px;
  }

  .status-right-group {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
  }

  .hud-btn {
    padding: 7px 4px;
    font-size: 12px;
    text-align: center;
    justify-content: center;
    border-radius: 10px;
    white-space: nowrap;
    min-height: 38px;
  }

  /* Semester Nav */
  .semester-world-nav {
    padding: 0 12px;
    gap: 12px;
    margin: 12px auto 6px;
  }

  .world-map-title {
    font-size: 22px;
    line-height: 1.3;
  }

  .world-map-subtitle {
    font-size: 13px;
    padding: 0 6px;
  }

  .world-realm-tabs {
    width: 100%;
    max-width: 100%;
    padding: 4px;
    gap: 6px;
  }

  .realm-tab {
    flex: 1;
    padding: 8px 6px;
    gap: 6px;
    justify-content: center;
  }

  .realm-tab .realm-icon {
    font-size: 20px;
  }

  .realm-title {
    font-size: 13px;
  }

  .realm-sub {
    display: none;
  }

  .world-map-stage {
    padding: 8px 10px 20px;
  }

  .world-map-footer {
    padding: 10px 12px 20px;
  }

  .map-footer-guide {
    font-size: 12px;
    line-height: 1.45;
  }
}

/* 3. Responsive Rules for Mobile Devices (<= 640px) */
@media (max-width: 640px) {
  /* Global Modals */
  .modal-overlay,
  .feedback-modal-overlay {
    padding: 10px;
    align-items: center;
    justify-content: center;
  }

  .feedback-card,
  .story-modal-card,
  .adaptive-modal-card,
  .wrong-review-card,
  .profile-modal-card,
  .teacher-dashboard-card {
    max-height: 92vh;
    border-radius: 20px;
    width: 100%;
    max-width: 100%;
  }

  /* 1. Start Screen */
  .start-screen-container {
    padding: 14px 10px;
    min-height: 100dvh;
    display: flex;
    align-items: center;
  }

  .start-card {
    padding: 22px 14px;
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
    max-width: 100%;
  }

  .logo-badge {
    font-size: 11.5px;
    padding: 4px 12px;
    margin-bottom: 8px;
  }

  .main-title {
    font-size: 26px;
    gap: 6px;
    margin-bottom: 6px;
  }

  .title-icon {
    font-size: 28px;
  }

  .subtitle {
    font-size: 13.5px;
    margin-bottom: 16px;
    line-height: 1.45;
  }

  .story-intro-bubble {
    padding: 12px 10px;
    gap: 10px;
    margin-bottom: 16px;
  }

  .mascot-face {
    font-size: 30px;
  }

  .bubble-text {
    font-size: 13px;
    line-height: 1.45;
  }

  .saved-history-banner {
    padding: 8px 12px;
    font-size: 13px;
    margin-bottom: 16px;
    flex-direction: column;
    gap: 4px;
    text-align: center;
  }

  .explorer-form {
    gap: 16px;
  }

  .form-label {
    font-size: 15px;
    margin-bottom: 6px;
  }

  .name-input {
    padding: 12px 14px;
    font-size: 16px;
    border-radius: 14px;
  }

  .avatar-picker {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
  }

  .avatar-btn {
    padding: 8px 2px;
    border-radius: 12px;
  }

  .avatar-icon {
    font-size: 24px;
  }

  .avatar-label {
    font-size: 11px;
  }

  .btn-primary-large {
    font-size: 18px;
    padding: 14px;
    border-radius: 14px;
    margin-top: 4px;
  }

  .footer-credits {
    font-size: 11px;
    margin-top: 14px;
  }

  /* 2. Quiz Screen */
  .quiz-top-bar {
    padding: 10px 12px;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    justify-content: space-between;
  }

  .btn-back-map {
    padding: 6px 12px;
    font-size: 12px;
    min-height: 36px;
  }

  .quiz-header-center {
    order: 3;
    width: 100%;
    text-align: center;
  }

  .quiz-chapter-tag {
    font-size: 13.5px;
    padding: 5px 12px;
    display: inline-block;
    max-width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .quiz-progress-indicator {
    gap: 3px;
  }

  .progress-number {
    font-size: 12px;
  }

  .progress-number strong {
    font-size: 15px;
  }

  .progress-track {
    width: 80px;
    height: 8px;
  }

  .quiz-main-content {
    padding: 12px 10px 24px;
  }

  .quiz-question-card {
    padding: 18px 14px;
    border-radius: 20px;
    gap: 16px;
  }

  .question-story-context {
    font-size: 12px;
    padding: 4px 10px;
  }

  .question-text-row {
    gap: 8px;
    align-items: flex-start;
  }

  .question-text {
    font-size: 17px;
    line-height: 1.5;
    word-break: keep-all;
    overflow-wrap: break-word;
  }

  .btn-sound-question {
    width: 38px;
    height: 38px;
    font-size: 18px;
    flex-shrink: 0;
  }

  .options-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .option-btn {
    padding: 12px 14px;
    border-radius: 14px;
    gap: 10px;
    min-height: 50px;
  }

  .option-num-badge {
    width: 28px;
    height: 28px;
    font-size: 14px;
  }

  .option-text {
    font-size: 15px;
    line-height: 1.35;
    word-break: keep-all;
  }

  .number-input-row {
    flex-wrap: wrap;
    gap: 8px;
    justify-content: center;
  }

  .input-prompt-label {
    font-size: 15px;
    width: 100%;
    text-align: center;
  }

  .big-number-input {
    width: 110px;
    font-size: 24px;
    padding: 8px 10px;
  }

  .input-unit {
    font-size: 18px;
  }

  .onscreen-keypad {
    max-width: 100%;
    padding: 8px;
    gap: 6px;
  }

  .keypad-row {
    gap: 6px;
  }

  .keypad-btn {
    height: 42px;
    font-size: 19px;
    border-radius: 8px;
  }

  .keypad-func {
    font-size: 13px;
  }

  .btn-submit-answer {
    font-size: 18px;
    padding: 14px;
    border-radius: 14px;
    min-height: 50px;
  }

  /* 3. Visual Aids */
  .visual-card {
    padding: 12px 8px;
    max-width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  .clock-svg {
    width: 130px;
    height: 130px;
  }

  .visual-caption {
    font-size: 12px;
    padding: 3px 10px;
  }

  .problem-table, .math-table {
    font-size: 12px;
    min-width: 260px;
  }

  .problem-table th, .problem-table td,
  .math-table th, .math-table td {
    padding: 6px 4px;
  }

  .combo-visual-grid {
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }

  .combo-section {
    flex: 1 1 100%;
    width: 100%;
    max-width: 100%;
    padding: 10px;
  }

  .ograph-container {
    max-width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 4px;
  }

  .ograph-circle {
    font-size: 16px;
  }

  .ograph-x-label {
    font-size: 11.5px;
  }

  .hundred-block {
    width: 48px;
    height: 48px;
    font-size: 13px;
  }

  .ten-block {
    width: 14px;
    height: 48px;
    font-size: 10px;
  }

  .pattern-item {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }

  /* 4. Feedback Modal */
  .feedback-card {
    padding: 20px 14px;
    border-radius: 20px;
  }

  .feedback-icon-bounce,
  .feedback-icon-gentle {
    font-size: 40px;
  }

  .feedback-title {
    font-size: 20px;
    margin: 6px 0;
  }

  .feedback-praise-msg,
  .feedback-encourage-msg {
    font-size: 13.5px;
    line-height: 1.45;
  }

  .answer-summary-box {
    padding: 10px 12px;
    margin-bottom: 14px;
  }

  .summary-value {
    font-size: 18px;
  }

  .wrong-actions {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
  }

  .btn-retry-now,
  .btn-show-hint,
  .btn-show-explanation,
  .btn-skip-next,
  .btn-next-question,
  .btn-try-similar-action {
    width: 100%;
    font-size: 15px;
    padding: 12px;
    min-height: 46px;
    border-radius: 12px;
  }

  .hint-box,
  .explanation-box {
    padding: 12px;
    font-size: 13.5px;
  }

  /* 5. Story Modal */
  .story-modal-header {
    padding: 16px 14px;
  }

  .header-icon-wrap {
    width: 44px;
    height: 44px;
    font-size: 24px;
  }

  .modal-area-name {
    font-size: 20px;
  }

  .story-modal-body {
    padding: 18px 14px;
    gap: 14px;
  }

  .story-text {
    font-size: 14px;
    line-height: 1.55;
  }

  .mission-goal-card {
    padding: 10px 14px;
    gap: 10px;
  }

  .goal-text strong {
    font-size: 13.5px;
  }

  .goal-text p {
    font-size: 12.5px;
  }

  .btn-start-mission {
    font-size: 18px;
    padding: 14px;
    border-radius: 14px;
  }

  /* 6. Result Screen */
  .result-screen-container {
    padding: 14px 10px;
    min-height: 100dvh;
    display: flex;
    align-items: center;
  }

  .result-card {
    padding: 20px 14px;
    border-radius: 20px;
    gap: 14px;
    max-height: 92vh;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  .chapter-complete-icon {
    font-size: 42px;
    margin-bottom: 4px;
  }

  .result-title {
    font-size: 20px;
    line-height: 1.35;
  }

  .result-subtitle {
    font-size: 13px;
  }

  .star-piece-reward-banner {
    padding: 12px;
    gap: 10px;
  }

  .shining-star-icon {
    font-size: 28px;
  }

  .reward-text strong {
    font-size: 15px;
  }

  .reward-text span {
    font-size: 12px;
  }

  .score-summary-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
  }

  .score-box {
    padding: 8px 4px;
    border-radius: 12px;
  }

  .box-label {
    font-size: 11px;
  }

  .box-val {
    font-size: 18px;
  }

  .result-narrative-card {
    padding: 14px 12px;
    gap: 10px;
  }

  .scene-visual-art {
    font-size: 36px;
  }

  .narrative-body p {
    font-size: 13px;
    line-height: 1.5;
  }

  .character-quote {
    font-size: 12px;
    padding: 8px 10px;
  }

  .review-recommendation-box {
    padding: 12px;
  }

  .rec-body p {
    font-size: 12.5px;
  }

  .btn-replay-chapter {
    font-size: 14.5px;
    padding: 11px;
  }

  .diagnosis-card {
    padding: 14px 12px;
    gap: 10px;
  }

  .diagnosis-level-title {
    font-size: 18px;
  }

  .diagnosis-message {
    font-size: 13px;
    line-height: 1.45;
  }

  .btn-adaptive-mission {
    font-size: 15px;
    padding: 13px;
    border-radius: 12px;
  }

  .result-action-buttons {
    flex-direction: column;
    gap: 8px;
    width: 100%;
  }

  .btn-review-wrong,
  .btn-return-map {
    width: 100%;
    font-size: 15px;
    padding: 13px;
    border-radius: 12px;
    min-height: 48px;
  }

  /* 7. Profile & Teacher & Adaptive Modals */
  .profile-header,
  .teacher-header,
  .adaptive-header,
  .wrong-header {
    padding: 14px 16px;
  }

  .profile-body,
  .teacher-body,
  .adaptive-body,
  .wrong-body {
    padding: 16px 12px;
    gap: 16px;
  }

  .star-slots-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
  }

  .star-slot {
    padding: 8px 4px;
  }

  .slot-star {
    font-size: 18px;
  }

  .slot-num {
    font-size: 10px;
  }

  .chapter-progress-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    padding: 10px;
  }

  .row-chapter-name {
    font-size: 13px;
  }

  .row-status {
    font-size: 12px;
  }

  .profile-footer-actions {
    flex-direction: column;
    gap: 8px;
  }

  .btn-wrong-all,
  .btn-reset-data {
    width: 100%;
    font-size: 14px;
    padding: 12px;
    border-radius: 12px;
  }

  .teacher-title-wrap h3 {
    font-size: 16px;
  }

  .teacher-kpi-row {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }

  .kpi-card {
    padding: 10px;
  }

  .kpi-label {
    font-size: 11px;
  }

  .kpi-value {
    font-size: 16px;
  }

  .teacher-graph-section {
    padding: 12px 10px;
  }

  .teacher-bar-chart {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    min-width: 480px;
    height: 140px;
  }

  .teacher-table-wrapper {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    width: 100%;
    border-radius: 8px;
  }

  .teacher-table {
    min-width: 620px;
    font-size: 12px;
  }

  .teacher-table th,
  .teacher-table td {
    padding: 6px 8px;
  }

  .teacher-btns-row {
    flex-direction: column;
    gap: 8px;
    width: 100%;
  }

  .btn-load-demo,
  .btn-reset-teacher {
    width: 100%;
    font-size: 14px;
    padding: 12px;
    border-radius: 12px;
  }
}

/* 4. Ultra Compact Mobile (<= 360px & 320px) */
@media (max-width: 360px) {
  .fantasy-map-mobile .landmark-island-body {
    width: 120px;
    padding: 6px 4px;
  }

  .fantasy-map-mobile .landmark-name {
    font-size: 11.5px;
    max-width: 108px;
  }

  .fantasy-map-mobile .landmark-unit-name {
    font-size: 9.5px;
    max-width: 108px;
  }

  .status-right-group .hud-btn {
    font-size: 10.5px;
    padding: 5px 2px;
  }

  .main-title {
    font-size: 22px;
  }

  .question-text {
    font-size: 15.5px;
  }

  .score-summary-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 4px;
  }

  .box-val {
    font-size: 15px;
  }
}
"""

with open(css_path, 'w', encoding='utf-8') as f:
    f.write(css + "\n" + responsive_styles)

print("SUCCESS: src/index.css updated with responsive styles!")

