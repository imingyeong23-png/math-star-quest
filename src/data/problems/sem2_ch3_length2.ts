import { Problem } from '../../types';

export const sem2Ch3Problems: Problem[] = [
  // 기본 문제 5문항 중 3문항(60%) 주관식
  {
    id: 'sem2-ch3-b1',
    chapterId: 'sem2-ch3',
    level: 'basic',
    type: 'number',
    unit: '번',
    storyContext: '무지개 다리를 잇는 마법 단위의 기본 약속!',
    question: '1m 는 1cm를 몇 번 이은 길이와 같을까요? (숫자만 쓰세요)',
    answer: '100',
    displayAnswer: '100번 (1m = 100cm)',
    hint: '100cm가 모여 1m가 돼요. 1cm가 몇 번 모여야 할까요?',
    explanation: '1m는 100cm이므로, 1cm를 100번 이은 것과 같습니다.'
  },
  {
    id: 'sem2-ch3-b2',
    chapterId: 'sem2-ch3',
    level: 'basic',
    type: 'choice',
    storyContext: '다리 건설 도면의 길이를 잘못 나타낸 사람 찾기!',
    question: '다음 중 길이를 잘못 바꾼 사람은 누구일까요?',
    options: [
      '수진: 417cm = 4m 17cm',
      '민욱: 9m 2cm = 92cm',
      '지호: 300cm = 3m',
      '하은: 2m 50cm = 250cm'
    ],
    answer: '민욱: 9m 2cm = 92cm',
    displayAnswer: '민욱 (9m 2cm = 902cm이어야 해요!)',
    hint: '9m는 900cm예요! 900cm에 2cm를 더하면 902cm가 되어야 해요.',
    explanation: '9m 2cm = 900cm + 2cm = 902cm이므로 92cm로 나타낸 민욱이가 잘못되었습니다.'
  },
  {
    id: 'sem2-ch3-b3',
    chapterId: 'sem2-ch3',
    level: 'basic',
    type: 'number',
    unit: 'cm',
    storyContext: '무지개 다리 판자 길이의 합 구하기!',
    question: '4m 20cm 인 판자와 3m 60cm 인 판자를 이어 붙였습니다. 두 판자의 길이의 합은 모두 몇 cm일까요? (숫자만 쓰세요)',
    answer: '780',
    displayAnswer: '780cm (7m 80cm)',
    hint: '4m 20cm는 420cm이고, 3m 60cm는 360cm예요. 420 + 360 = ?',
    explanation: '420cm + 360cm = 780cm (또는 7m 80cm)입니다.'
  },
  {
    id: 'sem2-ch3-b4',
    chapterId: 'sem2-ch3',
    level: 'basic',
    type: 'choice',
    storyContext: '탐험 장비에 알맞은 단위 고르기!',
    question: '탐험용 헬리콥터의 길이는 약 15 ( □ ) 입니다. 빈칸에 들어갈 알맞은 단위는 무엇일까요?',
    options: ['cm', 'm', 'kg', '시'],
    answer: 'm',
    displayAnswer: 'm (미터)',
    hint: '15cm는 손바닥보다 조금 큰 정도예요. 커다란 헬리콥터의 길이는 어떤 단위가 알맞을까요?',
    explanation: '헬리콥터는 큰 탈것이므로 길이가 약 15m가 알맞습니다.'
  },
  {
    id: 'sem2-ch3-b5',
    chapterId: 'sem2-ch3',
    level: 'basic',
    type: 'number',
    unit: 'cm',
    storyContext: '가장 긴 무지개 밧줄 찾기!',
    question: '[ 3m 50cm, 305cm, 349cm, 3m 92cm ] 중에서 가장 긴 길이는 몇 cm일까요? (숫자만 쓰세요)',
    answer: '392',
    displayAnswer: '392cm (3m 92cm)',
    hint: '3m 92cm는 392cm로 가장 길어요.',
    explanation: '3m 92cm = 392cm로 가장 깁니다.'
  },

  // 도전 문제
  {
    id: 'sem2-ch3-c1',
    chapterId: 'sem2-ch3',
    level: 'challenge',
    type: 'number',
    unit: 'cm',
    storyContext: '★도전 미션★ 동물 키 차이 계산하기!',
    question: '찬희의 키는 1m 42cm이고, 아기 기린의 키는 4m 95cm입니다. 기린의 키는 찬희의 키보다 몇 cm 더 클까요? (숫자만 쓰세요)',
    answer: '353',
    displayAnswer: '353cm (3m 53cm)',
    hint: '기린 키 495cm에서 찬희 키 142cm를 빼보세요: 495 - 142 = ?',
    explanation: '495cm - 142cm = 353cm (3m 53cm) 더 큽니다.'
  },
  {
    id: 'sem2-ch3-c2',
    chapterId: 'sem2-ch3',
    level: 'challenge',
    type: 'number',
    unit: '개',
    storyContext: '★도전 미션★ 1m보다 긴 물건 세기!',
    question: '다음 물건 중 실제 길이가 1m보다 긴 것은 모두 몇 개일까요? [ 냄비의 길이, 버스의 길이, 아버지의 키, 방문의 높이, 휴대 전화의 길이 ] (숫자만 쓰세요)',
    answer: '3',
    displayAnswer: '3개 (버스의 길이, 아버지의 키, 방문의 높이)',
    hint: '버스의 길이, 아버지의 키, 방문의 높이는 1m보다 훨씬 길어요!',
    explanation: '버스의 길이, 아버지의 키, 방문의 높이의 3개가 1m보다 깁니다.'
  },

  // 기초 다지기 문제
  {
    id: 'sem2-ch3-f1',
    chapterId: 'sem2-ch3',
    level: 'foundation',
    type: 'choice',
    storyContext: '🌱기초 다지기🌱 길이 읽기',
    question: '2m 80cm 를 바르게 읽은 것은 무엇일까요?',
    options: [
      '이 미터 팔십 센티미터',
      '이 센티미터 팔십 미터',
      '이백 팔십 미터',
      '이십 미터 팔 센티미터'
    ],
    answer: '이 미터 팔십 센티미터',
    displayAnswer: '이 미터 팔십 센티미터',
    hint: 'm는 미터, cm는 센티미터라고 차례대로 읽어요.',
    explanation: '2m 80cm는 "이 미터 팔십 센티미터"라고 읽습니다.'
  },
  {
    id: 'sem2-ch3-f2',
    chapterId: 'sem2-ch3',
    level: 'foundation',
    type: 'number',
    unit: 'm',
    storyContext: '🌱기초 다지기🌱 100cm는 몇 m',
    question: '200cm 는 몇 m 일까요? (숫자만 쓰세요)',
    answer: '2',
    displayAnswer: '2m',
    hint: '100cm가 1m이므로 200cm는 2m예요.',
    explanation: '100cm = 1m이므로 200cm = 2m입니다.'
  }
];
