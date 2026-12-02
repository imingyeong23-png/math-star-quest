import { BankProblem } from '../../types';

/**
 * 2022 개정 초등 2학년 수학 문제은행 - 2학기 5단원 표와 그래프
 * 총 20문항 (기초: 6문항, 기본: 10문항, 도전: 4문항)
 * 
 * [품질 및 교육과정 검증 기준]
 * 1. 문제 지문 내 정답 직접 노출 원천 차단 (학생이 실제 표/그래프를 읽고 해석하도록 출제)
 * 2. 9대 핵심 유형 완비: 표 읽기, 최댓값/최솟값, 수량 비교, 전체 수, 빈칸 역산, 그래프 읽기, 표-그래프 연결, 오류 찾기, 복합 추론
 * 3. 단원 핵심 데이터 반영: 좋아하는 꽃 조사 (장미 4, 무궁화 2, 튤립 5, 백합 1, 합계 12)
 * 4. 모든 문항에 정확한 visual (table, graph, table_and_graph) 데이터 탑재
 */
export const sem2Ch5Bank: BankProblem[] = [
  // =========================================================================
  // [기초 (Foundation) - 6문항]
  // =========================================================================
  {
    id: 'sem2-ch5-f1',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '표 읽기',
    level: 'foundation',
    type: 'number',
    unit: '명',
    storyContext: '🌱기초 다지기🌱 좋아하는 꽃 조사 표 읽기',
    question: '다음 표를 보고, 무궁화를 좋아하는 학생은 몇 명인지 구하세요. (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['꽃 이름', '장미', '무궁화', '튤립', '백합', '합계'],
      tableRows: [
        ['학생 수(명)', 4, 2, 5, 1, 12]
      ],
      caption: '좋아하는 꽃 조사 표'
    },
    answer: '2',
    displayAnswer: '2명',
    hint: '표에서 "무궁화" 칸 바로 아래에 적힌 숫자를 찾으세요.',
    explanation: '표에서 무궁화 아래에 적힌 학생 수는 2명입니다.',
    source: '2022 개정 교과서 5단원'
  },
  {
    id: 'sem2-ch5-f2',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '그래프 읽기',
    level: 'foundation',
    type: 'number',
    unit: '명',
    storyContext: '🌱기초 다지기🌱 꽃밭의 그래프 읽기',
    question: '다음 그래프를 보고, 튤립을 좋아하는 학생은 몇 명인지 구하세요. (숫자만 쓰세요)',
    visual: {
      type: 'graph',
      graphLabels: ['장미', '무궁화', '튤립', '백합'],
      graphCounts: [4, 2, 5, 1],
      graphMax: 5,
      caption: '좋아하는 꽃별 학생 수'
    },
    answer: '5',
    displayAnswer: '5명',
    hint: '튤립 칸에 그려진 동그라미(○)의 개수나 세로축 눈금을 확인하세요.',
    explanation: '튤립 칸의 동그라미(○)가 5개이므로 5명입니다.',
    source: '2022 개정 교과서 5단원'
  },
  {
    id: 'sem2-ch5-f3',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '표 읽기',
    level: 'foundation',
    type: 'number',
    unit: '명',
    storyContext: '🌱기초 다지기🌱 좋아하는 과일 표 읽기',
    question: '다음 표를 보고, 딸기를 좋아하는 학생은 몇 명인지 찾아 쓰세요. (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['과일', '사과', '포도', '딸기', '바나나', '합계'],
      tableRows: [
        ['학생 수(명)', 6, 3, 7, 4, 20]
      ],
      caption: '좋아하는 과일 조사 표'
    },
    answer: '7',
    displayAnswer: '7명',
    hint: '표의 "딸기" 칸 바로 아래 적힌 학생 수를 읽어요.',
    explanation: '표에서 딸기를 좋아하는 학생 수는 7명입니다.',
    source: '2022 개정 교과서 5단원'
  },
  {
    id: 'sem2-ch5-f4',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '그래프 읽기',
    level: 'foundation',
    type: 'number',
    unit: '개',
    storyContext: '🌱기초 다지기🌱 좋아하는 동물별 학생 수',
    question: '다음 그래프에서 고양이를 좋아하는 학생을 나타낸 동그라미(○)는 모두 몇 개일까요? (숫자만 쓰세요)',
    visual: {
      type: 'graph',
      graphLabels: ['강아지', '고양이', '토끼', '햄스터'],
      graphCounts: [5, 4, 3, 2],
      graphMax: 6,
      caption: '좋아하는 동물별 학생 수'
    },
    answer: '4',
    displayAnswer: '4개',
    hint: '고양이 칸에 아래부터 쌓여 있는 동그라미의 수를 세어 보세요.',
    explanation: '고양이 칸의 동그라미(○)는 4개입니다.',
    source: '2022 개정 교과서 5단원'
  },
  {
    id: 'sem2-ch5-f5',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '최댓값 찾기',
    level: 'foundation',
    type: 'choice',
    storyContext: '🌱기초 다지기🌱 가장 인기 있는 운동 찾기',
    question: '표를 보고, 가장 많은 학생이 좋아하는 운동 종목은 무엇인지 고르세요.',
    visual: {
      type: 'table',
      tableHeaders: ['운동 종목', '줄넘기', '달리기', '수영', '태권도', '합계'],
      tableRows: [
        ['학생 수(명)', 3, 6, 8, 5, 22]
      ],
      caption: '좋아하는 운동 종목 표'
    },
    options: ['줄넘기', '달리기', '수영', '태권도'],
    answer: '수영',
    displayAnswer: '수영 (8명)',
    hint: '학생 수가 가장 큰 숫자인 종목을 찾으세요.',
    explanation: '수영이 8명으로 학생 수가 가장 많습니다.',
    source: '2022 개정 단원평가 변형'
  },
  {
    id: 'sem2-ch5-f6',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '최솟값 찾기',
    level: 'foundation',
    type: 'choice',
    storyContext: '🌱기초 다지기🌱 가장 적은 학생이 고른 악기',
    question: '다음 그래프를 보고, 가장 적은 학생이 좋아하는 악기는 무엇인지 고르세요.',
    visual: {
      type: 'graph',
      graphLabels: ['피아노', '바이올린', '실로폰', '탬버린'],
      graphCounts: [7, 5, 2, 4],
      graphMax: 7,
      caption: '좋아하는 악기별 학생 수 (○ 1개 = 1명)'
    },
    options: ['피아노', '바이올린', '실로폰', '탬버린'],
    answer: '실로폰',
    displayAnswer: '실로폰 (2명)',
    hint: '동그라미(○)의 높이가 가장 낮은 악기를 고르세요.',
    explanation: '실로폰의 동그라미가 2개로 가장 적습니다.',
    source: '2022 개정 단원평가 변형'
  },

  // =========================================================================
  // [기본 (Basic) - 10문항]
  // =========================================================================
  {
    id: 'sem2-ch5-b1',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '수량 비교',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '장미와 무궁화의 수량 비교!',
    question: '자료를 보고, 장미를 좋아하는 학생은 무궁화를 좋아하는 학생보다 몇 명 더 많은지 구하세요. (숫자만 쓰세요)',
    visual: {
      type: 'table_and_graph',
      tableHeaders: ['꽃 이름', '장미', '무궁화', '튤립', '백합', '합계'],
      tableRows: [
        ['학생 수(명)', 4, 2, 5, 1, 12]
      ],
      graphLabels: ['장미', '무궁화', '튤립', '백합'],
      graphCounts: [4, 2, 5, 1],
      graphMax: 5,
      caption: '좋아하는 꽃 표와 그래프'
    },
    answer: '2',
    displayAnswer: '2명',
    hint: '장미(4명)에서 무궁화(2명)를 빼보세요: 4 - 2.',
    explanation: '장미는 4명, 무궁화는 2명이므로 4 - 2 = 2명 더 많습니다.',
    source: '2022 개정 교과서 5단원 핵심'
  },
  {
    id: 'sem2-ch5-b2',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '전체 수 구하기',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '좋아하는 계절 조사 전체 합계 복원!',
    question: '표를 보고 조사에 참여한 학생은 모두 몇 명인지 합계를 구하세요. (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['계절', '봄', '여름', '가을', '겨울', '합계'],
      tableRows: [
        ['학생 수(명)', 5, 7, 6, 3, '?']
      ],
      caption: '좋아하는 계절 표'
    },
    answer: '21',
    displayAnswer: '21명',
    hint: '봄(5) + 여름(7) + 가을(6) + 겨울(3)을 모두 더하세요.',
    explanation: '5 + 7 + 6 + 3 = 21명이므로 전체 학생은 21명입니다.',
    source: '2022 개정 교과서 5단원'
  },
  {
    id: 'sem2-ch5-b3',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '수량의 차이 구하기',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '다음 그래프에서 가장 인기 있는 계절과 겨울의 차이!',
    question: '다음 그래프를 보고, 여름을 좋아하는 학생은 겨울을 좋아하는 학생보다 몇 명 더 많은지 구하세요. (숫자만 쓰세요)',
    visual: {
      type: 'graph',
      graphLabels: ['봄', '여름', '가을', '겨울'],
      graphCounts: [4, 6, 5, 2],
      graphMax: 6,
      caption: '좋아하는 계절별 학생 수'
    },
    answer: '4',
    displayAnswer: '4명',
    hint: '여름의 동그라미 수(6개)와 겨울의 동그라미 수(2개)의 차이를 구하세요: 6 - 2.',
    explanation: '여름은 6명, 겨울은 2명이므로 6 - 2 = 4명 더 많습니다.',
    source: '2022 개정 교과서 5단원'
  },
  {
    id: 'sem2-ch5-b4',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '표를 그래프로 나타내기',
    level: 'basic',
    type: 'number',
    unit: '개',
    storyContext: '표를 보고 그래프로 옮겨 그리기!',
    question: '이 표를 보고 그래프로 나타내려고 합니다. 떡볶이를 나타내려면 동그라미(○)를 몇 개 그려야 할까요? (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['간식', '떡볶이', '김밥', '만두', '어묵', '합계'],
      tableRows: [
        ['학생 수(명)', 8, 5, 3, 4, 20]
      ],
      caption: '좋아하는 분식 표'
    },
    answer: '8',
    displayAnswer: '8개',
    hint: '표에서 떡볶이를 좋아하는 학생 수를 찾아 같은 수만큼 동그라미를 그려요.',
    explanation: '떡볶이를 좋아하는 학생이 8명이므로 ○는 8개 필요합니다.',
    source: '2022 개정 교과서 5단원'
  },
  {
    id: 'sem2-ch5-b5',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '잘못 나타낸 그래프 찾기',
    level: 'basic',
    type: 'choice',
    storyContext: '표와 그래프를 비교하여 틀린 곳 찾기!',
    question: '표와 그래프를 비교할 때, 학생 수가 잘못 나타내어진 과목은 무엇일까요?',
    visual: {
      type: 'table_and_graph',
      tableHeaders: ['과목', '국어', '수학', '바른생활', '슬기로운생활'],
      tableRows: [
        ['학생 수(명)', 4, 6, 3, 5]
      ],
      graphLabels: ['국어', '수학', '바른생활', '슬기로운생활'],
      graphCounts: [4, 6, 2, 5],
      graphMax: 6,
      caption: '과목별 표와 그래프'
    },
    options: ['국어', '수학', '바른생활', '슬기로운생활'],
    answer: '바른생활',
    displayAnswer: '바른생활 (표는 3명인데 그래프는 2개)',
    hint: '각 과목마다 표의 숫자와 그래프의 ○ 개수가 서로 다른 과목을 찾으세요.',
    explanation: '바른생활은 표에 3명으로 나와 있지만, 그래프에는 ○가 2개만 그려져 있어 잘못되었습니다.',
    source: '2022 개정 단원평가 변형'
  },
  {
    id: 'sem2-ch5-b6',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '표의 빈칸 채우기',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '지워진 표의 빈칸 숫자 복원!',
    question: '전체 학생 수가 18명일 때, 표의 노랑 칸에 들어갈 알맞은 숫자는 얼마일까요? (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['색깔', '빨강', '파랑', '노랑', '초록', '합계'],
      tableRows: [
        ['학생 수(명)', 5, 6, '?', 3, 18]
      ],
      caption: '좋아하는 색깔 표'
    },
    answer: '4',
    displayAnswer: '4명',
    hint: '알고 있는 학생 수(5 + 6 + 3 = 14)를 더한 후, 전체 18에서 14를 빼보세요.',
    explanation: '5 + 6 + 3 = 14명이고, 전체가 18명이므로 노랑은 18 - 14 = 4명입니다.',
    source: '2022 개정 지도서 심화'
  },
  {
    id: 'sem2-ch5-b7',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '자료 해석 및 추론',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '최대 수량과 최소 수량의 차이 분석!',
    question: '다음 그래프에서 가장 많은 학생이 좋아하는 꽃과 가장 적은 학생이 좋아하는 꽃의 학생 수 차이는 몇 명일까요? (숫자만 쓰세요)',
    visual: {
      type: 'graph',
      graphLabels: ['장미', '무궁화', '튤립', '백합'],
      graphCounts: [4, 2, 5, 1],
      graphMax: 5,
      caption: '좋아하는 꽃별 학생 수'
    },
    answer: '4',
    displayAnswer: '4명',
    hint: '가장 많은 튤립(5명)에서 가장 적은 백합(1명)을 빼세요: 5 - 1.',
    explanation: '가장 많은 튤립은 5명, 가장 적은 백합은 1명이므로 차이는 5 - 1 = 4명입니다.',
    source: '2022 개정 교과서 5단원'
  },
  {
    id: 'sem2-ch5-b8',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '두 항목의 합 구하기',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '두 모둠의 학생 수 합치기!',
    question: '표를 보고, 강아지와 토끼를 좋아하는 학생은 모두 합해 몇 명인지 구하세요. (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['동물', '강아지', '고양이', '토끼', '다람쥐', '합계'],
      tableRows: [
        ['학생 수(명)', 9, 7, 4, 3, 23]
      ],
      caption: '좋아하는 동물 표'
    },
    answer: '13',
    displayAnswer: '13명',
    hint: '강아지(9명)와 토끼(4명)의 수를 더하세요: 9 + 4.',
    explanation: '강아지 9명과 토끼 4명을 더하면 9 + 4 = 13명입니다.',
    source: '2022 개정 단원평가 변형'
  },
  {
    id: 'sem2-ch5-b9',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '표와 그래프 비교하기',
    level: 'basic',
    type: 'choice',
    storyContext: '표와 그래프의 특성 이해하기',
    question: '자료를 그래프로 나타내었을 때 표와 비교하여 가장 편리한 점은 무엇일까요?',
    options: [
      '가장 많고 적은 것을 한눈에 쉽게 비교할 수 있다.',
      '전체 합계를 덧셈 없이 바로 알 수 있다.',
      '글자 수가 표보다 더 많아서 자세하다.',
      '숫자 계산을 하지 않아도 된다.'
    ],
    answer: '가장 많고 적은 것을 한눈에 쉽게 비교할 수 있다.',
    displayAnswer: '가장 많고 적은 것을 한눈에 쉽게 비교할 수 있다.',
    hint: '동그라미의 높낮이나 길이를 보면 어느 것이 더 많은지 바로 알 수 있어요.',
    explanation: '그래프는 길이와 높이로 나타내므로 가장 많고 적은 항목을 한눈에 쉽게 비교할 수 있습니다.',
    source: '2022 개정 교과서 5단원'
  },
  {
    id: 'sem2-ch5-b10',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '전체 수 구하기',
    level: 'basic',
    type: 'number',
    unit: '명',
    storyContext: '운동회 선호 경기 전체 합계!',
    visual: {
      type: 'table',
      tableHeaders: ['경기', '이어달리기', '줄다리기', '박 터뜨리기', '합계'],
      tableRows: [
        ['학생 수(명)', 12, 10, 8, '?']
      ],
      caption: '하고 싶은 운동회 경기 표'
    },
    question: '표를 보고, 조사에 참여한 학생 전체는 몇 명인지 합계를 구하세요. (숫자만 쓰세요)',
    answer: '30',
    displayAnswer: '30명',
    hint: '12 + 10 + 8 을 차례대로 더해보세요. 12와 8을 먼저 더하면 계산하기 편해요!',
    explanation: '12 + 10 + 8 = 30명이므로 전체 학생은 30명입니다.',
    source: '2022 개정 단원평가 변형'
  },

  // =========================================================================
  // [도전 (Challenge) - 4문항]
  // =========================================================================
  {
    id: 'sem2-ch5-c1',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '빠진 자료 추론하기',
    level: 'challenge',
    type: 'number',
    unit: '명',
    storyContext: '★도전 미션★ 지워진 표의 빈칸 암호!',
    question: '전체 학생 26명이 가장 읽고 싶은 책을 하나씩 골랐습니다. 만화책 칸이 지워져 있을 때, 만화책을 고른 학생은 몇 명일까요? (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['도서 종류', '동화책', '위인전', '만화책', '과학책', '합계'],
      tableRows: [
        ['학생 수(명)', 7, 5, '?', 6, 26]
      ],
      caption: '읽고 싶은 책 조사 표'
    },
    answer: '8',
    displayAnswer: '8명',
    hint: '동화책, 위인전, 과학책의 합(7 + 5 + 6 = 18명)을 먼저 구하고 전체 26명에서 빼보세요.',
    explanation: '7 + 5 + 6 = 18명이고, 전체가 26명이므로 만화책은 26 - 18 = 8명입니다.',
    source: '2022 개정 지도서 심화'
  },
  {
    id: 'sem2-ch5-c2',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '자료 해석 및 복합 추론',
    level: 'challenge',
    type: 'number',
    unit: '개',
    storyContext: '★도전 미션★ 체험학습 간식 꾸러미 준비!',
    question: '체험학습에서 학생들이 좋아하는 주스를 조사하여 나타낸 그래프입니다. 모든 학생에게 주스를 2개씩 나누어 주려고 합니다. 필요한 주스는 모두 몇 개일까요? (숫자만 쓰세요)',
    visual: {
      type: 'graph',
      graphLabels: ['사과맛', '포도맛', '오렌지맛'],
      graphCounts: [6, 4, 5],
      graphMax: 7,
      caption: '받고 싶은 주스 종류별 학생 수'
    },
    answer: '30',
    displayAnswer: '30개',
    hint: '먼저 전체 학생 수(6 + 4 + 5 = 15명)를 구한 뒤, 1인당 2개씩이므로 15의 2배(15 + 15)를 계산하세요.',
    explanation: '전체 학생 수는 6 + 4 + 5 = 15명입니다. 1인당 2개씩 필요하므로 15 × 2 = 30개입니다.',
    source: '2022 개정 단원평가 심화'
  },
  {
    id: 'sem2-ch5-c3',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '조건부 추론',
    level: 'challenge',
    type: 'number',
    unit: '개',
    storyContext: '★도전 미션★ 꽃 화분 모둠별 나누기!',
    question: '교실에 심은 꽃 화분 수를 나타낸 자료입니다. 튤립 화분과 장미 화분을 합한 수는, 무궁화 화분과 백합 화분을 합한 수보다 몇 개 더 많을까요? (숫자만 쓰세요)',
    visual: {
      type: 'table_and_graph',
      tableHeaders: ['꽃 이름', '장미', '무궁화', '튤립', '백합', '합계'],
      tableRows: [
        ['화분 수(개)', 4, 2, 5, 1, 12]
      ],
      graphLabels: ['장미', '무궁화', '튤립', '백합'],
      graphCounts: [4, 2, 5, 1],
      graphMax: 5,
      caption: '교실에 심은 꽃 화분 수'
    },
    answer: '6',
    displayAnswer: '6개',
    hint: '먼저 튤립과 장미의 합(5 + 4 = 9개)을 구하고, 무궁화와 백합의 합(2 + 1 = 3개)을 구한 다음 빼세요 (9 - 3).',
    explanation: '(5 + 4) - (2 + 1) = 9 - 3 = 6개 더 많습니다.',
    source: '2022 개정 교과서 심화'
  },
  {
    id: 'sem2-ch5-c4',
    semester: 2,
    chapterId: 'sem2-ch5',
    concept: '자료 해석 및 복합 추론',
    level: 'challenge',
    type: 'number',
    unit: '명',
    storyContext: '★도전 미션★ 새 학기 동아리 신청 인원 분석!',
    question: '동아리 신청 결과를 나타낸 표입니다. 가장 신청자가 많은 동아리와 가장 적은 동아리의 학생 수 차이는 몇 명일까요? (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['동아리', '로봇', '미술', '음악', '체육', '합계'],
      tableRows: [
        ['신청자(명)', 8, 6, 4, 10, 28]
      ],
      caption: '방과후 동아리 신청 표'
    },
    answer: '6',
    displayAnswer: '6명',
    hint: '가장 많은 체육(10명)에서 가장 적은 음악(4명)을 빼보세요: 10 - 4.',
    explanation: '체육은 10명이고 음악은 4명이므로 차이는 10 - 4 = 6명입니다.',
    source: '2022 개정 단원평가 심화'
  }
];
