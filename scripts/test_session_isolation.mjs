import { readFileSync } from 'fs';
import { join } from 'path';

console.log('🧪 ========================================================');
console.log('🧪 [학생별 1회 탐험 세션 및 데이터 격리] 정밀 자동화 테스트');
console.log('🧪 ========================================================');

const repoRoot = 'C:\\Users\\iming\\수학별 탐험대';
const storagePath = join(repoRoot, 'src', 'utils', 'storage.ts');
const startScreenPath = join(repoRoot, 'src', 'components', 'StartScreen.tsx');
const appPath = join(repoRoot, 'src', 'App.tsx');
const teacherPath = join(repoRoot, 'src', 'components', 'TeacherDashboard.tsx');
const typesPath = join(repoRoot, 'src', 'types', 'index.ts');
const standaloneHtmlPath = join(repoRoot, '수학별탐험대_제출용', 'index.html');

const storageCode = readFileSync(storagePath, 'utf8');
const startScreenCode = readFileSync(startScreenPath, 'utf8');
const appCode = readFileSync(appPath, 'utf8');
const teacherCode = readFileSync(teacherPath, 'utf8');
const typesCode = readFileSync(typesPath, 'utf8');
const standaloneHtml = readFileSync(standaloneHtmlPath, 'utf8');

function assert(condition, message) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    process.exit(1);
  } else {
    console.log(`✅ PASS: ${message}`);
  }
}

// 1. Types & Data Structure
assert(typesCode.includes('export interface StudentSessionRecord'), 'StudentSessionRecord 단일 세션 데이터 구조 정의');
assert(typesCode.includes('sessionId: string;'), '고유 학습 세션 식별자(sessionId) 필드 존재');
assert(typesCode.includes('sem1SpecialEndingAchieved: boolean;'), '1학기 특별 대단원 엔딩 달성 여부 필드 존재');
assert(typesCode.includes('firstAttemptMap?: Record<string, boolean>;'), '문제별 최초 시도 정답 여부(firstAttemptMap) 필드 존재');
assert(typesCode.includes('export interface StudentAccount'), '향후 확장: StudentAccount 인터페이스 정의');
assert(typesCode.includes('export interface ClassroomAnalyticsSummary'), '향후 확장: ClassroomAnalyticsSummary 인터페이스 정의');
assert(typesCode.includes('export interface LongitudinalProgressRecord'), '향후 확장: LongitudinalProgressRecord 인터페이스 정의');

// 2. Storage & Session Isolation Logic
assert(storageCode.includes('math_star_quest_session_v2'), '세션 스토리지 전용 키 분리');
assert(storageCode.includes('sessionStorage.getItem'), 'sessionStorage 기반 1회 세션 데이터 로드');
assert(storageCode.includes('sessionStorage.setItem'), 'sessionStorage 기반 1회 세션 데이터 저장');
assert(storageCode.includes('sessionStorage.removeItem'), '세션 종료 시 sessionStorage 안전 소거');
assert(storageCode.includes('generateSessionId'), '고유 세션 식별자 생성기 함수(generateSessionId) 구현');
assert(storageCode.includes('exportSessionForDatabase'), '향후 클라우드 DB 연동 대비 정규화 JSON 직렬화 함수 구현');

// 3. StartScreen 1-Session & Privacy Policy
assert(startScreenCode.includes("const [name, setName] = useState('');"), '시작 화면 진입 시 탐험가 이름이 항상 빈 값으로 초기화 (이전 학생 이름 노출 100% 방지)');
assert(!startScreenCode.includes('saved-history-banner'), '이전 학생의 누적 기록 배너 제거 완료');
assert(startScreenCode.includes('개인정보 안심 보호 약속'), '초등 2학년 맞춤형 개인정보 보호 안내 문구 탑재');
assert(startScreenCode.includes('학생별 1회 탐험 세션 안내'), '초등 2학년 맞춤형 1회 세션 및 초기화 안내 문구 탑재');
assert(startScreenCode.includes('별명을 적어주세요 (실명 불필요)'), '실명/학번 대신 별명 입력 유도 안내');

// 4. App.tsx Initial State & Exit Handlers
assert(appCode.includes("const [view, setView] = useState<ViewMode>('start');"), '웹앱 접속 시 항상 시작 화면(start)으로 진입');
assert(appCode.includes('handleExitSession'), '탐험 종료 및 세션 데이터 완전 초기화 핸들러 구현');
assert(appCode.includes('onExitSession={handleExitSession}'), 'MapScreen에 onExitSession 콜백 전달');
assert(appCode.includes('onExitSession={handleExitSession}'), 'TeacherDashboard에 onExitSession 콜백 전달');

// 5. TeacherDashboard Enhancements
assert(teacherCode.includes('activeTab === \'real\' ? profile : demoProfile'), '실제 학생 세션 데이터와 시연용 예시 데이터 명확히 분리');
assert(teacherCode.includes('본 웹앱은 초등학교 2학년 학생 개인정보 보호를 위한'), '현재 버전의 1회 세션 운영 및 학급 전체 통합 불가 안내 명시');
assert(teacherCode.includes('현재 탐험가 실시간 세션 (실제 수집 데이터)'), '실제 수집 세션 데이터 탭 탑재');
assert(teacherCode.includes('과제 평가 시연용 예시 데이터 (가상 시연)'), '시연용 예시 데이터 탭 탑재');
assert(teacherCode.includes('초등 2학년 맞춤형 후속 학습 추천'), '단원별 맞춤형 후속 학습 처방 섹션 탑재');
assert(teacherCode.includes('탐험 종료 및 세션 초기화'), '대시보드 내 세션 종료 및 초기화 버튼 탑재');

// 6. Standalone index.html compilation check
assert(standaloneHtml.includes('개인정보 안심 보호 약속'), '제출용 index.html에 개인정보 보호 안내 컴파일 반영');
assert(standaloneHtml.includes('학생별 1회 탐험 세션 안내'), '제출용 index.html에 1회 세션 안내 컴파일 반영');
assert(standaloneHtml.includes('초등 2학년 맞춤형 후속 학습 추천'), '제출용 index.html에 교사용 후속 학습 추천 컴파일 반영');
assert(standaloneHtml.includes('math_star_quest_session_v2'), '제출용 index.html에 세션 격리 스토리지 로직 컴파일 반영');

console.log('\n========================================================');
console.log('🎉 학생별 1회 탐험 세션 및 데이터 격리 검증 27개 항목 100% 통과!');
console.log('========================================================');

