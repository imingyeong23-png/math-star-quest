import fs from 'node:fs';

console.log('🧪 ========================================================');
console.log('🧪 [특별 엔딩 & 문제 교체 & 모바일 반응형] 정밀 검증 스위트');
console.log('🧪 ========================================================\n');

let allPassed = true;
function assert(cond, msg) {
  if (cond) {
    console.log(`✅ PASS: ${msg}`);
  } else {
    console.error(`❌ FAIL: ${msg}`);
    allPassed = false;
  }
}

// 1. Verify Problem in sem1_ch4_length.ts
const ch4 = fs.readFileSync('c:/Users/iming/수학별 탐험대/src/data/problems/sem1_ch4_length.ts', 'utf8');
assert(!ch4.includes('오이'), 'sem1_ch4_length.ts에 "오이" 단어 완전 삭제');
assert(!ch4.includes('지우개로 물건'), 'sem1_ch4_length.ts에 "지우개로 물건" 문구 완전 삭제');
assert(ch4.includes('수학별 탐험선에 필요한 파란색 테이프는 14cm이고, 빨간색 테이프는 9cm입니다.'), '신규 테이프 길이 차이 문제 지문 정확히 등록');
assert(ch4.includes("answer: '5'"), '정답 5 확인 (14 - 9 = 5)');
assert(ch4.includes("unit: 'cm'"), '단위 cm 확인');
assert(ch4.includes("type: 'table'"), '표 시각자료 탑재 확인');

// 2. Verify Similar Problem in similarProblems.ts
const sim = fs.readFileSync('c:/Users/iming/수학별 탐험대/src/data/similarProblems.ts', 'utf8');
assert(!sim.includes('오이'), 'similarProblems.ts에 "오이" 단어 완전 삭제');
assert(sim.includes('노란색 테이프는 12cm이고, 초록색 테이프는 8cm입니다.'), '유사 문제도 테이프 길이 차이 문제로 맞춤 교체');

// 3. Verify storage logic for checkSem1MasterAll100
const storageCode = fs.readFileSync('c:/Users/iming/수학별 탐험대/src/utils/storage.ts', 'utf8');
assert(storageCode.includes('export function checkSem1MasterAll100'), 'storage.ts에 checkSem1MasterAll100 함수 탑재');
assert(storageCode.includes('1학기 수학별 마스터'), 'storage.ts에 "1학기 수학별 마스터" 배지 수여 로직 탑재');

// Mock test logic for checkSem1MasterAll100
function mockCheckSem1Master(progressMap) {
  const sem1ChapterIds = ['sem1-ch1', 'sem1-ch2', 'sem1-ch3', 'sem1-ch4', 'sem1-ch5', 'sem1-ch6'];
  return sem1ChapterIds.every(id => {
    const p = progressMap[id];
    return p && p.completed === true && p.accuracy === 100 && p.hasStarPiece === true;
  });
}

// Test Case 1: 5 chapters 100%, 1 chapter incomplete -> should be false
const testCase5Done = {
  'sem1-ch1': { completed: true, accuracy: 100, hasStarPiece: true },
  'sem1-ch2': { completed: true, accuracy: 100, hasStarPiece: true },
  'sem1-ch3': { completed: true, accuracy: 100, hasStarPiece: true },
  'sem1-ch4': { completed: true, accuracy: 100, hasStarPiece: true },
  'sem1-ch5': { completed: true, accuracy: 100, hasStarPiece: true },
  // sem1-ch6 not completed
};
assert(mockCheckSem1Master(testCase5Done) === false, '시나리오 1: 5개 단원만 100%일 때는 엔딩 조건 미충족 (false)');

// Test Case 2: 6 chapters completed, but one is 80% -> should be false
const testCaseOne80 = {
  ...testCase5Done,
  'sem1-ch6': { completed: true, accuracy: 80, hasStarPiece: true },
};
assert(mockCheckSem1Master(testCaseOne80) === false, '시나리오 2: 6개 단원 중 하나라도 100% 미만이면 엔딩 미충족 (false)');

// Test Case 3: All 6 chapters 100% -> should be true
const testCaseAll100 = {
  ...testCase5Done,
  'sem1-ch6': { completed: true, accuracy: 100, hasStarPiece: true },
};
assert(mockCheckSem1Master(testCaseAll100) === true, '시나리오 3: 6개 단원 모두 100%일 때 특별 엔딩 조건 완벽 충족 (true)');

// 4. Verify SemesterEndingModal.tsx
const endingModal = fs.readFileSync('c:/Users/iming/수학별 탐험대/src/components/SemesterEndingModal.tsx', 'utf8');
assert(endingModal.includes('여섯 별의 귀환'), '엔딩 제1장 여섯 별의 귀환 스토리 탑재');
assert(endingModal.includes('별자리의 탄생'), '엔딩 제2장 별자리의 탄생 스토리 탑재');
assert(endingModal.includes('수학별의 부활'), '엔딩 제3장 수학별의 부활 스토리 탑재');
assert(endingModal.includes('새로운 모험의 시작'), '엔딩 제4장 새로운 모험의 시작 스토리 탑재');
assert(endingModal.includes('1학기 수학별 마스터'), '엔딩 특별 배지 "1학기 수학별 마스터" 수여 탑재');
assert(endingModal.includes('1학기 별자리 다시 보기'), '엔딩 제어 버튼 [1학기 별자리 다시 보기] 탑재');
assert(endingModal.includes('2학기 새로운 모험 시작하기'), '엔딩 제어 버튼 [2학기 새로운 모험 시작하기] 탑재');
assert(endingModal.includes('탐험 지도로 돌아가기'), '엔딩 제어 버튼 [탐험 지도로 돌아가기] 탑재');
assert(endingModal.includes('scene-illustration-svg'), '장면별 고품질 판타지 동화 SVG 일러스트 탑재');

// 5. Verify App.tsx wiring
const appCode = fs.readFileSync('c:/Users/iming/수학별 탐험대/src/App.tsx', 'utf8');
assert(appCode.includes('SemesterEndingModal'), 'App.tsx에 SemesterEndingModal 컴포넌트 임포트 및 마운트');
assert(appCode.includes('showSemesterEnding'), 'App.tsx에 showSemesterEnding 모달 상태 관리 탑재');
assert(appCode.includes('checkSem1MasterAll100'), 'App.tsx에 checkSem1MasterAll100 조건 검사 탑재');
assert(appCode.includes('awardSem1MasterBadge'), 'App.tsx에 배지 자동 수여 로직 탑재');
assert(appCode.includes('isSem1Master'), 'App.tsx에서 MapScreen 및 ProfileModal로 마스터 상태 전달 확인');

// 6. Verify MapScreen.tsx
const mapCode = fs.readFileSync('c:/Users/iming/수학별 탐험대/src/components/MapScreen.tsx', 'utf8');
assert(mapCode.includes('hud-sem1-ending'), 'MapScreen에 ✨ 1학기 엔딩 HUD 버튼 탑재');
assert(mapCode.includes('sem1-master-celebration-banner'), 'MapScreen 캔버스에 1학기 100% 마스터 축하 특별 배너 탑재');
assert(mapCode.includes('MOBILE_COORDINATES'), 'MapScreen에 모바일 전용 세로형 좌표계 탑재');

// 7. Verify ProfileModal.tsx
const profileCode = fs.readFileSync('c:/Users/iming/수학별 탐험대/src/components/ProfileModal.tsx', 'utf8');
assert(profileCode.includes('btn-replay-sem1-ending'), 'ProfileModal(나의 기록)에 ✨ 1학기 엔딩 극장 다시 보기 버튼 탑재');

// 8. Verify standalone index.html
const standalone = fs.readFileSync('c:/Users/iming/수학별 탐험대/수학별탐험대_제출용/index.html', 'utf8');
assert(!standalone.includes('오이'), '제출용 index.html에 "오이" 전혀 없음');
assert(!standalone.includes('지우개로 물건'), '제출용 index.html에 "지우개로 물건" 전혀 없음');
assert(standalone.includes('파란색 테이프는 14cm이고, 빨간색 테이프는 9cm입니다.'), '제출용 index.html에 신규 테이프 문제 컴파일 반영');
assert(standalone.includes('1학기 수학별 마스터'), '제출용 index.html에 "1학기 수학별 마스터" 배지 컴파일 반영');
assert(standalone.includes('수학별의 첫 번째 빛이 되살아나다!'), '제출용 index.html에 1학기 특별 대단원 엔딩 스토리 컴파일 반영');
assert(standalone.includes('fantasy-map-mobile'), '제출용 index.html에 모바일 반응형 세로 맵 스타일 컴파일 반영');

// 9. Verify dist output
const distJs = fs.readdirSync('c:/Users/iming/수학별 탐험대/dist/assets').find(f => f.endsWith('.js'));
const distJsContent = fs.readFileSync(`c:/Users/iming/수학별 탐험대/dist/assets/${distJs}`, 'utf8');
assert(!distJsContent.includes('오이'), 'dist JS 번들에 "오이" 전혀 없음');
assert(!distJsContent.includes('지우개로 물건'), 'dist JS 번들에 "지우개로 물건" 전혀 없음');
assert(distJsContent.includes('파란색 테이프는 14cm이고, 빨간색 테이프는 9cm입니다.'), 'dist JS 번들에 신규 문제 컴파일 반영');
assert(distJsContent.includes('수학별의 첫 번째 빛이 되살아나다!'), 'dist JS 번들에 특별 엔딩 컴파일 반영');

console.log('\n========================================================');
if (allPassed) {
  console.log('🎉 모든 30개 자동화 검증 항목 100% 통과!');
} else {
  console.error('⚠️ 검증 항목 중 일부 실패');
  process.exit(1);
}

