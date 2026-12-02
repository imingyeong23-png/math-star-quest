import { Problem } from '../../types';

export const sem1Ch1Problems: Problem[] = [
  // 기본 문제 5문항 중 4문항(80%) 주관식
  {
    id: 'sem1-ch1-b1',
    chapterId: 'sem1-ch1',
    level: 'basic',
    type: 'number',
    unit: '',
    storyContext: '숫자 왕국의 보물 창고 첫 번째 자물쇠 암호예요!',
    question: '100이 5개, 10이 13개, 1이 8개인 세 자리 수는 얼마일까요? (숫자로 쓰세요)',
    visual: {
      type: 'blocks',
      hundreds: 5,
      tens: 13,
      ones: 8,
      caption: '100이 5개, 10이 13개, 1이 8개'
    },
    answer: '638',
    displayAnswer: '638',
    hint: '10이 13개이면 130이에요! 100 모형 1개가 백의 자리로 받아올림돼요 (500 + 130 + 8).',
    explanation: '100이 5개는 500, 10이 13개는 130, 1이 8개는 8입니다. 500 + 130 + 8 = 638이 됩니다.'
  },
  {
    id: 'sem1-ch1-b2',
    chapterId: 'sem1-ch1',
    level: 'basic',
    type: 'number',
    unit: '번',
    storyContext: '탐험 체력 훈련 문장제 문제!',
    question: '재민이는 윗몸 일으키기를 하루에 100번씩 4일 동안 하고, 팔굽혀펴기를 하루에 10번씩 6일 동안 하였습니다. 재민이가 한 운동은 모두 몇 번일까요? (숫자만 쓰세요)',
    answer: '460',
    displayAnswer: '460번',
    hint: '100번씩 4일이면 400번, 10번씩 6일이면 60번이에요. 두 운동의 횟수를 더해보세요!',
    explanation: '윗몸 일으키기 400번 + 팔굽혀펴기 60번 = 모두 460번입니다.'
  },
  {
    id: 'sem1-ch1-b3',
    chapterId: 'sem1-ch1',
    level: 'basic',
    type: 'number',
    unit: '',
    storyContext: '보물 창고의 역방향 뛰어세기 수수께끼!',
    question: '어떤 수보다 10 작은 수는 724입니다. 이 어떤 수보다 100 큰 수는 얼마일까요? (숫자로 쓰세요)',
    answer: '834',
    displayAnswer: '834',
    hint: '먼저 처음 어떤 수를 구해요 (724보다 10 큰 수 = 734). 그 다음 734보다 100 큰 수를 구하세요!',
    explanation: '어떤 수는 724보다 10 큰 734입니다. 734보다 100 큰 수는 834가 됩니다.'
  },
  {
    id: 'sem1-ch1-b4',
    chapterId: 'sem1-ch1',
    level: 'basic',
    type: 'number',
    unit: '원',
    storyContext: '승민이의 마법 빵집 동전 계산!',
    question: '승민이는 100원짜리 동전 8개와 10원짜리 동전 3개를 내고 빵을 샀습니다. 빵값은 모두 얼마일까요? (숫자만 쓰세요)',
    visual: {
      type: 'coins',
      coins100: 8,
      coins10: 3,
      coins1: 0,
      caption: '100원 8개, 10원 3개'
    },
    answer: '830',
    displayAnswer: '830원',
    hint: '100원짜리 8개는 800원, 10원짜리 3개는 30원이에요.',
    explanation: '800원 + 30원 = 830원입니다.'
  },
  {
    id: 'sem1-ch1-b5',
    chapterId: 'sem1-ch1',
    level: 'basic',
    type: 'choice',
    storyContext: '두 마법 주문서에 적힌 수의 크기 비교!',
    question: '두 수 중에서 더 작은 수는 어느 것일까요? [ 이백팔 과 백팔십사 ]',
    options: ['이백팔', '백팔십사', '크기가 같다', '비교할 수 없다'],
    answer: '백팔십사',
    displayAnswer: '백팔십사 (184)',
    hint: '이백팔은 208이고 백팔십사는 184예요. 백의 자리를 비교해 보세요!',
    explanation: '이백팔은 208, 백팔십사는 184이므로 백의 자리가 더 작은 184(백팔십사)가 더 작습니다.'
  },

  // 도전 문제
  {
    id: 'sem1-ch1-c1',
    chapterId: 'sem1-ch1',
    level: 'challenge',
    type: 'number',
    unit: '개',
    storyContext: '★도전 미션★ 조건을 만족하는 세 자리 수의 개수!',
    question: '백의 자리 숫자가 7인 세 자리 수 중에서 794보다 큰 수는 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '5',
    displayAnswer: '5개 (795, 796, 797, 798, 799)',
    hint: '794보다 크고 백의 자리가 7인 수는 795부터 799까지예요. 몇 개인지 세어보세요!',
    explanation: '795, 796, 797, 798, 799로 모두 5개입니다.'
  },
  {
    id: 'sem1-ch1-c2',
    chapterId: 'sem1-ch1',
    level: 'challenge',
    type: 'number',
    unit: '',
    storyContext: '★도전 미션★ 숫자 카드로 가장 큰 수 만들기!',
    question: '다음 수 카드 3장을 한 번씩만 사용하여 만들 수 있는 가장 큰 세 자리 수는 무엇일까요? (숫자로 쓰세요)',
    visual: {
      type: 'number_cards',
      cards: ['3', '8', '5'],
      caption: '수 카드'
    },
    answer: '853',
    displayAnswer: '853',
    hint: '가장 큰 숫자 8을 백의 자리에, 그 다음 큰 5를 십의 자리에 놓으세요.',
    explanation: '가장 큰 숫자 순서대로 백의 자리 8, 십의 자리 5, 일의 자리 3을 놓으면 853이 됩니다.'
  },

  // 기초 다지기 문제
  {
    id: 'sem1-ch1-f1',
    chapterId: 'sem1-ch1',
    level: 'foundation',
    type: 'number',
    unit: '',
    storyContext: '🌱기초 다지기🌱 100 알아보기',
    question: '90보다 10 큰 수는 무엇일까요? (숫자로 쓰세요)',
    answer: '100',
    displayAnswer: '100',
    hint: '10개씩 묶음이 9개에서 1묶음 더 늘어나면 100이 돼요!',
    explanation: '90보다 10 큰 수는 100입니다.'
  },
  {
    id: 'sem1-ch1-f2',
    chapterId: 'sem1-ch1',
    level: 'foundation',
    type: 'number',
    unit: '',
    storyContext: '🌱기초 다지기🌱 100 모형 세기',
    question: '100 모형이 4개이면 얼마일까요? (숫자로 쓰세요)',
    answer: '400',
    displayAnswer: '400',
    hint: '100이 4개면 사백이에요.',
    explanation: '100이 4개이면 400입니다.'
  }
];
