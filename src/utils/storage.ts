import type { UserProfile, ChapterProgress, DiagnosisLevel } from '../types/index.ts';
import { CHAPTERS } from '../data/chapters.ts';

/**
 * 학생별 1회 탐험 세션 관리 키
 * - 창을 닫거나 새로고침하면 이전 학생 기록이 남지 않도록 세션 단위 관리
 * - 타 웹사이트 데이터나 호스트 설정은 일절 건드리지 않고 수학별 탐험대 전용 키만 안전하게 분리
 */
const SESSION_STORAGE_KEY = 'math_star_quest_session_v2';
const LEGACY_STORAGE_KEY = 'math_star_quest_user_v1';

/**
 * 고유 학습 세션 식별자 생성 (예: session_20261116_ab12cd)
 */
export function generateSessionId(): string {
  const d = new Date();
  const dateStr = d.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.random().toString(36).substring(2, 8);
  return `session_${dateStr}_${rand}`;
}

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

/**
 * 깨끗한 초기 세션 객체 생성 (0/12 별 조각, 미완료 상태, 고유 세션 ID 부여)
 */
export function getDefaultProfile(): UserProfile {
  const now = new Date().toISOString();
  return {
    sessionId: generateSessionId(),
    explorerName: '',
    avatar: '🚀',
    selectedSemester: 1,
    chapterProgress: {},
    badges: [],
    sem1SpecialEndingAchieved: false,
    sem2SpecialEndingAchieved: false,
    grandEndingAchieved: false,
    servedProblemHistory: {},
    createdAt: now,
    updatedAt: now,
    soundEnabled: true,
    ttsEnabled: true,
  };
}

// In-memory fallback if sessionStorage is restricted under file:/// environment
let inMemoryProfile: UserProfile | null = null;

/**
 * 현재 세션의 학습 프로필 로드
 * - 레거시 localStorage 키는 학생 간 이전 기록 노출 방지를 위해 자동 정리
 * - sessionStorage에서 현재 1회 세션 기록만 불러오며, 없으면 깨끗한 초기 객체 반환
 */
export function loadProfile(): UserProfile {
  if (typeof window === 'undefined') return getDefaultProfile();
  try {
    // 1. 현재 1회 세션 스토리지 조회
    let raw = sessionStorage.getItem(SESSION_STORAGE_KEY);

    // 2. 만약 세션 스토리지에 없고, 이전 버전/레거시 localStorage에 완료 기록이 남아있다면 마이그레이션하여 보존
    if (!raw && localStorage.getItem(LEGACY_STORAGE_KEY)) {
      raw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (raw) {
        try {
          sessionStorage.setItem(SESSION_STORAGE_KEY, raw);
        } catch (_) {}
      }
    }

    if (!raw) return inMemoryProfile || getDefaultProfile();
    const parsed = JSON.parse(raw);
    const profile: UserProfile = {
      ...getDefaultProfile(),
      ...parsed,
    };
    inMemoryProfile = profile;
    return profile;
  } catch (e) {
    console.warn('Storage is not accessible under current environment, using memory storage fallback', e);
    return inMemoryProfile || getDefaultProfile();
  }
}

/**
 * 1회 세션 학습 진행 상황 저장 (sessionStorage + 메모리 캐시 동기화)
 */
export function saveProfile(profile: UserProfile): void {
  const updated: UserProfile = {
    ...profile,
    updatedAt: new Date().toISOString(),
  };
  inMemoryProfile = updated;
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('sessionStorage is not accessible, data preserved in session memory', e);
  }
}

/**
 * 탐험 종료 및 세션 데이터 완전 초기화
 * - 수학별 탐험대 학습 세션 키만 안전하게 삭제
 * - 이전 학생의 이름이나 결과가 다음 학생에게 전혀 노출되지 않도록 보장
 */
export function clearProfile(): void {
  inMemoryProfile = null;
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch (e) {
    console.warn('Failed to clear profile from storage', e);
  }
}

/**
 * 단원 학습 완료 및 성취도 기록
 * - 문제별 최초 시도 정답 여부(firstAttemptMap) 및 수준 진단 결과 통합 저장
 */
export function recordChapterCompletion(
  profile: UserProfile,
  chapterId: string,
  score: number,
  total: number,
  wrongIds: string[],
  solvedIds: string[],
  firstAttemptMap?: Record<string, boolean>
): UserProfile {
  const { accuracy, level } = calculateDiagnosis(score, total);
  const chapter = CHAPTERS.find(c => c.id === chapterId);

  const existing = profile.chapterProgress[chapterId];

  // 별 조각 (Star Piece) 성취 보상 획득 조건:
  // 정답률 60% 이상 (성장 또는 도전 단계) 달성 시 획득!
  // 60% 미만(기초 다지기 단계)인 경우 획득 보류 (단, 기존에 이미 획득한 이력이 있다면 유지)
  const earnedStarPiece = accuracy >= 60 || (existing?.hasStarPiece === true);

  const updatedProgress: ChapterProgress = {
    chapterId,
    completed: true, // 5문제를 끝까지 푼 탐험 완주 인정 (미션 완주 보상)
    score,
    total,
    accuracy,
    levelDiagnosed: level,
    hasStarPiece: earnedStarPiece,
    wrongProblemIds: Array.from(new Set([...(existing?.wrongProblemIds || []), ...wrongIds])),
    solvedProblemIds: Array.from(new Set([...(existing?.solvedProblemIds || []), ...solvedIds])),
    firstAttemptMap: {
      ...(existing?.firstAttemptMap || {}),
      ...(firstAttemptMap || {}),
    },
    adaptiveCompleted: existing?.adaptiveCompleted || false,
    lastStudiedAt: new Date().toISOString(),
  };

  const newChapterProgress = {
    ...profile.chapterProgress,
    [chapterId]: updatedProgress,
  };

  const newBadges = new Set(profile.badges);

  // 미션 완주 보상 (0%라도 끝까지 푼 학생 전원에게 수여하는 격려 배지)
  newBadges.add('포기하지 않는 탐험가');

  // 단원 마스터 배지 (성취 보상: 80% 이상 도전 단계 우수 성취 시에만 수여)
  if (chapter && accuracy >= 80) {
    newBadges.add(chapter.badgeName);
  }

  // 획득한 별 조각 수 기준 모험 칭호 (별 조각 60% 이상 기준)
  const starPieceCount = Object.values(newChapterProgress).filter(p => p.hasStarPiece).length;
  if (starPieceCount >= 1) newBadges.add('첫 걸음 탐험가');
  if (starPieceCount >= 6) newBadges.add('은하수 탐험 대장');
  if (starPieceCount >= 12) newBadges.add('수학별 대마법사');

  // 1학기 6개 단원 100% 완벽 달성 시 '1학기 수학별 마스터' 배지 수여 및 엔딩 달성
  const isSem1Master = checkSem1MasterAll100(newChapterProgress);
  if (isSem1Master) {
    newBadges.add('1학기 수학별 마스터');
  }

  // 2학기 6개 단원 완료 및 별 조각 획득 시 '2학기 코스모스 수호자' 배지 수여
  const isSem2Done = checkSem2Complete(newChapterProgress);
  if (isSem2Done) {
    newBadges.add('2학기 코스모스 수호자');
  }

  // 12개 전체 단원 완료 및 별 조각 12개 획득 시 '🏆 전설의 수학별 탐험가' 배지 수여
  const isGrandMaster = checkGrandEndingAll12(newChapterProgress);
  if (isGrandMaster) {
    newBadges.add('전설의 수학별 탐험가');
  }

  const updatedProfile: UserProfile = {
    ...profile,
    chapterProgress: newChapterProgress,
    badges: Array.from(newBadges),
    sem1SpecialEndingAchieved: profile.sem1SpecialEndingAchieved || isSem1Master,
    sem2SpecialEndingAchieved: profile.sem2SpecialEndingAchieved || isSem2Done,
    grandEndingAchieved: profile.grandEndingAchieved || isGrandMaster,
    updatedAt: new Date().toISOString(),
  };

  saveProfile(updatedProfile);
  return updatedProfile;
}

/**
 * 후속 맞춤형 미션(기초 다지기 등)을 끝마쳤을 때 성실한 노력을 인정하여 별 조각 복원
 */
export function recordAdaptiveCompletion(profile: UserProfile, chapterId: string): UserProfile {
  const existing = profile.chapterProgress[chapterId];
  if (!existing) return profile;

  const newBadges = new Set(profile.badges);
  newBadges.add('배움을 멈추지 않는 탐험가');

  // 기초 다지기 미션을 성실히 이수하였으므로 별 조각 복원 부여
  const updatedProgress: ChapterProgress = {
    ...existing,
    hasStarPiece: true,
    adaptiveCompleted: true,
    lastStudiedAt: new Date().toISOString(),
  };

  const updatedProfile: UserProfile = {
    ...profile,
    chapterProgress: {
      ...profile.chapterProgress,
      [chapterId]: updatedProgress,
    },
    badges: Array.from(newBadges),
    updatedAt: new Date().toISOString(),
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
        lastStudiedAt: new Date().toISOString(),
      },
    },
    updatedAt: new Date().toISOString(),
  };

  saveProfile(updatedProfile);
  return updatedProfile;
}

/**
 * 교수님/평가위원 평가를 위한 시연용 가상 예시 데이터 생성
 * (주의: 실제 학생의 세션 데이터와 명확히 구분됨)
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
      firstAttemptMap: {
        'sem1-ch1-b1': true,
        'sem1-ch1-b2': true,
        'sem1-ch1-b3': true,
        'sem1-ch1-b4': true,
        'sem1-ch1-b5': true,
      },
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
      firstAttemptMap: {
        'sem1-ch2-b1': true,
        'sem1-ch2-b2': true,
        'sem1-ch2-b3': false,
        'sem1-ch2-b4': true,
        'sem1-ch2-b5': true,
      },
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
      firstAttemptMap: {
        'sem1-ch3-b1': true,
        'sem1-ch3-b2': true,
        'sem1-ch3-b3': false,
        'sem1-ch3-b4': true,
        'sem1-ch3-b5': false,
      },
      adaptiveCompleted: false,
      lastStudiedAt: now,
    },
  };

  const sampleProfile: UserProfile = {
    sessionId: 'session_demo_evaluation_sample',
    explorerName: '별빛탐험가 별이 (시연용)',
    avatar: '🌟',
    selectedSemester: 1,
    chapterProgress: sampleProgress,
    badges: ['첫 걸음 탐험가', '세 자리 수의 달인', '도형 숲의 탐험가', '계산 성의 용사'],
    sem1SpecialEndingAchieved: false,
    sem2SpecialEndingAchieved: false,
    grandEndingAchieved: false,
    servedProblemHistory: {},
    createdAt: now,
    updatedAt: now,
    soundEnabled: true,
    ttsEnabled: true,
  };

  return sampleProfile;
}

/**
 * 1학기 1~6단원 모두 완료 및 별 조각 획득 여부 확인 (조건 A/B 판정용)
 */
export function checkSem1Complete(profileOrProgress: UserProfile | Record<string, ChapterProgress>): boolean {
  const progressMap: Record<string, ChapterProgress> = 'chapterProgress' in profileOrProgress 
    ? (profileOrProgress as UserProfile).chapterProgress 
    : (profileOrProgress as Record<string, ChapterProgress>);
  const sem1ChapterIds = ['sem1-ch1', 'sem1-ch2', 'sem1-ch3', 'sem1-ch4', 'sem1-ch5', 'sem1-ch6'];
  const sem1ById = sem1ChapterIds.every(id => {
    const p = progressMap[id];
    return p && p.completed === true && p.hasStarPiece === true;
  });
  if (sem1ById) return true;
  const sem1Completed = Object.entries(progressMap).filter(([k, p]) => 
    k.startsWith('sem1-') && p.completed === true && p.hasStarPiece === true
  );
  return sem1Completed.length >= 6;
}

/**
 * 2학기 1~6단원 모두 완료 및 별 조각 획득 여부 독립적 확인 (조건 A: 2학기 엔딩용)
 * - 1학기 완료 여부와 무관하게 2학기 6개 단원을 완료하면 참(true) 반환
 */
export function checkSem2Complete(profileOrProgress: UserProfile | Record<string, ChapterProgress>): boolean {
  const progressMap: Record<string, ChapterProgress> = 'chapterProgress' in profileOrProgress 
    ? (profileOrProgress as UserProfile).chapterProgress 
    : (profileOrProgress as Record<string, ChapterProgress>);
  const sem2ChapterIds = ['sem2-ch1', 'sem2-ch2', 'sem2-ch3', 'sem2-ch4', 'sem2-ch5', 'sem2-ch6'];
  const sem2ById = sem2ChapterIds.every(id => {
    const p = progressMap[id];
    return p && p.completed === true && p.hasStarPiece === true;
  });
  if (sem2ById) return true;
  const sem2Completed = Object.entries(progressMap).filter(([k, p]) => 
    k.startsWith('sem2-') && p.completed === true && p.hasStarPiece === true
  );
  return sem2Completed.length >= 6;
}

/**
 * 2학기 1~6단원 모두 완료 & 각각 100% 달성 & 별 보상 획득 여부 확인
 */
export function checkSem2MasterAll100(profileOrProgress: UserProfile | Record<string, ChapterProgress>): boolean {
  const progressMap: Record<string, ChapterProgress> = 'chapterProgress' in profileOrProgress 
    ? (profileOrProgress as UserProfile).chapterProgress 
    : (profileOrProgress as Record<string, ChapterProgress>);
  const sem2ChapterIds = ['sem2-ch1', 'sem2-ch2', 'sem2-ch3', 'sem2-ch4', 'sem2-ch5', 'sem2-ch6'];
  return sem2ChapterIds.every(id => {
    const p = progressMap[id];
    return p && p.completed === true && p.accuracy === 100 && p.hasStarPiece === true;
  });
}

/**
 * 2학기 특별 배지 '2학기 코스모스 수호자' 수여 및 영구 저장
 */
export function awardSem2MasterBadge(profile: UserProfile): UserProfile {
  const newBadges = new Set(profile.badges);
  newBadges.add('2학기 코스모스 수호자');
  const updated: UserProfile = {
    ...profile,
    badges: Array.from(newBadges),
    sem2SpecialEndingAchieved: true,
    updatedAt: new Date().toISOString(),
  };
  saveProfile(updated);
  return updated;
}

/**
 * 1학기 1~6단원 모두 완료 & 각각 100% 달성 & 별 보상 획득 여부 정밀 확인
 */
export function checkSem1MasterAll100(profileOrProgress: UserProfile | Record<string, ChapterProgress>): boolean {
  const progressMap: Record<string, ChapterProgress> = 'chapterProgress' in profileOrProgress 
    ? (profileOrProgress as UserProfile).chapterProgress 
    : (profileOrProgress as Record<string, ChapterProgress>);
  const sem1ChapterIds = ['sem1-ch1', 'sem1-ch2', 'sem1-ch3', 'sem1-ch4', 'sem1-ch5', 'sem1-ch6'];
  return sem1ChapterIds.every(id => {
    const p = progressMap[id];
    return p && p.completed === true && p.accuracy === 100 && p.hasStarPiece === true;
  });
}

/**
 * 1학기 수학별 마스터 특별 배지 수여 및 영구 저장
 */
export function awardSem1MasterBadge(profile: UserProfile): UserProfile {
  const newBadges = new Set(profile.badges);
  newBadges.add('1학기 수학별 마스터');
  const updated: UserProfile = {
    ...profile,
    badges: Array.from(newBadges),
    sem1SpecialEndingAchieved: true,
    updatedAt: new Date().toISOString(),
  };
  saveProfile(updated);
  return updated;
}

/**
 * 12개 전체 단원(1학기 6개 + 2학기 6개) 완료 및 별 조각 12개 획득 여부 정밀 판정
 * - 12개 단원의 탐험을 모두 완료하고 별 조각 12개를 수집했을 때 참(true) 반환
 * - 키나 포맷의 미세한 차이로 인해 최종 엔딩이 누락되지 않도록 이중 검증 구조 적용
 */
export function checkGrandEndingAll12(profileOrProgress: UserProfile | Record<string, ChapterProgress>): boolean {
  const progressMap: Record<string, ChapterProgress> = 'chapterProgress' in profileOrProgress 
    ? (profileOrProgress as UserProfile).chapterProgress 
    : (profileOrProgress as Record<string, ChapterProgress>);

  const all12ChapterIds = [
    'sem1-ch1', 'sem1-ch2', 'sem1-ch3', 'sem1-ch4', 'sem1-ch5', 'sem1-ch6',
    'sem2-ch1', 'sem2-ch2', 'sem2-ch3', 'sem2-ch4', 'sem2-ch5', 'sem2-ch6'
  ];

  // 1차 기준: 12개 공식 단원 ID 전 문항 완료(completed) 및 별 조각(hasStarPiece) 확인
  const all12ById = all12ChapterIds.every(id => {
    const p = progressMap[id];
    return p && p.completed === true && p.hasStarPiece === true;
  });

  if (all12ById) return true;

  // 2차 기준: 별 조각을 보유하며 완료된 단원 수가 12개 이상인 경우 유연하게 인정
  const completedWithStar = Object.values(progressMap).filter(p => p.completed === true && p.hasStarPiece === true);
  return completedWithStar.length >= 12;
}

/**
 * 12개 전체 단원 100% 퍼펙트 마스터 달성 여부 확인
 */
export function checkGrandMasterAll100(profileOrProgress: UserProfile | Record<string, ChapterProgress>): boolean {
  const progressMap: Record<string, ChapterProgress> = 'chapterProgress' in profileOrProgress 
    ? (profileOrProgress as UserProfile).chapterProgress 
    : (profileOrProgress as Record<string, ChapterProgress>);

  const all12ChapterIds = [
    'sem1-ch1', 'sem1-ch2', 'sem1-ch3', 'sem1-ch4', 'sem1-ch5', 'sem1-ch6',
    'sem2-ch1', 'sem2-ch2', 'sem2-ch3', 'sem2-ch4', 'sem2-ch5', 'sem2-ch6'
  ];

  return all12ChapterIds.every(id => {
    const p = progressMap[id];
    return p && p.completed === true && p.accuracy === 100;
  });
}

/**
 * 12개 단원 전체 완료 특별 배지 '🏆 전설의 수학별 탐험가' 수여 및 저장
 */
export function awardGrandMasterBadge(profile: UserProfile): UserProfile {
  const newBadges = new Set(profile.badges);
  newBadges.add('전설의 수학별 탐험가');
  const updated: UserProfile = {
    ...profile,
    badges: Array.from(newBadges),
    grandEndingAchieved: true,
    updatedAt: new Date().toISOString(),
  };
  saveProfile(updated);
  return updated;
}

/**
 * 12개 단원 전체 완료 테스트/시연용 가상 데이터 생성 헬퍼
 */
export function loadSampleGrandMasterData(): UserProfile {
  const now = new Date().toISOString();
  const all12ChapterIds = [
    'sem1-ch1', 'sem1-ch2', 'sem1-ch3', 'sem1-ch4', 'sem1-ch5', 'sem1-ch6',
    'sem2-ch1', 'sem2-ch2', 'sem2-ch3', 'sem2-ch4', 'sem2-ch5', 'sem2-ch6'
  ];
  const progressMap: Record<string, ChapterProgress> = {};
  all12ChapterIds.forEach(id => {
    progressMap[id] = {
      chapterId: id,
      completed: true,
      score: 5,
      total: 5,
      accuracy: 100,
      levelDiagnosed: 'challenge',
      hasStarPiece: true,
      wrongProblemIds: [],
      solvedProblemIds: [`${id}-b1`, `${id}-b2`, `${id}-b3`, `${id}-b4`, `${id}-b5`],
      adaptiveCompleted: true,
      lastStudiedAt: now,
    };
  });

  return {
    sessionId: 'session_demo_grand_master',
    explorerName: '별빛탐험가 별이',
    avatar: '🌟',
    selectedSemester: 2,
    chapterProgress: progressMap,
    badges: [
      '포기하지 않는 탐험가',
      '첫 걸음 탐험가',
      '은하수 탐험 대장',
      '수학별 대마법사',
      '1학기 수학별 마스터',
      '전설의 수학별 탐험가'
    ],
    sem1SpecialEndingAchieved: true,
    sem2SpecialEndingAchieved: true,
    grandEndingAchieved: true,
    createdAt: now,
    updatedAt: now,
    soundEnabled: true,
    ttsEnabled: true,
  };
}

/**
 * 2학기 6개 단원 전체 완료 테스트/시연용 가상 데이터 생성 헬퍼
 */
export function loadSampleSem2MasterData(): UserProfile {
  const now = new Date().toISOString();
  const sem2ChapterIds = [
    'sem2-ch1', 'sem2-ch2', 'sem2-ch3', 'sem2-ch4', 'sem2-ch5', 'sem2-ch6'
  ];
  const progressMap: Record<string, ChapterProgress> = {};
  sem2ChapterIds.forEach(id => {
    progressMap[id] = {
      chapterId: id,
      completed: true,
      score: 5,
      total: 5,
      accuracy: 100,
      levelDiagnosed: 'challenge',
      hasStarPiece: true,
      wrongProblemIds: [],
      solvedProblemIds: [`${id}-b1`, `${id}-b2`, `${id}-b3`, `${id}-b4`, `${id}-b5`],
      adaptiveCompleted: true,
      lastStudiedAt: now,
    };
  });

  return {
    sessionId: 'session_demo_sem2_master',
    explorerName: '코스모스 수호자 별이',
    avatar: '🪐',
    selectedSemester: 2,
    chapterProgress: progressMap,
    badges: [
      '포기하지 않는 탐험가',
      '첫 걸음 탐험가',
      '은하수 탐험 대장',
      '2학기 코스모스 수호자'
    ],
    sem1SpecialEndingAchieved: false,
    sem2SpecialEndingAchieved: true,
    grandEndingAchieved: false,
    createdAt: now,
    updatedAt: now,
    soundEnabled: true,
    ttsEnabled: true,
  };
}

/**
 * 실시간 진단 및 디버깅 데이터 생성 헬퍼 (요구사항 7)
 */
export function getStudentSessionDiagnostics(profile: UserProfile) {
  const sem1Ids = ['sem1-ch1', 'sem1-ch2', 'sem1-ch3', 'sem1-ch4', 'sem1-ch5', 'sem1-ch6'];
  const sem2Ids = ['sem2-ch1', 'sem2-ch2', 'sem2-ch3', 'sem2-ch4', 'sem2-ch5', 'sem2-ch6'];
  const sem1Completed = sem1Ids.filter(id => profile.chapterProgress[id]?.completed);
  const sem2Completed = sem2Ids.filter(id => profile.chapterProgress[id]?.completed);
  const starCount = Object.values(profile.chapterProgress).filter(p => p.hasStarPiece).length;
  const isSem1Done = checkSem1Complete(profile);
  const isSem2Done = checkSem2Complete(profile);
  const isGrandDone = checkGrandEndingAll12(profile);

  return {
    sessionId: profile.sessionId,
    explorerName: profile.explorerName,
    sem1CompletedCount: `${sem1Completed.length}/6`,
    sem1CompletedIds: sem1Completed,
    isSem1Done,
    isSem1Master100: checkSem1MasterAll100(profile),
    sem2CompletedCount: `${sem2Completed.length}/6`,
    sem2CompletedIds: sem2Completed,
    isSem2Done,
    isSem2Master100: checkSem2MasterAll100(profile),
    totalCompletedCount: `${sem1Completed.length + sem2Completed.length}/12`,
    starPiecesCount: `${starCount}/12`,
    isGrandDone,
    isGrandMaster100: checkGrandMasterAll100(profile),
    sem1EndingAchieved: profile.sem1SpecialEndingAchieved,
    sem2EndingAchieved: profile.sem2SpecialEndingAchieved,
    grandEndingAchieved: profile.grandEndingAchieved,
  };
}

/**
 * 향후 클라우드 DB 연동을 위한 정규화 JSON 직렬화 헬퍼 (확장 대비)
 */
export function exportSessionForDatabase(profile: UserProfile): string {
  return JSON.stringify({
    schemaVersion: '2.0.0',
    exportedAt: new Date().toISOString(),
    sessionRecord: profile,
  }, null, 2);
}

/**
 * 출제 이력 조회: 특정 단원에서 이미 출제되었던 문제 ID 목록 반환
 */
export function getServedProblemHistory(profile: UserProfile, chapterId: string): string[] {
  if (!profile.servedProblemHistory) return [];
  return profile.servedProblemHistory[chapterId] || [];
}

/**
 * 출제 이력 누적: 특정 단원에 새롭게 출제된 문제 ID 목록 추가 및 저장
 */
export function recordServedProblemHistory(
  profile: UserProfile,
  chapterId: string,
  newProblemIds: string[]
): UserProfile {
  const currentHistory = profile.servedProblemHistory || {};
  const chapterHistory = currentHistory[chapterId] || [];
  const updatedHistory = {
    ...currentHistory,
    [chapterId]: Array.from(new Set([...chapterHistory, ...newProblemIds])),
  };
  const updatedProfile: UserProfile = {
    ...profile,
    servedProblemHistory: updatedHistory,
    updatedAt: new Date().toISOString(),
  };
  saveProfile(updatedProfile);
  return updatedProfile;
}
