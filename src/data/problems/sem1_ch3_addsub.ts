import { Problem } from '../../types';

export const sem1Ch3Problems: Problem[] = [
  // 기본 문제 5문항 (단원평가 고난도 문장제 및 주관식 반영)
  {
    id: 'sem1-ch3-b1',
    chapterId: 'sem1-ch3',
    level: 'basic',
    type: 'number',
    unit: '번',
    storyContext: '줄넘기 체력 훈련 문장제 문제!',
    question: '선호는 줄넘기를 어제는 47번 넘었고, 오늘은 55번 넘었습니다. 선호가 어제와 오늘 넘은 줄넘기는 모두 몇 번일까요? (숫자만 쓰세요)',
    answer: '102',
    displayAnswer: '102번',
    hint: '47 + 55 를 계산해 보세요. 일의 자리: 7 + 5 = 12 (1 받아올림), 십의 자리: 4 + 5 + 1 = 10!',
    explanation: '47 + 55 = 102이므로 선호가 넘은 줄넘기는 모두 102번입니다.'
  },
  {
    id: 'sem1-ch3-b2',
    chapterId: 'sem1-ch3',
    level: 'basic',
    type: 'number',
    unit: '장',
    storyContext: '스티커 모으기 □를 사용한 식 문장제!',
    question: '세진이는 마법 스티커를 46장 모았습니다. 65장이 되려면 몇 장을 더 모아야 할까요? ( 46 + □ = 65 )',
    answer: '19',
    displayAnswer: '19장',
    hint: '더 모아야 할 스티커의 수를 구하려면 65에서 46을 빼주면 돼요. 65 - 46 = ?',
    explanation: '65 - 46 = 19이므로 19장을 더 모아야 합니다.'
  },
  {
    id: 'sem1-ch3-b3',
    chapterId: 'sem1-ch3',
    level: 'basic',
    type: 'number',
    unit: '',
    storyContext: '골렘의 3단계 연속 계산 마법!',
    question: '다음 식을 순서대로 계산한 값은 얼마일까요? [ 74 - 28 + 9 = ? ]',
    answer: '55',
    displayAnswer: '55',
    hint: '먼저 74 - 28 = 46을 구하고, 그 결과인 46에 9를 더해보세요!',
    explanation: '74 - 28 = 46이고, 46 + 9 = 55입니다.'
  },
  {
    id: 'sem1-ch3-b4',
    chapterId: 'sem1-ch3',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '탐험 식량 나누어 먹기 문장제!',
    question: '마법 고구마가 한 상자에 40개 들어 있었습니다. 대원들이 29개를 나누어 먹었다면 남은 고구마는 몇 개일까요? (숫자만 쓰세요)',
    answer: '11',
    displayAnswer: '11개',
    hint: '40 - 29 를 계산해 보세요. 십의 자리에서 10을 받아내려 10 - 9 = 1, 30 - 20 = 10!',
    explanation: '40 - 29 = 11이므로 남은 고구마는 11개입니다.'
  },
  {
    id: 'sem1-ch3-b5',
    chapterId: 'sem1-ch3',
    level: 'basic',
    type: 'choice',
    storyContext: '계산 성문의 덧셈과 뺄셈의 관계!',
    question: '뺄셈식 81 - 24 = 57 을 보고 덧셈식으로 바르게 나타낸 것은 어느 것일까요?',
    options: [
      '57 + 24 = 81',
      '81 + 24 = 57',
      '57 - 24 = 81',
      '24 + 81 = 57'
    ],
    answer: '57 + 24 = 81',
    displayAnswer: '57 + 24 = 81 (또는 24 + 57 = 81)',
    hint: '뺀 결과인 57과 뺀 수인 24를 다시 더하면 처음 수 81이 돼요!',
    explanation: '81 - 24 = 57이므로, 57과 24를 더하면 81이 됩니다 (57 + 24 = 81).'
  },

  // 도전 문제
  {
    id: 'sem1-ch3-c1',
    chapterId: 'sem1-ch3',
    level: 'challenge',
    type: 'number',
    unit: '',
    storyContext: '★도전 미션★ 가장 큰 수와 가장 작은 수의 차!',
    question: '네 수 [ 43, 59, 17, 62 ] 중에서 가장 큰 수와 가장 작은 수의 차는 얼마일까요? (숫자만 쓰세요)',
    answer: '45',
    displayAnswer: '45 (62 - 17 = 45)',
    hint: '가장 큰 수는 62이고, 가장 작은 수는 17이에요. 62에서 17을 빼보세요!',
    explanation: '가장 큰 수는 62, 가장 작은 수는 17이므로 62 - 17 = 45입니다.'
  },
  {
    id: 'sem1-ch3-c2',
    chapterId: 'sem1-ch3',
    level: 'challenge',
    type: 'choice',
    storyContext: '★도전 미션★ 계산 결과가 다른 하나 찾기!',
    question: '다음 중 세 수의 계산 결과가 다른 하나는 어느 것일까요?',
    options: [
      '43 + 17 - 35',
      '54 - 9 - 22',
      '80 - 62 + 7',
      '50 - 25'
    ],
    answer: '54 - 9 - 22',
    displayAnswer: '54 - 9 - 22 (결과: 23, 나머지는 모두 25)',
    hint: '각각 계산해 보세요: 43+17-35 = 25, 54-9-22 = 23, 80-62+7 = 25.',
    explanation: '43+17-35 = 25, 80-62+7 = 25이지만, 54-9-22 = 23으로 결과가 다릅니다.'
  },

  // 기초 다지기 문제
  {
    id: 'sem1-ch3-f1',
    chapterId: 'sem1-ch3',
    level: 'foundation',
    type: 'number',
    unit: '',
    storyContext: '🌱기초 다지기🌱 받아올림 덧셈',
    question: '46 + 7 의 계산 결과는 얼마일까요? (숫자만 쓰세요)',
    answer: '53',
    displayAnswer: '53',
    hint: '6 + 7 = 13 (1 받아올림), 40 + 10 + 3 = 53.',
    explanation: '46 + 7 = 53입니다.'
  },
  {
    id: 'sem1-ch3-f2',
    chapterId: 'sem1-ch3',
    level: 'foundation',
    type: 'number',
    unit: '',
    storyContext: '🌱기초 다지기🌱 받아내림 뺄셈',
    question: '72 - 46 의 계산 결과는 얼마일까요? (숫자만 쓰세요)',
    answer: '26',
    displayAnswer: '26',
    hint: '12 - 6 = 6, 60 - 40 = 20.',
    explanation: '72 - 46 = 26입니다.'
  }
];
