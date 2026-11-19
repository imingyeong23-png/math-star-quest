import sys
import os
import time
import subprocess
import json
import tempfile
import shutil

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cdp_helper import SimpleCDP, get_page_tab

print("=" * 70)
print("🧪 [수학별 탐험대] 12개 단원 전체 완료 그랜드 엔딩 & 수료증 종합 E2E 검증")
print("=" * 70)

chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
project_dir = r"C:\Users\iming\수학별 탐험대\수학별탐험대_제출용"

http_port = 8877
http_proc = subprocess.Popen(["python", "-m", "http.server", str(http_port), "--directory", project_dir])
time.sleep(1)

temp_dir = tempfile.mkdtemp()
cdp_port = 9696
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
    # TEST 1: 탐험가 접속 및 12개 전 단원 완료 데이터 준비
    # ----------------------------------------------------
    print("\n[TEST 1] 학생 '이지우' 시작 및 12개 단원 완주 시뮬레이션")
    cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const input = document.querySelector('#explorer-name-input');
            input.value = '이지우';
            input.dispatchEvent(new Event('input', { bubbles: true }));
            
            const lionBtn = Array.from(document.querySelectorAll('.avatar-option-btn'))
                                 .find(b => b.textContent.includes('🦁'));
            if (lionBtn) lionBtn.click();
            
            const startBtn = document.querySelector('.btn-start-quest');
            if (startBtn) startBtn.click();
        })()
        """
    })
    time.sleep(1)

    # 12개 전 단원 완료 데이터 주입 (12 star pieces, 12 chapters completed)
    cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const saved = sessionStorage.getItem('msq_student_session');
            if (saved) {
                const p = JSON.parse(saved);
                const chapterIds = [
                    'sem1-ch1', 'sem1-ch2', 'sem1-ch3', 'sem1-ch4', 'sem1-ch5', 'sem1-ch6',
                    'sem2-ch1', 'sem2-ch2', 'sem2-ch3', 'sem2-ch4', 'sem2-ch5', 'sem2-ch6'
                ];
                chapterIds.forEach(id => {
                    p.chapterProgress[id] = {
                        completed: true,
                        score: 3,
                        total: 3,
                        accuracy: 100,
                        wrongProblemIds: [],
                        levelDiagnosed: 'challenge',
                        adaptiveCompleted: false,
                        hasStarPiece: true,
                        completedAt: new Date().toISOString()
                    };
                });
                p.badges = ['1학기 수학별 마스터', '전설의 수학별 탐험가'];
                p.grandEndingAchieved = true;
                sessionStorage.setItem('msq_student_session', JSON.stringify(p));
            }
        })()
        """
    })

    # 페이지 새로고침하여 12개 완료 세션 상태 반영
    cdp.call("Page.reload", {})
    time.sleep(1.5)

    # ----------------------------------------------------
    # TEST 2: 완성된 월드맵 UI 연출 확인 (배너, HUD 버튼)
    # ----------------------------------------------------
    print("\n[TEST 2] 월드맵 화면 그랜드 마스터 UI 검증")
    map_eval = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const banner = document.querySelector('.grand-master-celebration-banner');
            const hudEnding = document.querySelector('.hud-grand-ending');
            const hudCert = document.querySelector('.hud-cert');
            return {
                hasBanner: Boolean(banner),
                bannerText: banner ? banner.innerText : '',
                hasHudEnding: Boolean(hudEnding),
                hasHudCert: Boolean(hudCert)
            };
        })()
        """,
        "returnByValue": True
    })
    res_map = map_eval["result"]["value"]
    print(f"  - 최상단 축하 배너: {res_map['hasBanner']} ({res_map['bannerText'][:30]}...)")
    print(f"  - HUD [🌌 최종 엔딩] 버튼: {res_map['hasHudEnding']}")
    print(f"  - HUD [📜 수료증] 버튼: {res_map['hasHudCert']}")
    assert res_map["hasBanner"], "그랜드 마스터 축하 배너가 누락되었습니다!"
    assert res_map["hasHudEnding"], "HUD [최종 엔딩] 버튼이 누락되었습니다!"
    assert res_map["hasHudCert"], "HUD [수료증] 버튼이 누락되었습니다!"

    # ----------------------------------------------------
    # TEST 3: 5개 장면 그랜드 엔딩 극장 (Scene 1~5) 단계별 검증
    # ----------------------------------------------------
    print("\n[TEST 3] 5개 장면 그랜드 엔딩 극장 순차 탐색 검증")
    # HUD 최종 엔딩 버튼 클릭
    cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.hud-grand-ending').click()"
    })
    time.sleep(0.8)

    # Scene 1: 마지막 별 조각의 귀환
    sc1 = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const modal = document.querySelector('.grand-ending-card');
            const heading = document.querySelector('.scene-heading');
            const meterLegend = document.querySelector('.meter-legend');
            return {
                open: Boolean(modal),
                heading: heading ? heading.innerText : '',
                meter: meterLegend ? meterLegend.innerText : ''
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 장면 1 열림: {sc1['open']}, 제목: '{sc1['heading']}', 게이지: '{sc1['meter']}'")
    assert sc1["open"], "그랜드 엔딩 모달이 열리지 않았습니다!"
    assert "마지막" in sc1["heading"] or "귀환" in sc1["heading"], f"장면 1 제목 불일치: {sc1['heading']}"

    # Scene 1 -> Scene 2 이동
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-scene-next').click()" })
    time.sleep(0.5)
    sc2 = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const heading = document.querySelector('.scene-heading');
            const nodes = document.querySelectorAll('.constellation-node');
            return {
                heading: heading ? heading.innerText : '',
                nodesCount: nodes.length
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 장면 2 제목: '{sc2['heading']}', 별자리 노드 수: {sc2['nodesCount']}")
    assert sc2["nodesCount"] == 12, f"12개 별자리 노드가 렌더링되지 않았습니다 (현재: {sc2['nodesCount']})"

    # Scene 2 -> Scene 3 이동
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-scene-next').click()" })
    time.sleep(0.5)
    sc3 = cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.scene-heading') ? document.querySelector('.scene-heading').innerText : ''",
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 장면 3 제목: '{sc3}'")
    assert "부활" in sc3 or "행성" in sc3, f"장면 3 제목 불일치: {sc3}"

    # Scene 3 -> Scene 4 이동
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-scene-next').click()" })
    time.sleep(0.5)
    sc4 = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const heading = document.querySelector('.scene-heading');
            const friends = document.querySelectorAll('.friend-cheer-chip');
            return {
                heading: heading ? heading.innerText : '',
                friendsCount: friends.length
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 장면 4 제목: '{sc4['heading']}', 축하 친구 수: {sc4['friendsCount']}")
    assert sc4["friendsCount"] >= 6, f"친구 축하 그리드가 부족합니다 (현재: {sc4['friendsCount']})"

    # Scene 4 -> Scene 5 이동
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.btn-scene-next').click()" })
    time.sleep(0.5)
    sc5 = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const title = document.querySelector('.triumph-title');
            const recipient = document.querySelector('.triumph-recipient');
            const btnCert = document.querySelector('.btn-open-certificate');
            const btnReplay = document.querySelector('.btn-replay-finale');
            const btnBackMap = document.querySelector('.btn-back-world-map');
            const btnNew = document.querySelector('.btn-new-student-session');
            return {
                title: title ? title.innerText : '',
                recipient: recipient ? recipient.innerText : '',
                hasBtnCert: Boolean(btnCert),
                hasBtnReplay: Boolean(btnReplay),
                hasBtnBackMap: Boolean(btnBackMap),
                hasBtnNew: Boolean(btnNew)
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 장면 5 타이틀: '{sc5['title']}', 수여자: '{sc5['recipient']}'")
    print(f"  - 액션 버튼: 수료증({sc5['hasBtnCert']}), 다시보기({sc5['hasBtnReplay']}), 지도보기({sc5['hasBtnBackMap']}), 새친구({sc5['hasBtnNew']})")
    assert "전설의 수학별 탐험가" in sc5["title"], "장면 5 대명예 타이틀 오류"
    assert "이지우" in sc5["recipient"], f"개인화 수여자 이름 오류: {sc5['recipient']}"
    assert sc5["hasBtnCert"] and sc5["hasBtnReplay"] and sc5["hasBtnBackMap"] and sc5["hasBtnNew"], "장면 5 필수 액션 버튼 누락"

    # ----------------------------------------------------
    # TEST 4: 공식 수료증 (Certificate) 모달 연동 및 출력 영역 검증
    # ----------------------------------------------------
    print("\n[TEST 4] 공식 수료증(Certificate) 모달 및 인쇄 서식 검증")
    # 장면 5에서 [🏆 나의 탐험 수료증 보기] 클릭
    cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.btn-open-certificate').click()"
    })
    time.sleep(0.8)

    cert_data = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const certWrap = document.querySelector('#certificate-print-area');
            const certTitle = document.querySelector('.cert-main-title');
            const certNumber = document.querySelector('.cert-serial-number');
            const recipient = document.querySelector('.recipient-name');
            const seals = document.querySelectorAll('.official-seal');
            const printBtn = document.querySelector('.btn-cert-print');
            return {
                hasCertWrap: Boolean(certWrap),
                title: certTitle ? certTitle.innerText : '',
                serial: certNumber ? certNumber.innerText : '',
                recipient: recipient ? recipient.innerText : '',
                sealsCount: seals.length,
                hasPrintBtn: Boolean(printBtn)
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 수료증 출력 영역 존재: {cert_data['hasCertWrap']}")
    print(f"  - 제목: '{cert_data['title']}', 발급번호: '{cert_data['serial']}'")
    print(f"  - 수령인: '{cert_data['recipient']}', 공식 직인 수: {cert_data['sealsCount']}")
    print(f"  - 인쇄 버튼: {cert_data['hasPrintBtn']}")
    assert cert_data["hasCertWrap"], "인쇄 대상 영역(#certificate-print-area)이 없습니다!"
    assert "수 료 증" in cert_data["title"], f"수료증 타이틀 불일치: {cert_data['title']}"
    assert "MSQ-2026-" in cert_data["serial"], f"공식 발급 번호 양식 불일치: {cert_data['serial']}"
    assert "이지우" in cert_data["recipient"], f"수령자 이름 불일치: {cert_data['recipient']}"
    assert cert_data["sealsCount"] == 2, f"은하연합 총사령관 및 지도교사 직인이 2개여야 합니다 (현재: {cert_data['sealsCount']})"
    assert cert_data["hasPrintBtn"], "인쇄 / PDF 저장 버튼이 누락되었습니다!"

    # 수료증 닫기
    cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.certificate-modal-container .btn-modal-close').click()"
    })
    time.sleep(0.5)

    # ----------------------------------------------------
    # TEST 5: 프로필 모달 (내 탐험 수첩) 재감상 & 수료증 버튼 검증
    # ----------------------------------------------------
    print("\n[TEST 5] 프로필 모달(탐험 수첩) 재감상 및 수료증 보기 연동 검증")
    cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.hud-profile').click()"
    })
    time.sleep(0.5)

    prof_eval = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const replayBtn = document.querySelector('.btn-replay-grand-ending');
            const viewCertBtn = document.querySelector('.btn-view-cert');
            return {
                hasReplay: Boolean(replayBtn),
                hasViewCert: Boolean(viewCertBtn)
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 프로필 내 [🌌 수학별 최종 엔딩 다시 보기] 버튼: {prof_eval['hasReplay']}")
    print(f"  - 프로필 내 [📜 나의 탐험 수료증 보기] 버튼: {prof_eval['hasViewCert']}")
    assert prof_eval["hasReplay"], "프로필 모달에 최종 엔딩 다시보기 버튼이 없습니다!"
    assert prof_eval["hasViewCert"], "프로필 모달에 수료증 보기 버튼이 없습니다!"

    # 프로필에서 [최종 엔딩 다시 보기] 클릭 -> 정상 재오픈 확인
    cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.btn-replay-grand-ending').click()"
    })
    time.sleep(0.5)
    reopened = cdp.call("Runtime.evaluate", {
        "expression": "Boolean(document.querySelector('.grand-ending-card'))",
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 다시보기 클릭 후 최종 엔딩 재오픈 성공: {reopened}")
    assert reopened, "프로필에서 최종 엔딩 다시보기가 작동하지 않았습니다!"

    # 닫기
    cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.grand-ending-header .btn-modal-close').click()"
    })
    time.sleep(0.5)

    # ----------------------------------------------------
    # TEST 6: 학생 종료 및 다음 학생(Student B) 접속 시 100% 데이터 격리 검증
    # ----------------------------------------------------
    print("\n[TEST 6] 탐험 종료 -> 신규 학생 접속 시 데이터 격리(0 잔존) 검증")
    # 탐험 종료 버튼 클릭 시 confirm 승인 mock
    cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            window.confirm = () => true;
            const exitBtn = document.querySelector('.hud-exit-session');
            if (exitBtn) exitBtn.click();
        })()
        """
    })
    time.sleep(1)

    # 시작 화면으로 복귀 확인
    start_eval = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const input = document.querySelector('#explorer-name-input');
            const saved = sessionStorage.getItem('msq_student_session');
            return {
                onStart: Boolean(input),
                inputValue: input ? input.value : 'N/A',
                sessionStorageClean: saved === null
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 시작 화면 복귀 여부: {start_eval['onStart']}")
    print(f"  - 입력창 공백 유지: '{start_eval['inputValue']}'")
    print(f"  - 세션 스토리지 초기화 여부: {start_eval['sessionStorageClean']}")
    assert start_eval["onStart"], "탐험 종료 후 시작 화면으로 복귀하지 않았습니다!"
    assert start_eval["inputValue"] == "", f"이전 학생 이름이 남아있습니다: '{start_eval['inputValue']}'"
    assert start_eval["sessionStorageClean"], "세션 스토리지가 완전히 정리되지 않았습니다!"

    print("\n🎉 ========================================================")
    print("🎉 12개 단원 전체 완료 그랜드 엔딩 & 수료증 E2E 테스트 100% 통과!")
    print("🎉 ========================================================")

finally:
    try:
        http_proc.terminate()
        chrome_proc.terminate()
        shutil.rmtree(temp_dir, ignore_errors=True)
    except Exception:
        pass
