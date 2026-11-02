import { Problem } from '../../types';

// 공유 나라 조사표
const COUNTRY_TABLE_VISUAL = {
  type: 'table' as const,
  tableHeaders: ['가고 싶은 나라', '미국', '프랑스', '호주', '브라질', '합계'],
  tableRows: [['대원 수(명)', '8', '6', '5', '3', '22']],
  caption: '<가고 싶은 나라 조사표>'
};

// 공유 꽃 조사표
const FLOWER_GARDEN_TABLE_VISUAL = {
  type: 'table' as const,
  tableHeaders: ['꽃의 종류', '장미', '튤립', '백합', '국화', '팬지'],
  tableRows: [['꽃의 수(송이)', '31', '28', '16', '30', '28']],
  caption: '<꽃밭의 꽃 종류별 수>'
};

// 공유 신발 판매표
const SHOES_TABLE_VISUAL = {
  type: 'table' as const,
  tableHeaders: ['신발 종류', '운동화', '구두', '장화', '합계'],
  tableRows: [['판매 수(켤레)', '13', '9', '3', '25']],
  caption: '<신발 가게 판매표>'
};

export const sem1Ch5Problems: Problem[] = [
  // 기본 문제 5문항 중 3문항(60%) 주관식 + 모든 문제에 표/자료 직접 제시
  {
    id: 'sem1-ch5-b1',
    chapterId: 'sem1-ch5',
    level: 'basic',
    type: 'choice',
    storyContext: '박물관 전시실 정리 기준을 정해야 해요!',
    question: '다음 중 유물들을 분류할 때 올바른 기준이 될 수 없는 것은 어느 것일까요?',
    visual: {
      type: 'table',
      tableHeaders: ['분류 기준 후보', '올바른 기준 여부'],
      tableRows: [
        ['유물의 색깔', '◯ (분명함)'],
        ['유물의 모양', '◯ (분명함)'],
        ['유물의 예쁜 정도', '?'],
        ['유물의 쓰임새', '◯ (분명함)']
      ],
      caption: '<분류 기준 점검표>'
    },
    options: [
      '유물의 색깔',
      '유물의 모양',
      '유물의 예쁜 정도 (예쁜 것, 안 예쁜 것)',
      '유물의 쓰임새'
    ],
    answer: '유물의 예쁜 정도 (예쁜 것, 안 예쁜 것)',
    displayAnswer: '유물의 예쁜 정도 (예쁜 것, 안 예쁜 것)',
    hint: '누가 보아도 똑같은 결과가 나와야 해요. "예쁜 것"은 사람마다 생각이 다를 수 있어요!',
    explanation: '분류 기준은 누가 분류해도 같은 결과가 나오도록 분명해야 합니다. "예쁨"이나 "멋짐"은 개인의 생각에 따라 달라지므로 올바른 기준이 될 수 없습니다.'
  },
  {
    id: 'sem1-ch5-b2',
    chapterId: 'sem1-ch5',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '탐험대가 가고 싶은 나라 조사 표!',
    question: '아래 가고 싶은 나라 조사표를 보고, 조사에 참여한 전체 대원은 모두 몇 명인지 숫자로 쓰세요.',
    visual: COUNTRY_TABLE_VISUAL,
    answer: '22',
    displayAnswer: '22명',
    hint: '8 + 6 + 5 + 3 을 차례대로 모두 더해 보세요: 8+6=14, 14+5=19, 19+3=?',
    explanation: '8 + 6 + 5 + 3 = 22명이므로 전체 대원은 모두 22명입니다.'
  },
  {
    id: 'sem1-ch5-b3',
    chapterId: 'sem1-ch5',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '가장 많은 나라와 가장 적은 나라의 차이 계산!',
    question: '아래 가고 싶은 나라 조사표에서 가장 많은 대원이 가고 싶은 나라와 가장 적은 대원이 가고 싶은 나라의 대원 수의 차는 몇 명일까요? (숫자만 쓰세요)',
    visual: COUNTRY_TABLE_VISUAL,
    answer: '5',
    displayAnswer: '5명 (8 - 3 = 5)',
    hint: '가장 많은 나라는 미국(8명), 가장 적은 나라는 브라질(3명)이에요. 8에서 3을 빼보세요!',
    explanation: '가장 많은 미국 8명에서 가장 적은 브라질 3명을 빼면 8 - 3 = 5명입니다.'
  },
  {
    id: 'sem1-ch5-b4',
    chapterId: 'sem1-ch5',
    level: 'basic',
    type: 'choice',
    storyContext: '꽃밭에 심은 꽃의 수 비교!',
    question: '아래 꽃 종류별 조사표에서 튤립과 피어난 송이 수가 같은 꽃은 무엇일까요?',
    visual: FLOWER_GARDEN_TABLE_VISUAL,
    options: ['장미', '백합', '국화', '팬지'],
    answer: '팬지',
    displayAnswer: '팬지 (28송이)',
    hint: '튤립은 28송이예요. 28송이가 피어 있는 다른 꽃을 표에서 찾아보세요.',
    explanation: '튤립(28송이)과 수가 같은 꽃은 팬지(28송이)입니다.'
  },
  {
    id: 'sem1-ch5-b5',
    chapterId: 'sem1-ch5',
    level: 'basic',
    type: 'number',
    unit: '켤레',
    storyContext: '신발 가게 하루 판매량 분석 문장제!',
    question: '아래 신발 가게 판매표를 보고, 가장 많이 팔린 신발과 가장 적게 팔린 신발의 차는 몇 켤레인지 숫자로 쓰세요.',
    visual: SHOES_TABLE_VISUAL,
    answer: '10',
    displayAnswer: '10켤레 (13 - 3 = 10)',
    hint: '가장 많이 팔린 신발은 운동화(13켤레), 가장 적게 팔린 신발은 장화(3켤레)예요. 13 - 3 = ?',
    explanation: '가장 많은 13켤레에서 가장 적은 3켤레를 빼면 13 - 3 = 10켤레입니다.'
  },

  // 도전 문제
  {
    id: 'sem1-ch5-c1',
    chapterId: 'sem1-ch5',
    level: 'challenge',
    type: 'number',
    unit: '명',
    storyContext: '★도전 미션★ 직업 희망 조사 최다 인원!',
    question: '아래 직업 희망 조사표에서 전체 학생이 20명일 때, 가수를 희망하는 어린이는 몇 명일까요? (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['희망 직업', '선생님', '의사', '유튜버', '가수', '합계'],
      tableRows: [['학생 수(명)', '6', '4', '2', '?', '20']],
      caption: '<장래 희망 조사표>'
    },
    answer: '8',
    displayAnswer: '8명 (20 - 12 = 8)',
    hint: '선생님, 의사, 유튜버를 더하면 6 + 4 + 2 = 12명이에요. 전체 20명에서 12명을 빼보세요!',
    explanation: '전체 20명에서 (6 + 4 + 2 = 12명)을 빼면 20 - 12 = 8명입니다.'
  },
  {
    id: 'sem1-ch5-c2',
    chapterId: 'sem1-ch5',
    level: 'challenge',
    type: 'choice',
    storyContext: '★도전 미션★ 비슷한 수로 맞추기 위한 판단!',
    question: '아래 꽃 종류별 조사표를 보고, 모든 꽃의 수를 비슷하게 맞추려면 어떤 꽃을 더 많이 심어야 할까요?',
    visual: FLOWER_GARDEN_TABLE_VISUAL,
    options: ['장미', '튤립', '백합', '국화'],
    answer: '백합',
    displayAnswer: '백합 (가장 적은 16송이이므로)',
    hint: '가장 송이 수가 적은 꽃을 더 심어야 다른 꽃들과 수가 비슷해져요.',
    explanation: '백합이 16송이로 가장 적으므로, 백합을 더 심어야 종류별 꽃의 수가 비슷해집니다.'
  },

  // 기초 다지기 문제
  {
    id: 'sem1-ch5-f1',
    chapterId: 'sem1-ch5',
    level: 'foundation',
    type: 'choice',
    storyContext: '🌱기초 다지기🌱 분명한 분류 기준',
    question: '누가 분류해도 똑같은 결과가 나오는 분명한 분류 기준은 어느 것일까요?',
    visual: {
      type: 'table',
      tableHeaders: ['분류 대상', '색깔 기준 분류'],
      tableRows: [
        ['빨간 과일', '사과, 딸기, 토마토'],
        ['노란 과일', '바나나, 레몬, 참외']
      ],
      caption: '<색깔에 따른 과일 분류 예시>'
    },
    options: ['맛있는 과일', '과일의 색깔', '멋진 옷', '재미있는 책'],
    answer: '과일의 색깔',
    displayAnswer: '과일의 색깔',
    hint: '사람마다 생각이 달라지지 않는 기준을 골라보세요.',
    explanation: '과일의 색깔은 보는 사람에 상관없이 항상 분명하게 나눌 수 있습니다.'
  },
  {
    id: 'sem1-ch5-f2',
    chapterId: 'sem1-ch5',
    level: 'foundation',
    type: 'number',
    unit: '마리',
    storyContext: '🌱기초 다지기🌱 다리 수로 세기',
    question: '아래 동물 분류표에서 다리가 4개인 동물은 모두 몇 마리일까요? (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['동물의 다리 수', '0개 (뱀)', '2개 (오리, 닭)', '4개 (강아지, 고양이, 호랑이)'],
      tableRows: [['동물 수(마리)', '1', '2', '3']],
      caption: '<다리 수에 따른 동물 분류표>'
    },
    answer: '3',
    displayAnswer: '3마리',
    hint: '다리가 4개인 칸 아래에 적힌 숫자를 보세요.',
    explanation: '다리가 4개인 동물은 3마리입니다.'
  }
];
