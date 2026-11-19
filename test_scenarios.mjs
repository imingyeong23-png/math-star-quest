import { getChapterProgress, recordChapterCompletion, calculateDiagnosticLevel } from './src/utils/storage.ts';

console.log('🧪 Running rigorous verification tests for 0%, 60%, 80%, 100%...');

// Mock localStorage in node environment if needed
if (typeof globalThis.localStorage === 'undefined') {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear(),
  };
}

function testScenario(name, correctCount, total, expected) {
  localStorage.clear();
  const accuracy = Math.round((correctCount / total) * 100);
  const level = calculateDiagnosticLevel(accuracy);
  
  // Chapter 1 mock completion
  const record = recordChapterCompletion('sem1-ch1', accuracy, 120);
  
  console.log(`\n========================================`);
  console.log(`▶ Test: ${name}`);
  console.log(`  - Correct: ${correctCount}/${total} (${accuracy}%)`);
  console.log(`  - Diagnostic Level: ${level}`);
  console.log(`  - Completed: ${record.completed}`);
  console.log(`  - Has Star Piece: ${record.hasStarPiece}`);
  console.log(`  - Badges Earned: ${JSON.stringify(record.badgesEarned)}`);
  
  let passed = true;
  if (record.hasStarPiece !== expected.hasStarPiece) {
    console.error(`❌ hasStarPiece mismatch! Expected ${expected.hasStarPiece}, got ${record.hasStarPiece}`);
    passed = false;
  }
  if (record.completed !== expected.completed) {
    console.error(`❌ completed mismatch! Expected ${expected.completed}, got ${record.completed}`);
    passed = false;
  }
  const hasMasterBadge = record.badgesEarned.includes('세 자리 수의 지배자');
  if (hasMasterBadge !== expected.hasMasterBadge) {
    console.error(`❌ hasMasterBadge mismatch! Expected ${expected.hasMasterBadge}, got ${hasMasterBadge}`);
    passed = false;
  }
  const hasExplorerBadge = record.badgesEarned.includes('포기하지 않는 탐험가');
  if (hasExplorerBadge !== expected.hasExplorerBadge) {
    console.error(`❌ hasExplorerBadge mismatch! Expected ${expected.hasExplorerBadge}, got ${hasExplorerBadge}`);
    passed = false;
  }
  if (level !== expected.level) {
    console.error(`❌ level mismatch! Expected ${expected.level}, got ${level}`);
    passed = false;
  }

  if (passed) {
    console.log(`✅ All assertions passed for ${name}!`);
  } else {
    throw new Error(`Test failed for ${name}`);
  }
}

// 1. 0% Case (0/5)
testScenario('Case 1: 0% (0/5) - 기초 다지기', 0, 5, {
  hasStarPiece: false,
  completed: true,
  hasMasterBadge: false,
  hasExplorerBadge: true,
  level: 'foundation',
});

// 2. 60% Case (3/5) - 성장 단계
testScenario('Case 2: 60% (3/5) - 성장 단계', 3, 5, {
  hasStarPiece: true,
  completed: true,
  hasMasterBadge: false,
  hasExplorerBadge: true,
  level: 'growth',
});

// 3. 80% Case (4/5) - 도전 단계 (우수)
testScenario('Case 3: 80% (4/5) - 도전 단계', 4, 5, {
  hasStarPiece: true,
  completed: true,
  hasMasterBadge: true,
  hasExplorerBadge: true,
  level: 'challenge',
});

// 4. 100% Case (5/5) - 도전 단계 (만점)
testScenario('Case 4: 100% (5/5) - 만점 마스터', 5, 5, {
  hasStarPiece: true,
  completed: true,
  hasMasterBadge: true,
  hasExplorerBadge: true,
  level: 'challenge',
});

console.log('\n🎉 ALL 4 TEST SCENARIOS PASSED WITH 100% SUCCESS!');

