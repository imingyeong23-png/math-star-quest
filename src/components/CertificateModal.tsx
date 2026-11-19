import React from 'react';
import { UserProfile } from '../types';
import { sounds } from '../utils/audio';

interface CertificateModalProps {
  profile: UserProfile;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ profile, onClose }) => {
  const currentDate = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const certNumber = profile.sessionId
    ? `MSQ-2026-${profile.sessionId.replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase()}`
    : 'MSQ-2026-777777';

  const handlePrint = () => {
    sounds.playClick();
    window.print();
  };

  return (
    <div className="modal-overlay certificate-modal-overlay">
      <div className="certificate-modal-container">
        {/* Actions bar (hidden during printing) */}
        <div className="certificate-actions-bar no-print">
          <div className="cert-action-left">
            <span className="cert-guide-badge">📜 공식 수료증 발급 완료</span>
            <span className="cert-guide-tip">A4 용지에 인쇄하거나 PDF로 저장할 수 있습니다.</span>
          </div>
          <div className="cert-action-right">
            <button type="button" className="btn-cert-print" onClick={handlePrint}>
              🖨️ 수료증 인쇄 / PDF 저장
            </button>
            <button type="button" className="btn-modal-close" onClick={onClose} aria-label="닫기">
              ✕
            </button>
          </div>
        </div>

        {/* Printable Certificate Canvas */}
        <div id="certificate-print-area" className="certificate-sheet">
          {/* Ornate Gold Border SVG */}
          <div className="certificate-border-svg-wrap" aria-hidden="true">
            <svg viewBox="0 0 800 580" className="certificate-frame-svg">
              <defs>
                <linearGradient id="cert-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D97706" />
                  <stop offset="30%" stopColor="#FBBF24" />
                  <stop offset="50%" stopColor="#FEF3C7" />
                  <stop offset="70%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#B45309" />
                </linearGradient>
                <filter id="cert-glow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Outer Decorative Double Border */}
              <rect x="18" y="18" width="764" height="544" rx="14" fill="none" stroke="url(#cert-gold-grad)" strokeWidth="6" />
              <rect x="28" y="28" width="744" height="524" rx="10" fill="none" stroke="#D97706" strokeWidth="1.5" strokeDasharray="6 4" />

              {/* 4 Corner Constellation Medallions */}
              {[
                { cx: 38, cy: 38 },
                { cx: 762, cy: 38 },
                { cx: 38, cy: 542 },
                { cx: 762, cy: 542 },
              ].map((pos, idx) => (
                <g key={idx} transform={`translate(${pos.cx}, ${pos.cy})`}>
                  <circle r="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
                  <polygon points="0,-10 3,-3 10,0 3,3 0,10 -3,3 -10,0 -3,-3" fill="#F59E0B" />
                </g>
              ))}

              {/* Top Center Emblem */}
              <g transform="translate(400, 38)">
                <circle r="18" fill="url(#cert-gold-grad)" stroke="#B45309" strokeWidth="2" />
                <polygon points="0,-13 4,-4 13,0 4,4 0,13 -4,4 -13,0 -4,-4" fill="#FFFFFF" />
              </g>
            </svg>
          </div>

          {/* Certificate Inner Content */}
          <div className="certificate-inner-content">
            <div className="cert-serial-row">
              <span className="cert-serial-number">발급 번호: {certNumber}</span>
              <span className="cert-curriculum-badge">2022 개정 초등 2학년 수학과 교육과정</span>
            </div>

            <header className="cert-header">
              <div className="cert-crest-icon">🪐 ✨ 🌟</div>
              <h1 className="cert-main-title">수 학 별 &nbsp; 탐 험 &nbsp; 수 료 증</h1>
              <p className="cert-english-title">Certificate of Mathematics Star Quest Mastery</p>
            </header>

            <div className="cert-recipient-box">
              <span className="recipient-prefix">탐 험 가 :</span>
              <span className="recipient-name">{profile.explorerName || '용감한 탐험가'}</span>
              <span className="recipient-avatar">{profile.avatar || '🚀'}</span>
            </div>

            <div className="cert-honor-tags">
              <span className="honor-pill">🏆 12개 전 단원 모험 완주</span>
              <span className="honor-pill">⭐ 12개 별 조각 전체 복원</span>
              <span className="honor-pill">🌌 수학별 부활 대기적 달성</span>
            </div>

            <div className="cert-body-prose">
              <p className="cert-body-p1">
                위 탐험가는 <strong>수학별의 열두 나라</strong>(숫자 왕국부터 규칙의 미궁까지)를 용감하게 탐험하고,
                모든 수학 문제를 해결하여 잃어버렸던 <strong>열두 개의 별 조각</strong>을 모두 되찾았습니다.
              </p>
              <p className="cert-body-p2">
                어려운 문제 앞에서도 포기하지 않고 끝까지 지혜롭게 도전한
                빛나는 노력과 용기를 높이 기리며, 수학별의 평화와 빛을 되찾아준
                <strong>『전설의 수학별 탐험가』</strong>로서 이 수료증을 자랑스럽게 수여합니다.
              </p>
            </div>

            <div className="cert-date-row">
              <span className="cert-date-text">{currentDate}</span>
            </div>

            {/* Signatures & Official Seals */}
            <div className="cert-sign-grid">
              <div className="cert-sign-col">
                <span className="sign-org">수학별 은하연합 본부</span>
                <span className="sign-title">총 사 령 관 &nbsp; <strong>별 헤 는 &nbsp; 수 학 별</strong></span>
                <div className="official-seal seal-commander" title="공식 은하연합 직인">
                  <svg viewBox="0 0 70 70" className="seal-svg">
                    <circle cx="35" cy="35" r="32" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
                    <circle cx="35" cy="35" r="28" fill="none" stroke="#DC2626" strokeWidth="1" strokeDasharray="3 2" />
                    <text x="35" y="32" textAnchor="middle" fontSize="9" fontWeight="900" fill="#DC2626">수학별</text>
                    <text x="35" y="44" textAnchor="middle" fontSize="9" fontWeight="900" fill="#DC2626">총사령관</text>
                  </svg>
                </div>
              </div>

              <div className="cert-sign-col">
                <span className="sign-org">초등학교 2학년 스토리텔링 수학</span>
                <span className="sign-title">지 도 교 사 &nbsp; <strong>이 &nbsp; 민 &nbsp; 경</strong></span>
                <div className="official-seal seal-teacher" title="지도교사 직인">
                  <svg viewBox="0 0 70 70" className="seal-svg">
                    <circle cx="35" cy="35" r="32" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
                    <circle cx="35" cy="35" r="28" fill="none" stroke="#DC2626" strokeWidth="1" strokeDasharray="3 2" />
                    <text x="35" y="32" textAnchor="middle" fontSize="9" fontWeight="900" fill="#DC2626">지도교사</text>
                    <text x="35" y="44" textAnchor="middle" fontSize="9" fontWeight="900" fill="#DC2626">이민경인</text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

