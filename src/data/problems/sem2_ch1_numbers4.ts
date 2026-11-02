import { Problem } from '../../types';

export const sem2Ch1Problems: Problem[] = [
  // 기본 문제 5문항 중 4문항(80%) 주관식
  {
    id: 'sem2-ch1-b1',
    chapterId: 'sem2-ch1',
    level: 'basic',
    type: 'number',
    unit: '',
    storyContext: '천의 왕국으로 통하는 황금 열쇠 암호!',
    question: '900보다 100 큰 수는 무엇일까요? (숫자로 쓰세요)',
    answer: '1000',
    displayAnswer: '1000',
    hint: '100이 9개에서 1개 더 늘어나면 100이 10개가 돼요. 100이 10개이면?',
    explanation: '900보다 100 큰 수는 1000(천)입니다.'
  },
  {
    id: 'sem2-ch1-b2',
    chapterId: 'sem2-ch1',
    level: 'basic',
    type: 'number',
    unit: '원',
    storyContext: '천공의 성 보물 주머니 채우기!',
    question: '주머니에 100원짜리 동전이 8개 들어 있습니다. 1000원이 되려면 얼마가 더 필요할까요? (숫자만 쓰세요)',
    visual: {
      type: 'coins',
      coins100: 8,
      caption: '현재 100원 동전 8개 (800원)'
    },
    answer: '200',
    displayAnswer: '200원',
    hint: '100원짜리 8개는 800원이에요. 800원에서 1000원이 되려면 얼마를 더 채워야 할까요?',
    explanation: '100원이 8개면 800원이고, 1000원이 되려면 1000 - 800 = 200원이 더 필요합니다.'
  },
  {
    id: 'sem2-ch1-b3',
    chapterId: 'sem2-ch1',
    level: 'basic',
    type: 'number',
    unit: '',
    storyContext: '천공의 성 계단의 10씩 뛰어세기!',
    question: '수를 10씩 뛰어 세었을 때 빈칸에 들어갈 수는 얼마일까요? [ 3775 - 3785 - 3795 - ( 빈칸 ) ]',
    answer: '3805',
    displayAnswer: '3805',
    hint: '십의 자리가 7, 8, 9로 커지다가 10이 되면 백의 자리가 7에서 8로 받아올림돼요!',
    explanation: '3795에서 10을 더하면 십의 자리가 10이 되어 백의 자리로 1이 올라가므로 3805가 됩니다.'
  },
  {
    id: 'sem2-ch1-b4',
    chapterId: 'sem2-ch1',
    level: 'basic',
    type: 'number',
    unit: '',
    storyContext: '네 자리 수 자릿값 수수께끼!',
    question: '7196에서 천의 자리 숫자 7이 나타내는 값은 얼마일까요? (숫자로 쓰세요)',
    answer: '7000',
    displayAnswer: '7000',
    hint: '7은 가장 왼쪽인 천의 자리에 있어요. 1000이 7개라는 뜻이에요.',
    explanation: '7196에서 천의 자리 숫자 7은 7000을 나타냅니다.'
  },
  {
    id: 'sem2-ch1-b5',
    chapterId: 'sem2-ch1',
    level: 'basic',
    type: 'choice',
    storyContext: '네 자리 수 한글 읽기 쓰기!',
    question: '수 삼천팔백오십이 를 숫자로 바르게 쓴 것은 어느 것일까요?',
    options: ['3825', '3852', '3582', '38052'],
    answer: '3852',
    displayAnswer: '3852',
    hint: '천의 자리는 3, 백의 자리는 8, 십의 자리는 5, 일의 자리는 2예요.',
    explanation: '삼천(3000) + 팔백(800) + 오십(50) + 이(2) = 3852입니다.'
  },

  // 도전 문제
  {
    id: 'sem2-ch1-c1',
    chapterId: 'sem2-ch1',
    level: 'challenge',
    type: 'number',
    unit: '',
    storyContext: '★도전 미션★ 부등식을 만족하는 가장 작은 수!',
    question: '1부터 9까지의 수 중에서 □ 안에 들어갈 수 있는 가장 작은 수는 무엇일까요? [ 5□21 > 5749 ]',
    answer: '8',
    displayAnswer: '8',
    hint: '백의 자리를 비교해 보세요. 만약 □가 7이면 5721이 되어 5749보다 작아져요. 7보다 커야 해요!',
    explanation: '천의 자리가 5로 같고, 십의 자리가 2로 4보다 작으므로 5□21이 더 크려면 백의 자리 □는 7보다 큰 8 또는 9이어야 합니다. 따라서 가장 작은 수는 8입니다.'
  },
  {
    id: 'sem2-ch1-c2',
    chapterId: 'sem2-ch1',
    level: 'challenge',
    type: 'number',
    unit: '',
    storyContext: '★도전 미션★ 거꾸로 뛰어세기 역산!',
    question: '어떤 수부터 100씩 4번 뛰어 센 수가 4285였다면, 처음 어떤 수는 얼마였을까요? (숫자로 쓰세요)',
    answer: '3885',
    displayAnswer: '3885',
    hint: '100씩 4번 뛰어 세었으므로 400이 커진 거예요. 4285에서 400을 빼보세요!',
    explanation: '4285에서 100씩 4번(400) 거꾸로 뛰어세면 4285 - 400 = 3885가 됩니다.'
  },

  // 기초 다지기 문제
  {
    id: 'sem2-ch1-f1',
    chapterId: 'sem2-ch1',
    level: 'foundation',
    type: 'number',
    unit: '',
    storyContext: '🌱기초 다지기🌱 1000 알아보기',
    question: '100이 10개이면 얼마일까요? (숫자로 쓰세요)',
    answer: '1000',
    displayAnswer: '1000',
    hint: '100, 200, 300, ... 900 다음 수는 1000(천)이에요.',
    explanation: '100이 10개이면 1000(천)입니다.'
  },
  {
    id: 'sem2-ch1-f2',
    chapterId: 'sem2-ch1',
    level: 'foundation',
    type: 'number',
    unit: '',
    storyContext: '🌱기초 다지기🌱 네 자리 수 만들기',
    question: '1000이 4개, 100이 5개, 10이 7개, 1이 3개인 수는 얼마일까요? (숫자로 쓰세요)',
    answer: '4573',
    displayAnswer: '4573',
    hint: '천의 자리는 4, 백의 자리는 5, 십의 자리는 7, 일의 자리는 3이에요.',
    explanation: '4000 + 500 + 70 + 3 = 4573입니다.'
  }
];
