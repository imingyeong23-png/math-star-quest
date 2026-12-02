import React, { useState, useEffect } from 'react';
import { UserProfile, Chapter, Semester, DiagnosisLevel, Problem } from './types';
import {
  loadProfile,
  saveProfile,
  getDefaultProfile,
  generateSessionId,
  recordChapterCompletion,
  recordAdaptiveCompletion,
  removeWrongProblem,
  clearProfile,
  checkSem1Complete,
  checkSem1MasterAll100,
  awardSem1MasterBadge,
  checkSem2Complete,
  checkSem2MasterAll100,
  awardSem2MasterBadge,
  checkGrandEndingAll12,
  awardGrandMasterBadge,
  getStudentSessionDiagnostics,
  recordServedProblemHistory,
  getServedProblemHistory
} from './utils/storage';
import { getBasicProblems } from './data/problems';
import { selectMissionProblems } from './utils/questionSelector';
import { CHAPTERS } from './data/chapters';
import { sounds } from './utils/audio';

import { StartScreen } from './components/StartScreen';
import { MapScreen } from './components/MapScreen';
import { StoryModal } from './components/StoryModal';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { AdaptiveMissionModal } from './components/AdaptiveMissionModal';
import { WrongReviewModal } from './components/WrongReviewModal';
import { ProfileModal } from './components/ProfileModal';
import { TeacherDashboard } from './components/TeacherDashboard';
import { SemesterEndingModal } from './components/SemesterEndingModal';
import { Semester2EndingModal } from './components/Semester2EndingModal';
import { GrandEndingModal } from './components/GrandEndingModal';
import { CertificateModal } from './components/CertificateModal';

type ViewMode = 'start' | 'map' | 'quiz' | 'result';

export const App: React.FC = () => {
  // 학생별 세션 로드: 기존 완료 기록이 보존되어 있는 경우 즉시 불러와 복원
  const [profile, setProfile] = useState<UserProfile>(loadProfile);
  const [view, setView] = useState<ViewMode>(() => {
    const p = loadProfile();
    return p.explorerName ? 'map' : 'start';
  });

  // Selected Chapter for story/quiz/result
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);

  // Modals
  const [showStoryModal, setShowStoryModal] = useState<Chapter | null>(null);
  const [showAdaptiveModal, setShowAdaptiveModal] = useState<DiagnosisLevel | null>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showTeacherModal, setShowTeacherModal] = useState(false);
  const [showWrongReview, setShowWrongReview] = useState<string[] | null>(null);
  const [showSemesterEnding, setShowSemesterEnding] = useState(false);
  const [showSemester2Ending, setShowSemester2Ending] = useState(false);
  const [showGrandEnding, setShowGrandEnding] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  // Result state
  const [lastQuizResult, setLastQuizResult] = useState<{
    score: number;
    total: number;
    accuracy: number;
    level: DiagnosisLevel;
    wrongCount: number;
  } | null>(null);

  // 이번 미션에 출제되어 고정된 5문항 (문제은행 무작위 추출 세트)
  const [currentMissionProblems, setCurrentMissionProblems] = useState<Problem[]>([]);

  // Sync sounds.enabled with profile
  useEffect(() => {
    sounds.enabled = profile.soundEnabled;
  }, [profile.soundEnabled]);

  // 1학기 6개 단원 모두 100% 달성 시 '1학기 수학별 마스터' 배지 자동 수여
  useEffect(() => {
    if (checkSem1MasterAll100(profile)) {
      if (!profile.badges.includes('1학기 수학별 마스터')) {
        const updated = awardSem1MasterBadge(profile);
        setProfile(updated);
      }
    }
  }, [profile]);

  // 2학기 6개 단원 완료 및 별 조각 6개 획득 시 '2학기 코스모스 수호자' 배지 자동 수여
  useEffect(() => {
    if (checkSem2Complete(profile)) {
      if (!profile.badges.includes('2학기 코스모스 수호자')) {
        const updated = awardSem2MasterBadge(profile);
        setProfile(updated);
      }
    }
  }, [profile]);

  // 12개 전 단원 완료 및 별 조각 12개 획득 시 '전설의 수학별 탐험가' 배지 자동 수여
  useEffect(() => {
    if (checkGrandEndingAll12(profile)) {
      if (!profile.badges.includes('전설의 수학별 탐험가')) {
        const updated = awardGrandMasterBadge(profile);
        setProfile(updated);
      }
    }
  }, [profile]);

  // Handle Start: 학생 탐험 세션 시작
  const handleStart = (name: string, avatar: string) => {
    const existing = loadProfile();
    const isSameStudent = existing.explorerName === name && Object.keys(existing.chapterProgress).length > 0;
    const newSession: UserProfile = isSameStudent ? existing : {
      ...getDefaultProfile(),
      sessionId: generateSessionId(),
      explorerName: name,
      avatar: avatar,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setProfile(newSession);
    saveProfile(newSession);
    setView('map');
  };

  // Handle Exit Session: 탐험 종료 및 세션 데이터 완전 초기화 -> 시작 화면 복귀
  const handleExitSession = () => {
    if (window.confirm('현재 탐험을 마치고 새로운 탐험을 시작할까요?\n(수학별 탐험대의 세션 기록이 안전하게 정리되고, 새로운 친구가 처음부터 시작할 수 있어요!)')) {
      clearProfile();
      setProfile(getDefaultProfile());
      setActiveChapter(null);
      setCurrentMissionProblems([]);
      setLastQuizResult(null);
      setShowSemesterEnding(false);
      setShowSemester2Ending(false);
      setShowGrandEnding(false);
      setShowCertificate(false);
      setShowStoryModal(null);
      setShowAdaptiveModal(null);
      setShowWrongReview(null);
      setShowProfileModal(false);
      setShowTeacherModal(false);
      setView('start');
    }
  };

  // Switch Semester
  const handleSelectSemester = (sem: Semester) => {
    const updated = { ...profile, selectedSemester: sem };
    setProfile(updated);
    saveProfile(updated);
  };

  // Sound toggle
  const handleToggleSound = () => {
    const updated = { ...profile, soundEnabled: !profile.soundEnabled };
    setProfile(updated);
    saveProfile(updated);
    sounds.enabled = updated.soundEnabled;
  };

  // Chapter clicked on map -> opens Story Modal
  const handleChapterClick = (chapter: Chapter) => {
    setActiveChapter(chapter);
    setShowStoryModal(chapter);
  };

  // Start Quiz from story briefing
  const handleStartQuiz = () => {
    if (!activeChapter) return;
    const historyIds = getServedProblemHistory(profile, activeChapter.id);
    const selection = selectMissionProblems(activeChapter.id, historyIds);
    setCurrentMissionProblems(selection.problems);
    const updated = recordServedProblemHistory(profile, activeChapter.id, selection.newlyServedIds);
    setProfile(updated);
    saveProfile(updated);
    setShowStoryModal(null);
    setView('quiz');
  };

  // Replay Mission from result screen (재도전 시 직전 출제 이력 반영하여 새로운 5문항 추출)
  const handleReplayMission = () => {
    if (!activeChapter) return;
    const historyIds = getServedProblemHistory(profile, activeChapter.id);
    const selection = selectMissionProblems(activeChapter.id, historyIds);
    setCurrentMissionProblems(selection.problems);
    const updated = recordServedProblemHistory(profile, activeChapter.id, selection.newlyServedIds);
    setProfile(updated);
    saveProfile(updated);
    setView('quiz');
  };

  // Complete Quiz
  const handleCompleteQuiz = (
    score: number,
    total: number,
    wrongIds: string[],
    solvedIds: string[],
    firstAttemptMap?: Record<string, boolean>
  ) => {
    if (!activeChapter) return;

    const updatedProfile = recordChapterCompletion(
      profile,
      activeChapter.id,
      score,
      total,
      wrongIds,
      solvedIds,
      firstAttemptMap
    );
    setProfile(updatedProfile);

    const prog = updatedProfile.chapterProgress[activeChapter.id];
    setLastQuizResult({
      score,
      total,
      accuracy: prog.accuracy,
      level: prog.levelDiagnosed,
      wrongCount: prog.wrongProblemIds.length,
    });

    setView('result');
  };

  // Start Adaptive follow-up
  const handleStartAdaptive = (level: DiagnosisLevel) => {
    setShowAdaptiveModal(level);
  };

  // Complete Adaptive follow-up
  const handleFinishAdaptive = () => {
    if (activeChapter) {
      const updated = recordAdaptiveCompletion(profile, activeChapter.id);
      setProfile(updated);
      setShowAdaptiveModal(null);
      setActiveChapter(null);
      setView('map');
      triggerEndingCheck(updated);
    } else {
      setShowAdaptiveModal(null);
      setView('map');
    }
  };

  // 단원 완료 후 엔딩 실행 조건 실시간 정밀 검사 (React 비동기 레이스 컨디션 100% 방지)
  const triggerEndingCheck = (targetProfile: UserProfile) => {
    // 디버그 진단 로깅 (요구사항 7)
    if (typeof window !== 'undefined') {
      const diag = getStudentSessionDiagnostics(targetProfile);
      console.log('🔍 [MSQ_DIAGNOSTICS] 엔딩 판정 실시간 진단:', diag);
    }

    const sessionIdKey = targetProfile.sessionId || targetProfile.explorerName || 'default';
    const sem2ViewedKey = 'msq_sem2_ending_viewed_' + sessionIdKey;
    const grandViewedKey = 'msq_grand_ending_viewed_' + sessionIdKey;
    const sem1ViewedKey = 'msq_sem1_ending_viewed_' + sessionIdKey;

    // 조건 1: 12개 전 단원 완료 (1학기 6개 + 2학기 6개)
    // 2학기 엔딩을 아직 안 보았으면 2학기 엔딩을 먼저 보여주고, 그랜드 엔딩으로 연계
    if (checkGrandEndingAll12(targetProfile)) {
      if (!sessionStorage.getItem(sem2ViewedKey)) {
        sessionStorage.setItem(sem2ViewedKey, 'true');
        setShowSemester2Ending(true);
        return;
      }
      if (!sessionStorage.getItem(grandViewedKey)) {
        sessionStorage.setItem(grandViewedKey, 'true');
        setShowGrandEnding(true);
        return;
      }
    }

    // 조건 2: 2학기 6개 단원 독립 완료 (1학기 완료 여부와 무관)
    if (checkSem2Complete(targetProfile)) {
      if (!sessionStorage.getItem(sem2ViewedKey)) {
        sessionStorage.setItem(sem2ViewedKey, 'true');
        setShowSemester2Ending(true);
        return;
      }
    }

    // 조건 3: 1학기 6개 단원 100% 완료
    if (checkSem1MasterAll100(targetProfile)) {
      if (!sessionStorage.getItem(sem1ViewedKey)) {
        sessionStorage.setItem(sem1ViewedKey, 'true');
        setShowSemesterEnding(true);
        return;
      }
    }
  };

  // Wrong question retry in result screen
  const handleReviewChapterWrong = () => {
    if (!activeChapter) return;
    const prog = profile.chapterProgress[activeChapter.id];
    if (prog && prog.wrongProblemIds.length > 0) {
      setShowWrongReview(prog.wrongProblemIds);
    }
  };

  // All wrong questions review from profile
  const handleReviewAllWrong = () => {
    const allWrong = Object.values(profile.chapterProgress).flatMap(p => p.wrongProblemIds || []);
    if (allWrong.length > 0) {
      setShowWrongReview(allWrong);
    }
  };

  // Single problem resolved from wrong review
  const handleProblemResolved = (problemId: string) => {
    // Find chapter for this problem
    let foundChapterId = activeChapter?.id;
    if (!foundChapterId) {
      for (const [chId, prog] of Object.entries(profile.chapterProgress)) {
        if (prog.wrongProblemIds.includes(problemId)) {
          foundChapterId = chId;
          break;
        }
      }
    }
    if (foundChapterId) {
      const updated = removeWrongProblem(profile, foundChapterId, problemId);
      setProfile(updated);
    }
  };

  // Reset all: 현재 세션 종료 및 시작 화면 복귀
  const handleResetData = () => {
    handleExitSession();
  };

  return (
    <div className="app-container">
      {/* View 1: Start Screen */}
      {view === 'start' && (
        <StartScreen profile={profile} onStart={handleStart} />
      )}

      {/* View 2: Map Screen */}
      {view === 'map' && (
        <MapScreen
          profile={profile}
          onSelectChapter={handleChapterClick}
          onSelectSemester={handleSelectSemester}
          onOpenProfile={() => setShowProfileModal(true)}
          onOpenTeacher={() => setShowTeacherModal(true)}
          onToggleSound={handleToggleSound}
          isSem1Master={checkSem1MasterAll100(profile)}
          onOpenSem1Ending={() => setShowSemesterEnding(true)}
          isSem2Master={checkSem2Complete(profile)}
          onOpenSem2Ending={() => setShowSemester2Ending(true)}
          isGrandMaster={checkGrandEndingAll12(profile)}
          onOpenGrandEnding={() => setShowGrandEnding(true)}
          onOpenCertificate={() => setShowCertificate(true)}
          onExitSession={handleExitSession}
        />
      )}

      {/* View 3: Quiz Screen */}
      {view === 'quiz' && activeChapter && (
        <QuizScreen
          chapter={activeChapter}
          problems={currentMissionProblems.length === 5 ? currentMissionProblems : getBasicProblems(activeChapter.id)}
          onCompleteQuiz={handleCompleteQuiz}
          onExitToMap={() => {
            setCurrentMissionProblems([]);
            setView('map');
          }}
          ttsEnabled={profile.ttsEnabled}
        />
      )}

      {/* View 4: Result Screen */}
      {view === 'result' && activeChapter && lastQuizResult && (
        <ResultScreen
          chapter={activeChapter}
          score={lastQuizResult.score}
          total={lastQuizResult.total}
          accuracy={lastQuizResult.accuracy}
          level={lastQuizResult.level}
          wrongCount={lastQuizResult.wrongCount}
          onStartAdaptive={handleStartAdaptive}
          onReviewWrong={handleReviewChapterWrong}
          onReplayChapter={handleReplayMission}
          onReturnToMap={() => {
            const currentProf = profile;
            setActiveChapter(null);
            setCurrentMissionProblems([]);
            setLastQuizResult(null);
            setView('map');
            triggerEndingCheck(currentProf);
          }}
        />
      )}

      {/* Modal: Story Briefing */}
      {showStoryModal && (
        <StoryModal
          chapter={showStoryModal}
          onStartQuiz={handleStartQuiz}
          onClose={() => setShowStoryModal(null)}
          ttsEnabled={profile.ttsEnabled}
        />
      )}

      {/* Modal: Adaptive Follow-up Mission */}
      {showAdaptiveModal && activeChapter && (
        <AdaptiveMissionModal
          chapter={activeChapter}
          level={showAdaptiveModal}
          onFinish={handleFinishAdaptive}
          onClose={() => setShowAdaptiveModal(null)}
          ttsEnabled={profile.ttsEnabled}
          excludeIds={currentMissionProblems.map(p => p.id)}
          wrongProblemIds={profile.chapterProgress[activeChapter.id]?.wrongProblemIds || []}
        />
      )}

      {/* Modal: Wrong Problems Review */}
      {showWrongReview && (
        <WrongReviewModal
          wrongProblemIds={showWrongReview}
          onProblemResolved={handleProblemResolved}
          onClose={() => setShowWrongReview(null)}
        />
      )}

      {/* Modal: My Profile & Constellation Altar */}
      {showProfileModal && (
        <ProfileModal
          profile={profile}
          onClose={() => setShowProfileModal(false)}
          onResetData={handleResetData}
          onOpenWrongAll={handleReviewAllWrong}
          isSem1Master={checkSem1MasterAll100(profile)}
          onOpenSem1Ending={() => {
            setShowProfileModal(false);
            setShowSemesterEnding(true);
          }}
          isSem2Master={checkSem2Complete(profile)}
          onOpenSem2Ending={() => {
            setShowProfileModal(false);
            setShowSemester2Ending(true);
          }}
          isGrandMaster={checkGrandEndingAll12(profile)}
          onOpenGrandEnding={() => {
            setShowProfileModal(false);
            setShowGrandEnding(true);
          }}
          onOpenCertificate={() => {
            setShowProfileModal(false);
            setShowCertificate(true);
          }}
        />
      )}

      {/* Modal: Teacher Dashboard */}
      {showTeacherModal && (
        <TeacherDashboard
          profile={profile}
          onProfileUpdate={updated => setProfile(updated)}
          onClose={() => setShowTeacherModal(false)}
          onExitSession={handleExitSession}
        />
      )}
      {/* Modal: 1학기 특별 대단원 엔딩 극장 */}
      {showSemesterEnding && (
        <SemesterEndingModal
          profile={profile}
          onClose={() => setShowSemesterEnding(false)}
          onGoToSemester2={() => {
            setShowSemesterEnding(false);
            handleSelectSemester(2);
            setView('map');
          }}
        />
      )}

      {/* Modal: 2학기 환상의 코스모스 정복 엔딩 극장 */}
      {showSemester2Ending && (
        <Semester2EndingModal
          profile={profile}
          isAll12Master={checkGrandEndingAll12(profile)}
          onClose={() => setShowSemester2Ending(false)}
          onGoToGrandEnding={() => {
            setShowSemester2Ending(false);
            setShowGrandEnding(true);
          }}
          onGoToSemester1={() => {
            setShowSemester2Ending(false);
            handleSelectSemester(1);
            setView('map');
          }}
          onExitSession={handleExitSession}
        />
      )}

      {/* Modal: 수학별 전체 복원 최종 그랜드 엔딩 극장 (열두 별의 기적) */}
      {showGrandEnding && (
        <GrandEndingModal
          profile={profile}
          onClose={() => setShowGrandEnding(false)}
          onOpenCertificate={() => {
            setShowGrandEnding(false);
            setShowCertificate(true);
          }}
          onExitSession={handleExitSession}
        />
      )}

      {/* Modal: 수학별 탐험 완료 공식 수료증 */}
      {showCertificate && (
        <CertificateModal
          profile={profile}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </div>
  );
};

export default App;

