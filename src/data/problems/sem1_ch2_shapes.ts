import { Problem } from '../../types';

export const sem1Ch2Problems: Problem[] = [
  // 기본 문제 5문항 (단원평가 고난도 문장제 및 주관식 반영)
  {
    id: 'sem1-ch2-b1',
    chapterId: 'sem1-ch2',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '도형 숲 요정의 칠교판 조각 맞추기!',
    question: '7개의 조각으로 이루어진 칠교판에서 삼각형 모양의 조각은 모두 몇 개일까요? (숫자로 쓰세요)',
    visual: {
      type: 'shapes',
      shapeType: 'tangram',
      caption: '7개의 조각으로 이루어진 칠교판'
    },
    answer: '5',
    displayAnswer: '5개',
    hint: '칠교판에는 큰 삼각형 2개, 중간 삼각형 1개, 작은 삼각형 2개가 들어 있어요.',
    explanation: '칠교판에는 큰 삼각형 2개, 중간 삼각형 1개, 작은 삼각형 2개로 삼각형 조각이 총 5개 있습니다.'
  },
  {
    id: 'sem1-ch2-b2',
    chapterId: 'sem1-ch2',
    level: 'basic',
    type: 'choice',
    storyContext: '숲속 호수에 뜬 원 모양 관찰하기!',
    question: '원 모양에 대한 설명으로 바른 것은 어느 것일까요?',
    options: [
      '곧은 선으로 둘러싸여 있습니다.',
      '어느 쪽에서 보아도 똑같이 동그란 모양입니다.',
      '뾰족한 꼭짓점이 1개 있습니다.',
      '변의 수가 3개입니다.'
    ],
    answer: '어느 쪽에서 보아도 똑같이 동그란 모양입니다.',
    displayAnswer: '어느 쪽에서 보아도 똑같이 동그란 모양입니다.',
    hint: '동전이나 바퀴처럼 둥근 원은 변이나 꼭짓점이 없어요.',
    explanation: '원은 굽은 선으로 되어 있어 꼭짓점과 변이 없고 어느 쪽에서 보아도 동그란 모양입니다.'
  },
  {
    id: 'sem1-ch2-b3',
    chapterId: 'sem1-ch2',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '삼각형 완성하기 선 잇기!',
    question: '종이 위에 곧은 선 1개가 그어져 있습니다. 이 선과 점들을 이어 삼각형 모양을 완성하려면 변을 몇 개 더 그려야 할까요? (숫자만 쓰세요)',
    answer: '2',
    displayAnswer: '2개',
    hint: '삼각형은 변이 모두 3개예요. 이미 1개의 변이 그려져 있으니 몇 개가 더 필요할까요?',
    explanation: '삼각형은 변이 3개이므로 이미 그려진 1개 외에 2개의 변을 더 그려야 합니다.'
  },
  {
    id: 'sem1-ch2-b4',
    chapterId: 'sem1-ch2',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '쌓기나무로 탑 쌓기 문장제!',
    question: '1층에 쌓기나무 4개를 정사각형 모양으로 놓고, 2층에 3개를 더 쌓았습니다. 사용한 쌓기나무는 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '7',
    displayAnswer: '7개',
    hint: '1층의 4개와 2층의 3개를 더해보세요: 4 + 3 = ?',
    explanation: '1층에 4개, 2층에 3개를 쌓았으므로 4 + 3 = 7개입니다.'
  },
  {
    id: 'sem1-ch2-b5',
    chapterId: 'sem1-ch2',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '도형의 변과 꼭짓점의 합 구하기!',
    question: '사각형의 변의 수와 오각형의 꼭짓점의 수를 더하면 모두 몇 개일까요? (숫자만 쓰세요)',
    answer: '9',
    displayAnswer: '9개 (4 + 5 = 9)',
    hint: '사각형의 변은 4개, 오각형의 꼭짓점은 5개예요. 두 수를 더해보세요!',
    explanation: '사각형의 변 4개 + 오각형의 꼭짓점 5개 = 9개입니다.'
  },

  // 도전 문제
  {
    id: 'sem1-ch2-c1',
    chapterId: 'sem1-ch2',
    level: 'challenge',
    type: 'number',
    unit: '개',
    storyContext: '★도전 미션★ 꼭짓점 수의 차 구하기!',
    question: '육각형의 꼭짓점 수와 삼각형의 꼭짓점 수의 차는 몇 개일까요? (숫자만 쓰세요)',
    answer: '3',
    displayAnswer: '3개 (6 - 3 = 3)',
    hint: '육각형의 꼭짓점은 6개, 삼각형의 꼭짓점은 3개예요. 6에서 3을 빼보세요!',
    explanation: '육각형 꼭짓점 6개 - 삼각형 꼭짓점 3개 = 3개입니다.'
  },
  {
    id: 'sem1-ch2-c2',
    chapterId: 'sem1-ch2',
    level: 'challenge',
    type: 'choice',
    storyContext: '★도전 미션★ 점선 자르기 후 도형 개수!',
    question: '정사각형 색종이를 대각선 점선을 따라 가위로 반듯하게 자르면 어떤 도형 몇 개가 만들어질까요?',
    options: [
      '삼각형 2개',
      '사각형 2개',
      '삼각형 4개',
      '오각형 1개'
    ],
    answer: '삼각형 2개',
    displayAnswer: '삼각형 2개',
    hint: '네모난 색종이를 마주 보는 꼭짓점끼리 대각선으로 자르면 세모 모양 2개가 나와요.',
    explanation: '정사각형을 대각선으로 자르면 삼각형 2개가 만들어집니다.'
  },

  // 기초 다지기 문제
  {
    id: 'sem1-ch2-f1',
    chapterId: 'sem1-ch2',
    level: 'foundation',
    type: 'number',
    unit: '개',
    storyContext: '🌱기초 다지기🌱 삼각형의 변의 수',
    question: '삼각형은 변이 몇 개일까요? (숫자만 쓰세요)',
    answer: '3',
    displayAnswer: '3개',
    hint: '세모 모양은 곧은 선(변)이 3개예요.',
    explanation: '삼각형은 변이 3개입니다.'
  },
  {
    id: 'sem1-ch2-f2',
    chapterId: 'sem1-ch2',
    level: 'foundation',
    type: 'number',
    unit: '개',
    storyContext: '🌱기초 다지기🌱 사각형의 꼭짓점 수',
    question: '사각형은 꼭짓점이 몇 개일까요? (숫자만 쓰세요)',
    answer: '4',
    displayAnswer: '4개',
    hint: '네모 모양은 뾰족한 꼭짓점이 4개예요.',
    explanation: '사각형은 꼭짓점이 4개입니다.'
  }
];
