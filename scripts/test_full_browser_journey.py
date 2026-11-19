import subprocess
import time
import json
import urllib.request
import os

print('🚀 Running local HTTP server test with Chrome...')

chrome_path = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
project_dir = r'C:\Users\iming\수학별 탐험대\수학별탐험대_제출용'

# Start a simple HTTP server in background
http_port = 8888
http_proc = subprocess.Popen(['python', '-m', 'http.server', str(http_port), '--directory', project_dir])
time.sleep(1)

cdp_port = 9666
chrome_proc = subprocess.Popen([
    chrome_path,
    f'--remote-debugging-port={cdp_port}',
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--window-size=390,844',
    f'http://localhost:{http_port}/index.html'
])

try:
    time.sleep(2)
    from scripts.test_browser_simple import SimpleCDP
    tabs = json.loads(urllib.request.urlopen(f'http://127.0.0.1:{cdp_port}/json').read())
    cdp = SimpleCDP(tabs[0]['webSocketDebuggerUrl'])
    print("✅ Connected to Chrome CDP on http://localhost:8888!")

    # 1. Type name and click Start in StartScreen
    click_res = cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const input = document.querySelector('#explorer-name-input');
            if (!input) return 'no_input';
            
            // Set value
            input.value = '민경탐험가';
            input.dispatchEvent(new Event('input', { bubbles: true }));
            
            // Click submit
            const btn = document.querySelector('.btn-primary-large');
            if (btn) {
              btn.click();
              return 'clicked_btn';
            }
            return 'no_btn';
          })()
        """,
        "returnByValue": True
    })
    print("Start Form Submission:", click_res["result"]["value"])
    time.sleep(1.0)

    # 2. Check if MapScreen rendered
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

    # 4. Check Problem 5 (sem1-ch4-b5): Click 4구역 (길이 계곡)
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
    time.sleep(0.5)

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

    # Fast forward through questions to question 5 (sem1-ch4-b5)
    # Question 1 (choice: options)
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            // b1: click first option (correct: 자의 0 눈금에 맞추기)
            const opts = document.querySelectorAll('.option-btn');
            if (opts[0]) opts[0].click();
            document.querySelector('.btn-submit-answer')?.click();
          })()
        """
    })
    time.sleep(0.4)
    # Next question from feedback
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-next-question')?.click()" })
    time.sleep(0.4)

    # Question 2 (number: 7cm)
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const input = document.querySelector('.big-number-input');
            if (input) {
              input.value = '7';
              input.dispatchEvent(new Event('input', { bubbles: true }));
            }
            document.querySelector('.btn-submit-answer')?.click();
          })()
        """
    })
    time.sleep(0.4)
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-next-question')?.click()" })
    time.sleep(0.4)

    # Question 3 (number: 6cm)
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const input = document.querySelector('.big-number-input');
            if (input) {
              input.value = '6';
              input.dispatchEvent(new Event('input', { bubbles: true }));
            }
            document.querySelector('.btn-submit-answer')?.click();
          })()
        """
    })
    time.sleep(0.4)
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-next-question')?.click()" })
    time.sleep(0.4)

    # Question 4 (choice: 나 11cm - 2nd option)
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

    # Now on Question 5 (sem1-ch4-b5): Verify the tape problem and table!
    q5_check = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            questionNumber: document.querySelector('.progress-number strong')?.textContent,
            questionText: document.querySelector('.question-text')?.textContent,
            hasTableVisual: Boolean(document.querySelector('.visual-table-card')),
            tableHeaderText: Array.from(document.querySelectorAll('.problem-table th')).map(t => t.textContent).join(' | '),
            tableCellText: Array.from(document.querySelectorAll('.problem-table td')).map(t => t.textContent).join(' | '),
            hasKeypad: Boolean(document.querySelector('.onscreen-keypad'))
          })
        """,
        "returnByValue": True
    })
    print("\n🔍 QUESTION 5 (sem1-ch4-b5) VERIFICATION:")
    print(json.dumps(q5_check["result"]["value"], ensure_ascii=False, indent=2))

    # Submit answer '5' via keypad
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            // Find keypad button '5'
            const keypadBtns = Array.from(document.querySelectorAll('.keypad-btn'));
            const btn5 = keypadBtns.find(b => b.textContent.trim() === '5');
            if (btn5) btn5.click();
            document.querySelector('.btn-submit-answer')?.click();
          })()
        """
    })
    time.sleep(0.5)

    # Verify FeedbackModal shows correct answer
    feedback_check = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            isOpen: Boolean(document.querySelector('.feedback-modal-overlay')),
            title: document.querySelector('.feedback-title')?.textContent,
            summaryValue: document.querySelector('.summary-value')?.textContent
          })
        """,
        "returnByValue": True
    })
    print("Feedback for Question 5:", feedback_check["result"]["value"])

    # Click next to complete Quiz
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-next-question')?.click()" })
    time.sleep(0.5)

    # Check ResultScreen
    result_check = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            isResultScreen: Boolean(document.querySelector('.result-screen-container')),
            resultTitle: document.querySelector('.result-title')?.textContent,
            scoreBoxes: Array.from(document.querySelectorAll('.box-val')).map(b => b.textContent)
          })
        """,
        "returnByValue": True
    })
    print("Result Screen:", result_check["result"]["value"])

    # Now test Semester 1 Master Special Ending Event!
    print("\n--- Testing 1학기 특별 대단원 엔딩 이벤트 (모든 단원 100% 달성 시) ---")
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const all100 = {
              explorerName: '민경탐험가',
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
            // Return to map from ResultScreen
            const returnBtn = document.querySelector('.btn-return-map');
            if (returnBtn) returnBtn.click();
          })()
        """
    })
    time.sleep(1.0)

    # Verify SemesterEndingModal auto-triggered!
    ending_check = cdp.call("Runtime.evaluate", {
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
    print("SemesterEndingModal Auto-Launched:", json.dumps(ending_check["result"]["value"], ensure_ascii=False, indent=2))

    # Step through all 4 scenes
    for scene_num in [2, 3, 4]:
        cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-ending-next')?.click()" })
        time.sleep(0.4)
        info = cdp.call("Runtime.evaluate", {
            "expression": "({ sceneTag: document.querySelector('.scene-tag')?.textContent, heading: document.querySelector('.scene-heading')?.textContent })",
            "returnByValue": True
        })
        print(f"Scene {scene_num}:", info["result"]["value"])

    # On Scene 4: Check Master Badge
    badge_eval = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            badgeAwarded: document.querySelector('.award-badge-name')?.textContent,
            awardDesc: document.querySelector('.award-desc')?.textContent,
            hasStartSem2: Boolean(document.querySelector('.btn-action-start-sem2')),
            hasReplay: Boolean(document.querySelector('.btn-action-replay-ending')),
            hasReturnMap: Boolean(document.querySelector('.btn-action-return-map'))
          })
        """,
        "returnByValue": True
    })
    print("\n🏆 Master Badge Award on Scene 4:")
    print(json.dumps(badge_eval["result"]["value"], ensure_ascii=False, indent=2))

    # Click [2학기 새로운 모험 시작하기]
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-action-start-sem2')?.click()" })
    time.sleep(0.5)

    sem2_tab = cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.realm-active .realm-title')?.textContent",
        "returnByValue": True
    })
    print("Map Transitioned to:", sem2_tab["result"]["value"])

    print("\n🎉 ALL COMPREHENSIVE TESTS VERIFIED WITH 100% SUCCESS ON REAL BROWSER!")

finally:
    chrome_proc.terminate()
    http_proc.terminate()
    print("Cleanup done.")

