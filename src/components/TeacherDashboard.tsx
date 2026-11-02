import React from 'react';
import { UserProfile } from '../types';
import { CHAPTERS } from '../data/chapters';
import { loadSampleEvaluationData, clearProfile } from '../utils/storage';

interface TeacherDashboardProps {
  profile: UserProfile;
  onProfileUpdate: (updated: UserProfile) => void;
  onClose: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  profile,
  onProfileUpdate,
  onClose,
}) => {
  const completedChapters = Object.values(profile.chapterProgress).filter(p => p.completed);
  const totalCompleted = completedChapters.length;

  const totalScore = completedChapters.reduce((acc, cur) => acc + cur.score, 0);
  const totalQuestions = completedChapters.reduce((acc, cur) => acc + cur.total, 0);
  const overallAvg = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;

  // Chapters that need foundation reinforcement
  const needHelpChapters = CHAPTERS.filter(ch => {
    const p = profile.chapterProgress[ch.id];
    return p && p.completed && p.levelDiagnosed === 'foundation';
  });

  const handleLoadDemo = () => {
    const sample = loadSampleEvaluationData();
    onProfileUpdate(sample);
  };

  const handleReset = () => {
    if (window.confirm('기록을 모두 초기화하시겠습니까?')) {
      clearProfile();
      window.location.reload();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="teacher-dashboard-card">
        {/* Header */}
        <div className="teacher-header">
          <div className="teacher-title-wrap">
            <span className="teacher-badge">👩‍🏫 담임교사용 학습 분석 대시보드</span>
            <h3>초등학교 2학년 학생 수학 성취도 및 지도 현황</h3>
          </div>
          <button className="btn-modal-close" onClick={onClose} aria-label="닫기">
            ✕
          </button>
        </div>

        <div className="teacher-body">
          {/* Quick Metrics */}
          <div className="teacher-kpi-row">
            <div className="kpi-card">
              <span className="kpi-label">학생 이름</span>
              <strong className="kpi-value">{profile.explorerName || '미등록'}</strong>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">완료한 단원 수</span>
              <strong className="kpi-value">{totalCompleted} / 12 단원</strong>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">전체 평균 정답률</span>
              <strong className="kpi-value">{overallAvg}%</strong>
            </div>
            <div className="kpi-card kpi-alert">
              <span className="kpi-label">보충 지도 필요 단원</span>
              <strong className="kpi-value">{needHelpChapters.length}개</strong>
            </div>
          </div>

          {/* Attention guidance alert */}
          {needHelpChapters.length > 0 && (
            <div className="teacher-guidance-box">
              <span className="guidance-icon">⚠️</span>
              <div>
                <strong>개념 보충 지도가 필요한 단원 알림</strong>
                <p>
                  {needHelpChapters.map(ch => `[${ch.semester}학기 ${ch.unitTitle}]`).join(', ')} 단원에서
                  정답률이 60% 미만으로 나타났습니다. 구체물 조작 및 기초 연산 연습 지도를 권장합니다.
                </p>
              </div>
            </div>
          )}

          {/* Detailed 12-Unit Table */}
          <div className="teacher-table-wrapper">
            <table className="teacher-table">
              <thead>
                <tr>
                  <th>학기</th>
                  <th>단원명</th>
                  <th>모험 지역</th>
                  <th>완료 여부</th>
                  <th>맞힌 문항</th>
                  <th>정답률</th>
                  <th>수준 진단</th>
                  <th>오답 수</th>
                </tr>
              </thead>
              <tbody>
                {CHAPTERS.map(ch => {
                  const prog = profile.chapterProgress[ch.id];
                  const isDone = prog?.completed;

                  return (
                    <tr key={ch.id} className={isDone ? 'tr-done' : ''}>
                      <td>{ch.semester}학기</td>
                      <td><strong>{ch.unitTitle}</strong></td>
                      <td>{ch.areaName}</td>
                      <td>
                        {isDone ? (
                          <span className="tag-complete">완료</span>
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
                      <td>{isDone ? `${prog.wrongProblemIds?.length || 0}개` : '-'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Demo Preloader & Actions */}
          <div className="teacher-footer">
            <div className="demo-helper-text">
              💡 <strong>과제 시연 팁:</strong> 아래 버튼을 누르면 교수님 시연용으로 3개 단원이 완료된 예시 데이터가 즉시 채워집니다.
            </div>
            <div className="teacher-btns-row">
              <button type="button" className="btn-load-demo" onClick={handleLoadDemo}>
                🚀 시연용 예시 데이터 불러오기
              </button>
              <button type="button" className="btn-reset-teacher" onClick={handleReset}>
                초기화
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
