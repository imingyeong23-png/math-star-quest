import { UserProfile, ChapterProgress, DiagnosisLevel } from '../types';
import { CHAPTERS } from '../data/chapters';

const STORAGE_KEY = 'math_star_quest_user_v1';

export function calculateDiagnosis(score: number, total: number): { accuracy: number; level: DiagnosisLevel } {
  if (total <= 0) return { accuracy: 0, level: 'foundation' };
  const accuracy = Math.round((score / total) * 100);
  let level: DiagnosisLevel = 'foundation';
  if (accuracy >= 80) {
    level = 'challenge';
  } else if (accuracy >= 60) {
    level = 'growth';
  } else {
    level = 'foundation';
  }
  return { accuracy, level };
}

export function getDefaultProfile(): UserProfile {
  return {
    explorerName: '',
    avatar: '🚀',
    selectedSemester: 1,
    chapterProgress: {},
    badges: [],
    soundEnabled: true,
    ttsEnabled: true,
  };
}

export function loadProfile(): UserProfile {
  if (typeof window === 'undefined') return getDefaultProfile();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProfile();
    const parsed = JSON.parse(raw);
    return {
      ...getDefaultProfile(),
      ...parsed,
    };
  } catch (e) {
    console.error('Failed to load profile from localStorage', e);
    return getDefaultProfile();
  }
}

export function saveProfile(profile: UserProfile): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save profile to localStorage', e);
  }
}

export function clearProfile(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to clear profile from localStorage', e);
  }
}

/**
 * Convenience helper to save chapter completion
 */
export function recordChapterCompletion(
  profile: UserProfile,
  chapterId: string,
  score: number,
  total: number,
  wrongIds: string[],
  solvedIds: string[]
): UserProfile {
  const { accuracy, level } = calculateDiagnosis(score, total);
  const chapter = CHAPTERS.find(c => c.id === chapterId);

  const existing = profile.chapterProgress[chapterId];
  const updatedProgress: ChapterProgress = {
    chapterId,
    completed: true,
    score,
    total,
    accuracy,
    levelDiagnosed: level,
    hasStarPiece: true, // Star piece is earned upon completing the mission
    wrongProblemIds: Array.from(new Set([...(existing?.wrongProblemIds || []), ...wrongIds])),
    solvedProblemIds: Array.from(new Set([...(existing?.solvedProblemIds || []), ...solvedIds])),
    adaptiveCompleted: existing?.adaptiveCompleted || false,
    lastStudiedAt: new Date().toISOString(),
  };

  const newChapterProgress = {
    ...profile.chapterProgress,
    [chapterId]: updatedProgress,
  };

  const newBadges = new Set(profile.badges);
  if (chapter) {
    newBadges.add(chapter.badgeName);
  }

  // Count total completed chapters
  const completedCount = Object.values(newChapterProgress).filter(p => p.completed).length;
  if (completedCount >= 1) newBadges.add('첫 걸음 탐험가');
  if (completedCount >= 6) newBadges.add('은하수 탐험 대장');
  if (completedCount >= 12) newBadges.add('수학별 대마법사');

  const updatedProfile: UserProfile = {
    ...profile,
    chapterProgress: newChapterProgress,
    badges: Array.from(newBadges),
  };

  saveProfile(updatedProfile);
  return updatedProfile;
}

/**
 * Mark adaptive follow-up mission as completed
 */
export function recordAdaptiveCompletion(profile: UserProfile, chapterId: string): UserProfile {
  const existing = profile.chapterProgress[chapterId];
  if (!existing) return profile;

  const updatedProfile: UserProfile = {
    ...profile,
    chapterProgress: {
      ...profile.chapterProgress,
      [chapterId]: {
        ...existing,
        adaptiveCompleted: true,
      },
    },
  };

  saveProfile(updatedProfile);
  return updatedProfile;
}

/**
 * Remove a resolved problem from wrong problem list
 */
export function removeWrongProblem(profile: UserProfile, chapterId: string, problemId: string): UserProfile {
  const existing = profile.chapterProgress[chapterId];
  if (!existing) return profile;

  const updatedWrong = existing.wrongProblemIds.filter(id => id !== problemId);
  const updatedProfile: UserProfile = {
    ...profile,
    chapterProgress: {
      ...profile.chapterProgress,
      [chapterId]: {
        ...existing,
        wrongProblemIds: updatedWrong,
      },
    },
  };

  saveProfile(updatedProfile);
  return updatedProfile;
}

/**
 * Preload demo data for teacher/professor evaluation
 */
export function loadSampleEvaluationData(): UserProfile {
  const now = new Date().toISOString();
  const sampleProgress: Record<string, ChapterProgress> = {
    'sem1-ch1': {
      chapterId: 'sem1-ch1',
      completed: true,
      score: 5,
      total: 5,
      accuracy: 100,
      levelDiagnosed: 'challenge',
      hasStarPiece: true,
      wrongProblemIds: [],
      solvedProblemIds: ['sem1-ch1-b1', 'sem1-ch1-b2', 'sem1-ch1-b3', 'sem1-ch1-b4', 'sem1-ch1-b5'],
      adaptiveCompleted: true,
      lastStudiedAt: now,
    },
    'sem1-ch2': {
      chapterId: 'sem1-ch2',
      completed: true,
      score: 4,
      total: 5,
      accuracy: 80,
      levelDiagnosed: 'challenge',
      hasStarPiece: true,
      wrongProblemIds: ['sem1-ch2-b3'],
      solvedProblemIds: ['sem1-ch2-b1', 'sem1-ch2-b2', 'sem1-ch2-b4', 'sem1-ch2-b5'],
      adaptiveCompleted: true,
      lastStudiedAt: now,
    },
    'sem1-ch3': {
      chapterId: 'sem1-ch3',
      completed: true,
      score: 3,
      total: 5,
      accuracy: 60,
      levelDiagnosed: 'growth',
      hasStarPiece: true,
      wrongProblemIds: ['sem1-ch3-b3', 'sem1-ch3-b5'],
      solvedProblemIds: ['sem1-ch3-b1', 'sem1-ch3-b2', 'sem1-ch3-b4'],
      adaptiveCompleted: false,
      lastStudiedAt: now,
    },
  };

  const sampleProfile: UserProfile = {
    explorerName: '별빛탐험가 민경',
    avatar: '🌟',
    selectedSemester: 2,
    chapterProgress: sampleProgress,
    badges: ['첫 걸음 탐험가', '세 자리 수의 달인', '도형 숲의 탐험가', '계산 성의 용사'],
    soundEnabled: true,
    ttsEnabled: true,
  };

  saveProfile(sampleProfile);
  return sampleProfile;
}
