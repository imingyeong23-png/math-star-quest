import { Problem, DiagnosisLevel } from '../../types';
import { getSimilarProblem } from '../similarProblems';
export { getSimilarProblem };
import { QUESTION_BANK, getBankProblems, getAllBankProblems, getBankProblemById } from '../questionBank';
export { QUESTION_BANK, getBankProblems, getAllBankProblems, getBankProblemById };
import { selectMissionProblems, selectAdaptiveProblems, getSimilarProblemFromBank } from '../../utils/questionSelector';
export { selectMissionProblems, selectAdaptiveProblems, getSimilarProblemFromBank };

/**
 * Returns basic questions for a chapter (5 basic questions default)
 */
export function getBasicProblems(chapterId: string): Problem[] {
  const bank = QUESTION_BANK[chapterId] || [];
  const basic = bank.filter(p => p.level === 'basic');
  return basic.slice(0, 5);
}

/**
 * Returns adaptive follow-up problems based on diagnosis level:
 * - 'challenge': 2 challenge problems from question bank
 * - 'growth': 2 reinforcement practice problems
 * - 'foundation': 2 foundation problems with easier scaffolding
 */
export function getAdaptiveProblems(
  chapterId: string,
  level: DiagnosisLevel,
  excludeIds: string[] = [],
  wrongIds: string[] = []
): Problem[] {
  return selectAdaptiveProblems(chapterId, level, excludeIds, wrongIds);
}

/**
 * Look up a single problem by ID across all chapters (Question Bank & Similar Problems)
 */
export function getProblemById(id: string): Problem | undefined {
  if (id.endsWith('-sim')) {
    const origId = id.replace('-sim', '');
    const sim = getSimilarProblem(origId);
    if (sim) return sim;
  }
  const fromBank = getBankProblemById(id);
  if (fromBank) return fromBank;
  const fromSim = getSimilarProblem(id);
  if (fromSim) return fromSim;
  return undefined;
}

/**
 * Get all problems in the system
 */
export function getAllProblems(): Problem[] {
  return getAllBankProblems();
}
