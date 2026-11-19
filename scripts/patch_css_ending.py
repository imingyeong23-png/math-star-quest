path = 'c:/Users/iming/수학별 탐험대/src/index.css'
with open(path, 'r', encoding='utf-8') as f:
    css = f.read()

ending_css = """
/* ==========================================================================
   SEMESTER 1 GRAND MASTER ENDING EVENT STYLES (특별 대단원 엔딩)
   ========================================================================== */
.semester-ending-overlay {
  position: fixed;
  inset: 0;
  background: rgba(10, 15, 30, 0.85);
  backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 120;
  animation: fadeIn 0.25s ease-out;
}

.semester-ending-card {
  width: 100%;
  max-width: 740px;
  max-height: 92vh;
  background: #FFFFFF;
  border-radius: 28px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-y: contain;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(245, 158, 11, 0.3);
  display: flex;
  flex-direction: column;
  animation: popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  border: 2px solid rgba(251, 191, 36, 0.4);
}

.ending-modal-header {
  padding: 18px 24px;
  background: #FFFFFF;
  border-bottom: 1.5px solid #F1F5F9;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 20;
}

.ending-header-title-box {
  display: flex;
  flex-direction: column;
  gap: 3px;
  text-align: left;
}

.ending-kicker-badge {
  display: inline-flex;
  align-self: flex-start;
  padding: 3px 12px;
  background: linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%);
  border: 1px solid #FCD34D;
  border-radius: var(--radius-full);
  color: #B45309;
  font-size: 12px;
  font-weight: 800;
}

.ending-main-title {
  font-family: var(--font-display);
  font-size: 22px;
  color: #1E1B4B;
  letter-spacing: -0.3px;
}

/* Stepper Progress Indicator */
.ending-stepper-wrap {
  padding: 12px 24px;
  background: #FAF5FF;
  border-bottom: 1px solid #E9D5FF;
}

.ending-steps-indicator {
  display: flex;
  justify-content: space-between;
  gap: 8px;
}

.ending-step-dot {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: var(--radius-full);
  background: white;
  border: 1.5px solid #CBD5E1;
  color: #64748B;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
}

.ending-step-dot .dot-number {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #E2E8F0;
  color: #475569;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
}

.ending-step-dot.active {
  background: #4F46E5;
  color: white;
  border-color: #4F46E5;
  box-shadow: 0 2px 10px rgba(79, 70, 229, 0.4);
}

.ending-step-dot.active .dot-number {
  background: white;
  color: #4F46E5;
}

.ending-step-dot.completed {
  background: #ECFDF5;
  color: #065F46;
  border-color: #34D399;
}

.ending-step-dot.completed .dot-number {
  background: #10B981;
  color: white;
}

.ending-step-bar-track {
  height: 4px;
  background: #E2E8F0;
  border-radius: 2px;
  margin-top: 10px;
  overflow: hidden;
}

.ending-step-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #F59E0B, #4F46E5);
  border-radius: 2px;
  transition: width 0.4s ease;
}

/* Scene Canvas Artwork & Narrative */
.ending-scene-stage {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.scene-artwork-wrapper {
  width: 100%;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
  border: 2.5px solid rgba(251, 191, 36, 0.4);
  background: #0B0F19;
}

.scene-illustration-svg {
  width: 100%;
  height: auto;
  display: block;
}

.scene-story-box {
  background: #F8FAFC;
  border: 2px solid #E2E8F0;
  border-radius: 20px;
  padding: 20px 22px;
  text-align: left;
}

.scene-tag {
  display: inline-block;
  font-size: 12px;
  font-weight: 800;
  color: #7C3AED;
  background: #F3E8FF;
  padding: 3px 12px;
  border-radius: var(--radius-full);
  margin-bottom: 8px;
}

.scene-heading {
  font-family: var(--font-display);
  font-size: 21px;
  color: #1E1B4B;
  margin-bottom: 10px;
  line-height: 1.35;
}

.scene-paragraph {
  font-size: 15.5px;
  line-height: 1.7;
  color: #334155;
  word-break: keep-all;
}

/* Master Badge Award Card */
.ending-badge-award-card {
  background: linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%);
  border: 2.5px solid #F59E0B;
  border-radius: 20px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 6px 22px rgba(245, 158, 11, 0.28);
  animation: popIn 0.35s ease-out;
}

.ending-trophy-icon {
  font-size: 46px;
  filter: drop-shadow(0 4px 10px rgba(245, 158, 11, 0.5));
  animation: pulse-star 2s infinite ease-in-out;
}

.ending-badge-text {
  display: flex;
  flex-direction: column;
  text-align: left;
  gap: 2px;
}

.award-kicker {
  font-size: 11.5px;
  font-weight: 800;
  color: #B45309;
  text-transform: uppercase;
}

.award-badge-name {
  font-family: var(--font-display);
  font-size: 20px;
  color: #92400E;
}

.award-desc {
  font-size: 13.5px;
  color: #78350F;
  line-height: 1.45;
}

/* Footer Controls */
.ending-footer-controls {
  padding: 16px 24px 24px;
  border-top: 1px solid #E2E8F0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ending-step-nav-group {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.btn-ending-nav {
  padding: 12px 20px;
  font-family: var(--font-display);
  font-size: 16px;
  border-radius: 14px;
  min-height: 48px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-ending-prev {
  background: #F1F5F9;
  color: #475569;
}

.btn-ending-prev:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.btn-ending-next {
  background: linear-gradient(135deg, #4F46E5 0%, #3730A3 100%);
  color: white;
  margin-left: auto;
  box-shadow: 0 4px 14px rgba(79, 70, 229, 0.35);
}

.ending-final-actions-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

.btn-action-replay-ending {
  width: 100%;
  padding: 13px;
  background: #EEF2FF;
  border: 2px solid #C7D2FE;
  color: #4338CA;
  border-radius: 14px;
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-action-start-sem2 {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
  color: white;
  border-radius: 14px;
  font-family: var(--font-display);
  font-size: 18px;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(217, 119, 6, 0.4);
  transition: all 0.2s;
}

.btn-action-return-map {
  width: 100%;
  padding: 11px;
  background: transparent;
  color: #64748B;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

/* HUD & Map Replay Elements */
.hud-sem1-ending {
  background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
  color: white;
  border: 1.5px solid #FCD34D;
  box-shadow: 0 0 14px rgba(245, 158, 11, 0.5);
  font-weight: 800;
}

.sem1-master-celebration-banner {
  margin: 8px auto 0;
  padding: 8px 18px;
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.95), rgba(217, 119, 6, 0.95));
  border: 2px solid #FDE68A;
  border-radius: var(--radius-full);
  color: white;
  font-family: var(--font-display);
  font-size: 13.5px;
  text-align: center;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(217, 119, 6, 0.5);
  z-index: 35;
  position: sticky;
  top: 10px;
  width: fit-content;
  max-width: 90%;
  backdrop-filter: blur(8px);
}

.btn-replay-sem1-ending {
  width: 100%;
  padding: 13px;
  background: linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%);
  border: 2px solid #F59E0B;
  color: #92400E;
  font-family: var(--font-display);
  font-size: 16px;
  border-radius: 14px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
  transition: all 0.2s;
}

/* Mobile Adjustments for Semester Ending Modal */
@media (max-width: 640px) {
  .semester-ending-overlay {
    padding: 10px;
  }
  .semester-ending-card {
    max-height: 94vh;
    border-radius: 20px;
  }
  .ending-modal-header {
    padding: 14px 16px;
  }
  .ending-main-title {
    font-size: 18px;
  }
  .ending-stepper-wrap {
    padding: 10px 14px;
  }
  .ending-step-dot .dot-label {
    display: none;
  }
  .ending-step-dot {
    padding: 4px 8px;
  }
  .ending-scene-stage {
    padding: 16px 12px;
    gap: 14px;
  }
  .scene-story-box {
    padding: 14px 12px;
  }
  .scene-heading {
    font-size: 17px;
  }
  .scene-paragraph {
    font-size: 13.5px;
    line-height: 1.55;
  }
  .ending-badge-award-card {
    padding: 12px 14px;
    gap: 10px;
  }
  .ending-trophy-icon {
    font-size: 34px;
  }
  .award-badge-name {
    font-size: 17px;
  }
  .award-desc {
    font-size: 12px;
  }
  .ending-footer-controls {
    padding: 12px 16px 18px;
  }
  .btn-ending-nav {
    font-size: 14px;
    padding: 10px 14px;
    min-height: 44px;
  }
  .btn-action-start-sem2 {
    font-size: 16px;
    padding: 14px;
  }
}
"""

with open(path, 'w', encoding='utf-8') as f:
    f.write(css + "\n" + ending_css)

print('SUCCESS: src/index.css updated with SemesterEndingModal styles!')

