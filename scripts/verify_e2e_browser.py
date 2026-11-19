import sys
import os
import time
import subprocess
import json
import tempfile
import shutil

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cdp_helper import SimpleCDP, get_page_tab

print("🧪 ========================================================")
print("🧪 수학별 탐험대 실제 브라우저 E2E 최종 검증 시작")
print("🧪 ========================================================")

chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
project_dir = r"C:\Users\iming\수학별 탐험대\수학별탐험대_제출용"

http_port = 8878
http_proc = subprocess.Popen(["python", "-m", "http.server", str(http_port), "--directory", project_dir])
time.sleep(1)

temp_dir = tempfile.mkdtemp()
cdp_port = 9690
chrome_proc = subprocess.Popen([
    chrome_path,
    f"--remote-debugging-port={cdp_port}",
    f"--user-data-dir={temp_dir}",
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--window-size=390,844",
    f"http://localhost:{http_port}/index.html"
])

time.sleep(2.5)

try:
    page = get_page_tab(cdp_port, "localhost")
    assert page is not None, "웹앱 페이지 탭을 찾지 못했습니다!"
    print(f"✅ 브라우저 탭 연결 성공: {page['title']}")
    
    cdp = SimpleCDP(page["webSocketDebuggerUrl"])

    # React 앱 마운트 대기 (최대 5초)
    for _ in range(25):
        chk = cdp.call("Runtime.evaluate", {
            "expression": "Boolean(document.querySelector('#explorer-name-input'))",
            "returnByValue": True
        })
        if chk and chk.get("result", {}).get("value"):
            break
        time.sleep(0.2)
    
    # 1. StartScreen 검증 및 시작
    init_info = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            title: document.title,
            hasStartInput: Boolean(document.querySelector('#explorer-name-input')),
            hasAvatars: document.querySelectorAll('.avatar-btn').length
          })
        """,
        "returnByValue": True
    })["result"]["value"]
    print("1. 시작 화면 로딩 확인:", init_info)
    assert init_info["hasStartInput"], "시작 화면 입력창 누락!"
    assert init_info["hasAvatars"] == 6, "아바타 6종 누락!"

    # 이름 입력 및 시작 버튼 클릭
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const input = document.querySelector('#explorer-name-input');
            const proto = window.HTMLInputElement.prototype;
            const nativeSet = Object.getOwnPropertyDescriptor(proto, 'value').set;
            nativeSet.call(input, '민경탐험대장');
            input.dispatchEvent(new Event('input', { bubbles: true }));
            document.querySelector('.btn-primary-large')?.click();
          })()
        """
    })
    time.sleep(0.8)

    # 2. MapScreen 모바일 최적화 레이아웃 검증 (390px 스마트폰 기준)
    map_eval = cdp.call("Runtime.evaluate", {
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
    })["result"]["value"]
    print("2. 탐험 지도 모바일 390px 검증:", map_eval)
    assert map_eval["hasMapCanvas"], "탐험 지도 캔버스 누락!"
    assert map_eval["isMobileCanvas"], "모바일 전용 지도 클래스(.fantasy-map-mobile) 미적용!"
    assert map_eval["hasScrollHint"], "모바일 스크롤 안내 문구 누락!"
    assert map_eval["landmarkCount"] == 6, "1학기 6개 탐험 지역 노드 누락!"
    assert "민경탐험대장" in (map_eval["explorerName"] or ""), "탐험가 이름 표시 오류!"

    # 3. 모바일 화면 잘림 및 가로 스크롤 없음 전 해상도 검증
    print("3. 다양한 기기 뷰포트 가로 스크롤 방지 검증 (320px~1280px):")
    for w in [320, 360, 375, 390, 430, 768, 1280]:
        cdp.call("Emulation.setDeviceMetricsOverride", {
            "width": w, "height": 844, "deviceScaleFactor": 2, "mobile": w < 768
        })
        time.sleep(0.15)
        res = cdp.call("Runtime.evaluate", {
            "expression": "({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth })",
            "returnByValue": True
        })["result"]["value"]
        sw, cw = res["sw"], res["cw"]
        assert sw <= cw + 1, f"{w}px 뷰포트에서 가로 스크롤(오버플로) 발생! (cw={cw}, sw={sw})"
        print(f"  - {w:4d}px 해상도: clientWidth={cw}, scrollWidth={sw} -> ✅ 정상 (가로 스크롤 없음)")

    # 390px 스마트폰 뷰포트로 복귀
    cdp.call("Emulation.setDeviceMetricsOverride", {
        "width": 390, "height": 844, "deviceScaleFactor": 2, "mobile": True
    })
    time.sleep(0.2)

    # 4. 4단원 길이 계곡 (sem1-ch4) 진입 및 5번 문제(신규 테이프 비교 문제) 풀이
    print("\n4. 4단원 길이 계곡 (sem1-ch4) 모험 시작:")
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const nodes = Array.from(document.querySelectorAll('.map-landmark-node'));
            if (nodes[3]) nodes[3].click();
          })()
        """
    })
    time.sleep(0.5)

    # 스토리 모달에서 모험 시작 클릭
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-start-mission')?.click()" })
    time.sleep(0.6)

    # Helper function to click keypad button by text
    def click_keypad(num_str):
        cdp.call("Runtime.evaluate", {
            "expression": f"""
              (() => {{
                const btns = Array.from(document.querySelectorAll('.keypad-btn'));
                const target = btns.find(b => b.textContent.trim() === '{num_str}');
                if (target) target.click();
              }})()
            """
        })
        time.sleep(0.2)

    def submit_and_next():
        cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-submit-answer')?.click()" })
        time.sleep(0.4)
        cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-next-question')?.click()" })
        time.sleep(0.5)

    # Q1: 첫 번째 선택지 클릭 후 제출
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const opts = document.querySelectorAll('.option-btn');
            if (opts[0]) opts[0].click();
          })()
        """
    })
    time.sleep(0.2)
    submit_and_next()

    # Q2: 7 입력 후 제출
    click_keypad('7')
    submit_and_next()

    # Q3: 6 입력 후 제출
    click_keypad('6')
    submit_and_next()

    # Q4: 두 번째 선택지(나) 클릭 후 제출
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const opts = document.querySelectorAll('.option-btn');
            if (opts[1]) opts[1].click();
          })()
        """
    })
    time.sleep(0.2)
    submit_and_next()

    # 5. 문제 5번 (sem1-ch4-b5): 완전히 교체된 테이프 길이 차이 문제 검증!
    q5_eval = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            qNum: document.querySelector('.progress-number strong')?.textContent,
            qHeading: document.querySelector('.question-heading')?.textContent,
            hasTableCard: Boolean(document.querySelector('.visual-table-card')),
            tableRows: Array.from(document.querySelectorAll('.problem-table tr')).map(r => r.innerText.trim().replace(/\\s+/g, ' ')),
            hasKeypad: Boolean(document.querySelector('.onscreen-keypad')),
            hasCucumber: document.body.innerText.includes('오이') || document.body.innerText.includes('지우개로')
          })
        """,
        "returnByValue": True
    })["result"]["value"]
    print("5. 4단원 5번 교체 문제 화면 검증:")
    print("  - 문항 번호:", q5_eval["qNum"])
    print("  - 지문:", q5_eval["qHeading"])
    print("  - 표 시각자료 탑재 여부:", q5_eval["hasTableCard"])
    print("  - 표 내용:", q5_eval["tableRows"])
    print("  - 온스크린 키패드 탑재 여부:", q5_eval["hasKeypad"])
    print("  - 구 오이/지우개 문제 잔재 여부:", "❌ 발견" if q5_eval["hasCucumber"] else "✅ 0% 완전 삭제")
    
    assert not q5_eval["hasCucumber"], "오이 또는 지우개 관련 단어가 화면에 잔재합니다!"
    assert q5_eval["hasTableCard"], "표 시각자료(.visual-table-card)가 표시되지 않습니다!"
    assert "파란색 테이프는 빨간색 테이프보다 몇 cm 더 길까요?" in (q5_eval["qHeading"] or ""), "신규 테이프 지문 불일치!"

    # 온스크린 키패드로 '5' 입력 및 제출
    click_keypad('5')
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-submit-answer')?.click()" })
    time.sleep(0.5)

    # 피드백 모달 검증
    fb_eval = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            isOpen: Boolean(document.querySelector('.feedback-modal-overlay')),
            title: document.querySelector('.feedback-title')?.textContent,
            explanation: document.querySelector('.explanation-body')?.textContent
          })
        """,
        "returnByValue": True
    })["result"]["value"]
    print("6. 문제 5번 정답 피드백 모달 확인:", fb_eval["title"])
    assert "정답" in fb_eval["title"], "정답 판정 오류!"

    # 문제 완료 후 결과 화면 진입
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-next-question')?.click()" })
    time.sleep(0.6)

    res_eval = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            isResultScreen: Boolean(document.querySelector('.result-screen-container')),
            resultTitle: document.querySelector('.result-title')?.textContent,
            score: document.querySelector('.score-badge-circle .score-num')?.textContent
          })
        """,
        "returnByValue": True
    })["result"]["value"]
    print("7. 단원 결과 화면 확인:", res_eval)
    assert res_eval["isResultScreen"], "결과 화면 미표시!"
    assert res_eval["score"] == "5", "5점 만점 불일치!"

    # 8. 1학기 6개 단원 100% 달성 시 '1학기 특별 대단원 엔딩 극장' 검증
    print("\n8. 1학기 6개 전 단원 100% 달성 시뮬레이션 및 특별 엔딩 검증:")
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const masterProfile = {
              explorerName: '민경탐험대장',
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
            localStorage.setItem('math_star_quest_user_v1', JSON.stringify(masterProfile));
            document.querySelector('.btn-return-map')?.click();
          })()
        """
    })
    time.sleep(1.0)

    # 자동 특별 엔딩 팝업 검증
    ending_init = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            isOpen: Boolean(document.querySelector('.semester-ending-overlay')),
            mainTitle: document.querySelector('.ending-main-title')?.textContent,
            sceneTag: document.querySelector('.scene-tag')?.textContent,
            sceneHeading: document.querySelector('.scene-heading')?.textContent,
            hasArtwork: Boolean(document.querySelector('.scene-illustration-svg'))
          })
        """,
        "returnByValue": True
    })["result"]["value"]
    print("  - 엔딩 극장 자동 발동 여부:", ending_init["isOpen"])
    print("  - 메인 타이틀:", ending_init["mainTitle"])
    print("  - 제1장:", ending_init["sceneTag"], "-", ending_init["sceneHeading"])
    print("  - 동화풍 판타지 SVG 일러스트:", ending_init["hasArtwork"])
    assert ending_init["isOpen"], "1학기 전 단원 100% 달성 시 엔딩 극장이 자동 발동하지 않았습니다!"
    assert "수학별의 첫 번째 빛이 되살아나다!" in ending_init["mainTitle"], "엔딩 타이틀 불일치!"

    # 2장, 3장, 4장 단계별 진행 및 스토리 확인
    for next_scene in [2, 3, 4]:
        cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-ending-next')?.click()" })
        time.sleep(0.4)
        scene_info = cdp.call("Runtime.evaluate", {
            "expression": "({ sceneTag: document.querySelector('.scene-tag')?.textContent, heading: document.querySelector('.scene-heading')?.textContent })",
            "returnByValue": True
        })["result"]["value"]
        print(f"  - {scene_info['sceneTag']}: {scene_info['heading']}")

    # 제4장 최종 보상 및 배지 확인
    final_award = cdp.call("Runtime.evaluate", {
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
    })["result"]["value"]
    print("  - 수여 배지:", final_award["badgeName"])
    print("  - 배지 설명:", final_award["awardDesc"])
    assert "1학기 수학별 마스터" in final_award["badgeName"], "마스터 배지 수여 누락!"
    assert final_award["hasStartSem2"], "[2학기 새로운 모험 시작하기] 버튼 누락!"
    assert final_award["hasReplay"], "[1학기 별자리 다시 보기] 버튼 누락!"

    # [2학기 새로운 모험 시작하기] 클릭
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-action-start-sem2')?.click()" })
    time.sleep(0.6)

    sem2_tab = cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.realm-active .realm-title')?.textContent",
        "returnByValue": True
    })["result"]["value"]
    print("9. 2학기 모험 탭 전환 확인:", sem2_tab)
    assert "2학기" in (sem2_tab or ""), "2학기 탭 자동 전환 실패!"

    print("\n========================================================")
    print("🎉 실제 크롬 브라우저 상에서 모든 사용자 여정 및 요구사항이")
    print("🎉 100% 결함 없이 완벽하게 작동함을 실시간 검증 완료했습니다!")
    print("========================================================")

finally:
    chrome_proc.terminate()
    http_proc.terminate()
    try:
        shutil.rmtree(temp_dir, ignore_errors=True)
    except Exception:
        pass
    print("브라우저 및 로컬 서버 정리 완료.")
