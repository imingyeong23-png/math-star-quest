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
print("🧪 [학생 A 탐험 종료 -> 학생 B 신규 접속] 실시간 브라우저 데이터 격리 테스트")
print("🧪 ========================================================")

chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
project_dir = r"C:\Users\iming\수학별 탐험대\수학별탐험대_제출용"

http_port = 8866
http_proc = subprocess.Popen(["python", "-m", "http.server", str(http_port), "--directory", project_dir])
time.sleep(1)

temp_dir = tempfile.mkdtemp()
cdp_port = 9695
chrome_proc = subprocess.Popen([
    chrome_path,
    f"--remote-debugging-port={cdp_port}",
    f"--user-data-dir={temp_dir}",
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--window-size=430,932",
    f"http://localhost:{http_port}/index.html"
])

time.sleep(2.5)

try:
    page = get_page_tab(cdp_port, "localhost")
    assert page is not None, "웹앱 페이지를 찾지 못했습니다!"
    cdp = SimpleCDP(page["webSocketDebuggerUrl"])

    # React 앱 마운트 대기
    for _ in range(25):
        chk = cdp.call("Runtime.evaluate", {
            "expression": "Boolean(document.querySelector('#explorer-name-input'))",
            "returnByValue": True
        })
        if chk and chk.get("result", {}).get("value"):
            break
        time.sleep(0.2)

    # ----------------------------------------------------
    # PHASE 1: 학생 A 접속 및 탐험 시작
    # ----------------------------------------------------
    print("\n--- [PHASE 1] 학생 A 탐험 시작 ---")
    
    # 시작 화면 개인정보 보호 및 1회 세션 안내 확인
    notices_check = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            hasPrivacyNotice: document.body.innerText.includes('개인정보 안심 보호 약속'),
            hasSessionRule: document.body.innerText.includes('학생별 1회 탐험 세션 안내'),
            inputPlaceholder: document.querySelector('#explorer-name-input')?.getAttribute('placeholder')
          })
        """,
        "returnByValue": True
    })["result"]["value"]
    print("1. 시작 화면 안내 문구 검증:", notices_check)
    assert notices_check["hasPrivacyNotice"], "개인정보 안심 보호 약속 문구 누락!"
    assert notices_check["hasSessionRule"], "학생별 1회 탐험 세션 안내 문구 누락!"

    # 학생 A 이름 입력: "학생A_별빛이"
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const input = document.querySelector('#explorer-name-input');
            const proto = window.HTMLInputElement.prototype;
            const nativeSet = Object.getOwnPropertyDescriptor(proto, 'value').set;
            nativeSet.call(input, '학생A_별빛이');
            input.dispatchEvent(new Event('input', { bubbles: true }));
            document.querySelector('.btn-primary-large')?.click();
          })()
        """
    })
    time.sleep(0.8)

    # 지도 화면에서 학생 A 정보 확인
    map_a = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            explorerName: document.querySelector('.explorer-name-bold')?.textContent,
            starPiecesText: document.querySelector('.altar-value')?.textContent
          })
        """,
        "returnByValue": True
    })["result"]["value"]
    print("2. 학생 A 지도 진입 확인:", map_a)
    assert "학생A_별빛이" in map_a["explorerName"], "학생 A 이름 불일치!"
    assert "0 / 12" in map_a["starPiecesText"], "학생 A 초기 별 조각은 0/12이어야 합니다!"

    # 학생 A가 1단원 (sem1-ch1) 진입하여 문제 풀이
    print("3. 학생 A가 1단원에 진입하여 퀴즈 완주 (별 조각 획득)...")
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const nodes = Array.from(document.querySelectorAll('.map-landmark-node'));
            if (nodes[0]) nodes[0].click();
          })()
        """
    })
    time.sleep(0.5)
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-start-mission')?.click()" })
    time.sleep(0.6)

    def click_keypad_str(s):
        for ch in s:
            cdp.call("Runtime.evaluate", {
                "expression": f"""
                  (() => {{
                    const btns = Array.from(document.querySelectorAll('.keypad-btn'));
                    const target = btns.find(b => b.textContent.trim() === '{ch}');
                    if (target) target.click();
                  }})()
                """
            })
            time.sleep(0.1)

    def submit_and_next():
        cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-submit-answer')?.click()" })
        time.sleep(0.3)
        cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-next-question')?.click()" })
        time.sleep(0.4)

    # Q1: 638
    click_keypad_str("638")
    submit_and_next()

    # Q2: 460
    click_keypad_str("460")
    submit_and_next()

    # Q3: 834
    click_keypad_str("834")
    submit_and_next()

    # Q4: 830
    click_keypad_str("830")
    submit_and_next()

    # Q5: option 2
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

    # 결과 화면에서 지도로 복귀
    time.sleep(0.5)
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-return-map')?.click()" })
    time.sleep(0.8)

    # 지도 상에서 학생 A의 별 조각 획득 확인
    map_a_updated = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            explorerName: document.querySelector('.explorer-name-bold')?.textContent,
            starPiecesText: document.querySelector('.altar-value')?.textContent
          })
        """,
        "returnByValue": True
    })["result"]["value"]
    print("4. 학생 A 1단원 완료 후 지도 확인:", map_a_updated)
    assert "1 / 12" in map_a_updated["starPiecesText"], "학생 A 별 조각 1개 획득 확인!"

    # 학생 A 교사용 대시보드 열람
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.hud-teacher')?.click()" })
    time.sleep(0.6)

    teacher_a = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            kpiValues: Array.from(document.querySelectorAll('.kpi-value')).map(el => el.textContent.trim()),
            sessionId: document.querySelector('.session-id-pill code')?.textContent
          })
        """,
        "returnByValue": True
    })["result"]["value"]
    print("5. 학생 A 교사 대시보드 확인:", teacher_a["kpiValues"])
    assert "학생A_별빛이" in teacher_a["kpiValues"][0], "대시보드 학생 A 이름 확인"
    assert "1 / 12" in teacher_a["kpiValues"][1], "대시보드 학생 A 별 조각 1개 확인"
    assert "1 / 12" in teacher_a["kpiValues"][2], "대시보드 학생 A 완료 단원 1개 확인"

    # 대시보드 닫기
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-modal-close')?.click()" })
    time.sleep(0.4)

    # ----------------------------------------------------
    # PHASE 2: 학생 A 탐험 종료 (세션 소거)
    # ----------------------------------------------------
    print("\n--- [PHASE 2] 학생 A 탐험 종료 및 세션 데이터 초기화 ---")
    
    # window.confirm 자동 승인 핸들러 주입 후 [🚪 탐험 종료] 클릭
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            window.confirm = () => true;
            document.querySelector('.hud-exit-session')?.click();
          })()
        """
    })
    time.sleep(0.8)

    # ----------------------------------------------------
    # PHASE 3: 학생 B 접속 및 데이터 격리 검증
    # ----------------------------------------------------
    print("\n--- [PHASE 3] 학생 B 신규 접속 및 이전 데이터 유출 방지 검증 ---")

    # 시작 화면으로 복귀했는지 확인
    b_start_check = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            isStartScreen: Boolean(document.querySelector('.start-screen-container')),
            inputVal: document.querySelector('#explorer-name-input')?.value || '',
            hasHistoryBanner: Boolean(document.querySelector('.saved-history-banner')),
            hasStudentAName: document.body.innerText.includes('학생A_별빛이')
          })
        """,
        "returnByValue": True
    })["result"]["value"]
    print("6. 학생 B 시작 화면 격리 상태 검증:", b_start_check)
    assert b_start_check["isStartScreen"], "시작 화면으로 복귀하지 않았습니다!"
    assert b_start_check["inputVal"] == "", "이전 학생 A의 이름이 입력창에 남아있습니다!"
    assert not b_start_check["hasHistoryBanner"], "이전 학생 A의 누적 배너가 노출되었습니다!"
    assert not b_start_check["hasStudentAName"], "화면에 학생 A의 이름이 여전히 노출되고 있습니다!"

    # 학생 B 이름 입력: "학생B_우주용사"
    cdp.call("Runtime.evaluate", {
        "expression": """
          (() => {
            const input = document.querySelector('#explorer-name-input');
            const proto = window.HTMLInputElement.prototype;
            const nativeSet = Object.getOwnPropertyDescriptor(proto, 'value').set;
            nativeSet.call(input, '학생B_우주용사');
            input.dispatchEvent(new Event('input', { bubbles: true }));
            document.querySelector('.btn-primary-large')?.click();
          })()
        """
    })
    time.sleep(0.8)

    # 학생 B 지도 화면 검증
    map_b = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            explorerName: document.querySelector('.explorer-name-bold')?.textContent,
            starPiecesText: document.querySelector('.altar-value')?.textContent,
            hasStudentANameOnMap: document.body.innerText.includes('학생A_별빛이')
          })
        """,
        "returnByValue": True
    })["result"]["value"]
    print("7. 학생 B 지도 화면 검증:", map_b)
    assert "학생B_우주용사" in map_b["explorerName"], "학생 B 이름 오류!"
    assert "0 / 12" in map_b["starPiecesText"], "학생 B의 별 조각은 0개부터 시작해야 합니다!"
    assert not map_b["hasStudentANameOnMap"], "지도에 이전 학생 A의 이름이 유출되었습니다!"

    # 학생 B 교사용 대시보드 검증
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.hud-teacher')?.click()" })
    time.sleep(0.6)

    teacher_b = cdp.call("Runtime.evaluate", {
        "expression": """
          ({
            kpiValues: Array.from(document.querySelectorAll('.kpi-value')).map(el => el.textContent.trim()),
            hasStudentANameInTeacher: document.body.innerText.includes('학생A_별빛이')
          })
        """,
        "returnByValue": True
    })["result"]["value"]
    print("8. 학생 B 교사용 대시보드 검증:", teacher_b)
    assert "학생B_우주용사" in teacher_b["kpiValues"][0], "교사용 대시보드에 학생 B 이름 표시"
    assert "0 / 12" in teacher_b["kpiValues"][1], "학생 B 별 조각은 0개로 깨끗해야 함"
    assert "0 / 12" in teacher_b["kpiValues"][2], "학생 B 완료 단원은 0개로 깨끗해야 함"
    assert not teacher_b["hasStudentANameInTeacher"], "교사용 대시보드에 이전 학생 A의 흔적이 유출되었습니다!"

    print("\n========================================================")
    print("🎉 학생 A 탐험 완료 -> 종료 -> 학생 B 접속 시 데이터 격리가")
    print("🎉 100% 완벽하게 작동하여 이전 학생 기록이 완전히 분리됨을 증명했습니다!")
    print("========================================================")

finally:
    chrome_proc.terminate()
    http_proc.terminate()
    try:
        shutil.rmtree(temp_dir, ignore_errors=True)
    except Exception:
        pass
    print("브라우저 및 로컬 서버 정리 완료.")
