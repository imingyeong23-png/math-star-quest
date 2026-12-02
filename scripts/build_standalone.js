import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, '..');
const distDir = path.join(rootDir, 'dist');
const outputDir = path.join(rootDir, '수학별탐험대_제출용');
const outputHtml = path.join(outputDir, 'index.html');

console.log('🚀 1. Building Vite production bundle...');
execSync('npm.cmd run build', { stdio: 'inherit', cwd: rootDir });

console.log('📂 2. Preparing output directory...');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log('🔍 3. Locating compiled assets in dist/assets...');
const assetsDir = path.join(distDir, 'assets');
const assetFiles = fs.readdirSync(assetsDir);

const cssFile = assetFiles.find(f => f.endsWith('.css'));
const jsFile = assetFiles.find(f => f.endsWith('.js'));

if (!cssFile || !jsFile) {
  throw new Error(`CSS or JS bundle not found in ${assetsDir}`);
}

console.log(`- Found CSS: ${cssFile}`);
console.log(`- Found JS: ${jsFile}`);

const cssContent = fs.readFileSync(path.join(assetsDir, cssFile), 'utf-8');
const jsContent = fs.readFileSync(path.join(assetsDir, jsFile), 'utf-8');

// Escape any potential closing script tag in JS bundle
const safeJsContent = jsContent.replace(/<\/script>/gi, '<\\/script>');

console.log('📝 4. Generating standalone index.html...');
const standaloneHtml = `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌟</text></svg>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <title>수학별 탐험대 (Math Star Quest) - 초등 2학년 맞춤형 스토리텔링 수학</title>
    <!-- Google Fonts: 온라인 연결 시 폰트 로드, 오프라인 시 시스템 둥근 고딕체로 안전하게 폴백 -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Jua&family=Noto+Sans+KR:wght@400;600;700;800&display=swap" rel="stylesheet">
    <style>
/* ==========================================================================
   수학별 탐험대 (Math Star Quest) 통합 스타일시트
   ========================================================================== */
${cssContent}
    </style>
  </head>
  <body>
    <div id="root"></div>
    <script>
/* ==========================================================================
   수학별 탐험대 (Math Star Quest) 통합 단일 실행 스크립트
   - file:/// 환경에서 CORS 차단 없이 더블클릭으로 즉시 실행 가능
   - Web Audio API 내장 합성 효과음 & Web Speech API TTS 탑재
   ========================================================================== */
${safeJsContent}
    </script>
  </body>
</html>`;

fs.writeFileSync(outputHtml, standaloneHtml, 'utf-8');
console.log(`✅ Standalone index.html generated successfully at: ${outputHtml}`);
console.log(`   File size: ${(fs.statSync(outputHtml).size / 1024).toFixed(2)} KB`);

console.log('📦 5. Compressing into 수학별탐험대_제출용_이민경.zip...');
try {
  execSync('powershell -Command "Compress-Archive -Path 수학별탐험대_제출용 -DestinationPath 수학별탐험대_제출용_이민경.zip -Force"', { cwd: rootDir, stdio: 'ignore' });
  console.log('🎉 ZIP package created successfully: 수학별탐험대_제출용_이민경.zip');
} catch (e) {
  console.warn('Zip creation notice:', e.message);
}

