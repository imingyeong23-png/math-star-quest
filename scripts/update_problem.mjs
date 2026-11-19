import fs from 'node:fs';

// 1. Update sem1_ch4_length.ts
const lengthPath = 'c:/Users/iming/수학별 탐험대/src/data/problems/sem1_ch4_length.ts';
let lengthContent = fs.readFileSync(lengthPath, 'utf8');

const oldLengthRegex = /\{\s*id:\s*['"]sem1-ch4-b5['"][\s\S]*?explanation:[\s\S]*?\},/;
const newLengthBlock = `{
    id: 'sem1-ch4-b5',
    chapterId: 'sem1-ch4',
    level: 'basic',
    type: 'number',
    unit: '번',
    storyContext: '지우개로 측정한 물건들의 길이 비교!',
    question: '지우개로 물건들의 길이를 재었더니 색연필은 5번, 풀은 3번, 필통은 8번이었습니다. 가장 긴 물건은 가장 짧은 물건보다 지우개로 몇 번 더 길까요? (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['물건', '색연필', '풀', '필통'],
      tableRows: [
        ['지우개로 잰 길이', '5번', '3번', '8번']
      ],
      caption: '지우개로 각 물건의 길이를 잰 횟수'
    },
    answer: '5',
    displayAnswer: '5번 (8 - 3 = 5번)',
    hint: '가장 긴 물건(필통 8번)에서 가장 짧은 물건(풀 3번)의 횟수를 빼보세요. (8 - 3 = ?)',
    explanation: '가장 긴 물건은 필통(8번)이고, 가장 짧은 물건은 풀(3번)입니다. 따라서 8 - 3 = 5번 더 깁니다.'
  },`;

if (!oldLengthRegex.test(lengthContent)) {
  console.error('Old length block not found in sem1_ch4_length.ts');
  process.exit(1);
}
lengthContent = lengthContent.replace(oldLengthRegex, newLengthBlock);
fs.writeFileSync(lengthPath, lengthContent, 'utf8');
console.log('✅ sem1_ch4_length.ts updated!');

// 2. Update similarProblems.ts
const simPath = 'c:/Users/iming/수학별 탐험대/src/data/similarProblems.ts';
let simContent = fs.readFileSync(simPath, 'utf8');
const oldSimRegex = /'sem1-ch4-b5':\s*\{[\s\S]*?id:\s*'sem1-ch4-b5-sim'[\s\S]*?explanation:[\s\S]*?\},/;
const newSimBlock = `'sem1-ch4-b5': {
    id: 'sem1-ch4-b5-sim',
    chapterId: 'sem1-ch4',
    level: 'basic',
    type: 'choice',
    storyContext: '[유사 문제] 임의 단위로 길이 비교하기!',
    question: '클립으로 물건의 길이를 재었더니 연필은 6번, 지우개는 2번이었습니다. 연필은 지우개보다 클립으로 몇 번 더 길까요?',
    options: ['4번', '3번', '8번', '2번'],
    answer: '4번',
    displayAnswer: '4번 (6 - 2 = 4번)',
    hint: '연필의 클립 수(6번)에서 지우개의 클립 수(2번)를 빼보세요. (6 - 2 = ?)',
    explanation: '연필(6번)에서 지우개(2번)를 빼면 6 - 2 = 4번 더 깁니다.'
  },`;

if (!oldSimRegex.test(simContent)) {
  console.error('Old sim block not found in similarProblems.ts');
  process.exit(1);
}
simContent = simContent.replace(oldSimRegex, newSimBlock);
fs.writeFileSync(simPath, simContent, 'utf8');
console.log('✅ similarProblems.ts updated!');
