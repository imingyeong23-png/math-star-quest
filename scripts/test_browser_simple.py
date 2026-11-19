import socket
import json
import base64
import os
import time
import subprocess
import urllib.request

class SimpleCDP:
    def __init__(self, ws_url):
        # ws_url: ws://127.0.0.1:9333/devtools/page/...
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
        
        frame = bytearray([0x81]) # FIN + text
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

print("🚀 Launching Headless Chrome on port 9444...")
chrome_path = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
html_path = os.path.abspath(r'C:\Users\iming\수학별 탐험대\수학별탐험대_제출용\index.html')
file_url = 'file:///' + html_path.replace('\\', '/')
port = 9444

proc = subprocess.Popen([
    chrome_path,
    f'--remote-debugging-port={port}',
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--window-size=390,844',
    file_url
])

try:
    time.sleep(2)
    tabs = json.loads(urllib.request.urlopen(f'http://127.0.0.1:{port}/json').read())
    ws_url = tabs[0]['webSocketDebuggerUrl']
    cdp = SimpleCDP(ws_url)
    print("✅ CDP connected successfully!")

    # 1. Test responsive viewports
    viewports = [320, 360, 375, 390, 430, 768, 1280]
    for w in viewports:
        cdp.call("Emulation.setDeviceMetricsOverride", {
            "width": w, "height": 844, "deviceScaleFactor": 2, "mobile": w < 768
        })
        time.sleep(0.15)
        eval_res = cdp.call("Runtime.evaluate", {
            "expression": "({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth })",
            "returnByValue": True
        })
        val = eval_res["result"]["value"]
        sw, cw = val["scrollWidth"], val["clientWidth"]
        overflow = sw > cw + 1
        status = "❌ OVERFLOW" if overflow else "✅ OK"
        print(f"Viewport {w:4d}px: clientWidth={cw}, scrollWidth={sw} -> {status}")
        assert not overflow, f"Horizontal overflow at {w}px!"

    # 2. Test User Start -> Set Profile in localStorage and reload to enter MapScreen
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const initialProfile = {
              explorerName: '민경대원',
              avatar: '🚀',
              selectedSemester: 1,
              chapterProgress: {},
              badges: [],
              soundEnabled: true,
              ttsEnabled: false
            };
            localStorage.setItem('math_star_quest_user_v1', JSON.stringify(initialProfile));
          })()
        """
    })
    cdp.call("Page.reload")
    time.sleep(1.0)

    # 3. Check Map Screen and mobile layout
    map_eval = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            hasMapCanvas: Boolean(document.querySelector('.fantasy-map-canvas')),
            isMobileCanvas: Boolean(document.querySelector('.fantasy-map-mobile')),
            hasScrollHint: Boolean(document.querySelector('.mobile-map-scroll-hint')),
            landmarkCount: document.querySelectorAll('.map-landmark-node').length
          })
        """,
        "returnByValue": True
    })
    print("Map Screen in 390px Viewport:", map_eval["result"]["value"])
    assert map_eval["result"]["value"]["hasMapCanvas"], "Map canvas missing!"
    assert map_eval["result"]["value"]["isMobileCanvas"], "Mobile canvas missing!"
    assert map_eval["result"]["value"]["landmarkCount"] == 6, "Expected 6 landmark nodes!"

    # 4. Check Problem 5 (sem1-ch4-b5) in Problem dataset
    prob_eval = cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            // Find sem1-ch4 button and click it to open StoryModal
            const nodes = Array.from(document.querySelectorAll('.map-landmark-node'));
            // 4th node is sem1-ch4 (길이 계곡)
            const ch4Node = nodes[3];
            if (ch4Node) ch4Node.click();
            return Boolean(ch4Node);
          })()
        """,
        "returnByValue": True
    })
    print("Clicked 4구역 (길이 계곡):", prob_eval["result"]["value"])
    time.sleep(0.5)

    # Click start mission in StoryModal to enter QuizScreen
    start_quiz = cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const btn = document.querySelector('.btn-start-mission');
            if (btn) { btn.click(); return true; }
            return false;
          })()
        """,
        "returnByValue": True
    })
    print("Entered QuizScreen:", start_quiz["result"]["value"])
    time.sleep(0.5)

    # 5. Test 1학기 100% Master Special Ending Modal
    print("\n--- Testing 1학기 100% 특별 대단원 엔딩 이벤트 ---")
    master_profile_setup = cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const all100Profile = {
              explorerName: '수학천재',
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
            localStorage.setItem('math_star_quest_user_v1', JSON.stringify(all100Profile));
            localStorage.removeItem('msq_sem1_ending_viewed_수학천재');
            return true;
          })()
        """,
        "returnByValue": True
    })
    print("Configured All 100% profile:", master_profile_setup["result"]["value"])

    # Reload page
    cdp.call("Page.reload")
    time.sleep(1.0)

    # Check Master banner and HUD button
    ending_ui_check = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            hasHudEndingBtn: Boolean(document.querySelector('.hud-sem1-ending')),
            hasCelebrationBanner: Boolean(document.querySelector('.sem1-master-celebration-banner'))
          })
        """,
        "returnByValue": True
    })
    print("Master UI Elements on Map:", ending_ui_check["result"]["value"])
    assert ending_ui_check["result"]["value"]["hasHudEndingBtn"], "HUD ending button missing!"
    assert ending_ui_check["result"]["value"]["hasCelebrationBanner"], "Celebration banner missing!"

    # Click celebration banner to open SemesterEndingModal
    cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.sem1-master-celebration-banner').click()"
    })
    time.sleep(0.5)

    # Verify Scene 1
    s1_check = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            isOpen: Boolean(document.querySelector('.semester-ending-overlay')),
            title: document.querySelector('.ending-main-title')?.textContent,
            sceneTag: document.querySelector('.scene-tag')?.textContent,
            heading: document.querySelector('.scene-heading')?.textContent
          })
        """,
        "returnByValue": True
    })
    print("Scene 1 Verification:", s1_check["result"]["value"])
    assert "수학별의 첫 번째 빛이 되살아나다" in s1_check["result"]["value"]["title"]
    assert "여섯 별의 귀환" in s1_check["result"]["value"]["sceneTag"]

    # Click Next -> Scene 2
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-ending-next').click()" })
    time.sleep(0.4)
    s2_check = cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.scene-tag')?.textContent",
        "returnByValue": True
    })
    print("Scene 2 Tag:", s2_check["result"]["value"])
    assert "별자리의 탄생" in s2_check["result"]["value"]

    # Click Next -> Scene 3
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-ending-next').click()" })
    time.sleep(0.4)
    s3_check = cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.scene-tag')?.textContent",
        "returnByValue": True
    })
    print("Scene 3 Tag:", s3_check["result"]["value"])
    assert "수학별의 부활" in s3_check["result"]["value"]

    # Click Next -> Scene 4
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-ending-next').click()" })
    time.sleep(0.4)
    s4_check = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            sceneTag: document.querySelector('.scene-tag')?.textContent,
            badgeName: document.querySelector('.award-badge-name')?.textContent,
            hasStartSem2: Boolean(document.querySelector('.btn-action-start-sem2')),
            hasReplay: Boolean(document.querySelector('.btn-action-replay-ending')),
            hasReturnMap: Boolean(document.querySelector('.btn-action-return-map'))
          })
        """,
        "returnByValue": True
    })
    print("Scene 4 & Badge Verification:", s4_check["result"]["value"])
    assert "새로운 모험의 시작" in s4_check["result"]["value"]["sceneTag"]
    assert "1학기 수학별 마스터" in s4_check["result"]["value"]["badgeName"]
    assert s4_check["result"]["value"]["hasStartSem2"], "Button [2학기 새로운 모험 시작하기] missing!"
    assert s4_check["result"]["value"]["hasReplay"], "Button [1학기 별자리 다시 보기] missing!"

    # Click [2학기 새로운 모험 시작하기]
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-action-start-sem2').click()" })
    time.sleep(0.5)

    sem2_result = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            modalClosed: !document.querySelector('.semester-ending-overlay'),
            activeTabTitle: document.querySelector('.realm-active .realm-title')?.textContent
          })
        """,
        "returnByValue": True
    })
    print("Navigated to Semester 2:", sem2_result["result"]["value"])
    assert sem2_result["result"]["value"]["modalClosed"], "Ending modal should be closed!"
    assert "2학기" in sem2_result["result"]["value"]["activeTabTitle"], "Should be on 2학기 realm!"

    print("\n🎉 ALL REAL HEADLESS BROWSER VERIFICATION TESTS PASSED 100%!")

finally:
    proc.terminate()
    print("Browser closed.")
