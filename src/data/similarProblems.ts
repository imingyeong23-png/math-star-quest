import { Problem } from '../types';

/**
 * 2022 개정 초등 2학년 수학과 교육과정 기반
 * 단원별 기본 문제(Basic Problems)에 1:1로 대응되는 '같은 개념 유사 문제(Similar Problems)' 데이터베이스
 * 
 * [PRD 핵심 기능 ④ 오답·유사문제 학습]
 * "틀린 문제는 다시 도전할 수 있으며, 풀이 확인 후 같은 개념의 유사 문제를 한 번 더 제공하여
 *  오답이 후속 학습으로 연결되도록 한다."
 */

export const SIMILAR_PROBLEMS: Record<string, Problem> = {
  // ==========================================
  // [1학기 1단원: 세 자리 수] 숫자 왕국
  // ==========================================
  'sem1-ch1-b1': {
    id: 'sem1-ch1-b1-sim',
    chapterId: 'sem1-ch1',
    level: 'basic',
    type: 'number',
    storyContext: '✨[유사 문제] 숫자 왕국 자릿값 다시 확인하기!',
    question: '100이 4개, 10이 15개, 1이 6개인 세 자리 수는 얼마일까요? (숫자로 쓰세요)',
    visual: {
      type: 'blocks',
      hundreds: 4,
      tens: 15,
      ones: 6,
      caption: '100이 4개, 10이 15개, 1이 6개'
    },
    answer: '556',
    displayAnswer: '556',
    hint: '10이 15개이면 150이에요! 100 모형 1개가 백의 자리로 받아올림돼요 (400 + 150 + 6).',
    explanation: '100이 4개는 400, 10이 15개는 150, 1이 6개는 6입니다. 400 + 150 + 6 = 556이 됩니다.'
  },
  'sem1-ch1-b2': {
    id: 'sem1-ch1-b2-sim',
    chapterId: 'sem1-ch1',
    level: 'basic',
    type: 'number',
    unit: '번',
    storyContext: '✨[유사 문제] 탐험 체력 훈련 문장제!',
    question: '수호는 줄넘기를 하루에 100번씩 3일 동안 하고, 제자리뛰기를 하루에 10번씩 8일 동안 하였습니다. 수호가 한 운동은 모두 몇 번일까요? (숫자만 쓰세요)',
    answer: '380',
    displayAnswer: '380번',
    hint: '100번씩 3일이면 300번, 10번씩 8일이면 80번이에요. 300 + 80 = ?',
    explanation: '줄넘기 300번 + 제자리뛰기 80번 = 모두 380번입니다.'
  },
  'sem1-ch1-b3': {
    id: 'sem1-ch1-b3-sim',
    chapterId: 'sem1-ch1',
    level: 'basic',
    type: 'number',
    storyContext: '✨[유사 문제] 역방향 뛰어세기 수수께끼!',
    question: '어떤 수보다 10 작은 수는 635입니다. 이 어떤 수보다 100 큰 수는 얼마일까요? (숫자로 쓰세요)',
    answer: '745',
    displayAnswer: '745',
    hint: '먼저 처음 어떤 수를 구해요 (635보다 10 큰 수 = 645). 그 다음 645보다 100 큰 수를 구하세요!',
    explanation: '어떤 수는 635보다 10 큰 645입니다. 645보다 100 큰 수는 745가 됩니다.'
  },
  'sem1-ch1-b4': {
    id: 'sem1-ch1-b4-sim',
    chapterId: 'sem1-ch1',
    level: 'basic',
    type: 'number',
    unit: '원',
    storyContext: '✨[유사 문제] 마법 문구점 동전 계산!',
    question: '지우는 100원짜리 동전 7개와 10원짜리 동전 5개를 내고 공책을 샀습니다. 공책값은 모두 얼마일까요? (숫자만 쓰세요)',
    visual: {
      type: 'coins',
      coins100: 7,
      coins10: 5,
      coins1: 0,
      caption: '100원 7개, 10원 5개'
    },
    answer: '750',
    displayAnswer: '750원',
    hint: '100원짜리 7개는 700원, 10원짜리 5개는 50원이에요.',
    explanation: '700원 + 50원 = 750원입니다.'
  },
  'sem1-ch1-b5': {
    id: 'sem1-ch1-b5-sim',
    chapterId: 'sem1-ch1',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 세 자리 수의 크기 비교!',
    question: '두 수 중에서 더 큰 수는 어느 것일까요? [ 삼백오 와 삼백오십 ]',
    options: ['삼백오', '삼백오십', '크기가 같다', '비교할 수 없다'],
    answer: '삼백오십',
    displayAnswer: '삼백오십 (350)',
    hint: '삼백오는 305이고 삼백오십은 350이에요. 백의 자리가 같으므로 십의 자리를 비교하세요!',
    explanation: '삼백오는 305, 삼백오십은 350이므로 십의 자리가 5인 350(삼백오십)이 더 큽니다.'
  },

  // ==========================================
  // [1학기 2단원: 여러 가지 도형] 도형 숲
  // ==========================================
  'sem1-ch2-b1': {
    id: 'sem1-ch2-b1-sim',
    chapterId: 'sem1-ch2',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '✨[유사 문제] 사각형의 변과 꼭짓점의 수!',
    question: '사각형의 변의 수와 꼭짓점의 수를 더하면 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '8',
    displayAnswer: '8개 (4 + 4 = 8)',
    hint: '사각형은 변이 4개, 꼭짓점이 4개 있어요. 4 + 4 = ?',
    explanation: '사각형은 변 4개와 꼭짓점 4개가 있으므로 4 + 4 = 8입니다.'
  },
  'sem1-ch2-b2': {
    id: 'sem1-ch2-b2-sim',
    chapterId: 'sem1-ch2',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 삼각형의 특징 찾기!',
    question: '다음 중 삼각형에 대한 설명으로 바른 것은 어느 것일까요?',
    options: [
      '변이 3개이고 꼭짓점이 3개입니다.',
      '곧은 선이 없고 둥근 모양입니다.',
      '변이 4개이고 꼭짓점이 4개입니다.',
      '꼭짓점이 5개 있습니다.'
    ],
    answer: '변이 3개이고 꼭짓점이 3개입니다.',
    displayAnswer: '변이 3개이고 꼭짓점이 3개입니다.',
    hint: '세모 모양의 삼각형은 변이 3개, 꼭짓점이 3개 있어요!',
    explanation: '삼각형은 3개의 곧은 선(변)으로 둘러싸여 있고 꼭짓점이 3개인 도형입니다.'
  },
  'sem1-ch2-b3': {
    id: 'sem1-ch2-b3-sim',
    chapterId: 'sem1-ch2',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '✨[유사 문제] 칠교판 조각의 비밀!',
    question: '칠교판(탱그램) 전체 7개 조각 중에서 삼각형 조각은 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '5',
    displayAnswer: '5개',
    hint: '칠교판은 큰 삼각형 2개, 중간 삼각형 1개, 작은 삼각형 2개, 사각형 2개로 되어 있어요.',
    explanation: '칠교판 7개 조각 중 삼각형 조각은 크고 작은 것을 합쳐 모두 5개입니다.'
  },
  'sem1-ch2-b4': {
    id: 'sem1-ch2-b4-sim',
    chapterId: 'sem1-ch2',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '✨[유사 문제] 쌓기나무 개수 세기!',
    question: '1층에 쌓기나무 4개를 놓고, 그 위에 2층으로 2개를 쌓았습니다. 사용한 쌓기나무는 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '6',
    displayAnswer: '6개 (4 + 2 = 6)',
    hint: '1층 4개와 2층 2개를 더해보세요.',
    explanation: '1층의 4개 + 2층의 2개 = 모두 6개입니다.'
  },
  'sem1-ch2-b5': {
    id: 'sem1-ch2-b5-sim',
    chapterId: 'sem1-ch2',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '✨[유사 문제] 오각형의 꼭짓점 수!',
    question: '변이 5개인 오각형의 꼭짓점은 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '5',
    displayAnswer: '5개',
    hint: '오각형은 변의 수와 꼭짓점의 수가 같아요.',
    explanation: '오각형은 변이 5개, 꼭짓점도 5개입니다.'
  },
  'sem1-ch2-b9': {
    id: 'sem1-ch2-b9-sim',
    chapterId: 'sem1-ch2',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '✨[유사 문제] 크고 작은 사각형 모두 찾기!',
    question: '그림과 같이 크기가 같은 정사각형 4개를 붙였습니다. 그려진 선을 따라 찾을 수 있는 크고 작은 사각형은 모두 몇 개인가요? (숫자로 쓰세요.)',
    visual: {
      type: 'shapes',
      shapeType: 'grid_2x2',
      caption: '크기가 같은 정사각형 4개를 붙인 모양'
    },
    answer: '9',
    displayAnswer: '9개',
    hint: '작은 정사각형 두 개를 붙여서 만들 수 있는 사각형도 찾아보세요.',
    explanation: '① 작은 정사각형 4개\n② 가로로 2개를 붙인 직사각형 2개\n③ 세로로 2개를 붙인 직사각형 2개\n④ 전체 큰 정사각형 1개\n4 + 2 + 2 + 1 = 9개입니다.'
  },

  // ==========================================
  // [1학기 3단원: 덧셈과 뺄셈] 계산 성
  // ==========================================
  'sem1-ch3-b1': {
    id: 'sem1-ch3-b1-sim',
    chapterId: 'sem1-ch3',
    level: 'basic',
    type: 'number',
    storyContext: '✨[유사 문제] 받아올림이 있는 덧셈!',
    question: '36 + 47 은 얼마일까요? (숫자로 쓰세요)',
    answer: '83',
    displayAnswer: '83',
    hint: '일의 자리: 6 + 7 = 13 (3을 쓰고 1 받아올림), 십의 자리: 1 + 3 + 4 = 8',
    explanation: '일의 자리 6 + 7 = 13이므로 십의 자리로 1을 받아올려 1 + 3 + 4 = 8, 따라서 83입니다.'
  },
  'sem1-ch3-b2': {
    id: 'sem1-ch3-b2-sim',
    chapterId: 'sem1-ch3',
    level: 'basic',
    type: 'number',
    storyContext: '✨[유사 문제] 받아내림이 있는 뺄셈!',
    question: '83 - 49 는 얼마일까요? (숫자로 쓰세요)',
    answer: '34',
    displayAnswer: '34',
    hint: '3에서 9를 뺄 수 없으므로 십의 자리에서 10을 받아내려요 (13 - 9 = 4). 십의 자리는 7 - 4 = 3이 돼요.',
    explanation: '일의 자리 13 - 9 = 4, 십의 자리 7 - 4 = 3이므로 34입니다.'
  },
  'sem1-ch3-b3': {
    id: 'sem1-ch3-b3-sim',
    chapterId: 'sem1-ch3',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '✨[유사 문제] 마법 구슬 모으기 문장제!',
    question: '하늘이는 마법 구슬 46개를 모았고, 유진이는 39개를 모았습니다. 두 사람이 모은 마법 구슬은 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '85',
    displayAnswer: '85개 (46 + 39 = 85)',
    hint: '46 + 39를 계산해요. 일의 자리 6 + 9 = 15!',
    explanation: '46 + 39 = 85개입니다.'
  },
  'sem1-ch3-b4': {
    id: 'sem1-ch3-b4-sim',
    chapterId: 'sem1-ch3',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '✨[유사 문제] 선물하고 남은 빵의 수!',
    question: '빵집에 빵이 74개 있었습니다. 그중 38개를 이웃에게 선물했습니다. 남은 빵은 몇 개일까요? (숫자만 쓰세요)',
    answer: '36',
    displayAnswer: '36개 (74 - 38 = 36)',
    hint: '74 - 38을 계산해요. 14 - 8 = 6, 6 - 3 = 3!',
    explanation: '74 - 38 = 36개입니다.'
  },
  'sem1-ch3-b5': {
    id: 'sem1-ch3-b5-sim',
    chapterId: 'sem1-ch3',
    level: 'basic',
    type: 'number',
    storyContext: '✨[유사 문제] 세 수의 덧셈과 뺄셈!',
    question: '32 + 25 - 19 는 얼마일까요? (숫자로 쓰세요)',
    answer: '38',
    displayAnswer: '38',
    hint: '앞에서부터 차례대로 계산해요: 먼저 32 + 25 = 57, 그 다음 57 - 19 = ?',
    explanation: '32 + 25 = 57이고, 57 - 19 = 38입니다.'
  },

  // ==========================================
  // [1학기 4단원: 길이 재기] 길이 계곡
  // ==========================================
  'sem1-ch4-b1': {
    id: 'sem1-ch4-b1-sim',
    chapterId: 'sem1-ch4',
    level: 'basic',
    type: 'number',
    unit: 'cm',
    storyContext: '✨[유사 문제] 자로 색연필의 길이 재기!',
    question: '자의 0 눈금에 색연필 한쪽 끝을 맞추었더니 다른 쪽 끝이 6을 가리켰습니다. 색연필의 길이는 몇 cm일까요? (숫자만 쓰세요)',
    visual: {
      type: 'ruler',
      startCm: 0,
      lengthCm: 6,
      endCm: 6,
      objectName: '색연필',
      caption: '자 위의 색연필'
    },
    answer: '6',
    displayAnswer: '6cm',
    hint: '0 눈금부터 시작했으므로 다른 쪽 끝의 눈금이 바로 물건의 길이예요.',
    explanation: '0 눈금부터 6까지 쟀으므로 길이는 6cm입니다.'
  },
  'sem1-ch4-b2': {
    id: 'sem1-ch4-b2-sim',
    chapterId: 'sem1-ch4',
    level: 'basic',
    type: 'number',
    unit: 'cm',
    storyContext: '✨[유사 문제] 중간 눈금부터 잰 길이!',
    question: '클립의 한쪽 끝이 눈금 3cm에 있고, 다른 쪽 끝이 11cm에 있습니다. 클립의 실제 길이는 몇 cm일까요? (숫자만 쓰세요)',
    visual: {
      type: 'ruler',
      startCm: 3,
      lengthCm: 8,
      endCm: 11,
      objectName: '클립',
      caption: '자 위의 클립'
    },
    answer: '8',
    displayAnswer: '8cm (11 - 3 = 8)',
    hint: '끝 눈금(11)에서 시작 눈금(3)을 빼거나, 두 눈금 사이의 칸수를 세어보세요.',
    explanation: '11 - 3 = 8이므로 클립의 길이는 8cm입니다.'
  },
  'sem1-ch4-b3': {
    id: 'sem1-ch4-b3-sim',
    chapterId: 'sem1-ch4',
    level: 'basic',
    type: 'number',
    unit: 'cm',
    storyContext: '✨[유사 문제] 두 끈의 길이의 합!',
    question: '8cm 인 빨간 끈과 6cm 인 파란 끈을 겹치지 않게 이었습니다. 전체 끈의 길이는 몇 cm일까요? (숫자만 쓰세요)',
    answer: '14',
    displayAnswer: '14cm (8 + 6 = 14)',
    hint: '8cm에 6cm를 더해보세요.',
    explanation: '8cm + 6cm = 14cm입니다.'
  },
  'sem1-ch4-b4': {
    id: 'sem1-ch4-b4-sim',
    chapterId: 'sem1-ch4',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 알맞은 길이 단위 고르기!',
    question: '수학책의 긴 쪽 길이를 나타내기에 가장 알맞은 단위는 어느 것일까요?',
    options: ['cm (센티미터)', '시간', '개', '원'],
    answer: 'cm (센티미터)',
    displayAnswer: 'cm (센티미터)',
    hint: '물건의 길이를 나타낼 때는 cm 단위를 써요!',
    explanation: '물건의 길이를 재는 단위는 cm(센티미터)입니다.'
  },
  'sem1-ch4-b5': {
    id: 'sem1-ch4-b5-sim',
    chapterId: 'sem1-ch4',
    level: 'basic',
    type: 'choice',
    storyContext: '[유사 문제] 테이프 길이의 차 구하기!',
    question: '노란색 테이프는 12cm이고, 초록색 테이프는 8cm입니다. 노란색 테이프는 초록색 테이프보다 몇 cm 더 길까요?',
    options: ['4cm', '5cm', '6cm', '20cm'],
    answer: '4cm',
    displayAnswer: '4cm (12 - 8 = 4cm)',
    hint: '노란색 테이프(12cm)에서 초록색 테이프(8cm)를 빼보세요. (12 - 8 = ?)',
    explanation: '12 - 8 = 4이므로 노란색 테이프가 초록색 테이프보다 4cm 더 깁니다.'
  },

  // ==========================================
  // [1학기 5단원: 분류하기] 분류 박물관
  // ==========================================
  'sem1-ch5-b1': {
    id: 'sem1-ch5-b1-sim',
    chapterId: 'sem1-ch5',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 분명한 분류 기준 찾기!',
    question: '다음 중 친구들과 똑같이 나눌 수 있는 "분명한 기준"은 어느 것일까요?',
    options: [
      '안경을 쓴 사람과 쓰지 않은 사람',
      '키가 큰 사람',
      '마음이 착한 사람',
      '멋있는 옷을 입은 사람'
    ],
    answer: '안경을 쓴 사람과 쓰지 않은 사람',
    displayAnswer: '안경을 쓴 사람과 쓰지 않은 사람',
    hint: '누가 보아도 결과가 항상 똑같은 명확한 사실이어야 해요!',
    explanation: '"안경을 썼는가"는 누가 보아도 결과가 같으므로 분명한 분류 기준입니다.'
  },
  'sem1-ch5-b2': {
    id: 'sem1-ch5-b2-sim',
    chapterId: 'sem1-ch5',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '✨[유사 문제] 모양별 분류와 수 세기!',
    question: '도형 카드 중에서 동그라미 모양 카드가 4장, 세모 모양 카드가 6장, 네모 모양 카드가 5장 있습니다. 세모 모양 카드는 몇 장일까요? (숫자만 쓰세요)',
    answer: '6',
    displayAnswer: '6장',
    hint: '세모 모양 카드의 개수를 문제에서 찾아보세요.',
    explanation: '세모 모양 카드는 6장입니다.'
  },
  'sem1-ch5-b3': {
    id: 'sem1-ch5-b3-sim',
    chapterId: 'sem1-ch5',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 분류 결과 해석하기!',
    question: '좋아하는 계절을 조사했더니 봄 5명, 여름 8명, 가을 6명, 겨울 4명이었습니다. 가장 많은 학생이 좋아하는 계절은 언제일까요?',
    options: ['여름', '가을', '봄', '겨울'],
    answer: '여름',
    displayAnswer: '여름 (8명으로 가장 많아요)',
    hint: '숫자가 가장 큰 계절을 찾으세요 (8명).',
    explanation: '여름이 8명으로 수가 가장 큽니다.'
  },
  'sem1-ch5-b4': {
    id: 'sem1-ch5-b4-sim',
    chapterId: 'sem1-ch5',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '✨[유사 문제] 가장 많은 것과 적은 것의 차!',
    question: '위 계절 조사 표를 보고, 가장 많은 학생이 좋아하는 계절과 가장 적은 학생이 좋아하는 계절의 학생 수 차이는 몇 명인지 구하세요. (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['계절', '봄', '여름', '가을', '겨울', '합계'],
      tableRows: [['학생 수(명)', 6, 8, 5, 4, 23]],
      caption: '좋아하는 계절별 학생 수'
    },
    answer: '4',
    displayAnswer: '4명 (8 - 4 = 4)',
    hint: '가장 많은 여름(8명)에서 가장 적은 겨울(4명)을 빼보세요: 8 - 4 = ?',
    explanation: '8 - 4 = 4명이 차이 납니다.'
  },
  'sem1-ch5-b5': {
    id: 'sem1-ch5-b5-sim',
    chapterId: 'sem1-ch5',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 분류하면 편리한 점!',
    question: '사물을 일정한 기준에 따라 바르게 분류하면 어떤 점이 편리할까요?',
    options: [
      '필요한 물건을 쉽게 찾고 수를 한눈에 알 수 있다.',
      '물건의 무게가 가벼워진다.',
      '물건의 색깔이 예쁘게 바뀐다.',
      '물건의 가격이 저렴해진다.'
    ],
    answer: '필요한 물건을 쉽게 찾고 수를 한눈에 알 수 있다.',
    displayAnswer: '필요한 물건을 쉽게 찾고 수를 한눈에 알 수 있다.',
    hint: '정리정돈을 잘 해두면 나중에 찾기 쉽고 몇 개인지 바로 알 수 있어요!',
    explanation: '분류를 하면 물건을 쉽게 찾을 수 있고 상태를 한눈에 파악할 수 있습니다.'
  },

  // ==========================================
  // [1학기 6단원: 곱셈] 곱셈 마을
  // ==========================================
  'sem1-ch6-b1': {
    id: 'sem1-ch6-b1-sim',
    chapterId: 'sem1-ch6',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '✨[유사 문제] 묶어 세기 마법!',
    question: '사탕이 5개씩 4묶음 있습니다. 사탕은 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '20',
    displayAnswer: '20개 (5 × 4 = 20)',
    hint: '5씩 4번 뛰어세어 보세요: 5, 10, 15, 20!',
    explanation: '5씩 4묶음은 5 × 4 = 20개입니다.'
  },
  'sem1-ch6-b2': {
    id: 'sem1-ch6-b2-sim',
    chapterId: 'sem1-ch6',
    level: 'basic',
    type: 'number',
    storyContext: '✨[유사 문제] 몇의 몇 배 구하기!',
    question: '7의 3배는 얼마일까요? (숫자로 쓰세요)',
    answer: '21',
    displayAnswer: '21 (7 × 3 = 21)',
    hint: '7을 3번 더하거나 7 × 3을 계산하세요: 7 + 7 + 7 = ?',
    explanation: '7의 3배는 7 × 3 = 21입니다.'
  },
  'sem1-ch6-b3': {
    id: 'sem1-ch6-b3-sim',
    chapterId: 'sem1-ch6',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 덧셈식을 곱셈식으로 바꾸기!',
    question: '덧셈식 [ 8 + 8 + 8 = 24 ] 를 곱셈식으로 바르게 나타낸 것은 어느 것일까요?',
    options: ['8 × 3 = 24', '8 × 4 = 24', '3 × 3 = 24', '8 + 3 = 24'],
    answer: '8 × 3 = 24',
    displayAnswer: '8 × 3 = 24',
    hint: '8이 3번 더해졌으므로 8 × 3이 돼요!',
    explanation: '8을 3번 더한 것은 8 × 3 = 24로 나타냅니다.'
  },
  'sem1-ch6-b4': {
    id: 'sem1-ch6-b4-sim',
    chapterId: 'sem1-ch6',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '✨[유사 문제] 과일 상자 곱셈 문장제!',
    question: '한 상자에 사과가 4개씩 들어 있습니다. 5상자에 들어 있는 사과는 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '20',
    displayAnswer: '20개 (4 × 5 = 20)',
    hint: '4개씩 5묶음이에요: 4 × 5 = ?',
    explanation: '4 × 5 = 20개입니다.'
  },
  'sem1-ch6-b5': {
    id: 'sem1-ch6-b5-sim',
    chapterId: 'sem1-ch6',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 곱셈식 바르게 읽기!',
    question: '곱셈식 [ 5 × 3 = 15 ] 를 바르게 읽은 것은 어느 것일까요?',
    options: [
      '5 곱하기 3은 15와 같습니다.',
      '5 더하기 3은 15와 같습니다.',
      '5 나누기 3은 15와 같습니다.',
      '3 곱하기 5는 8과 같습니다.'
    ],
    answer: '5 곱하기 3은 15와 같습니다.',
    displayAnswer: '5 곱하기 3은 15와 같습니다.',
    hint: '× 기호는 "곱하기"라고 읽어요.',
    explanation: '5 × 3 = 15는 "5 곱하기 3은 15와 같습니다"로 읽습니다.'
  },

  // ==========================================
  // [2학기 1단원: 네 자리 수] 천의 왕국
  // ==========================================
  'sem2-ch1-b1': {
    id: 'sem2-ch1-b1-sim',
    chapterId: 'sem2-ch1',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '✨[유사 문제] 천(1000) 알아보기!',
    question: '1000은 100이 몇 개인 수일까요? (숫자만 쓰세요)',
    answer: '10',
    displayAnswer: '10개 (100이 10개이면 1000)',
    hint: '100씩 뛰어세어 보세요: 100, 200, ..., 900, 1000!',
    explanation: '100이 10개이면 1000이 됩니다.'
  },
  'sem2-ch1-b2': {
    id: 'sem2-ch1-b2-sim',
    chapterId: 'sem2-ch1',
    level: 'basic',
    type: 'number',
    storyContext: '✨[유사 문제] 네 자리 수 만들기!',
    question: '1000이 4개, 100이 6개, 10이 8개, 1이 2개인 네 자리 수는 얼마일까요? (숫자로 쓰세요)',
    answer: '4682',
    displayAnswer: '4682',
    hint: '천의 자리는 4, 백의 자리는 6, 십의 자리는 8, 일의 자리는 2예요.',
    explanation: '4000 + 600 + 80 + 2 = 4682입니다.'
  },
  'sem2-ch1-b3': {
    id: 'sem2-ch1-b3-sim',
    chapterId: 'sem2-ch1',
    level: 'basic',
    type: 'number',
    storyContext: '✨[유사 문제] 네 자리 수 뛰어세기!',
    question: '6200에서 100씩 4번 뛰어센 수는 얼마일까요? (숫자로 쓰세요)',
    answer: '6600',
    displayAnswer: '6600 (6300, 6400, 6500, 6600)',
    hint: '백의 자리 숫자가 1씩 4번 커져요: 2 + 4 = 6!',
    explanation: '6200에서 100씩 4번 뛰면 6600이 됩니다.'
  },
  'sem2-ch1-b4': {
    id: 'sem2-ch1-b4-sim',
    chapterId: 'sem2-ch1',
    level: 'basic',
    type: 'number',
    storyContext: '✨[유사 문제] 자릿값이 나타내는 수!',
    question: '수 8391에서 숫자 3이 실제로 나타내는 값은 얼마일까요? (숫자로 쓰세요)',
    answer: '300',
    displayAnswer: '300',
    hint: '숫자 3은 백의 자리에 있으므로 100이 3개인 값이에요.',
    explanation: '3은 백의 자리 숫자이므로 300을 나타냅니다.'
  },
  'sem2-ch1-b5': {
    id: 'sem2-ch1-b5-sim',
    chapterId: 'sem2-ch1',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 네 자리 수 크기 비교!',
    question: '두 수 중에서 더 큰 수는 어느 것일까요? [ 7510 과 7590 ]',
    options: ['7510', '7590', '크기가 같다', '비교할 수 없다'],
    answer: '7590',
    displayAnswer: '7590',
    hint: '천의 자리와 백의 자리가 같으므로 십의 자리를 비교하세요 (1과 9)!',
    explanation: '천과 백의 자리가 같고 십의 자리가 9인 7590이 더 큽니다.'
  },

  // ==========================================
  // [2학기 2단원: 곱셈구구] 구구단 화산
  // ==========================================
  'sem2-ch2-b1': {
    id: 'sem2-ch2-b1-sim',
    chapterId: 'sem2-ch2',
    level: 'basic',
    type: 'number',
    storyContext: '✨[유사 문제] 8단 곱셈구구 암호!',
    question: '8 × 7 은 얼마일까요? (숫자로 쓰세요)',
    answer: '56',
    displayAnswer: '56',
    hint: '8을 7번 더하거나 8의 곱셈구구를 외워보세요: 팔 칠에 오십육!',
    explanation: '8 × 7 = 56입니다.'
  },
  'sem2-ch2-b2': {
    id: 'sem2-ch2-b2-sim',
    chapterId: 'sem2-ch2',
    level: 'basic',
    type: 'number',
    storyContext: '✨[유사 문제] 0의 곱셈 규칙!',
    question: '6 × 0 은 얼마일까요? (숫자로 쓰세요)',
    answer: '0',
    displayAnswer: '0',
    hint: '어떤 수에 0을 곱하면 항상 얼마가 될까요?',
    explanation: '어떤 수와 0의 곱은 항상 0입니다.'
  },
  'sem2-ch2-b3': {
    id: 'sem2-ch2-b3-sim',
    chapterId: 'sem2-ch2',
    level: 'basic',
    type: 'number',
    unit: '씩',
    storyContext: '✨[유사 문제] 6단 곱셈구구의 규칙!',
    question: '6단 곱셈구구에서 곱하는 수가 1씩 커질 때마다 그 곱은 얼마씩 커질까요? (숫자만 쓰세요)',
    answer: '6',
    displayAnswer: '6씩 커집니다',
    hint: '6, 12, 18, 24... 수가 얼마씩 늘어나나요?',
    explanation: '6단 구구는 곱하는 수가 1 커질 때마다 곱이 6씩 커집니다.'
  },
  'sem2-ch2-b4': {
    id: 'sem2-ch2-b4-sim',
    chapterId: 'sem2-ch2',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '✨[유사 문제] 의자 다리의 수 문장제!',
    question: '의자 한 개에 다리가 4개씩 달려 있습니다. 의자 9개의 다리는 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '36',
    displayAnswer: '36개 (4 × 9 = 36)',
    hint: '4단 구구를 이용해요: 4 × 9 = ?',
    explanation: '4 × 9 = 36개입니다.'
  },
  'sem2-ch2-b5': {
    id: 'sem2-ch2-b5-sim',
    chapterId: 'sem2-ch2',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 곱이 같은 곱셈식 찾기!',
    question: '곱셈식 [ 2 × 9 = 18 ] 과 곱이 같은 곱셈식은 어느 것일까요?',
    options: ['3 × 6', '4 × 4', '5 × 3', '2 × 8'],
    answer: '3 × 6',
    displayAnswer: '3 × 6 (18로 곱이 같아요)',
    hint: '2 × 9 = 18이에요. 보기에 있는 식 중에서 결과가 18인 것을 찾으세요!',
    explanation: '3 × 6 = 18이므로 2 × 9와 곱이 같습니다.'
  },

  // ==========================================
  // [2학기 3단원: 길이 재기] 길이 다리 (PRD 예시 반영)
  // ==========================================
  'sem2-ch3-b1': {
    id: 'sem2-ch3-b1-sim',
    chapterId: 'sem2-ch3',
    level: 'basic',
    type: 'number',
    unit: 'cm',
    storyContext: '✨[유사 문제] m와 cm 단위 변환!',
    question: '3m 는 몇 cm와 같을까요? (숫자만 쓰세요)',
    answer: '300',
    displayAnswer: '300cm (1m = 100cm)',
    hint: '1m는 100cm예요. 3m는 100이 3개!',
    explanation: '1m는 100cm이므로 3m는 300cm입니다.'
  },
  'sem2-ch3-b2': {
    id: 'sem2-ch3-b2-sim',
    chapterId: 'sem2-ch3',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 단위를 cm로 바르게 바꾸기!',
    question: '5m 6cm 를 cm 단위로 바르게 나타낸 것은 어느 것일까요?',
    options: ['506cm', '56cm', '560cm', '5006cm'],
    answer: '506cm',
    displayAnswer: '506cm (500cm + 6cm)',
    hint: '5m는 500cm예요. 500cm에 6cm를 더해보세요!',
    explanation: '5m = 500cm이므로 500cm + 6cm = 506cm입니다.'
  },
  'sem2-ch3-b3': {
    id: 'sem2-ch3-b3-sim',
    chapterId: 'sem2-ch3',
    level: 'basic',
    type: 'number',
    unit: 'cm',
    storyContext: '✨[유사 문제 - PRD 핵심] 끊어진 다리를 잇는 판자 길이의 합!',
    question: '끊어진 다리를 고치기 위해 2m 40cm인 판자와 3m 50cm인 판자를 이어 붙였습니다. 두 판자의 길이의 합은 모두 몇 cm일까요? (숫자만 쓰세요)',
    answer: '590',
    displayAnswer: '590cm (5m 90cm)',
    hint: '2m 40cm는 240cm, 3m 50cm는 350cm예요. 240 + 350 = ?',
    explanation: '240cm + 350cm = 590cm (또는 5m 90cm)입니다.'
  },
  'sem2-ch3-b4': {
    id: 'sem2-ch3-b4-sim',
    chapterId: 'sem2-ch3',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 큰 물건의 단위 선택하기!',
    question: '교실 문의 높이는 약 2 ( □ ) 입니다. 빈칸에 들어갈 알맞은 단위는 무엇일까요?',
    options: ['m', 'cm', '시', '개'],
    answer: 'm',
    displayAnswer: 'm (미터)',
    hint: '2cm는 손가락 한 마디 정도로 아주 작아요. 높은 문은 m 단위를 씁니다!',
    explanation: '문의 높이는 약 2m가 알맞습니다.'
  },
  'sem2-ch3-b5': {
    id: 'sem2-ch3-b5-sim',
    chapterId: 'sem2-ch3',
    level: 'basic',
    type: 'number',
    unit: 'cm',
    storyContext: '✨[유사 문제] 가장 긴 길이 찾기!',
    question: '[ 2m 80cm, 209cm, 275cm, 2m 95cm ] 중에서 가장 긴 길이는 몇 cm일까요? (숫자만 쓰세요)',
    answer: '295',
    displayAnswer: '295cm (2m 95cm)',
    hint: '2m 95cm는 295cm예요. 280, 209, 275, 295 중 가장 큰 수는?',
    explanation: '2m 95cm = 295cm로 가장 깁니다.'
  },

  // ==========================================
  // [2학기 4단원: 시각과 시간] 시간의 나라 (PRD 핵심 문항 반영)
  // ==========================================
  'sem2-ch4-b1': {
    id: 'sem2-ch4-b1-sim',
    chapterId: 'sem2-ch4',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 시계탑의 두 번째 톱니바퀴 암호!',
    question: '시계의 짧은 바늘이 4와 5 사이를 가리키고, 긴 바늘이 숫자 6을 가리킬 때 시각은 몇 시 몇 분일까요?',
    visual: {
      type: 'clock',
      hour: 4,
      minute: 30,
      caption: '짧은 바늘: 4와 5 사이, 긴 바늘: 6'
    },
    options: ['4시 30분', '5시 30분', '4시 6분', '5시 6분'],
    answer: '4시 30분',
    displayAnswer: '4시 30분',
    hint: '짧은 바늘이 4를 지났으므로 4시이고, 긴 바늘이 6(5분씩 6번 = 30분)을 가리켜요!',
    explanation: '짧은 바늘이 4와 5 사이에 있으므로 4시이고, 긴 바늘이 6을 가리키므로 30분입니다. 따라서 4시 30분입니다.'
  },
  'sem2-ch4-b2': {
    id: 'sem2-ch4-b2-sim',
    chapterId: 'sem2-ch4',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제 - PRD 핵심 문항] 성문을 여는 시간 계산 주문!',
    question: '오전 10시 10분에서 50분 뒤는 몇 시일까요?',
    visual: {
      type: 'clock',
      hour: 10,
      minute: 10,
      caption: '현재 시각: 오전 10시 10분'
    },
    options: ['오전 11시', '오전 10시 50분', '오전 11시 20분', '낮 12시'],
    answer: '오전 11시',
    displayAnswer: '오전 11시',
    hint: '10분에 50분을 더하면 60분이 돼요. 60분은 1시간이므로 10시에서 1시간 뒤는 몇 시가 될까요?',
    explanation: '10분 + 50분 = 60분 = 1시간입니다. 오전 10시에서 1시간 뒤이므로 "오전 11시"가 됩니다.'
  },
  'sem2-ch4-b3': {
    id: 'sem2-ch4-b3-sim',
    chapterId: 'sem2-ch4',
    level: 'basic',
    type: 'number',
    unit: '분',
    storyContext: '✨[유사 문제] 시간과 분 단위 변환!',
    question: '1시간 20분 은 몇 분과 같을까요? (숫자만 쓰세요)',
    answer: '80',
    displayAnswer: '80분 (60분 + 20분 = 80분)',
    hint: '1시간은 60분이에요. 60분에 20분을 더해보세요!',
    explanation: '1시간은 60분이므로, 60분 + 20분 = 80분입니다.'
  },
  'sem2-ch4-b4': {
    id: 'sem2-ch4-b4-sim',
    chapterId: 'sem2-ch4',
    level: 'basic',
    type: 'number',
    unit: '시간',
    storyContext: '✨[유사 문제] 낮과 밤의 시간 합치기!',
    question: '낮 12시간과 밤 12시간을 합치면 하루는 모두 몇 시간일까요? (숫자만 쓰세요)',
    answer: '24',
    displayAnswer: '24시간',
    hint: '12 + 12 = ?',
    explanation: '낮 12시간 + 밤 12시간 = 하루 24시간입니다.'
  },
  'sem2-ch4-b5': {
    id: 'sem2-ch4-b5-sim',
    chapterId: 'sem2-ch4',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 오후의 활동 구별하기!',
    question: '다음 중 오후에 한 일로 알맞은 것은 어느 것일까요?',
    options: [
      '낮 2시에 친구와 공원에서 놀았습니다.',
      '아침 7시에 일어났습니다.',
      '오전 9시에 1교시 수업을 들었습니다.',
      '새벽 6시에 해가 떴습니다.'
    ],
    answer: '낮 2시에 친구와 공원에서 놀았습니다.',
    displayAnswer: '낮 2시에 친구와 공원에서 놀았습니다. (오후)',
    hint: '낮 12시부터 밤 12시까지가 오후예요. 낮 2시는 낮 12시 이후이므로 오후예요!',
    explanation: '낮 2시는 낮 12시가 지났으므로 오후에 해당합니다.'
  },

  // ==========================================
  // [2학기 5단원: 표와 그래프] 데이터 연구소
  // ==========================================
  'sem2-ch5-b1': {
    id: 'sem2-ch5-b1-sim',
    chapterId: 'sem2-ch5',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '✨[유사 문제] 표를 보고 전체 합계 구하기!',
    question: '다음 표를 보고, 조사에 참여한 학생은 모두 몇 명인지 합계를 구하세요. (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['취미', '운동', '독서', '게임', '음악', '합계'],
      tableRows: [
        ['학생 수(명)', 5, 4, 6, 5, '빈칸']
      ],
      caption: '찬희네 반 학생들의 취미별 학생 수'
    },
    answer: '20',
    displayAnswer: '20명 (5 + 4 + 6 + 5 = 20)',
    hint: '각 취미별 학생 수를 모두 더해 보세요: 5 + 4 + 6 + 5 = ?',
    explanation: '5 + 4 + 6 + 5 = 20명이므로 전체 학생 수는 20명입니다.'
  },
  'sem2-ch5-b2': {
    id: 'sem2-ch5-b2-sim',
    chapterId: 'sem2-ch5',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 그래프에서 가장 많은 항목 찾기!',
    question: '다음 그래프를 보고, 가장 많은 학생이 좋아하는 운동은 무엇인지 고르세요.',
    visual: {
      type: 'graph',
      graphLabels: ['축구', '농구', '수영', '배드민턴'],
      graphCounts: [6, 3, 5, 4],
      graphMax: 7,
      caption: '좋아하는 운동별 학생 수 (○ 1개 = 1명)'
    },
    options: ['축구', '농구', '수영', '배드민턴'],
    answer: '축구',
    displayAnswer: '축구 (6명으로 가장 많음)',
    hint: '동그라미(○)가 가장 높게 쌓여 있는 운동 종목을 찾으세요.',
    explanation: '축구의 동그라미가 6개로 가장 높이 쌓여 있으므로 가장 많은 학생이 좋아합니다.'
  },
  'sem2-ch5-b3': {
    id: 'sem2-ch5-b3-sim',
    chapterId: 'sem2-ch5',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 그래프의 장점 알기!',
    question: '조사한 자료를 그래프로 나타내었을 때 가장 편리한 점은 무엇일까요?',
    options: ['어느 것이 가장 많고 적은지 한눈에 알기 쉽다', '전체 합계를 바로 읽을 수 있다', '조사한 사람의 이름을 알 수 있다', '날짜와 시간을 알 수 있다'],
    answer: '어느 것이 가장 많고 적은지 한눈에 알기 쉽다',
    displayAnswer: '어느 것이 가장 많고 적은지 한눈에 알기 쉽다',
    hint: '동그라미(○)의 높낮이를 보면 어느 것이 많고 적은지 한눈에 쉽게 비교할 수 있어요.',
    explanation: '그래프는 항목별 수량의 많고 적음을 한눈에 쉽게 비교할 수 있는 장점이 있습니다.'
  },
  'sem2-ch5-b4': {
    id: 'sem2-ch5-b4-sim',
    chapterId: 'sem2-ch5',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '✨[유사 문제] 그래프를 보고 두 항목의 차 구하기!',
    question: '다음 그래프를 보고, 축구를 좋아하는 학생은 농구를 좋아하는 학생보다 몇 명 더 많은지 구하세요. (숫자만 쓰세요)',
    visual: {
      type: 'graph',
      graphLabels: ['축구', '농구', '수영', '배드민턴'],
      graphCounts: [6, 3, 5, 4],
      graphMax: 7,
      caption: '좋아하는 운동별 학생 수 (○ 1개 = 1명)'
    },
    answer: '3',
    displayAnswer: '3명 (6 - 3 = 3)',
    hint: '축구 학생 수(6명)에서 농구 학생 수(3명)를 빼 보세요: 6 - 3 = ?',
    explanation: '축구 6명에서 농구 3명을 빼면 6 - 3 = 3명이므로 3명 더 많습니다.'
  },
  'sem2-ch5-b5': {
    id: 'sem2-ch5-b5-sim',
    chapterId: 'sem2-ch5',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '✨[유사 문제] 표의 빈칸 구하기!',
    question: '다음 표에서 전체 학생 수가 24명일 때, O형인 학생은 몇 명일까요? (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['혈액형', 'A형', 'B형', 'AB형', 'O형', '합계'],
      tableRows: [
        ['학생 수(명)', 7, 5, 3, '빈칸', 24]
      ],
      caption: '우석이네 반 학생들의 혈액형별 학생 수'
    },
    answer: '9',
    displayAnswer: '9명 (24 - 15 = 9)',
    hint: '전체 24명에서 A형(7명), B형(5명), AB형(3명)의 합(15명)을 빼 보세요.',
    explanation: '7 + 5 + 3 = 15명이고, 전체 24명에서 15명을 빼면 24 - 15 = 9명이므로 O형은 9명입니다.'
  },

  // ==========================================
  // [2학기 6단원: 규칙 찾기] 규칙의 미궁 (PRD 예시 반영)
  // ==========================================
  'sem2-ch6-b1': {
    id: 'sem2-ch6-b1-sim',
    chapterId: 'sem2-ch6',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제 - PRD 핵심] 다음 문을 여는 모양 규칙!',
    question: '[ ★, ◆, ♠, ★, ◆, ♠, ★, ( 빈칸 ) ] 에서 다음 문을 열기 위해 빈칸에 들어갈 알맞은 모양은 무엇일까요?',
    visual: {
      type: 'pattern',
      items: ['★', '◆', '♠', '★', '◆', '♠', '★', '?'],
      caption: '미궁의 반복 타일 규칙'
    },
    options: ['◆ (다이아몬드)', '★ (별)', '♠ (스페이드)', '● (동그라미)'],
    answer: '◆ (다이아몬드)',
    displayAnswer: '◆ (다이아몬드)',
    hint: '★, ◆, ♠ 3개의 무늬가 반복되고 있어요. ★ 다음에는 어떤 무늬가 오나요?',
    explanation: '★, ◆, ♠ 가 차례로 반복되므로 ★ 바로 다음에는 ◆(다이아몬드)가 옵니다.'
  },
  'sem2-ch6-b2': {
    id: 'sem2-ch6-b2-sim',
    chapterId: 'sem2-ch6',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 덧셈표 세로줄 규칙!',
    question: '덧셈표에서 같은 세로줄을 따라 아래로 내려갈수록 나타나는 규칙은 무엇일까요? (예: 1+1=2, 2+1=3, 3+1=4, 4+1=5)',
    options: [
      '1씩 커지는 규칙',
      '2씩 작아지는 규칙',
      '항상 10이 되는 규칙',
      '수가 뒤죽박죽인 규칙'
    ],
    answer: '1씩 커지는 규칙',
    displayAnswer: '1씩 커지는 규칙',
    hint: '2, 3, 4, 5... 아래로 갈수록 수가 1씩 어떻게 되나요?',
    explanation: '더해지는 수가 1씩 커지므로 아래로 내려갈수록 1씩 커지는 규칙이 있습니다.'
  },
  'sem2-ch6-b3': {
    id: 'sem2-ch6-b3-sim',
    chapterId: 'sem2-ch6',
    level: 'basic',
    type: 'choice',
    storyContext: '✨[유사 문제] 2시간씩 늘어나는 시각 규칙!',
    question: '시각이 일정한 규칙으로 흐르고 있습니다: [ 1시 ➡ 3시 ➡ 5시 ➡ ( 빈칸 ) ] 빈칸에 올 시각은 몇 시일까요?',
    options: ['7시', '6시', '8시', '9시'],
    answer: '7시',
    displayAnswer: '7시',
    hint: '시각이 2시간씩 늘어나고 있어요. 5시에서 2시간 뒤는 몇 시일까요?',
    explanation: '2시간씩 늘어나는 규칙이므로 5시의 2시간 뒤는 7시입니다.'
  },
  'sem2-ch6-b4': {
    id: 'sem2-ch6-b4-sim',
    chapterId: 'sem2-ch6',
    level: 'basic',
    type: 'number',
    storyContext: '✨[유사 문제] 10씩 커지는 수의 배열 규칙!',
    question: '규칙에 따라 빈칸에 들어갈 수는 얼마일까요? [ 24, 34, 44, ( 빈칸 ), 64 ] (숫자로 쓰세요)',
    answer: '54',
    displayAnswer: '54',
    hint: '십의 자리가 2, 3, 4... 1씩(10씩) 커지고 있어요!',
    explanation: '10씩 커지는 규칙이므로 44 다음에는 54가 옵니다.'
  },
  'sem2-ch6-b5': {
    id: 'sem2-ch6-b5-sim',
    chapterId: 'sem2-ch6',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '✨[유사 문제] 구슬 개수의 규칙!',
    question: '마법 구슬이 [ 2개 ➡ 4개 ➡ 6개 ➡ 8개 ➡ ( 빈칸 ) ] 으로 늘어나고 있습니다. 빈칸에 들어갈 구슬은 몇 개일까요? (숫자만 쓰세요)',
    answer: '10',
    displayAnswer: '10개 (2개씩 늘어나는 규칙)',
    hint: '구슬이 2개씩 늘어나고 있어요. 8 다음에 2를 더해보세요!',
    explanation: '2개씩 늘어나는 규칙이므로 8 + 2 = 10개입니다.'
  }
};

/**
 * 특정 기본 문제 ID에 대응되는 유사 문제를 조회합니다.
 */
export function getSimilarProblem(problemId: string): Problem | undefined {
  return SIMILAR_PROBLEMS[problemId];
}

