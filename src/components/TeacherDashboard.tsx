import React, { useState } from 'react';
import { UserProfile } from '../types';
import { CHAPTERS } from '../data/chapters';
import { loadSampleEvaluationData, clearProfile, loadSampleSem2MasterData, loadSampleGrandMasterData, saveProfile } from '../utils/storage';

interface TeacherDashboardProps {
  profile: UserProfile;
  onProfileUpdate: (updated: UserProfile) => void;
  onClose: () => void;
  onExitSession?: () => void;
}

// 2022 개정 초등 2학년 단원별 구체적 맞춤 처방 지도 가이드
const CHAPTER_REMEDIATION_MAP: Record<string, { concept: string; remedy: string }> = {
  'sem1-ch1': {
    concept: '세 자리 수 (백, 십, 일의 자릿값)',
    remedy: '수 모형(백 모형, 십 모형, 낱개)을 직접 놓아보며 자릿값 판에 수를 쓰고 읽는 구체물 활동을 권장합니다.',
  },
  'sem1-ch2': {
    concept: '여러 가지 도형 (삼각형, 사각형, 원, 칠교)',
    remedy: '도형의 꼭짓점과 변의 개수를 손가락으로 짚어 세고, 칠교판(탱그램) 조각을 맞추어 보는 공간 감각 놀이를 권장합니다.',
  },
  'sem1-ch3': {
    concept: '덧셈과 뺄셈 (두 자리 수의 계산)',
    remedy: '10을 만들어 더하기(받아올림) 및 10에서 빼기(받아내림)를 수 막대나 바둑알을 통해 시각적으로 조작해보는 지도를 권장합니다.',
  },
  'sem1-ch4': {
    concept: '길이 재기 (cm 단위와 자의 사용)',
    remedy: '물건의 한쪽 끝을 자의 숫자 0 눈금에 맞추는 시작점 개념을 지도하고, 주변 학용품을 cm 자로 직접 재보는 실측 활동을 권장합니다.',
  },
  'sem1-ch5': {
    concept: '분류하기 (분류 기준과 표)',
    remedy: '색깔, 모양, 크기 등 명확하고 객관적인 기준을 먼저 정한 뒤, 기준에 따라 묶고 표로 나타내는 실물 분류 활동을 권장합니다.',
  },
  'sem1-ch6': {
    concept: '곱셈 (동수누가 및 묶어 세기)',
    remedy: '2씩, 5씩 뛰어 세기와 "몇 씩 몇 묶음"을 바둑알로 놓아보며, 덧셈의 반복(동수누가)이 곱셈이 됨을 체득하도록 지도를 권장합니다.',
  },
};

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  profile,
  onProfileUpdate,
  onClose,
  onExitSession,
}) => {
  // 실제 수집된 학생 세션 데이터와 시연용 예시 데이터 구분 모드
  const [activeTab, setActiveTab] = useState<'real' | 'demo'>('real');
  const [demoProfile] = useState<UserProfile>(loadSampleEvaluationData);

  // 현재 화면에 표시할 데이터 소스
  const currentProfile = activeTab === 'real' ? profile : demoProfile;

  const completedChapters = Object.values(currentProfile.chapterProgress).filter(p => p.completed);
  const totalCompleted = completedChapters.length;
  const starCount = Object.values(currentProfile.chapterProgress).filter(p => p.hasStarPiece).length;

  const totalScore = completedChapters.reduce((acc, cur) => acc + cur.score, 0);
  const totalQuestions = completedChapters.reduce((acc, cur) => acc + cur.total, 0);
  const overallAvg = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;

  // 기초 다지기(60% 미만)가 필요한 단원
  const needHelpChapters = CHAPTERS.filter(ch => {
    const p = currentProfile.chapterProgress[ch.id];
    return p && p.completed && p.levelDiagnosed === 'foundation';
  });

  // 성취도가 우수한 도전 단계 단원
  const challengeChapters = CHAPTERS.filter(ch => {
    const p = currentProfile.chapterProgress[ch.id];
    return p && p.completed && p.levelDiagnosed === 'challenge';
  });

  const handleResetSession = () => {
    if (window.confirm('현재 학생의 세션 기록을 완전히 정리하고 새로운 탐험을 준비할까요?\n(수학별 탐험대의 세션 기록이 초기화되며 시작 화면으로 복귀합니다.)')) {
      clearProfile();
      if (onExitSession) {
        onClose();
        onExitSession();
      } else {
        window.location.reload();
      }
    }
  };

  const handleApplySem2Demo = () => {
    const demo = loadSampleSem2MasterData();
    onProfileUpdate(demo);
    saveProfile(demo);
    onClose();
  };

  const handleApplyGrandMasterDemo = () => {
    const demo = loadSampleGrandMasterData();
    onProfileUpdate(demo);
    saveProfile(demo);
    onClose();
  };

  const handleApplySem1Demo = () => {
    const demo = loadSampleEvaluationData();
    onProfileUpdate(demo);
    saveProfile(demo);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="teacher-dashboard-card">
        {/* Header */}
        <div className="teacher-header">
          <div className="teacher-title-wrap">
            <span className="teacher-badge">👩‍🏫 학생별 1회 탐험 세션 실시간 분석 대시보드</span>
            <h3>초등학교 2학년 학생 수학 성취도 및 맞춤 지도 현황</h3>
            <p className="teacher-author-meta">
              2022 개정 수학과 교육과정 기준 · 교육학과 박사과정 이민경 (2023010859)
            </p>
          </div>
          <button className="btn-modal-close" onClick={onClose} aria-label="닫기">
            ✕
          </button>
        </div>

        {/* 1. 현재 버전의 1회 세션 운영 방식 및 학급 확장 안내 */}
        <div className="teacher-session-notice">
          <div className="notice-pill">📌 운영 방식 안내</div>
          <p>
            본 웹앱은 초등학교 2학년 학생 개인정보 보호를 위한 <strong>'학생별 1회 탐험 세션'</strong> 방식으로 운영됩니다.
            현재 화면에서는 <strong>현재 접속 중인 학생의 실시간 세션 기록만 확인</strong>할 수 있으며,
            여러 학생의 기록을 자동 수집하거나 학급 전체를 통합 관리하는 기능은 제공되지 않습니다 (향후 학급용 확장 계획 수립 완료).
          </p>
        </div>

        {/* 2. 실제 수집 데이터 vs 시연용 예시 데이터 구분 토글 탭 */}
        <div className="teacher-data-source-tabs">
          <button
            type="button"
            className={`source-tab-btn ${activeTab === 'real' ? 'active-real' : ''}`}
            onClick={() => setActiveTab('real')}
          >
            <span className="tab-indicator-dot dot-real"></span>
            📍 현재 탐험가 실시간 세션 (실제 수집 데이터)
          </button>
          <button
            type="button"
            className={`source-tab-btn ${activeTab === 'demo' ? 'active-demo' : ''}`}
            onClick={() => setActiveTab('demo')}
          >
            <span className="tab-indicator-dot dot-demo"></span>
            💡 과제 평가 시연용 예시 데이터 (가상 시연)
          </button>
        </div>

        <div className="teacher-body">
          {/* 현재 데이터 출처 배너 */}
          <div className={`data-source-status-bar ${activeTab === 'real' ? 'status-real' : 'status-demo'}`}>
            <span>
              {activeTab === 'real' ? (
                <>🟢 <strong>실제 세션 모드:</strong> 현재 브라우저에서 활동 중인 탐험가의 실시간 데이터입니다.</>
              ) : (
                <>🟡 <strong>시연용 예시 모드:</strong> 교수님/평가위원을 위해 3개 단원 학습 결과가 채워진 가상 데이터입니다.</>
              )}
            </span>
            <span className="session-id-pill">
              세션 ID: <code>{currentProfile.sessionId || 'SESSION-LOCAL'}</code>
            </span>
          </div>

          {/* Quick Metrics: 현재 탐험가 핵심 지표 */}
          <div className="teacher-kpi-row">
            <div className="kpi-card">
              <span className="kpi-label">현재 탐험가</span>
              <strong className="kpi-value">{currentProfile.explorerName || '탐험 시작 전'}</strong>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">획득한 별 조각</span>
              <strong className="kpi-value">⭐ {starCount} / 12개</strong>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">학습 완료 단원</span>
              <strong className="kpi-value">{totalCompleted} / 12 단원</strong>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">전체 평균 정답률</span>
              <strong className="kpi-value">{overallAvg}%</strong>
            </div>
            <div className="kpi-card kpi-alert">
              <span className="kpi-label">기초 다지기 필요 단원</span>
              <strong className="kpi-value">{needHelpChapters.length}개</strong>
            </div>
          </div>

          {/* 3. 후속 학습 추천 (Remediation & Enrichment Guide) */}
          <div className="remediation-recommendation-section">
            <h4 className="section-sub-title">🎯 초등 2학년 맞춤형 후속 학습 추천</h4>
            {needHelpChapters.length > 0 ? (
              <div className="remediation-cards-grid">
                {needHelpChapters.map(ch => {
                  const info = CHAPTER_REMEDIATION_MAP[ch.id];
                  return (
                    <div key={ch.id} className="remediation-card need-help">
                      <div className="card-top">
                        <span className="badge-need-help">⚠️ 기초 보충 권장</span>
                        <strong>{ch.semester}학기 {ch.unitNumber}단원 [{ch.unitTitle}]</strong>
                      </div>
                      <p className="card-concept"><strong>핵심 개념:</strong> {info?.concept || ch.conceptSummary}</p>
                      <p className="card-remedy"><strong>맞춤 처방:</strong> {info?.remedy || '구체물 조작 및 기초 연산 복습을 권장합니다.'}</p>
                    </div>
                  );
                })}
              </div>
            ) : totalCompleted > 0 ? (
              <div className="remediation-card all-good">
                <span className="good-icon">🌟</span>
                <div>
                  <strong>모든 완료 단원에서 우수한 성취도를 나타냈습니다!</strong>
                  <p>기초 다지기가 필요한 단원이 없습니다. 2학기 세 자리 수 및 곱셈구구 심화 도전 과제를 적극 추천합니다.</p>
                </div>
              </div>
            ) : (
              <p className="empty-remediation-note">
                아직 완료된 단원이 없습니다. 탐험가가 문제를 풀면 실시간 성취도에 기반한 후속 학습 처방이 생성됩니다.
              </p>
            )}
          </div>

          {/* 4. 12개 단원별 정답률 성취도 그래프 */}
          <div className="teacher-graph-section">
            <div className="graph-section-header">
              <h4>📊 12개 단원별 정답률 성취도 그래프</h4>
              <span className="graph-legend">
                <span className="legend-item"><span className="legend-dot dot-challenge"></span> 도전 (80% 이상)</span>
                <span className="legend-item"><span className="legend-dot dot-growth"></span> 성장 (60~79%)</span>
                <span className="legend-item"><span className="legend-dot dot-foundation"></span> 기초 다지기 (60% 미만)</span>
              </span>
            </div>
            <div className="teacher-bar-chart">
              {CHAPTERS.map(ch => {
                const prog = currentProfile.chapterProgress[ch.id];
                const acc = prog?.completed ? prog.accuracy : 0;
                let barColor = '#cbd5e1';
                if (prog?.completed) {
                  if (acc >= 80) barColor = '#10b981';
                  else if (acc >= 60) barColor = '#f59e0b';
                  else barColor = '#6366f1';
                }
                return (
                  <div
                    key={ch.id}
                    className="chart-bar-column"
                    title={`${ch.semester}학기 ${ch.unitNumber}단원 [${ch.areaName}]: ${prog?.completed ? `${acc}%` : '미완료'}`}
                  >
                    <span className="chart-bar-value">{prog?.completed ? `${acc}%` : '-'}</span>
                    <div className="chart-bar-track">
                      <div
                        className="chart-bar-fill"
                        style={{ height: `${acc}%`, backgroundColor: barColor }}
                      ></div>
                    </div>
                    <span className="chart-bar-label">{ch.semester}-{ch.unitNumber}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 5. 12개 단원 상세 학습 테이블 */}
          <div className="teacher-table-wrapper">
            <table className="teacher-table">
              <thead>
                <tr>
                  <th>학기</th>
                  <th>단원명</th>
                  <th>모험 지역</th>
                  <th>완료 상태</th>
                  <th>맞힌 문항</th>
                  <th>정답률</th>
                  <th>수준 진단</th>
                  <th>최초 정답률 / 오답</th>
                </tr>
              </thead>
              <tbody>
                {CHAPTERS.map(ch => {
                  const prog = currentProfile.chapterProgress[ch.id];
                  const isDone = prog?.completed;
                  const firstCorrectCount = prog?.firstAttemptMap 
                    ? Object.values(prog.firstAttemptMap).filter(Boolean).length 
                    : null;

                  return (
                    <tr key={ch.id} className={isDone ? 'tr-done' : ''}>
                      <td>{ch.semester}학기</td>
                      <td><strong>{ch.unitTitle}</strong></td>
                      <td>{ch.areaName}</td>
                      <td>
                        {isDone ? (
                          prog.hasStarPiece ? (
                            <span className="tag-complete">⭐ 별 조각 복원</span>
                          ) : (
                            <span className="tag-complete" style={{ background: '#EEF2FF', color: '#4F46E5' }}>
                              🛡️ 완주 (기초)
                            </span>
                          )
                        ) : (
                          <span className="tag-pending">미완료</span>
                        )}
                      </td>
                      <td>{isDone ? `${prog.score} / ${prog.total}` : '-'}</td>
                      <td>{isDone ? `${prog.accuracy}%` : '-'}</td>
                      <td>
                        {isDone ? (
                          <span className={`chip-level chip-${prog.levelDiagnosed}`}>
                            {prog.levelDiagnosed === 'challenge' && '도전 (80~100%)'}
                            {prog.levelDiagnosed === 'growth' && '성장 (60~79%)'}
                            {prog.levelDiagnosed === 'foundation' && '기초 다지기 (0~59%)'}
                          </span>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td>
                        {isDone ? (
                          firstCorrectCount !== null 
                            ? `최초 ${firstCorrectCount}/${prog.total} (오답 ${prog.wrongProblemIds?.length || 0})`
                            : `오답 ${prog.wrongProblemIds?.length || 0}개`
                        ) : (
                          '-'
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Demo Preloader & Actions */}
          <div className="teacher-footer">
            <div className="demo-helper-text">
              🔒 <strong>세션 관리:</strong> 수업 종료 후 아래 [탐험 종료 및 세션 초기화] 버튼을 누르면 현재 학생의 세션 기록이 안전하게 정리됩니다.
            </div>

            <div className="teacher-quick-apply-bar">
              <span className="quick-apply-title">🚀 [평가/시연 퀵 패스] 즉시 엔딩 테스트용 데이터 세션 적용:</span>
              <div className="quick-apply-btns">
                <button
                  type="button"
                  className="btn-quick-sem2"
                  onClick={handleApplySem2Demo}
                  title="2학기 6개 단원 완주 상태를 적용하여 2학기 엔딩을 즉시 확인합니다"
                >
                  🌟 2학기 6단원 완주 적용 (2학기 엔딩)
                </button>
                <button
                  type="button"
                  className="btn-quick-grand"
                  onClick={handleApplyGrandMasterDemo}
                  title="12개 전 단원 완주 상태를 적용하여 최종 그랜드 엔딩 및 수료증을 즉시 확인합니다"
                >
                  👑 12개 전 단원 완주 적용 (최종 그랜드 엔딩)
                </button>
                <button
                  type="button"
                  className="btn-quick-sem1"
                  onClick={handleApplySem1Demo}
                  title="1학기 6개 단원 100% 완주 상태를 적용하여 1학기 엔딩을 즉시 확인합니다"
                >
                  🌱 1학기 100% 완주 적용 (1학기 엔딩)
                </button>
              </div>
            </div>

            <div className="teacher-btns-row">
              <button
                type="button"
                className="btn-load-demo"
                onClick={() => {
                  setActiveTab('demo');
                }}
              >
                💡 시연용 예시 데이터 보기
              </button>
              <button
                type="button"
                className="btn-reset-teacher"
                onClick={handleResetSession}
                title="수학별 탐험대 학습 세션 초기화"
              >
                🚪 탐험 종료 및 세션 초기화
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
