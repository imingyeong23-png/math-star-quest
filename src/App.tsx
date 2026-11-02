import React, { useState, useEffect } from 'react';
import { UserProfile, Chapter, Semester, DiagnosisLevel } from './types';
import { loadProfile, saveProfile, recordChapterCompletion, recordAdaptiveCompletion, removeWrongProblem, clearProfile } from './utils/storage';
import { getBasicProblems } from './data/problems';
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

type ViewMode = 'start' | 'map' | 'quiz' | 'result';

export const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(loadProfile);
  const [view, setView] = useState<ViewMode>(() => {
    return profile.explorerName ? 'map' : 'start';
  });

  // Selected Chapter for story/quiz/result
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);

  // Modals
  const [showStoryModal, setShowStoryModal] = useState<Chapter | null>(null);
  const [showAdaptiveModal, setShowAdaptiveModal] = useState<DiagnosisLevel | null>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showTeacherModal, setShowTeacherModal] = useState(false);
  const [showWrongReview, setShowWrongReview] = useState<string[] | null>(null);

  // Result state
  const [lastQuizResult, setLastQuizResult] = useState<{
    score: number;
    total: number;
    accuracy: number;
    level: DiagnosisLevel;
    wrongCount: number;
  } | null>(null);

  // Sync sounds.enabled with profile
  useEffect(() => {
    sounds.enabled = profile.soundEnabled;
  }, [profile.soundEnabled]);

  // Handle Start
  const handleStart = (name: string, avatar: string) => {
    const updated: UserProfile = {
      ...profile,
      explorerName: name,
      avatar: avatar,
    };
    setProfile(updated);
    saveProfile(updated);
    setView('map');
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
    setShowStoryModal(null);
    setView('quiz');
  };

  // Complete Quiz
  const handleCompleteQuiz = (score: number, total: number, wrongIds: string[], solvedIds: string[]) => {
    if (!activeChapter) return;

    const updatedProfile = recordChapterCompletion(
      profile,
      activeChapter.id,
      score,
      total,
      wrongIds,
      solvedIds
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
    }
    setShowAdaptiveModal(null);
    setView('map');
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

  // Reset all
  const handleResetData = () => {
    clearProfile();
    window.location.reload();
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
        />
      )}

      {/* View 3: Quiz Screen */}
      {view === 'quiz' && activeChapter && (
        <QuizScreen
          chapter={activeChapter}
          problems={getBasicProblems(activeChapter.id)}
          onCompleteQuiz={handleCompleteQuiz}
          onExitToMap={() => setView('map')}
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
          onReturnToMap={() => setView('map')}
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
        />
      )}

      {/* Modal: Teacher Dashboard */}
      {showTeacherModal && (
        <TeacherDashboard
          profile={profile}
          onProfileUpdate={updated => setProfile(updated)}
          onClose={() => setShowTeacherModal(false)}
        />
      )}
    </div>
  );
};

export default App;

