import { Problem } from '../../types';

export const sem2Ch2Problems: Problem[] = [
  // 기본 문제 5문항 중 3문항(60%) 주관식
  {
    id: 'sem2-ch2-b1',
    chapterId: 'sem2-ch2',
    level: 'basic',
    type: 'choice',
    storyContext: '화산 용암을 막는 곱셈구구 원리 주문!',
    question: '4 × 7 을 구하는 방법으로 잘못된 것은 어느 것일까요?',
    options: [
      '4를 7번 더합니다.',
      '4를 7번 곱합니다.',
      '4 × 6 에 4를 더합니다.',
      '4씩 7번 뛰어셉니다.'
    ],
    answer: '4를 7번 곱합니다.',
    displayAnswer: '4를 7번 곱합니다. (곱셈은 더하는 것이지 곱하는 게 아니에요!)',
    hint: '4 × 7은 4를 7번 더하는(동수누가) 것이에요. 4를 7번 곱하는 게 아니에요!',
    explanation: '4 × 7은 4를 7번 더하는 것(4+4+4+4+4+4+4)이므로 "4를 7번 곱합니다"는 잘못된 설명입니다.'
  },
  {
    id: 'sem2-ch2-b2',
    chapterId: 'sem2-ch2',
    level: 'basic',
    type: 'number',
    unit: '',
    storyContext: '구구단 화산 분화구의 크기 비교 방패!',
    question: '두 곱셈식 [ 7 × 2 와 3 × 5 ] 중에서 계산 결과(곱)가 더 큰 쪽의 계산 결과는 얼마일까요? (숫자로 쓰세요)',
    answer: '15',
    displayAnswer: '15 (3 × 5 = 15)',
    hint: '7 × 2 = 14, 3 × 5 = 15예요. 둘 중 더 큰 곱의 숫자를 쓰세요!',
    explanation: '7 × 2 = 14이고 3 × 5 = 15이므로 더 큰 곱은 15입니다.'
  },
  {
    id: 'sem2-ch2-b3',
    chapterId: 'sem2-ch2',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '신비한 숲속 동물 다리 수 계산!',
    question: '동물 친구 강아지 2마리와 앵무새 5마리의 다리 수는 모두 몇 개일까요? (강아지는 다리 4개, 앵무새는 다리 2개입니다)',
    answer: '18',
    displayAnswer: '18개 (8 + 10 = 18)',
    hint: '강아지 다리: 4 × 2 = 8개, 앵무새 다리: 2 × 5 = 10개. 두 다리 수를 더해 보세요!',
    explanation: '강아지 다리는 4 × 2 = 8개, 앵무새 다리는 2 × 5 = 10개이므로 모두 8 + 10 = 18개입니다.'
  },
  {
    id: 'sem2-ch2-b4',
    chapterId: 'sem2-ch2',
    level: 'basic',
    type: 'choice',
    storyContext: '0과의 곱 마법 규칙!',
    question: '다음 중 계산 결과가 나머지와 다른 하나는 어느 것일까요?',
    options: ['0 × 8', '5 × 0', '2 × 1', '1 × 0'],
    answer: '2 × 1',
    displayAnswer: '2 × 1 (결과: 2, 나머지는 모두 0)',
    hint: '0을 곱하면 어떤 수도 모두 0이 돼요! 0이 아닌 결과를 찾아보세요.',
    explanation: '0 × 8 = 0, 5 × 0 = 0, 1 × 0 = 0 이지만, 2 × 1 = 2 이므로 결과가 다릅니다.'
  },
  {
    id: 'sem2-ch2-b5',
    chapterId: 'sem2-ch2',
    level: 'basic',
    type: 'number',
    unit: '',
    storyContext: '화산 바위를 부수는 6단과 7단 계산!',
    question: '6 × 7 의 계산 결과는 얼마일까요? (숫자로 쓰세요)',
    answer: '42',
    displayAnswer: '42',
    hint: '6 × 6 = 36에 6을 더해보세요 (36 + 6 = ?).',
    explanation: '6 × 7 = 42입니다.'
  },

  // 도전 문제
  {
    id: 'sem2-ch2-c1',
    chapterId: 'sem2-ch2',
    level: 'challenge',
    type: 'number',
    unit: '개',
    storyContext: '★도전 미션★ 부등식을 만족하는 수의 개수!',
    question: '1부터 9까지의 수 중에서 □ 안에 들어갈 수 있는 수는 모두 몇 개일까요? [ 40 > 9 × □ ] (숫자만 쓰세요)',
    answer: '4',
    displayAnswer: '4개 (1, 2, 3, 4)',
    hint: '9단을 외워보세요: 9×1=9, 9×2=18, 9×3=27, 9×4=36 (모두 40보다 작음), 9×5=45 (40보다 큼!).',
    explanation: '9 × 1 = 9, 9 × 2 = 18, 9 × 3 = 27, 9 × 4 = 36으로 40보다 작고, 9 × 5 = 45는 40보다 크므로 들어갈 수 있는 수는 1, 2, 3, 4의 4개입니다.'
  },
  {
    id: 'sem2-ch2-c2',
    chapterId: 'sem2-ch2',
    level: 'challenge',
    type: 'number',
    unit: '권',
    storyContext: '★도전 미션★ 책꽂이의 전체 책 권수 구하기!',
    question: '책꽂이에 동화책은 한 칸에 5권씩 4칸에 꽂혀 있고, 위인전은 한 칸에 6권씩 3칸에 꽂혀 있습니다. 꽂혀 있는 책은 모두 몇 권일까요? (숫자만 쓰세요)',
    answer: '38',
    displayAnswer: '38권 (20 + 18 = 38)',
    hint: '동화책 권수: 5 × 4 = 20권, 위인전 권수: 6 × 3 = 18권. 두 종류의 책을 합쳐보세요!',
    explanation: '동화책은 5 × 4 = 20권이고, 위인전은 6 × 3 = 18권이므로 모두 20 + 18 = 38권입니다.'
  },

  // 기초 다지기 문제
  {
    id: 'sem2-ch2-f1',
    chapterId: 'sem2-ch2',
    level: 'foundation',
    type: 'number',
    unit: '',
    storyContext: '🌱기초 다지기🌱 2단 계산',
    question: '2 × 4 의 계산 결과는 얼마일까요? (숫자로 쓰세요)',
    answer: '8',
    displayAnswer: '8',
    hint: '2를 4번 더하면 2 + 2 + 2 + 2 = 8이에요.',
    explanation: '2 × 4 = 8입니다.'
  },
  {
    id: 'sem2-ch2-f2',
    chapterId: 'sem2-ch2',
    level: 'foundation',
    type: 'number',
    unit: '',
    storyContext: '🌱기초 다지기🌱 5단 곱셈',
    question: '5 × 3 의 계산 결과는 얼마일까요? (숫자로 쓰세요)',
    answer: '15',
    displayAnswer: '15',
    hint: '5, 10, 15! 5씩 3번 뛰어세어 보세요.',
    explanation: '5 × 3 = 15입니다.'
  }
];
