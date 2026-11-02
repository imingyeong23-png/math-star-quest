import { Problem } from '../../types';

export const sem1Ch6Problems: Problem[] = [
  // 기본 문제 5문항 중 3문항(60%) 주관식
  {
    id: 'sem1-ch6-b1',
    chapterId: 'sem1-ch6',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '곱셈 마을 과수원의 마법 바구니 묶어 세기!',
    question: '사과가 한 바구니에 7개씩 5바구니 있습니다. 사과는 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '35',
    displayAnswer: '35개 (7 × 5 = 35)',
    hint: '7씩 5묶음이에요! 7을 5번 뛰어세어 보세요: 7, 14, 21, 28, 35!',
    explanation: '7개씩 5묶음은 7 × 5 = 35개입니다.'
  },
  {
    id: 'sem1-ch6-b2',
    chapterId: 'sem1-ch6',
    level: 'basic',
    type: 'choice',
    storyContext: '곱셈식의 의미를 찾는 마법 주문!',
    question: '6 × 4 와 뜻이 다른 하나는 어느 것일까요?',
    options: [
      '6의 4배',
      '6씩 4묶음',
      '6 곱하기 4',
      '4 + 4 + 4 + 4 + 4 + 4'
    ],
    answer: '4 + 4 + 4 + 4 + 4 + 4',
    displayAnswer: '4 + 4 + 4 + 4 + 4 + 4 (이는 4 × 6을 뜻해요)',
    hint: '6 × 4는 6을 4번 더한 것(6+6+6+6)이에요. 4를 6번 더한 것은 4 × 6이에요!',
    explanation: '6 × 4는 6씩 4묶음, 6의 4배, 6을 4번 더한 것(6+6+6+6)입니다. 4를 6번 더한 것은 4 × 6이므로 다른 하나입니다.'
  },
  {
    id: 'sem1-ch6-b3',
    chapterId: 'sem1-ch6',
    level: 'basic',
    type: 'choice',
    storyContext: '별빛 열매의 배(배수)를 계산해요.',
    question: '3의 7배를 곱셈식으로 바르게 나타내고 계산한 것은 어느 것일까요?',
    options: [
      '3 + 7 = 10',
      '3 × 7 = 21',
      '3 × 6 = 18',
      '7 - 3 = 4'
    ],
    answer: '3 × 7 = 21',
    displayAnswer: '3 × 7 = 21',
    hint: '몇의 몇 배는 곱하기 기호(×)로 나타내요. 3의 7배는 3 × 7이에요.',
    explanation: '3의 7배는 3을 7번 더한 것으로 곱셈식 3 × 7 = 21로 나타냅니다.'
  },
  {
    id: 'sem1-ch6-b4',
    chapterId: 'sem1-ch6',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '탐험 식량 상자 포장하기!',
    question: '딸기를 한 상자에 8개씩 넣어 포장했습니다. 포장한 상자가 7상자라면 딸기는 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '56',
    displayAnswer: '56개 (8 × 7 = 56)',
    hint: '8개씩 7상자이므로 8 × 7 = ? 을 계산해 보세요.',
    explanation: '8개씩 7상자이므로 8 × 7 = 56개입니다.'
  },
  {
    id: 'sem1-ch6-b5',
    chapterId: 'sem1-ch6',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '두발자전거 바퀴 세기!',
    question: '두발자전거가 7대 있습니다. 자전거의 바퀴는 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '14',
    displayAnswer: '14개 (2 × 7 = 14)',
    hint: '두발자전거는 바퀴가 2개씩 있어요. 2개씩 7대면 2 × 7 = ?',
    explanation: '바퀴 2개씩 7대이므로 2 × 7 = 14개입니다.'
  },

  // 도전 문제
  {
    id: 'sem1-ch6-c1',
    chapterId: 'sem1-ch6',
    level: 'challenge',
    type: 'number',
    unit: '개',
    storyContext: '★도전 미션★ 2단계 묶음과 배의 계산!',
    question: '감이 2개씩 3묶음 있습니다. 귤의 수는 감의 수의 9배일 때, 귤은 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '54',
    displayAnswer: '54개 (2 × 3 = 6, 6 × 9 = 54)',
    hint: '먼저 감의 수를 구해요 (2 × 3 = 6개). 귤은 감(6개)의 9배이므로 6 × 9 = ?',
    explanation: '감의 수는 2 × 3 = 6개이고, 귤은 6개의 9배이므로 6 × 9 = 54개입니다.'
  },
  {
    id: 'sem1-ch6-c2',
    chapterId: 'sem1-ch6',
    level: 'challenge',
    type: 'choice',
    storyContext: '★도전 미션★ 가장 큰 수 찾기!',
    question: '다음 중 나타내는 수가 가장 큰 것은 어느 것일까요? [ ㉠ 5와 7의 곱, ㉡ 3의 9배, ㉢ 8씩 4묶음 ]',
    options: ['㉠ (5와 7의 곱)', '㉡ (3의 9배)', '㉢ (8씩 4묶음)', '모두 같다'],
    answer: '㉠ (5와 7의 곱)',
    displayAnswer: '㉠ 5와 7의 곱 (35)',
    hint: '㉠ 5 × 7 = 35, ㉡ 3 × 9 = 27, ㉢ 8 × 4 = 32. 가장 큰 수는?',
    explanation: '㉠ = 35, ㉡ = 27, ㉢ = 32이므로 ㉠(5와 7의 곱)이 35로 가장 큽니다.'
  },

  // 기초 다지기 문제
  {
    id: 'sem1-ch6-f1',
    chapterId: 'sem1-ch6',
    level: 'foundation',
    type: 'number',
    unit: '개',
    storyContext: '🌱기초 다지기🌱 묶어 세기',
    question: '사탕이 3개씩 4묶음 있으면 사탕은 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '12',
    displayAnswer: '12개 (3 × 4 = 12)',
    hint: '3, 6, 9, 12! 3씩 4번 뛰어세어 보세요.',
    explanation: '3개씩 4묶음은 3 + 3 + 3 + 3 = 12개입니다.'
  },
  {
    id: 'sem1-ch6-f2',
    chapterId: 'sem1-ch6',
    level: 'foundation',
    type: 'choice',
    storyContext: '🌱기초 다지기🌱 덧셈식을 곱셈식으로',
    question: '5 + 5 + 5 를 곱셈식으로 바르게 나타낸 것은 무엇일까요?',
    options: ['5 × 2', '5 × 3', '5 × 4', '5 + 3'],
    answer: '5 × 3',
    displayAnswer: '5 × 3',
    hint: '5가 모두 3번 더해졌어요.',
    explanation: '5가 3번 더해졌으므로 5 × 3 입니다.'
  }
];
