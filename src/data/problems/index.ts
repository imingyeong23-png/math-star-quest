import { Problem, DiagnosisLevel } from '../../types';
import { getSimilarProblem } from '../similarProblems';
export { getSimilarProblem };
import { sem1Ch1Problems } from './sem1_ch1_numbers';
import { sem1Ch2Problems } from './sem1_ch2_shapes';
import { sem1Ch3Problems } from './sem1_ch3_addsub';
import { sem1Ch4Problems } from './sem1_ch4_length';
import { sem1Ch5Problems } from './sem1_ch5_classify';
import { sem1Ch6Problems } from './sem1_ch6_multiply';

import { sem2Ch1Problems } from './sem2_ch1_numbers4';
import { sem2Ch2Problems } from './sem2_ch2_multitable';
import { sem2Ch3Problems } from './sem2_ch3_length2';
import { sem2Ch4Problems } from './sem2_ch4_time';
import { sem2Ch5Problems } from './sem2_ch5_graph';
import { sem2Ch6Problems } from './sem2_ch6_patterns';

const PROBLEMS_BY_CHAPTER: Record<string, Problem[]> = {
  'sem1-ch1': sem1Ch1Problems,
  'sem1-ch2': sem1Ch2Problems,
  'sem1-ch3': sem1Ch3Problems,
  'sem1-ch4': sem1Ch4Problems,
  'sem1-ch5': sem1Ch5Problems,
  'sem1-ch6': sem1Ch6Problems,
  'sem2-ch1': sem2Ch1Problems,
  'sem2-ch2': sem2Ch2Problems,
  'sem2-ch3': sem2Ch3Problems,
  'sem2-ch4': sem2Ch4Problems,
  'sem2-ch5': sem2Ch5Problems,
  'sem2-ch6': sem2Ch6Problems,
};

/**
 * Returns the 5 basic questions for a chapter
 */
export function getBasicProblems(chapterId: string): Problem[] {
  const all = PROBLEMS_BY_CHAPTER[chapterId] || [];
  return all.filter(p => p.level === 'basic');
}

/**
 * Returns adaptive follow-up problems based on diagnosis level:
 * - 'challenge': 2 challenge problems
 * - 'growth': 2 additional practice problems (uses basic subset or foundation/challenge)
 * - 'foundation': 2 foundation problems with easier scaffolding
 */
export function getAdaptiveProblems(chapterId: string, level: DiagnosisLevel): Problem[] {
  const all = PROBLEMS_BY_CHAPTER[chapterId] || [];
  if (level === 'challenge') {
    return all.filter(p => p.level === 'challenge');
  } else if (level === 'foundation') {
    return all.filter(p => p.level === 'foundation');
  } else {
    // Growth: 2 practice questions (foundation/basic mix for reinforcement)
    const foundation = all.filter(p => p.level === 'foundation');
    if (foundation.length >= 2) return foundation;
    return all.filter(p => p.level !== 'challenge').slice(0, 2);
  }
}

/**
 * Look up a single problem by ID across all chapters
 */
export function getProblemById(id: string): Problem | undefined {
  if (id.endsWith('-sim')) {
    const origId = id.replace('-sim', '');
    return getSimilarProblem(origId);
  }
  for (const list of Object.values(PROBLEMS_BY_CHAPTER)) {
    const found = list.find(p => p.id === id);
    if (found) return found;
  }
  return undefined;
}

/**
 * Get all problems in the system
 */
export function getAllProblems(): Problem[] {
  return Object.values(PROBLEMS_BY_CHAPTER).flat();
}
