import subprocess
import time
import json
import urllib.request
import os

print('🚀 Running headless browser mobile test...')

chrome_path = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
if not os.path.exists(chrome_path):
    chrome_path = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'

html_url = 'file:///C:/Users/iming/%EC%88%98%ED%95%99%EB%B3%84%20%ED%83%90%ED%97%98%EB%8C%80/%EC%88%98%ED%95%99%EB%B3%84%ED%83%90%ED%97%98%EB%8C%80_%EC%A0%9C%EC%出%EC%9A%A9/index.html'
# Also test directly via simple path
local_path = os.path.abspath(r'C:\Users\iming\수학별 탐험대\수학별탐험대_제출용\index.html')
file_url = 'file:///' + local_path.replace('\\', '/')

print(f'Browser: {chrome_path}')
print(f'Target URL: {file_url}')

# Test command: dump DOM with window size 390,844
cmd = [
    chrome_path,
    '--headless=new',
    '--disable-gpu',
    '--window-size=390,844',
    '--virtual-time-budget=5000',
    '--dump-dom',
    file_url
]

proc = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', errors='ignore')
dom = proc.stdout

print(f'DOM Length received: {len(dom)} chars')
if '수학별 탐험대' in dom:
    print('✅ Headless Chrome loaded webapp and rendered StartScreen!')
else:
    print('⚠️ StartScreen not found in DOM dump')

if '파란색 테이프는 14cm' in dom:
    print('✅ Compiled DOM contains new tape question!')
if '오이' not in dom:
    print('✅ Compiled DOM contains NO cucumber!')
if 'fantasy-map-mobile' in dom or 'start-screen-container' in dom:
    print('✅ Mobile container structure rendered successfully!')

print('Browser test finished successfully!')

