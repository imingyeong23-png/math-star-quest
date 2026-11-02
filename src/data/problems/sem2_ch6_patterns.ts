import { Problem } from '../../types';

export const sem2Ch6Problems: Problem[] = [
  // 기본 문제 5문항
  {
    id: 'sem2-ch6-b1',
    chapterId: 'sem2-ch6',
    level: 'basic',
    type: 'choice',
    storyContext: '규칙의 미궁 바닥에 새겨진 반복 무늬 타일!',
    question: '[ ●, ■, ▲, ●, ■, ▲, ●, ( 빈칸 ) ] 에서 빈칸에 들어갈 알맞은 무늬는 무엇일까요?',
    visual: {
      type: 'pattern',
      items: ['●', '■', '▲', '●', '■', '▲', '●', '?'],
      caption: '반복되는 무늬 타일'
    },
    options: ['● (원)', '■ (사각형)', '▲ (삼각형)', '★ (별)'],
    answer: '■ (사각형)',
    displayAnswer: '■ (사각형)',
    hint: '●, ■, ▲ 세 가지 무늬가 차례대로 반복되고 있어요. ● 바로 다음에는 어떤 무늬가 오나요?',
    explanation: '●, ■, ▲ 가 반복되는 규칙이므로 ● 다음에는 ■(사각형)이 옵니다.'
  },
  {
    id: 'sem2-ch6-b2',
    chapterId: 'sem2-ch6',
    level: 'basic',
    type: 'choice',
    storyContext: '덧셈표 마법 석판의 가로 규칙!',
    question: '덧셈표에서 같은 가로줄을 따라 오른쪽으로 갈수록 나타나는 규칙은 무엇일까요? (예: 1+1=2, 1+2=3, 1+3=4, 1+4=5)',
    options: [
      '1씩 커지는 규칙',
      '2씩 커지는 규칙',
      '1씩 작아지는 규칙',
      '항상 수가 같은 규칙'
    ],
    answer: '1씩 커지는 규칙',
    displayAnswer: '1씩 커지는 규칙',
    hint: '2, 3, 4, 5... 오른쪽으로 갈수록 수가 얼마씩 늘어나고 있나요?',
    explanation: '더하는 수가 1씩 커지므로 오른쪽으로 갈수록 1씩 커지는 규칙이 있습니다.'
  },
  {
    id: 'sem2-ch6-b3',
    chapterId: 'sem2-ch6',
    level: 'basic',
    type: 'choice',
    storyContext: '미궁의 시간 마법 규칙!',
    question: '탐험 친구들이 규칙에 따라 시각을 말하고 있습니다. [ 3시 ➡ 6시 ➡ 9시 ➡ ( 빈칸 ) ] 빈칸에 알맞은 시각은 몇 시일까요?',
    options: ['10시', '11시', '12시', '1시'],
    answer: '12시',
    displayAnswer: '12시',
    hint: '시각이 3시간씩 늦어지고 있어요. 9시에서 3시간 뒤는 몇 시일까요?',
    explanation: '3시간씩 커지는 규칙이므로 9시보다 3시간 뒤는 12시입니다.'
  },
  {
    id: 'sem2-ch6-b4',
    chapterId: 'sem2-ch6',
    level: 'basic',
    type: 'choice',
    storyContext: '달력 속의 세로 규칙 찾기!',
    question: '달력에서 같은 요일(세로줄)에 있는 수들은 아래로 내려갈수록 얼마씩 커지는 규칙이 있을까요?',
    options: ['1씩', '5씩', '7씩', '10씩'],
    answer: '7씩',
    displayAnswer: '7씩',
    hint: '1주일은 7일이에요. 같은 요일이 다시 돌아오려면 며칠이 지나야 할까요?',
    explanation: '1주일은 7일이므로 달력에서 같은 요일의 수는 아래로 갈수록 7씩 커지는 규칙이 있습니다.'
  },
  {
    id: 'sem2-ch6-b5',
    chapterId: 'sem2-ch6',
    level: 'basic',
    type: 'choice',
    storyContext: '작아지는 수의 배열 규칙!',
    question: '[ 45, 40, 35, ( 빈칸 ), 25 ] 에서 빈칸에 들어갈 알맞은 수는 무엇일까요?',
    options: ['28', '30', '32', '34'],
    answer: '30',
    displayAnswer: '30',
    hint: '수가 5씩 작아지고 있어요. 35에서 5를 빼보세요! ( 35 - 5 = ? )',
    explanation: '5씩 작아지는 규칙이므로 35 다음 수는 35 - 5 = 30입니다.'
  },

  // 도전 문제 (심화 2문항)
  {
    id: 'sem2-ch6-c1',
    chapterId: 'sem2-ch6',
    level: 'challenge',
    type: 'choice',
    storyContext: '★도전 미션★ 달력의 대각선 ↘ 규칙!',
    question: '달력에서 오른쪽 아래 대각선( ↘ ) 방향으로 한 칸씩 이동할 때마다 수는 얼마씩 커질까요? (예: 일요일 1일 ➡ 월요일 9일 ➡ 화요일 17일)',
    options: ['6씩', '7씩', '8씩', '9씩'],
    answer: '8씩',
    displayAnswer: '8씩',
    hint: '아래로 가면 7 커지고, 오른쪽으로 한 칸 더 가니 1이 더 커져요 (7 + 1 = ?). 9 - 1 = 8!',
    explanation: '아래로 내려가면 7 커지고 오른쪽으로 1 커지므로, 대각선 ↘ 방향은 8씩 커지는 규칙입니다.'
  },
  {
    id: 'sem2-ch6-c2',
    chapterId: 'sem2-ch6',
    level: 'challenge',
    type: 'choice',
    storyContext: '★도전 미션★ 영화 시작 시각의 규칙!',
    question: '영화가 [ 1회: 오전 7시, 2회: 오전 9시 30분, 3회: 오후 12시 ] 에 시작합니다. 4회의 시작 시각은 몇 시 몇 분일까요?',
    options: ['오후 2시', '오후 2시 30분', '오후 3시', '오후 3시 30분'],
    answer: '오후 2시 30분',
    displayAnswer: '오후 2시 30분',
    hint: '시작 시각이 2시간 30분씩 늦어지고 있어요. 12시에서 2시간 30분 뒤는 몇 시일까요?',
    explanation: '시각이 2시간 30분씩 늘어나는 규칙이므로 오후 12시에서 2시간 30분 뒤는 오후 2시 30분입니다.'
  },

  // 기초 다지기 문제 (개념 2문항)
  {
    id: 'sem2-ch6-f1',
    chapterId: 'sem2-ch6',
    level: 'foundation',
    type: 'choice',
    storyContext: '🌱기초 다지기🌱 두 모양 반복 규칙',
    question: '[ 하트, 별, 하트, 별, 하트, ( 빈칸 ) ] 빈칸에 올 모양은 무엇일까요?',
    options: ['하트', '별', '달', '구름'],
    answer: '별',
    displayAnswer: '별',
    hint: '하트와 별이 번갈아 나오고 있어요. 하트 다음에는?',
    explanation: '하트와 별이 번갈아 나오는 규칙이므로 하트 다음에는 별이 옵니다.'
  },
  {
    id: 'sem2-ch6-f2',
    chapterId: 'sem2-ch6',
    level: 'foundation',
    type: 'choice',
    storyContext: '🌱기초 다지기🌱 3씩 커지는 규칙',
    question: '[ 3, 6, 9, 12, ( 빈칸 ) ] 빈칸에 들어갈 알맞은 수는 무엇일까요?',
    options: ['13', '14', '15', '16'],
    answer: '15',
    displayAnswer: '15',
    hint: '3씩 더해지고 있어요. 12 + 3 = ?',
    explanation: '3씩 커지는 규칙이므로 12 + 3 = 15입니다.'
  }
];
