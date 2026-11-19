import fs from 'node:fs';

console.log('🧪 ========================================================');
console.log('🧪 수학별 탐험대 (Math Star Quest) 종합 검증 테스트');
console.log('🧪 ========================================================\n');

let allPassed = true;
function assert(condition, message) {
  if (condition) {
    console.log(`✅ PASS: ${message}`);
  } else {
    console.error(`❌ FAIL: ${message}`);
    allPassed = false;
  }
}

// 1. Check sem1_ch4_length.ts
const ch4Path = 'c:/Users/iming/수학별 탐험대/src/data/problems/sem1_ch4_length.ts';
const ch4Content = fs.readFileSync(ch4Path, 'utf8');

assert(!ch4Content.includes('오이'), 'sem1_ch4_length.ts에 "오이" 단어가 전혀 없음');
assert(!ch4Content.includes('지우개로 물건'), 'sem1_ch4_length.ts에 "지우개로 물건" 문구가 전혀 없음');
assert(ch4Content.includes('수학별 탐험선에 필요한 파란색 테이프는 14cm이고, 빨간색 테이프는 9cm입니다.'), '신규 테이프 길이 비교 문제 지문 정상 등록');
assert(ch4Content.includes("answer: '5'"), '신규 테이프 문제 정답 5 확인 (14 - 9 = 5)');
assert(ch4Content.includes("unit: 'cm'"), '신규 테이프 문제 단위 cm 확인');
assert(ch4Content.includes("type: 'table'"), '신규 테이프 문제 시각자료 표(table) 탑재 확인');

// 2. Check similarProblems.ts
const simPath = 'c:/Users/iming/수학별 탐험대/src/data/similarProblems.ts';
const simContent = fs.readFileSync(simPath, 'utf8');
assert(!simContent.includes('오이'), 'similarProblems.ts에 "오이" 단어가 전혀 없음');
assert(simContent.includes('노란색 테이프는 12cm이고, 초록색 테이프는 8cm입니다.'), '유사 문제도 테이프 길이 차이 문제로 맞춤 교체 완료');

// 3. Check MapScreen.tsx
const mapPath = 'c:/Users/iming/수학별 탐험대/src/components/MapScreen.tsx';
const mapContent = fs.readFileSync(mapPath, 'utf8');
assert(mapContent.includes('MOBILE_COORDINATES'), 'MapScreen.tsx에 모바일 전용 좌표계(MOBILE_COORDINATES) 탑재');
assert(mapContent.includes('DESKTOP_COORDINATES'), 'MapScreen.tsx에 PC 전용 좌표계(DESKTOP_COORDINATES) 유지');
assert(mapContent.includes('isMobile'), 'MapScreen.tsx에 동적 뷰포트 반응형 감지(isMobile) 탑재');
assert(mapContent.includes('mobile-map-scroll-hint'), 'MapScreen.tsx에 모바일 스크롤 가이드 안내 탑재');
assert(mapContent.includes('starlight-glow-m'), 'MapScreen.tsx에 모바일 세로형 별빛 S자 곡선 경로 탑재');

// 4. Check src/index.css
const cssPath = 'c:/Users/iming/수학별 탐험대/src/index.css';
const cssContent = fs.readFileSync(cssPath, 'utf8');
assert(cssContent.includes('.fantasy-map-canvas.fantasy-map-mobile'), '모바일 판타지 맵 캔버스 스타일 (세로형) 탑재');
assert(cssContent.includes('.fantasy-map-mobile .landmark-island-body'), '모바일 컴팩트 랜드마크 아일랜드 스타일 탑재');
assert(cssContent.includes('@media (max-width: 768px)'), '768px 태블릿 반응형 미디어 쿼리 탑재');
assert(cssContent.includes('@media (max-width: 640px)'), '640px 모바일 표준 반응형 미디어 쿼리 탑재');
assert(cssContent.includes('@media (max-width: 360px)'), '360px 초소형 모바일 반응형 미디어 쿼리 탑재');
assert(cssContent.includes('max-height: 88vh') && cssContent.includes('overflow-y: auto'), '피드백 및 모달창 화면 밖 잘림 방지 스크롤 탑재');

// 5. Check standalone index.html
const standalonePath = 'c:/Users/iming/수학별 탐험대/수학별탐험대_제출용/index.html';
const standaloneContent = fs.readFileSync(standalonePath, 'utf8');
assert(!standaloneContent.includes('오이'), '제출용 index.html에 "오이" 단어가 전혀 없음');
assert(!standaloneContent.includes('지우개로 물건'), '제출용 index.html에 "지우개로 물건" 문구가 전혀 없음');
assert(standaloneContent.includes('파란색 테이프는 14cm'), '제출용 index.html에 신규 테이프 문제 지문 컴파일 반영 확인');
assert(standaloneContent.includes('fantasy-map-mobile'), '제출용 index.html에 모바일 반응형 월드맵 스타일 반영 확인');

// 6. Check dist bundle
const distHtml = 'c:/Users/iming/수학별 탐험대/dist/index.html';
assert(fs.existsSync(distHtml), 'dist/index.html 빌드 산출물 정상 존재');

console.log('\n========================================================');
if (allPassed) {
  console.log('🎉 모든 핵심 검증 항목이 100% 성공하였습니다!');
} else {
  console.error('⚠️ 일부 검증 항목이 실패하였습니다.');
  process.exit(1);
}

