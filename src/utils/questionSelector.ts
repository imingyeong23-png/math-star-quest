import { Problem, DiagnosisLevel } from '../types';
import { QUESTION_BANK } from '../data/questionBank';
import { SIMILAR_PROBLEMS } from '../data/similarProblems';

/**
 * 배열을 무작위로 섞는 Fisher-Yates 셔플 유틸리티
 */
function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export interface MissionSelectionResult {
  problems: Problem[];
  newlyServedIds: string[];
}

/**
 * 단원 입장 시 5문항 무작위 출제 엔진 (요구사항 1, 3, 4, 5 준수)
 * 
 * [출제 규칙]
 * 1. 난이도 균형: 기초 1문항 + 기본 3문항 + 도전 1문항 = 총 5문항
 * 2. 학습 요소 균형: 기본 3문항은 서로 다른 세부 개념(concept)을 우선 추출
 * 3. 중복 최소화: 동일 세션 내 직전 출제 이력(historyServedIds)을 제외하고 우선 선택
 * 4. 풀 소진 시 순환: 미출제 문제가 부족해지면 해당 난이도 풀을 자동 리셋하여 유연하게 순환
 * 5. 중복 절대 방지: 1회 미션 5문항 내 동일 문항 중복 불가
 */
/**
 * 초등 수학 교육과정 적합성 및 문항 품질 실시간 검증기
 * 1. 표/그래프를 요구하면서 visual 데이터가 없는 불완전 문항 차단
 * 2. 1개 항목만 있는 부적절한 단일 막대 그래프 차단
 * 3. 지문에 'O O O O' 등 날것의 기호를 나열한 문항 차단
 * 4. 지문에서 정답 수량을 직접 노출하는 무의미한 문항 차단
 */
export function isProblemPedagogicallySound(p: Problem): boolean {
  if (!p) return false;

  const qText = p.question || '';

  // 1. 표/그래프를 보라고 하면서 시각 자료(visual)가 없는 문제 차단
  const asksForVisual = /표를\s*보고|그래프를\s*보고|표와\s*그래프|그래프에서|표에서/.test(qText);
  if (asksForVisual && !p.visual) {
    console.warn(`[Pedagogical Quality Filter] Filtered out ${p.id}: asks to view table/graph but visual is missing`);
    return false;
  }

  // 2. 단일 항목만 있는 그래프 차단 (항목 2개 미만)
  if (p.visual && (p.visual.type === 'graph' || p.visual.type === 'table_and_graph')) {
    if (p.visual.graphLabels && p.visual.graphLabels.length < 2) {
      console.warn(`[Pedagogical Quality Filter] Filtered out ${p.id}: single-item graph with ${p.visual.graphLabels.length} items`);
      return false;
    }
  }

  // 3. 지문에 'O O O O' 나열 또는 불필요한 O 나열 차단
  if (/[oO○]\s*[oO○]\s*[oO○]/.test(qText)) {
    console.warn(`[Pedagogical Quality Filter] Filtered out ${p.id}: raw circle markers listed in question text`);
    return false;
  }

  // 4. 지문 내 정답 직접 노출 (예: "X는 7명입니다. X는 몇 명일까요?")
  if (p.type === 'number' && p.answer) {
    const ans = p.answer.trim();
    const leakPattern = new RegExp(`[0-9가-힣]+\\s*(?:은|는|이|가)\\s*${ans}\\s*(?:명|개|송이|마리|켤레|권|장|번|줄|표)입니다[\\s\\S]*몇\\s*(?:명|개|송이|마리|켤레|권|장|번|줄|표)`);
    if (leakPattern.test(qText)) {
      console.warn(`[Pedagogical Quality Filter] Filtered out ${p.id}: answer ${ans} leaked in question prompt`);
      return false;
    }
  }

  // 5. 초등 2학년 미학습 도형 용어 (평행사변형, 마름모) 차단
  const forbiddenGeometryTerms = ['평행사변형', '마름모'];
  const fullText = `${qText} ${(p.options || []).join(' ')} ${p.hint || ''} ${p.explanation || ''}`;
  for (const term of forbiddenGeometryTerms) {
    if (fullText.includes(term)) {
      console.warn(`[Pedagogical Quality Filter] Filtered out ${p.id}: contains 2nd grade forbidden term "${term}"`);
      return false;
    }
  }

  // 6. 2×2 사각형 세기 수학적 정답 검증 (사각형=9개, 정사각형만=5개)
  if (/정사각형\s*4개|2\s*[×x]\s*2/.test(qText) && /크고\s*작은\s*사각형/.test(qText)) {
    if (p.answer.trim() === '5') {
      console.warn(`[Pedagogical Quality Filter] Filtered out ${p.id}: 2x2 grid rectangle count cannot be 5 (must be 9)`);
      return false;
    }
  }

  // 7. 자(ruler) 시각 자료 정답 누출 방지
  if (p.visual && p.visual.type === 'ruler') {
    if (p.visual.caption && /\([0-9]+\s*cm\)/.test(p.visual.caption)) {
      console.warn(`[Pedagogical Quality Filter] Filtered out ${p.id}: ruler caption leaks answer in ${p.visual.caption}`);
      return false;
    }
  }

  return true;
}

export function selectMissionProblems(
  chapterId: string,
  historyServedIds: string[] = []
): MissionSelectionResult {
  const rawBank = QUESTION_BANK[chapterId] || [];
  if (rawBank.length === 0) {
    return { problems: [], newlyServedIds: [] };
  }

  // 교육과정 품질 검증 통과 문항만 선별 풀로 사용
  const bank = rawBank.filter(isProblemPedagogicallySound);
  if (bank.length === 0) {
    console.error(`[Question Bank Alert] All problems in chapter ${chapterId} failed pedagogical sound filter.`);
    return { problems: [], newlyServedIds: [] };
  }

  const historySet = new Set(historyServedIds);

  // 난이도별 분리
  const foundationPool = bank.filter(p => p.level === 'foundation');
  const basicPool = bank.filter(p => p.level === 'basic');
  const challengePool = bank.filter(p => p.level === 'challenge');

  // --- 1. 기초 문제 1개 선별 ---
  let foundationCandidates = foundationPool.filter(p => !historySet.has(p.id));
  if (foundationCandidates.length === 0) {
    // 모든 기초 문제를 풀었으면 전체 기초 풀에서 다시 무작위 순환
    foundationCandidates = [...foundationPool];
  }
  const selectedFoundation = shuffle(foundationCandidates).slice(0, 1);

  // --- 2. 기본 문제 3개 선별 (개념 균형 알고리즘) ---
  let basicCandidates = basicPool.filter(p => !historySet.has(p.id));
  if (basicCandidates.length < 3) {
    // 미출제 기본 문제가 3개 미만이면 전체 기본 풀로 리셋하여 순환
    basicCandidates = [...basicPool];
  }

  // 개념(concept)별로 그룹화하여 다양한 학습 요소가 골고루 출제되도록 유도
  const conceptMap: Record<string, Problem[]> = {};
  for (const p of shuffle(basicCandidates)) {
    const concept = p.concept || '기본개념';
    if (!conceptMap[concept]) conceptMap[concept] = [];
    conceptMap[concept].push(p);
  }

  const selectedBasic: Problem[] = [];
  const conceptKeys = shuffle(Object.keys(conceptMap));

  // 1차: 각기 다른 개념에서 1문제씩 최대 3개 선별
  for (const cKey of conceptKeys) {
    if (selectedBasic.length >= 3) break;
    const item = conceptMap[cKey].pop();
    if (item && !selectedBasic.some(b => b.id === item.id)) {
      selectedBasic.push(item);
    }
  }

  // 2차: 개념 수가 부족할 경우 남은 기본 문제 풀에서 3개가 될 때까지 보충
  if (selectedBasic.length < 3) {
    const remaining = shuffle(basicCandidates.filter(p => !selectedBasic.some(b => b.id === p.id)));
    for (const r of remaining) {
      if (selectedBasic.length >= 3) break;
      selectedBasic.push(r);
    }
  }

  // 만약 기본 문제가 3개 미만인 비상 상황(폴백)
  if (selectedBasic.length < 3) {
    const anyBasic = shuffle(basicPool.filter(p => !selectedBasic.some(b => b.id === p.id)));
    for (const r of anyBasic) {
      if (selectedBasic.length >= 3) break;
      selectedBasic.push(r);
    }
  }

  // --- 3. 도전 문제 1개 선별 ---
  let challengeCandidates = challengePool.filter(p => !historySet.has(p.id));
  if (challengeCandidates.length === 0) {
    challengeCandidates = [...challengePool];
  }
  const selectedChallenge = shuffle(challengeCandidates).slice(0, 1);

  // --- 4. 5문항 조합 및 순서 배치 ---
  // 기초 1개 -> 기본 3개 -> 도전 1개 (학습 순서가 자연스럽도록 정렬)
  const finalProblems: Problem[] = [
    ...selectedFoundation,
    ...selectedBasic,
    ...selectedChallenge,
  ];

  // 만약 총 5개에 못 미치는 경우(임의 데이터셋 대비 안전장치)
  if (finalProblems.length < 5) {
    const existingIds = new Set(finalProblems.map(p => p.id));
    const extraPool = shuffle(bank.filter(p => !existingIds.has(p.id)));
    for (const extra of extraPool) {
      if (finalProblems.length >= 5) break;
      finalProblems.push(extra);
    }
  }

  const newlyServedIds = finalProblems.map(p => p.id);
  return {
    problems: finalProblems,
    newlyServedIds,
  };
}

/**
 * 수준별 맞춤 후속 학습(Adaptive Mission) 문제 선별 (요구사항 7 준수)
 * - 기초 다지기 (0~59%): 취약 개념 중심 기초 문제 2개
 * - 성장 단계 (60~79%): 취약 개념 및 기본 연습 문제 2개
 * - 도전 단계 (80~100%): 심화·응용 도전 문제 2개
 */
export function selectAdaptiveProblems(
  chapterId: string,
  level: DiagnosisLevel,
  excludeIds: string[] = [],
  wrongProblemIds: string[] = []
): Problem[] {
  const bank = QUESTION_BANK[chapterId] || [];
  if (bank.length === 0) return [];

  const excludeSet = new Set(excludeIds);

  // 학생이 틀린 문제들의 개념(concept) 추출
  const wrongConcepts = new Set<string>();
  for (const wId of wrongProblemIds) {
    const p = bank.find(item => item.id === wId);
    if (p && p.concept) {
      wrongConcepts.add(p.concept);
    }
  }

  if (level === 'challenge') {
    // 도전 단계: 도전 문제 2개 선별
    const candidates = bank.filter(p => p.level === 'challenge' && !excludeSet.has(p.id));
    if (candidates.length >= 2) {
      return shuffle(candidates).slice(0, 2);
    }
    // 풀이 부족하면 제외 조건 해제
    const allChallenge = bank.filter(p => p.level === 'challenge');
    return shuffle(allChallenge).slice(0, 2);
  }

  if (level === 'foundation') {
    // 기초 다지기: 취약 개념 기초 문제 우선 선별
    const foundationPool = bank.filter(p => p.level === 'foundation');
    const matchedWeak = foundationPool.filter(p => p.concept && wrongConcepts.has(p.concept) && !excludeSet.has(p.id));
    const otherUnserved = foundationPool.filter(p => !excludeSet.has(p.id) && !matchedWeak.some(m => m.id === p.id));

    const selected = [...shuffle(matchedWeak), ...shuffle(otherUnserved)];
    if (selected.length >= 2) {
      return selected.slice(0, 2);
    }
    // 부족하면 전체 기초 풀에서 순환
    return shuffle(foundationPool).slice(0, 2);
  }

  // 성장 단계 (growth): 기본 연습 및 취약 개념 보완 2개 선별
  const basicPool = bank.filter(p => p.level === 'basic');
  const matchedWeak = basicPool.filter(p => p.concept && wrongConcepts.has(p.concept) && !excludeSet.has(p.id));
  const otherUnserved = basicPool.filter(p => !excludeSet.has(p.id) && !matchedWeak.some(m => m.id === p.id));

  const selected = [...shuffle(matchedWeak), ...shuffle(otherUnserved)];
  if (selected.length >= 2) {
    return selected.slice(0, 2);
  }
  return shuffle(basicPool).slice(0, 2);
}

/**
 * 오답 및 유사 문제 1:1 매칭 헬퍼
 */
export function getSimilarProblemFromBank(problemId: string): Problem | undefined {
  // 1. 기존 SIMILAR_PROBLEMS에 직접 등록된 유사 문제 우선 확인
  if (SIMILAR_PROBLEMS[problemId]) {
    return SIMILAR_PROBLEMS[problemId];
  }

  // 2. 문제은행 전체에서 해당 문제 찾기
  let targetProblem: Problem | undefined;
  for (const list of Object.values(QUESTION_BANK)) {
    const found = list.find(p => p.id === problemId);
    if (found) {
      targetProblem = found;
      break;
    }
  }

  if (!targetProblem) return undefined;

  // 3. 같은 단원 안에서 같은 개념(concept)을 가진 다른 문제 검색
  const chapterBank = QUESTION_BANK[targetProblem.chapterId] || [];
  const sameConceptProblems = chapterBank.filter(
    p => p.id !== problemId && p.concept === targetProblem?.concept
  );
  if (sameConceptProblems.length > 0) {
    return sameConceptProblems[0];
  }

  // 4. 같은 난이도의 다른 문제 검색
  const sameLevelProblems = chapterBank.filter(
    p => p.id !== problemId && p.level === targetProblem?.level
  );
  if (sameLevelProblems.length > 0) {
    return sameLevelProblems[0];
  }

  return undefined;
}

/**
 * 단원별 문제은행 현황 통계 (교사용 대시보드 및 리포트용)
 */
export function getChapterBankStatistics(chapterId: string) {
  const bank = QUESTION_BANK[chapterId] || [];
  const foundation = bank.filter(p => p.level === 'foundation').length;
  const basic = bank.filter(p => p.level === 'basic').length;
  const challenge = bank.filter(p => p.level === 'challenge').length;
  const concepts = Array.from(new Set(bank.map(p => p.concept).filter(Boolean))) as string[];

  return {
    chapterId,
    total: bank.length,
    foundation,
    basic,
    challenge,
    concepts,
    isTarget20Achieved: bank.length >= 20,
  };
}
