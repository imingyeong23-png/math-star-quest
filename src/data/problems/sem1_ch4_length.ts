import { Problem } from '../../types';

export const sem1Ch4Problems: Problem[] = [
  // 기본 문제 5문항 중 3문항(60%) 주관식
  {
    id: 'sem1-ch4-b1',
    chapterId: 'sem1-ch4',
    level: 'basic',
    type: 'choice',
    storyContext: '길이 계곡의 마법 자로 물건을 바르게 재는 법!',
    question: '자로 연필의 길이를 바르게 잰 방법은 어느 것일까요?',
    options: [
      '연필의 한쪽 끝을 자의 숫자 0 눈금에 정확히 맞춘다.',
      '연필의 한쪽 끝을 자의 숫자 1 눈금에 맞춘다.',
      '연필의 가운데를 자의 0 눈금에 맞춘다.',
      '자의 눈금과 상관없이 아무 곳이나 대고 잰다.'
    ],
    answer: '연필의 한쪽 끝을 자의 숫자 0 눈금에 정확히 맞춘다.',
    displayAnswer: '연필의 한쪽 끝을 자의 숫자 0 눈금에 정확히 맞춘다.',
    hint: '길이가 시작되는 시작점인 0 눈금에 한쪽 끝을 맞추어야 해요.',
    explanation: '물건의 길이를 잴 때는 물건의 한쪽 끝을 자의 0 눈금에 맞추고 다른 쪽 끝이 가리키는 눈금을 읽어야 합니다.'
  },
  {
    id: 'sem1-ch4-b2',
    chapterId: 'sem1-ch4',
    level: 'basic',
    type: 'number',
    unit: 'cm',
    storyContext: '계곡을 건너기 위한 마법 밧줄의 길이 읽기!',
    question: '1cm 가 7번 들어간 밧줄의 길이는 몇 cm일까요? (숫자만 쓰세요)',
    visual: {
      type: 'ruler',
      startCm: 0,
      lengthCm: 7,
      endCm: 7,
      objectName: '마법 밧줄',
      caption: '자의 눈금으로 잰 밧줄'
    },
    answer: '7',
    displayAnswer: '7cm',
    hint: '1cm가 1번이면 1cm, 2번이면 2cm... 7번이면 몇 cm일까요?',
    explanation: '1cm가 7번 들어간 길이는 7cm(칠 센티미터)입니다.'
  },
  {
    id: 'sem1-ch4-b3',
    chapterId: 'sem1-ch4',
    level: 'basic',
    type: 'number',
    unit: 'cm',
    storyContext: '자의 2눈금부터 시작된 마법 못의 길이!',
    question: '자의 2 눈금에서 시작하여 8 눈금에서 끝난 마법 못의 실제 길이는 몇 cm일까요? (숫자만 쓰세요)',
    visual: {
      type: 'ruler',
      startCm: 2,
      lengthCm: 6,
      endCm: 8,
      objectName: '마법 못',
      caption: '자의 눈금으로 잰 마법 못'
    },
    answer: '6',
    displayAnswer: '6cm (8 - 2 = 6cm)',
    hint: '못의 끝 눈금(8)에서 시작 눈금(2)을 빼거나, 두 눈금 사이에 1cm가 몇 번 들어가는지 세어보세요.',
    explanation: '2부터 8까지는 1cm가 6번 들어가므로 (8 - 2 = 6) 못의 길이는 6cm입니다.'
  },
  {
    id: 'sem1-ch4-b4',
    chapterId: 'sem1-ch4',
    level: 'basic',
    type: 'choice',
    storyContext: '탐험 도구들의 길이 비교하기!',
    question: '다음 중 길이가 가장 긴 것은 어느 것일까요? [ ㉠ 1cm가 9번, ㉡ 11cm, ㉢ 10 센티미터 ]',
    options: ['㉠ (1cm가 9번)', '㉡ (11cm)', '㉢ (10 센티미터)', '모두 길이가 같다'],
    answer: '㉡ (11cm)',
    displayAnswer: '㉡ (11cm)',
    hint: '㉠은 9cm, ㉡은 11cm, ㉢은 10cm예요. 가장 큰 숫자를 가진 것을 골라보세요.',
    explanation: '㉠은 9cm, ㉢은 10cm이므로 11cm인 ㉡이 가장 깁니다.'
  },
  {
    id: 'sem1-ch4-b5',
    chapterId: 'sem1-ch4',
    level: 'basic',
    type: 'number',
    unit: 'cm',
    storyContext: '탐험선 수리에 필요한 마법 테이프 길이 비교!',
    question: '수학별 탐험선에 필요한 파란색 테이프는 14cm이고, 빨간색 테이프는 9cm입니다. 파란색 테이프는 빨간색 테이프보다 몇 cm 더 길까요? (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['테이프 종류', '파란색 테이프', '빨간색 테이프'],
      tableRows: [
        ['길이', '14cm', '9cm']
      ],
      caption: '탐험선 수리에 사용할 마법 테이프의 길이'
    },
    answer: '5',
    displayAnswer: '5cm (14 - 9 = 5cm)',
    hint: '파란색 테이프(14cm)의 길이에서 빨간색 테이프(9cm)의 길이를 빼보세요. (14 - 9 = ?)',
    explanation: '파란색 테이프(14cm)에서 빨간색 테이프(9cm)를 빼면 14 - 9 = 5cm입니다. 따라서 파란색 테이프가 5cm 더 깁니다.'
  },

  // 도전 문제
  {
    id: 'sem1-ch4-c1',
    chapterId: 'sem1-ch4',
    level: 'challenge',
    type: 'number',
    unit: 'cm',
    storyContext: '★도전 미션★ 막대를 이어 10cm 만들기!',
    question: '2cm 막대 2개와 3cm 막대 2개를 겹치지 않게 이어 붙였습니다. 이 막대의 전체 길이는 몇 cm일까요? (숫자만 쓰세요)',
    answer: '10',
    displayAnswer: '10cm (4 + 6 = 10cm)',
    hint: '2cm 2개는 4cm, 3cm 2개는 6cm예요. 4cm + 6cm = ?',
    explanation: '2cm × 2 = 4cm, 3cm × 2 = 6cm이므로 4cm + 6cm = 10cm입니다.'
  },
  {
    id: 'sem1-ch4-c2',
    chapterId: 'sem1-ch4',
    level: 'challenge',
    type: 'choice',
    storyContext: '★도전 미션★ 어림하기와 실제 길이 비교!',
    question: '실제 길이가 약 70cm 인 물건으로 가장 알맞은 것은 어느 것일까요?',
    options: ['빨대', '휴대전화', '동전', '어린이용 야구 방망이'],
    answer: '어린이용 야구 방망이',
    displayAnswer: '어린이용 야구 방망이 (약 70cm)',
    hint: '빨대나 휴대전화는 약 10~15cm 정도예요. 70cm는 초등학생 팔 길이보다 조금 더 길어요!',
    explanation: '빨대나 휴대전화는 약 10~15cm이고, 야구 방망이는 약 70cm로 가장 알맞습니다.'
  },

  // 기초 다지기 문제
  {
    id: 'sem1-ch4-f1',
    chapterId: 'sem1-ch4',
    level: 'foundation',
    type: 'choice',
    storyContext: '🌱기초 다지기🌱 1cm 단위 읽기',
    question: '1cm 를 한글로 바르게 읽은 것은 무엇일까요?',
    options: ['일 밀리미터', '일 센티미터', '일 미터', '일 킬로미터'],
    answer: '일 센티미터',
    displayAnswer: '일 센티미터',
    hint: 'cm는 "센티미터"라고 읽어요.',
    explanation: '1cm는 "일 센티미터"라고 읽습니다.'
  },
  {
    id: 'sem1-ch4-f2',
    chapterId: 'sem1-ch4',
    level: 'foundation',
    type: 'number',
    unit: 'cm',
    storyContext: '🌱기초 다지기🌱 자의 0부터 재기',
    question: '자의 0부터 4까지 닿은 지우개의 길이는 몇 cm일까요? (숫자만 쓰세요)',
    answer: '4',
    displayAnswer: '4cm',
    hint: '0에서 시작했으므로 끝난 눈금의 숫자가 바로 길이예요.',
    explanation: '0부터 4까지이므로 지우개의 길이는 4cm입니다.'
  }
];
