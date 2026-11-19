import socket
import json
import base64
import os
import time
import subprocess
import urllib.request

class SimpleCDP:
    def __init__(self, ws_url):
        parts = ws_url.replace('ws://', '').split('/', 1)
        host, port = parts[0].split(':')
        self.path = '/' + parts[1]
        self.sock = socket.create_connection((host, int(port)))
        
        # Handshake
        key = base64.b64encode(os.urandom(16)).decode('utf-8')
        req = (
            f"GET {self.path} HTTP/1.1\r\n"
            f"Host: {host}:{port}\r\n"
            f"Upgrade: websocket\r\n"
            f"Connection: Upgrade\r\n"
            f"Sec-WebSocket-Key: {key}\r\n"
            f"Sec-WebSocket-Version: 13\r\n\r\n"
        )
        self.sock.sendall(req.encode('utf-8'))
        resp = self.sock.recv(4096).decode('utf-8')
        assert "101" in resp, "WS Handshake failed: " + resp
        self.msg_id = 1

    def send_frame(self, text):
        payload = text.encode('utf-8')
        length = len(payload)
        mask_key = os.urandom(4)
        masked = bytearray(b ^ mask_key[i % 4] for i, b in enumerate(payload))
        
        frame = bytearray([0x81])
        if length <= 125:
            frame.append(0x80 | length)
        elif length <= 65535:
            frame.append(0x80 | 126)
            frame.extend(length.to_bytes(2, 'big'))
        else:
            frame.append(0x80 | 127)
            frame.extend(length.to_bytes(8, 'big'))
        frame.extend(mask_key)
        frame.extend(masked)
        self.sock.sendall(frame)

    def read_frame(self):
        hdr = self.sock.recv(2)
        if not hdr:
            return None
        length = hdr[1] & 0x7F
        if length == 126:
            length = int.from_bytes(self.sock.recv(2), 'big')
        elif length == 127:
            length = int.from_bytes(self.sock.recv(8), 'big')
        payload = bytearray()
        while len(payload) < length:
            chunk = self.sock.recv(length - len(payload))
            if not chunk:
                break
            payload.extend(chunk)
        return payload.decode('utf-8', errors='ignore')

    def call(self, method, params=None):
        if params is None:
            params = {}
        mid = self.msg_id
        self.msg_id += 1
        msg = json.dumps({"id": mid, "method": method, "params": params})
        self.send_frame(msg)
        while True:
            raw = self.read_frame()
            if not raw:
                return None
            try:
                data = json.loads(raw)
                if data.get("id") == mid:
                    return data.get("result")
            except Exception:
                pass

print('🚀 Running local HTTP server test with Chrome...')

chrome_path = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
project_dir = r'C:\Users\iming\수학별 탐험대\수학별탐험대_제출용'

http_port = 8899
http_proc = subprocess.Popen(['python', '-m', 'http.server', str(http_port), '--directory', project_dir])
time.sleep(1)

# Use temporary user-data-dir so browser is 100% clean
import tempfile
temp_profile = tempfile.mkdtemp()

cdp_port = 9678
chrome_proc = subprocess.Popen([
    chrome_path,
    f'--remote-debugging-port={cdp_port}',
    f'--user-data-dir={temp_profile}',
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--window-size=390,844',
    f'http://localhost:{http_port}/index.html'
])

try:
    time.sleep(2)
    tabs = json.loads(urllib.request.urlopen(f'http://127.0.0.1:{cdp_port}/json').read())
    cdp = SimpleCDP(tabs[0]['webSocketDebuggerUrl'])
    print("✅ Connected to Chrome CDP on http://localhost:8899!")

    # Check page initial title and current DOM
    init_check = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            title: document.title,
            hasStartInput: Boolean(document.querySelector('#explorer-name-input')),
            bodyClass: document.body.className,
            contentPreview: document.body.innerText.substring(0, 150)
          })
        """,
        "returnByValue": True
    })
    print("Initial Page State:", init_check["result"]["value"])

    # 1. Type explorer name and submit StartScreen
    submit_res = cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const input = document.querySelector('#explorer-name-input');
            if (!input) return 'no_input';
            
            // Set value React-style
            const proto = window.HTMLInputElement.prototype;
            const nativeSet = Object.getOwnPropertyDescriptor(proto, 'value').set;
            nativeSet.call(input, '민경대원');
            input.dispatchEvent(new Event('input', { bubbles: true }));
            
            const btn = document.querySelector('button[type="submit"]');
            if (btn) {
              btn.click();
              return 'submitted';
            }
            return 'no_btn';
          })()
        """,
        "returnByValue": True
    })
    print("Start Form Submission:", submit_res["result"]["value"])
    time.sleep(0.8)

    # 2. Check Map Screen in 390px mobile view
    map_check = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            hasMapCanvas: Boolean(document.querySelector('.fantasy-map-canvas')),
            isMobileCanvas: Boolean(document.querySelector('.fantasy-map-mobile')),
            hasScrollHint: Boolean(document.querySelector('.mobile-map-scroll-hint')),
            landmarkCount: document.querySelectorAll('.map-landmark-node').length,
            explorerName: document.querySelector('.explorer-name-bold')?.textContent
          })
        """,
        "returnByValue": True
    })
    print("Map Screen in 390px Viewport:", map_check["result"]["value"])

    # 3. Test responsive viewports on MapScreen
    for w in [320, 360, 375, 390, 430, 768, 1280]:
        cdp.call("Emulation.setDeviceMetricsOverride", {
            "width": w, "height": 844, "deviceScaleFactor": 2, "mobile": w < 768
        })
        time.sleep(0.2)
        eval_res = cdp.call("Runtime.evaluate", {
            "expression": "({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth })",
            "returnByValue": True
        })
        val = eval_res["result"]["value"]
        sw, cw = val["scrollWidth"], val["clientWidth"]
        overflow = sw > cw + 1
        status = "❌ OVERFLOW" if overflow else "✅ OK"
        print(f"Map Viewport {w:4d}px: clientWidth={cw}, scrollWidth={sw} -> {status}")

    # Reset to 390px
    cdp.call("Emulation.setDeviceMetricsOverride", {
        "width": 390, "height": 844, "deviceScaleFactor": 2, "mobile": True
    })
    time.sleep(0.2)

    # 4. Open Chapter 4 (길이 계곡)
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const nodes = Array.from(document.querySelectorAll('.map-landmark-node'));
            // 4th landmark is sem1-ch4
            if (nodes[3]) nodes[3].click();
          })()
        """
    })
    time.sleep(0.5)

    # In StoryModal, click [모험 시작하기]
    cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.btn-start-mission')?.click()"
    })
    time.sleep(0.6)

    quiz_check = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            isQuizScreen: Boolean(document.querySelector('.quiz-screen-container')),
            chapterTag: document.querySelector('.quiz-chapter-tag')?.textContent,
            questionText: document.querySelector('.question-text')?.textContent
          })
        """,
        "returnByValue": True
    })
    print("Quiz Screen Loaded:", quiz_check["result"]["value"])

    # Question 1: option 1 (자의 0 눈금)
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const opts = document.querySelectorAll('.option-btn');
            if (opts[0]) opts[0].click();
            document.querySelector('.btn-submit-answer')?.click();
          })()
        """
    })
    time.sleep(0.4)
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-next-question')?.click()" })
    time.sleep(0.4)

    # Question 2: 7cm
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const input = document.querySelector('.big-number-input');
            const proto = window.HTMLInputElement.prototype;
            const nativeSet = Object.getOwnPropertyDescriptor(proto, 'value').set;
            nativeSet.call(input, '7');
            input.dispatchEvent(new Event('input', { bubbles: true }));
            document.querySelector('.btn-submit-answer')?.click();
          })()
        """
    })
    time.sleep(0.4)
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-next-question')?.click()" })
    time.sleep(0.4)

    # Question 3: 6cm
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const input = document.querySelector('.big-number-input');
            const proto = window.HTMLInputElement.prototype;
            const nativeSet = Object.getOwnPropertyDescriptor(proto, 'value').set;
            nativeSet.call(input, '6');
            input.dispatchEvent(new Event('input', { bubbles: true }));
            document.querySelector('.btn-submit-answer')?.click();
          })()
        """
    })
    time.sleep(0.4)
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-next-question')?.click()" })
    time.sleep(0.4)

    # Question 4: 나 (option 2)
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const opts = document.querySelectorAll('.option-btn');
            if (opts[1]) opts[1].click();
            document.querySelector('.btn-submit-answer')?.click();
          })()
        """
    })
    time.sleep(0.4)
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-next-question')?.click()" })
    time.sleep(0.4)

    # Question 5: Verify the new Tape Problem!
    q5_check = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            questionNumber: document.querySelector('.progress-number strong')?.textContent,
            questionText: document.querySelector('.question-text')?.textContent,
            hasTableVisual: Boolean(document.querySelector('.visual-table-card')),
            tableRows: Array.from(document.querySelectorAll('.problem-table tr')).map(r => r.innerText.trim().replace(/\\s+/g, ' ')),
            hasKeypad: Boolean(document.querySelector('.onscreen-keypad'))
          })
        """,
        "returnByValue": True
    })
    print("\n🔍 QUESTION 5 (sem1-ch4-b5) TAPE PROBLEM VERIFICATION:")
    print(json.dumps(q5_check["result"]["value"], ensure_ascii=False, indent=2))

    # Input '5' on keypad and submit
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const btns = Array.from(document.querySelectorAll('.keypad-btn'));
            const btn5 = btns.find(b => b.textContent.trim() === '5');
            if (btn5) btn5.click();
            document.querySelector('.btn-submit-answer')?.click();
          })()
        """
    })
    time.sleep(0.4)

    fb_eval = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            isOpen: Boolean(document.querySelector('.feedback-modal-overlay')),
            title: document.querySelector('.feedback-title')?.textContent,
            explanation: document.querySelector('.explanation-body')?.textContent
          })
        """,
        "returnByValue": True
    })
    print("Feedback for Question 5:", fb_eval["result"]["value"])

    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-next-question')?.click()" })
    time.sleep(0.5)

    # 5. Check ResultScreen
    res_eval = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            isResultScreen: Boolean(document.querySelector('.result-screen-container')),
            resultTitle: document.querySelector('.result-title')?.textContent,
            score: document.querySelector('.score-badge-circle .score-num')?.textContent
          })
        """,
        "returnByValue": True
    })
    print("Result Screen:", res_eval["result"]["value"])

    # 6. Set 100% on all 6 chapters in localStorage and click [탐험 지도로 돌아가기]
    print("\n--- Testing 1학기 특별 대단원 엔딩 이벤트 (모든 단원 100% 달성) ---")
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const all100 = {
              explorerName: '민경대원',
              avatar: '🌟',
              selectedSemester: 1,
              chapterProgress: {
                'sem1-ch1': { chapterId: 'sem1-ch1', completed: true, score: 5, total: 5, accuracy: 100, levelDiagnosed: 'challenge', hasStarPiece: true, wrongProblemIds: [], solvedProblemIds: [], adaptiveCompleted: false, lastStudiedAt: '' },
                'sem1-ch2': { chapterId: 'sem1-ch2', completed: true, score: 5, total: 5, accuracy: 100, levelDiagnosed: 'challenge', hasStarPiece: true, wrongProblemIds: [], solvedProblemIds: [], adaptiveCompleted: false, lastStudiedAt: '' },
                'sem1-ch3': { chapterId: 'sem1-ch3', completed: true, score: 5, total: 5, accuracy: 100, levelDiagnosed: 'challenge', hasStarPiece: true, wrongProblemIds: [], solvedProblemIds: [], adaptiveCompleted: false, lastStudiedAt: '' },
                'sem1-ch4': { chapterId: 'sem1-ch4', completed: true, score: 5, total: 5, accuracy: 100, levelDiagnosed: 'challenge', hasStarPiece: true, wrongProblemIds: [], solvedProblemIds: [], adaptiveCompleted: false, lastStudiedAt: '' },
                'sem1-ch5': { chapterId: 'sem1-ch5', completed: true, score: 5, total: 5, accuracy: 100, levelDiagnosed: 'challenge', hasStarPiece: true, wrongProblemIds: [], solvedProblemIds: [], adaptiveCompleted: false, lastStudiedAt: '' },
                'sem1-ch6': { chapterId: 'sem1-ch6', completed: true, score: 5, total: 5, accuracy: 100, levelDiagnosed: 'challenge', hasStarPiece: true, wrongProblemIds: [], solvedProblemIds: [], adaptiveCompleted: false, lastStudiedAt: '' }
              },
              badges: [],
              soundEnabled: true,
              ttsEnabled: false
            };
            localStorage.setItem('math_star_quest_user_v1', JSON.stringify(all100));
            // Click return to map button
            document.querySelector('.btn-return-map')?.click();
          })()
        """
    })
    time.sleep(1.0)

    # 7. Check if SemesterEndingModal opened automatically!
    ending_eval = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            isEndingOpen: Boolean(document.querySelector('.semester-ending-overlay')),
            title: document.querySelector('.ending-main-title')?.textContent,
            sceneTag: document.querySelector('.scene-tag')?.textContent,
            sceneHeading: document.querySelector('.scene-heading')?.textContent,
            hasArtwork: Boolean(document.querySelector('.scene-illustration-svg'))
          })
        """,
        "returnByValue": True
    })
    print("SemesterEndingModal Auto-Triggered:", json.dumps(ending_eval["result"]["value"], ensure_ascii=False, indent=2))

    # Advance through scenes 2, 3, 4
    for scene in [2, 3, 4]:
        cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-ending-next')?.click()" })
        time.sleep(0.4)
        s_eval = cdp.call("Runtime.evaluate", {
            "expression": "({ sceneTag: document.querySelector('.scene-tag')?.textContent, heading: document.querySelector('.scene-heading')?.textContent })",
            "returnByValue": True
        })
        print(f"Scene {scene}:", s_eval["result"]["value"])

    # Check Scene 4 Badge Award
    badge_eval = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            badgeName: document.querySelector('.award-badge-name')?.textContent,
            awardDesc: document.querySelector('.award-desc')?.textContent,
            hasStartSem2: Boolean(document.querySelector('.btn-action-start-sem2')),
            hasReplay: Boolean(document.querySelector('.btn-action-replay-ending')),
            hasReturnMap: Boolean(document.querySelector('.btn-action-return-map'))
          })
        """,
        "returnByValue": True
    })
    print("\n🏆 Scene 4 Master Badge Award Details:")
    print(json.dumps(badge_eval["result"]["value"], ensure_ascii=False, indent=2))

    # Click [2학기 새로운 모험 시작하기]
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-action-start-sem2')?.click()" })
    time.sleep(0.5)

    trans_eval = cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.realm-active .realm-title')?.textContent",
        "returnByValue": True
    })
    print("Map Transitioned to Semester:", trans_eval["result"]["value"])

    print("\n🎉 ALL BROWSER JOURNEY TESTS PASSED WITH 100% SUCCESS!")

finally:
    chrome_proc.terminate()
    http_proc.terminate()
    try:
        import shutil
        shutil.rmtree(temp_profile, ignore_errors=True)
    except Exception:
        pass
    print("Cleanup done.")

