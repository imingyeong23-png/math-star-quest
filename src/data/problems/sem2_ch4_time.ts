import { Problem } from '../../types';

export const sem2Ch4Problems: Problem[] = [
  // 기본 문제 5문항 (단원평가 고난도 문장제 및 주관식 반영)
  {
    id: 'sem2-ch4-b1',
    chapterId: 'sem2-ch4',
    level: 'basic',
    type: 'choice',
    storyContext: '멈춰버린 시계탑의 첫 번째 톱니바퀴 암호!',
    question: '그림의 시계가 가리키는 시각은 몇 시 몇 분일까요?',
    visual: {
      type: 'clock',
      hour: 2,
      minute: 15,
      caption: '짧은 바늘은 2를 조금 지나고, 긴 바늘은 3을 가리킵니다.'
    },
    options: ['2시 3분', '2시 15분', '3시 10분', '3시 15분'],
    answer: '2시 15분',
    displayAnswer: '2시 15분',
    hint: '짧은 바늘은 "시"를 나타내어 2를 지났고, 긴 바늘은 "분"을 나타내어 3(5분씩 3번 = 15분)을 가리켜요!',
    explanation: '짧은 바늘이 2와 3 사이에 있으므로 2시이고, 긴 바늘이 숫자 3을 가리키므로 5 × 3 = 15분입니다. 따라서 2시 15분입니다.'
  },
  {
    id: 'sem2-ch4-b2',
    chapterId: 'sem2-ch4',
    level: 'basic',
    type: 'choice',
    storyContext: '성문을 열 수 있는 시간 계산 주문이에요! (PRD 핵심 문항)',
    question: '오후 3시 20분에서 40분 뒤는 몇 시일까요?',
    visual: {
      type: 'clock',
      hour: 3,
      minute: 20,
      caption: '현재 시각: 오후 3시 20분'
    },
    options: ['오후 3시 50분', '오후 4시', '오후 4시 20분', '오후 5시'],
    answer: '오후 4시',
    displayAnswer: '오후 4시',
    hint: '20분에 40분을 더하면 60분이 돼요. 60분은 1시간과 같으므로 3시에서 1시간이 지나 몇 시가 될까요?',
    explanation: '20분 + 40분 = 60분입니다. 60분은 1시간이므로 3시보다 1시간 뒤인 "오후 4시"가 됩니다.'
  },
  {
    id: 'sem2-ch4-b3',
    chapterId: 'sem2-ch4',
    level: 'basic',
    type: 'number',
    unit: '분',
    storyContext: '시간과 분 단위 변환 마법!',
    question: '1시간 30분 은 몇 분과 같을까요? (숫자만 쓰세요)',
    answer: '90',
    displayAnswer: '90분 (60분 + 30분 = 90분)',
    hint: '1시간은 60분이에요. 60분에 30분을 더해보세요!',
    explanation: '1시간은 60분이므로, 60분 + 30분 = 90분입니다.'
  },
  {
    id: 'sem2-ch4-b4',
    chapterId: 'sem2-ch4',
    level: 'basic',
    type: 'number',
    unit: '시간',
    storyContext: '하루의 시간 계산!',
    question: '하루는 모두 몇 시간일까요? (숫자만 쓰세요)',
    answer: '24',
    displayAnswer: '24시간',
    hint: '오전 12시간과 오후 12시간을 합치면 하루는 몇 시간일까요?',
    explanation: '오전 12시간 + 오후 12시간 = 하루 24시간입니다.'
  },
  {
    id: 'sem2-ch4-b5',
    chapterId: 'sem2-ch4',
    level: 'basic',
    type: 'choice',
    storyContext: '오전과 오후의 활동 구별하기!',
    question: '다음 중 오전에 한 일로 알맞은 것은 어느 것일까요?',
    options: [
      '아침 8시에 학교에 갔습니다.',
      '낮 1시에 점심을 먹었습니다.',
      '밤 9시에 일기를 썼습니다.',
      '저녁 7시에 저녁밥을 먹었습니다.'
    ],
    answer: '아침 8시에 학교에 갔습니다.',
    displayAnswer: '아침 8시에 학교에 갔습니다. (오전)',
    hint: '밤 12시부터 낮 12시까지가 오전이에요. 아침 8시는 낮 12시 이전이므로 오전이에요!',
    explanation: '아침 8시는 낮 12시 이전이므로 오전에 해당합니다. 낮 1시, 저녁 7시, 밤 9시는 모두 오후입니다.'
  },

  // 도전 문제
  {
    id: 'sem2-ch4-c1',
    chapterId: 'sem2-ch4',
    level: 'challenge',
    type: 'number',
    unit: '분',
    storyContext: '★도전 미션★ 걸린 시간 구하기 문장제!',
    question: '민우는 오후 2시 10분부터 수학 탐험을 시작하여 오후 2시 55분에 끝마쳤습니다. 민우가 공부한 시간은 몇 분일까요? (숫자만 쓰세요)',
    answer: '45',
    displayAnswer: '45분 (55 - 10 = 45분)',
    hint: '끝난 시각의 분(55분)에서 시작한 시각의 분(10분)을 빼보세요: 55 - 10 = ?',
    explanation: '55분 - 10분 = 45분이므로 민우가 공부한 시간은 45분입니다.'
  },
  {
    id: 'sem2-ch4-c2',
    chapterId: 'sem2-ch4',
    level: 'challenge',
    type: 'choice',
    storyContext: '★도전 미션★ 1시간 30분 전의 시각 찾기!',
    question: '지금 시각이 오후 5시 30분입니다. 1시간 30분 전의 시각은 몇 시였을까요?',
    options: ['오후 3시', '오후 3시 30분', '오후 4시', '오후 4시 30분'],
    answer: '오후 4시',
    displayAnswer: '오후 4시',
    hint: '먼저 30분 전은 오후 5시이고, 거기서 1시간을 더 거꾸로 가면 몇 시일까요?',
    explanation: '5시 30분에서 30분을 빼면 5시가 되고, 1시간 전으로 더 가면 오후 4시가 됩니다.'
  },

  // 기초 다지기 문제
  {
    id: 'sem2-ch4-f1',
    chapterId: 'sem2-ch4',
    level: 'foundation',
    type: 'number',
    unit: '분',
    storyContext: '🌱기초 다지기🌱 1시간은 몇 분',
    question: '1시간은 몇 분일까요? (숫자만 쓰세요)',
    answer: '60',
    displayAnswer: '60분',
    hint: '긴 바늘이 시계를 한 바퀴 다 돌면 몇 분일까요?',
    explanation: '1시간은 60분입니다.'
  },
  {
    id: 'sem2-ch4-f2',
    chapterId: 'sem2-ch4',
    level: 'foundation',
    type: 'choice',
    storyContext: '🌱기초 다지기🌱 정각 시계 읽기',
    question: '짧은 바늘이 7을 가리키고, 긴 바늘이 12를 가리키면 몇 시일까요?',
    visual: {
      type: 'clock',
      hour: 7,
      minute: 0,
      caption: '짧은 바늘은 7, 긴 바늘은 12'
    },
    options: ['6시', '7시', '8시', '12시'],
    answer: '7시',
    displayAnswer: '7시 (7시 정각)',
    hint: '긴 바늘이 12를 가리킬 때는 정각이에요. 짧은 바늘이 가리키는 숫자가 시가 돼요.',
    explanation: '긴 바늘이 12를 가리키고 짧은 바늘이 7을 가리키므로 7시입니다.'
  }
];
