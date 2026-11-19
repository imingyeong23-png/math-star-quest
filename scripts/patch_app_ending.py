path = 'c:/Users/iming/수학별 탐험대/src/App.tsx'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

# 1. Update imports
text = text.replace(
    "import { loadProfile, saveProfile, recordChapterCompletion, recordAdaptiveCompletion, removeWrongProblem, clearProfile } from './utils/storage';",
    "import { loadProfile, saveProfile, recordChapterCompletion, recordAdaptiveCompletion, removeWrongProblem, clearProfile, checkSem1MasterAll100, awardSem1MasterBadge } from './utils/storage';"
)

text = text.replace(
    "import { TeacherDashboard } from './components/TeacherDashboard';",
    "import { TeacherDashboard } from './components/TeacherDashboard';\nimport { SemesterEndingModal } from './components/SemesterEndingModal';"
)

# 2. Add showSemesterEnding state
modal_state_target = "const [showWrongReview, setShowWrongReview] = useState<string[] | null>(null);"
new_modal_state = modal_state_target + "\n  const [showSemesterEnding, setShowSemesterEnding] = useState(false);"
text = text.replace(modal_state_target, new_modal_state)

# 3. Add auto-badge award effect if all 100%
sound_sync_target = """  // Sync sounds.enabled with profile
  useEffect(() => {
    sounds.enabled = profile.soundEnabled;
  }, [profile.soundEnabled]);"""

ending_effect = sound_sync_target + """

  // 1학기 6개 단원 모두 100% 달성 시 '1학기 수학별 마스터' 배지 자동 수여
  useEffect(() => {
    if (checkSem1MasterAll100(profile)) {
      if (!profile.badges.includes('1학기 수학별 마스터')) {
        const updated = awardSem1MasterBadge(profile);
        setProfile(updated);
      }
    }
  }, [profile]);"""

text = text.replace(sound_sync_target, ending_effect)

# 4. Handle return from result to check for auto-launching ending
old_result_render = """      {/* View 4: Result Screen */}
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
          onReplayChapter={() => setView('quiz')}
          onReturnToMap={() => setView('map')}
        />
      )}"""

new_result_render = """      {/* View 4: Result Screen */}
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
          onReplayChapter={() => setView('quiz')}
          onReturnToMap={() => {
            setActiveChapter(null);
            setLastQuizResult(null);
            setView('map');
            // 1학기 6개 단원 100% 완료 시 자동으로 특별 엔딩 모달 실행
            if (checkSem1MasterAll100(profile)) {
              const viewedKey = 'msq_sem1_ending_viewed_' + (profile.explorerName || 'default');
              const alreadyViewed = localStorage.getItem(viewedKey);
              if (!alreadyViewed) {
                localStorage.setItem(viewedKey, 'true');
                setShowSemesterEnding(true);
              }
            }
          }}
        />
      )}"""

text = text.replace(old_result_render, new_result_render)

# 5. Pass isSem1Master and onOpenSem1Ending to MapScreen
old_map_screen = """      {/* View 2: Map Screen */}
      {view === 'map' && (
        <MapScreen
          profile={profile}
          onSelectChapter={handleChapterClick}
          onSelectSemester={handleSelectSemester}
          onOpenProfile={() => setShowProfileModal(true)}
          onOpenTeacher={() => setShowTeacherModal(true)}
          onToggleSound={handleToggleSound}
        />
      )}"""

new_map_screen = """      {/* View 2: Map Screen */}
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
        />
      )}"""

text = text.replace(old_map_screen, new_map_screen)

# 6. Pass isSem1Master and onOpenSem1Ending to ProfileModal
old_profile_modal = """      {/* Modal: My Profile & Constellation Altar */}
      {showProfileModal && (
        <ProfileModal
          profile={profile}
          onClose={() => setShowProfileModal(false)}
          onResetData={handleResetData}
          onOpenWrongAll={handleReviewAllWrong}
        />
      )}"""

new_profile_modal = """      {/* Modal: My Profile & Constellation Altar */}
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
        />
      )}"""

text = text.replace(old_profile_modal, new_profile_modal)

# 7. Add SemesterEndingModal before closing div
app_end_target = "    </div>\n  );\n};"
ending_modal_jsx = """      {/* Modal: 1학기 특별 대단원 엔딩 극장 */}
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
    </div>
  );
};"""

text = text.replace(app_end_target, ending_modal_jsx)

with open(path, 'w', encoding='utf-8') as f:
    f.write(text)

print('SUCCESS: App.tsx updated with SemesterEndingModal wiring!')

