export type Semester = 1 | 2;

export type DiagnosisLevel = 'foundation' | 'growth' | 'challenge';

export interface VisualData {
  type: 'clock' | 'blocks' | 'shapes' | 'ruler' | 'table' | 'pattern' | 'graph' | 'coins' | 'custom_svg' | 'table_and_graph';
  // Clock data
  hour?: number;
  minute?: number;
  // Blocks data (hundreds, tens, ones)
  hundreds?: number;
  tens?: number;
  ones?: number;
  // Shapes data
  shapeType?: 'triangle' | 'quad' | 'circle' | 'pentagon' | 'hexagon' | 'tangram';
  count?: number;
  // Ruler data
  lengthCm?: number;
  objectName?: string;
  // Pattern items
  items?: string[];
  // Table / Graph data
  tableHeaders?: string[];
  tableRows?: (string | number)[][];
  graphLabels?: string[];
  graphCounts?: number[];
  graphMax?: number;
  // Coins
  coins100?: number;
  coins10?: number;
  coins1?: number;
  // Description / label
  caption?: string;
}

export interface Problem {
  id: string;
  chapterId: string;
  level: 'foundation' | 'basic' | 'challenge';
  type: 'choice' | 'number';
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
  adaptiveCompleted: boolean;
  lastStudiedAt: string;
}

export interface UserProfile {
  explorerName: string;
  avatar: string;
  selectedSemester: Semester;
  chapterProgress: Record<string, ChapterProgress>;
  badges: string[];
  soundEnabled: boolean;
  ttsEnabled: boolean;
}
