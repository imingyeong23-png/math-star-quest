import { Problem } from '../../types';

// 단원 전체(1~5번) 연계 표와 그래프 통합 데이터: 좋아하는 꽃 조사
const FLOWER_TABLE_AND_GRAPH_VISUAL = {
  type: 'table_and_graph' as const,
  tableHeaders: ['꽃 이름', '장미', '무궁화', '튤립', '백합', '합계'],
  tableRows: [['학생 수(명)', '4', '2', '5', '1', '12']],
  graphLabels: ['장미', '무궁화', '튤립', '백합'],
  graphCounts: [4, 2, 5, 1],
  graphMax: 5,
  caption: '<좋아하는 꽃별 학생 수: [표]와 [◯ 그래프 (◯ 한 개 = 1명)]>'
};

// 도전 과제용 공유 표와 그래프: 좋아하는 운동
const SPORTS_CHALLENGE_COMBO = {
  type: 'table_and_graph' as const,
  tableHeaders: ['좋아하는 운동', '축구', '피구', '농구', '야구', '합계'],
  tableRows: [['학생 수(명)', '6', '10', '4', '2', '22']],
  graphLabels: ['축구', '피구', '농구', '야구'],
  graphCounts: [3, 5, 2, 1],
  graphMax: 5,
  caption: '<좋아하는 운동 조사: [표]와 [◯ 그래프 (◯ 한 개 = 2명)]>'
};

export const sem2Ch5Problems: Problem[] = [
  // 기본 문제 5문항 중 3문항(60%) 주관식 + 모든 문제에 표와 그래프 동시 제시!
  {
    id: 'sem2-ch5-b1',
    chapterId: 'sem2-ch5',
    level: 'basic',
    type: 'choice',
    storyContext: '데이터 연구소의 탐험대원 좋아하는 꽃 조사표와 그래프!',
    question: '아래 [표]와 [그래프]를 보고, 조사에 참여한 전체 학생 수는 모두 몇 명인지 고르세요.',
    visual: FLOWER_TABLE_AND_GRAPH_VISUAL,
    options: ['10명', '11명', '12명', '15명'],
    answer: '12명',
    displayAnswer: '12명 (표 맨 오른쪽 합계)',
    hint: '표 맨 오른쪽의 [합계] 칸을 보면 전체 학생 수가 한눈에 적혀 있어요.',
    explanation: '표 맨 오른쪽의 합계 칸에 12라고 적혀 있으므로 전체 학생 수는 12명입니다.'
  },
  {
    id: 'sem2-ch5-b2',
    chapterId: 'sem2-ch5',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '표와 그래프에서 좋아하는 꽃 학생 수 읽기!',
    question: '위 [표]와 [그래프]를 보고, [튤립]을 좋아하는 학생은 모두 몇 명인지 숫자로 쓰세요.',
    visual: FLOWER_TABLE_AND_GRAPH_VISUAL,
    answer: '5',
    displayAnswer: '5명',
    hint: '표의 튤립 칸 아래 숫자 또는 그래프의 튤립 위에 쌓인 ◯ 개수를 세어보세요.',
    explanation: '튤립 칸의 숫자가 5이고, 그래프의 튤립 위에 ◯가 5개 쌓여 있으므로 5명입니다.'
  },
  {
    id: 'sem2-ch5-b3',
    chapterId: 'sem2-ch5',
    level: 'basic',
    type: 'choice',
    storyContext: '그래프에서 가장 인기 있는 항목 찾기!',
    question: '위 [◯ 그래프]에서 ◯가 가장 높게 쌓여 있어 가장 많은 학생이 좋아하는 꽃은 어느 것일까요?',
    visual: FLOWER_TABLE_AND_GRAPH_VISUAL,
    options: ['장미', '무궁화', '튤립', '백합'],
    answer: '튤립',
    displayAnswer: '튤립 (5명으로 가장 많음)',
    hint: '그래프 기둥이 가장 높은 꽃을 찾아보세요.',
    explanation: '그래프에서 ◯가 5개로 가장 높이 쌓여 있는 꽃은 튤립입니다.'
  },
  {
    id: 'sem2-ch5-b4',
    chapterId: 'sem2-ch5',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '두 꽃을 좋아하는 학생 수의 차 계산하기!',
    question: '위 [표]와 [그래프]에서 장미(4명)를 좋아하는 학생은 무궁화(2명)를 좋아하는 학생보다 몇 명 더 많을까요? (숫자만 쓰세요)',
    visual: FLOWER_TABLE_AND_GRAPH_VISUAL,
    answer: '2',
    displayAnswer: '2명 (4 - 2 = 2)',
    hint: '장미 4명에서 무궁화 2명을 빼보세요! ( 4 - 2 = ? )',
    explanation: '4 - 2 = 2명이므로 장미가 무궁화보다 2명 더 많습니다.'
  },
  {
    id: 'sem2-ch5-b5',
    chapterId: 'sem2-ch5',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '가장 적은 학생 수 읽기!',
    question: '위 [표]와 [그래프]에서 가장 적은 학생이 좋아하는 꽃(백합)의 학생 수는 몇 명인지 숫자로 쓰세요.',
    visual: FLOWER_TABLE_AND_GRAPH_VISUAL,
    answer: '1',
    displayAnswer: '1명 (백합)',
    hint: '백합 칸에는 ◯가 1개만 그려져 있어요.',
    explanation: '백합 칸의 학생 수는 1명으로 가장 적습니다.'
  },

  // 도전 문제
  {
    id: 'sem2-ch5-c1',
    chapterId: 'sem2-ch5',
    level: 'challenge',
    type: 'number',
    unit: '명',
    storyContext: '★도전 미션★ ◯ 1개가 2명을 나타낼 때 학생 수 구하기!',
    question: '아래 [표]와 [그래프]에서 ◯ 1개는 학생 2명을 나타냅니다. 피구를 좋아하는 학생은 모두 몇 명일까요? (숫자만 쓰세요)',
    visual: SPORTS_CHALLENGE_COMBO,
    answer: '10',
    displayAnswer: '10명 (2 × 5 = 10)',
    hint: '피구 칸에 ◯가 5개 있어요. ◯ 1개가 2명이므로 2씩 5번 뛰어세어 보세요: 2, 4, 6, 8, 10!',
    explanation: '피구 칸에 ◯가 5개 있고, ◯ 1개가 2명이므로 2 × 5 = 10명입니다. 표에서도 10명임을 확인할 수 있습니다.'
  },
  {
    id: 'sem2-ch5-c2',
    chapterId: 'sem2-ch5',
    level: 'challenge',
    type: 'number',
    unit: '명',
    storyContext: '★도전 미션★ 축구와 야구의 차이 구하기!',
    question: '위 [표]와 [그래프]에서 축구(6명)를 좋아하는 학생은 야구(2명)를 좋아하는 학생보다 몇 명 더 많을까요? (숫자만 쓰세요)',
    visual: SPORTS_CHALLENGE_COMBO,
    answer: '4',
    displayAnswer: '4명 (6 - 2 = 4)',
    hint: '축구 6명에서 야구 2명을 빼보세요! ( 6 - 2 = ? )',
    explanation: '6 - 2 = 4명이므로 축구를 좋아하는 학생이 야구보다 4명 더 많습니다.'
  },

  // 기초 다지기 문제
  {
    id: 'sem2-ch5-f1',
    chapterId: 'sem2-ch5',
    level: 'foundation',
    type: 'choice',
    storyContext: '🌱기초 다지기🌱 표와 그래프 비교하기',
    question: '아래 [표]와 [그래프] 중 항목별 크기를 한눈에 그림으로 비교하기 가장 편리한 것은 무엇일까요?',
    visual: FLOWER_TABLE_AND_GRAPH_VISUAL,
    options: ['◯ 그래프', '표', '둘 다 알 수 없다', '글씨 쓰기'],
    answer: '◯ 그래프',
    displayAnswer: '◯ 그래프 (높낮이로 한눈에 비교)',
    hint: '동그라미가 높게 쌓인 것을 보면 어떤 것이 많은지 바로 알 수 있어요.',
    explanation: '그래프는 ◯의 개수와 높이를 통해 어느 항목이 많고 적은지 한눈에 쉽게 비교할 수 있습니다.'
  },
  {
    id: 'sem2-ch5-f2',
    chapterId: 'sem2-ch5',
    level: 'foundation',
    type: 'number',
    unit: '명',
    storyContext: '🌱기초 다지기🌱 장미를 좋아하는 학생 수',
    question: '위 [표]와 [그래프]를 보고, [장미]를 좋아하는 학생은 몇 명인지 숫자로 쓰세요.',
    visual: FLOWER_TABLE_AND_GRAPH_VISUAL,
    answer: '4',
    displayAnswer: '4명',
    hint: '장미 칸 아래 숫자 또는 장미 칸 위의 ◯ 개수를 세어보세요.',
    explanation: '장미를 좋아하는 학생은 4명입니다.'
  }
];
