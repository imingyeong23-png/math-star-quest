import { BankProblem, Problem, DiagnosisLevel } from '../../types';
import { sem1Ch1Bank } from './sem1_ch1_bank';
import { sem1Ch2Bank } from './sem1_ch2_bank';
import { sem1Ch3Bank } from './sem1_ch3_bank';
import { sem1Ch4Bank } from './sem1_ch4_bank';
import { sem1Ch5Bank } from './sem1_ch5_bank';
import { sem1Ch6Bank } from './sem1_ch6_bank';
import { sem2Ch1Bank } from './sem2_ch1_bank';
import { sem2Ch2Bank } from './sem2_ch2_bank';
import { sem2Ch3Bank } from './sem2_ch3_bank';
import { sem2Ch4Bank } from './sem2_ch4_bank';
import { sem2Ch5Bank } from './sem2_ch5_bank';
import { sem2Ch6Bank } from './sem2_ch6_bank';

/**
 * 2022 개정 초등 2학년 수학 전 12개 단원 독립 문제은행 레지스트리
 */
export const QUESTION_BANK: Record<string, BankProblem[]> = {
  'sem1-ch1': sem1Ch1Bank,
  'sem1-ch2': sem1Ch2Bank,
  'sem1-ch3': sem1Ch3Bank,
  'sem1-ch4': sem1Ch4Bank,
  'sem1-ch5': sem1Ch5Bank,
  'sem1-ch6': sem1Ch6Bank,
  'sem2-ch1': sem2Ch1Bank,
  'sem2-ch2': sem2Ch2Bank,
  'sem2-ch3': sem2Ch3Bank,
  'sem2-ch4': sem2Ch4Bank,
  'sem2-ch5': sem2Ch5Bank,
  'sem2-ch6': sem2Ch6Bank,
};

/**
 * 단원 ID로 문제은행 목록 조회
 */
export function getBankProblems(chapterId: string): BankProblem[] {
  return QUESTION_BANK[chapterId] || [];
}

/**
 * 전체 문제은행 목록 반환
 */
export function getAllBankProblems(): BankProblem[] {
  return Object.values(QUESTION_BANK).flat();
}

/**
 * 문제 ID로 개별 문제 검색 (문제은행 전체)
 */
export function getBankProblemById(id: string): BankProblem | undefined {
  for (const list of Object.values(QUESTION_BANK)) {
    const found = list.find(p => p.id === id);
    if (found) return found;
  }
  return undefined;
}

/**
 * 단원별 문제은행 현황 통계 요약 (교사용 대시보드 및 리포트용)
 */
export function getBankSummary() {
  return Object.entries(QUESTION_BANK).map(([chapterId, problems]) => {
    const foundation = problems.filter(p => p.level === 'foundation').length;
    const basic = problems.filter(p => p.level === 'basic').length;
    const challenge = problems.filter(p => p.level === 'challenge').length;
    const concepts = Array.from(new Set(problems.map(p => p.concept)));
    return {
      chapterId,
      total: problems.length,
      foundation,
      basic,
      challenge,
      concepts,
      isTarget20Achieved: problems.length >= 20,
    };
  });
}
