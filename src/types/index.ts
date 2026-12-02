export type Semester = 1 | 2;

export type DiagnosisLevel = 'foundation' | 'growth' | 'challenge';

export interface VisualData {
  type: 'clock' | 'blocks' | 'shapes' | 'ruler' | 'table' | 'pattern' | 'graph' | 'coins' | 'custom_svg' | 'table_and_graph' | 'number_cards';
  // Clock data
  hour?: number;
  minute?: number;
  // Blocks data (hundreds, tens, ones)
  hundreds?: number;
  tens?: number;
  ones?: number;
  // Shapes data
  shapeType?: 'triangle' | 'quad' | 'circle' | 'pentagon' | 'hexagon' | 'tangram' | 'grid_2x2';
  count?: number;
  // Ruler data
  lengthCm?: number;
  startCm?: number;
  endCm?: number;
  objectName?: string;
  showObjectLength?: boolean;
  // Pattern items
  items?: string[];
  // Number cards data
  cards?: (string | number)[];
  // Table / Graph data
  tableHeaders?: string[];
  tableRows?: (string | number)[][];
  graphLabels?: string[];
  graphCounts?: number[];
  graphMax?: number;
  graphUnit?: string;
  graphCategory?: string;
  // Coins
  coins100?: number;
  coins10?: number;
  coins1?: number;
  // Description / label
  caption?: string;
}

export type ProblemLevel = 'foundation' | 'basic' | 'challenge'; // 기초(foundation), 기본(basic), 도전(challenge)
export type ProblemType = 'choice' | 'number'; // 객관식(choice), 주관식 단답형(number)

export interface Problem {
  id: string;
  chapterId: string;
  semester?: Semester; // 학기 (1 | 2)
  concept?: string; // 학습 요소 / 세부 개념 (예: "자릿값과 자릿수", "뛰어세기")
  level: ProblemLevel; // 난이도
  type: ProblemType; // 문제 유형
  question: string;
  storyContext?: string; // Story-connected cue
  visual?: VisualData;
  options?: string[]; // 4 choices if choice type
  answer: string; // Correct answer string (e.g. "2" or "4")
  displayAnswer?: string; // Human-friendly display (e.g. "4시 0분")
  unit?: string; // e.g. "개", "cm", "시", "원"
  hint: string; // Friendly 2nd grade hint
  explanation: string; // Clear, easy explanation
  similarProblem?: Problem; // Optional similar problem for wrong answer retry
  source?: string; // 출처 / 참고 자료 구분 ("2022 개정 교과서 기본", "2022 개정 단원평가 변형" 등)
}

/**
 * 2022 개정 교육과정 초등 2학년 문제은행(Question Bank) 정규 스키마
 */
export interface BankProblem extends Problem {
  semester: Semester;
  concept: string;
  source: string;
}

export interface Chapter {
  id: string; // e.g. "sem1-ch1", "sem2-ch4"
  semester: Semester;
  unitNumber: number; // 1 to 6
  unitTitle: string; // Official 2022 curriculum unit name
  areaName: string; // Fairytale adventure area name
  icon: string; // Emoji / SVG symbol
  color: string; // Theme accent color
  badgeName: string; // Earned badge title
  storySummary: string; // 2-4 sentences story introduction
  missionGoal: string; // Short mission goal
  conceptSummary: string; // Short educational concept for foundation review
  storyEnding: string; // 2-3 sentences story resolution when chapter is cleared
  characterQuote: string; // Friendly character dialogue in result screen
  sceneVisual: string; // Scene illustration icon/visual
}

export interface ChapterProgress {
  chapterId: string;
  completed: boolean;
  score: number; // Number of correct answers in basic set
  total: number; // Total basic questions (usually 5)
  accuracy: number; // Accuracy percentage (0~100)
  levelDiagnosed: DiagnosisLevel;
  hasStarPiece: boolean;
  wrongProblemIds: string[];
  solvedProblemIds: string[];
  firstAttemptMap?: Record<string, boolean>; // 문제별 최초 시도 정답 여부 (true: 첫 시도 정답, false: 오답 후 재시도)
  adaptiveCompleted: boolean;
  lastStudiedAt: string;
}

/**
 * 학생별 1회 탐험 세션 학습 기록 (단일 세션 데이터 구조)
 * 향후 클라우드 데이터베이스(Firebase, Supabase 등) 연동을 고려한 정규화 구조
 */
export interface StudentSessionRecord {
  sessionId: string; // 고유 세션 식별자 (예: session_20261116_ab12cd)
  explorerName: string; // 탐험가 별명 (개인정보 보호를 위해 실명 불필요)
  avatar: string; // 선택한 탐험가 아바타 (이모지)
  selectedSemester: Semester; // 현재 탐험 중인 학기 (1 | 2)
  chapterProgress: Record<string, ChapterProgress>; // 단원별 학습 진도 및 성취도 기록
  badges: string[]; // 획득한 탐험 배지 목록
  sem1SpecialEndingAchieved: boolean; // 1학기 특별 대단원 엔딩 달성 여부
  sem2SpecialEndingAchieved: boolean; // 2학기 특별 대단원 엔딩 달성 여부
  grandEndingAchieved: boolean; // 12개 전체 단원 완료 그랜드 엔딩 달성 여부
  servedProblemHistory?: Record<string, string[]>; // 단원별 이번 세션 출제 이력 (반복 학습 시 문제 중복 방지용)
  createdAt: string; // 세션 시작 일시 (ISO String)
  updatedAt: string; // 세션 최종 갱신 일시 (ISO String)
  soundEnabled: boolean;
  ttsEnabled: boolean;
}

// 기존 컴포넌트와의 하위 호환성을 위한 Type Alias
export type UserProfile = StudentSessionRecord;

/* ========================================================================== */
/* 향후 학급 확장 아키텍처 스키마 (Future Classroom Expansion Schemas)         */
/* ========================================================================== */

/**
 * 1. 학생별 고유 계정 및 식별 정보 (향후 확장용)
 */
export interface StudentAccount {
  studentId: string; // 고유 학생 식별 번호 (예: STU-2026-0201-15)
  classCode: string; // 소속 학급 코드 (예: STAR-2026-2-1)
  studentNumber: number; // 출석번호 (1~30)
  nickname: string; // 탐험가 별명
  avatar: string; // 아바타
  registeredAt: string; // 등록 일시
}

/**
 * 2. 원격 데이터베이스 보관용 세션 아카이브 (향후 확장용)
 */
export interface CloudSessionArchive {
  archiveId: string;
  studentId: string;
  classCode: string;
  sessionRecord: StudentSessionRecord;
  archivedAt: string;
  syncedWithLMS: boolean;
}

/**
 * 3. 교사용 학급 전체 학습 현황 집계 데이터 (향후 확장용)
 */
export interface ClassroomAnalyticsSummary {
  classCode: string;
  grade: number; // 2학년
  classNumber: number; // 1반
  totalStudents: number;
  activeStudentsToday: number;
  unitAverageAccuracy: Record<string, number>; // 단원별 학급 평균 정답률
  starPiecesCollectedTotal: number;
  commonMisconceptions: Array<{
    chapterId: string;
    problemId: string;
    errorRate: number;
    conceptTopic: string;
    suggestedRemediation: string;
  }>;
}

/**
 * 4. 학생별 단원 성취도 종단적 변화 기록 (향후 확장용)
 */
export interface LongitudinalProgressRecord {
  studentId: string;
  records: Array<{
    date: string;
    chapterId: string;
    initialScore: number;
    finalScore: number;
    growthPercentage: number;
    masteryAchieved: boolean;
  }>;
}
