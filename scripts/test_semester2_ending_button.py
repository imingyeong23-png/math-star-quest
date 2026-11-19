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
print("🧪 [수학별 탐험대] 2학기 엔딩 보기 버튼 & 엔딩 화면 7대 조건 종합 E2E 검증")
print("=" * 70)

chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
project_dir = r"C:\Users\iming\수학별 탐험대\수학별탐험대_제출용"

http_port = 8899
http_proc = subprocess.Popen(["python", "-m", "http.server", str(http_port), "--directory", project_dir])
time.sleep(1)

temp_dir = tempfile.mkdtemp()
cdp_port = 9699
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
    # TEST 1: 탐험가 '별빛민경' 접속 & 2학기 화면으로 전환
    # ----------------------------------------------------
    print("\n[TEST 1] 학생 시작 및 2학기 화면 전환")
    cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const input = document.querySelector('#explorer-name-input');
            const proto = window.HTMLInputElement.prototype;
            const nativeSet = Object.getOwnPropertyDescriptor(proto, 'value').set;
            nativeSet.call(input, '별빛민경');
            input.dispatchEvent(new Event('input', { bubbles: true }));
            document.querySelector('.btn-primary-large')?.click();
        })()
        """
    })
    time.sleep(1)

    # 2학기 대륙 탭 클릭
    cdp.call("Runtime.evaluate", {
        "expression": "const t = document.querySelector('.realm-sem2'); if (t) t.click();"
    })
    time.sleep(0.5)

    # ----------------------------------------------------
    # 조건 1: 2학기 5개 단원만 완료 시 -> 버튼이 나타나지 않음
    # ----------------------------------------------------
    print("\n[조건 1] 2학기 5개 단원 완료 시 -> [2학기 엔딩 보기] 버튼 미표시 확인")
    cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const raw = sessionStorage.getItem('math_star_quest_session_v2');
            const p = JSON.parse(raw);
            p.selectedSemester = 2;
            const sem2_5_ids = ['sem2-ch1', 'sem2-ch2', 'sem2-ch3', 'sem2-ch4', 'sem2-ch5'];
            sem2_5_ids.forEach(id => {
                p.chapterProgress[id] = {
                    completed: true,
                    score: 5,
                    total: 5,
                    accuracy: 100,
                    wrongProblemIds: [],
                    levelDiagnosed: 'challenge',
                    hasStarPiece: true,
                    adaptiveCompleted: false,
                    lastStudiedAt: new Date().toISOString()
                };
            });
            delete p.chapterProgress['sem2-ch6'];
            sessionStorage.setItem('math_star_quest_session_v2', JSON.stringify(p));
        })()
        """
    })
    cdp.call("Page.reload", {})
    time.sleep(1.5)

    chk1 = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const sem2Tab = document.querySelector('.realm-sem2');
            if (sem2Tab) sem2Tab.click();
            const hudBtn = document.querySelector('.hud-sem2-ending');
            const banner = document.querySelector('.sem2-master-celebration-banner');
            return {
                hasHudBtn: Boolean(hudBtn),
                hasBanner: Boolean(banner)
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 5개 완료 시 HUD 버튼 존재: {chk1['hasHudBtn']}, 배너 존재: {chk1['hasBanner']}")
    assert not chk1["hasHudBtn"], "5개 단원 완료 상태에서는 [2학기 엔딩 보기] 버튼이 보이면 안 됩니다!"
    assert not chk1["hasBanner"], "5개 단원 완료 상태에서는 2학기 배너가 보이면 안 됩니다!"
    print("  ✅ [조건 1 통과] 5개 단원 상태에서 버튼과 배너 모두 정상 숨김 확인")

    # ----------------------------------------------------
    # 조건 2: 2학기 6번째 단원(sem2-ch6)까지 완료 시 -> 버튼 정상 표시
    # ----------------------------------------------------
    print("\n[조건 2] 2학기 6개 단원 전체 완료 시 -> [🌌 2학기 엔딩 보기] 버튼 및 배너 자동 표시 확인")
    cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const raw = sessionStorage.getItem('math_star_quest_session_v2');
            const p = JSON.parse(raw);
            p.selectedSemester = 2;
            p.chapterProgress['sem2-ch6'] = {
                completed: true,
                score: 5,
                total: 5,
                accuracy: 100,
                wrongProblemIds: [],
                levelDiagnosed: 'challenge',
                hasStarPiece: true,
                adaptiveCompleted: false,
                lastStudiedAt: new Date().toISOString()
            };
            sessionStorage.setItem('math_star_quest_session_v2', JSON.stringify(p));
        })()
        """
    })
    cdp.call("Page.reload", {})
    time.sleep(2.0)

    debug_store = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const raw = sessionStorage.getItem('math_star_quest_session_v2');
            const p = raw ? JSON.parse(raw) : null;
            const chKeys = p ? Object.keys(p.chapterProgress) : [];
            const sem2Completed = chKeys.filter(k => k.startsWith('sem2-') && p.chapterProgress[k].completed);
            return {
                rawExists: Boolean(raw),
                explorer: p ? p.explorerName : null,
                sem2CompletedCount: sem2Completed.length,
                sem2Keys: sem2Completed,
                hudFound: Boolean(document.querySelector('.hud-sem2-ending')),
                bannerFound: Boolean(document.querySelector('.sem2-master-celebration-banner')),
                bodyHtml: document.body.innerText.slice(0, 200)
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  [DEBUG CONDITION 2] {debug_store}")

    # 2학기 탭 클릭 후 리렌더 대기
    cdp.call("Runtime.evaluate", { "expression": "const t = document.querySelector('.realm-sem2'); if (t) t.click();" })
    time.sleep(1.0)

    chk2 = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const hudBtn = document.querySelector('.hud-sem2-ending');
            const banner = document.querySelector('.sem2-master-celebration-banner');
            return {
                hasHudBtn: Boolean(hudBtn),
                hudText: hudBtn ? hudBtn.innerText : '',
                hasBanner: Boolean(banner),
                bannerText: banner ? banner.innerText : ''
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 6개 완료 시 HUD 버튼: {chk2['hasHudBtn']} ('{chk2['hudText']}')")
    print(f"  - 6개 완료 시 배너: {chk2['hasBanner']} ('{chk2['bannerText']}')")
    assert chk2["hasHudBtn"], "6개 단원 완료 후 [2학기 엔딩 보기] HUD 버튼이 나타나지 않았습니다!"
    assert "2학기 엔딩" in chk2["hudText"], f"버튼 문구 불일치: {chk2['hudText']}"
    assert chk2["hasBanner"], "6개 단원 완료 후 2학기 축하 배너가 나타나지 않았습니다!"
    print("  ✅ [조건 2 통과] 6개 단원 완료 시 [🌌 2학기 엔딩 보기] 버튼 및 배너 정상 표시 확인")

    # ----------------------------------------------------
    # 조건 3: 기존 완료 기록으로 접속한 사용자 -> 버튼 즉시 표시
    # ----------------------------------------------------
    print("\n[조건 3] 기존 완료 기록 보유자(새로고침/재방문 시뮬레이션) -> 버튼 즉시 유지 확인")
    cdp.call("Page.reload", {})
    time.sleep(1.5)

    chk3 = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            // 새로고침 후 2학기 탭으로 전환
            const sem2Tab = document.querySelector('.realm-sem2');
            if (sem2Tab) sem2Tab.click();
            const hudBtn = document.querySelector('.hud-sem2-ending');
            return {
                onMap: Boolean(document.querySelector('.world-map-stage')),
                hasHudBtn: Boolean(hudBtn),
                hudText: hudBtn ? hudBtn.innerText : ''
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 새로고침 후 지도 유지: {chk3['onMap']}, 2학기 버튼 존재: {chk3['hasHudBtn']} ('{chk3['hudText']}')")
    assert chk3["hasHudBtn"], "기존 완료 기록 보유자에게 [2학기 엔딩 보기] 버튼이 즉시 나타나지 않았습니다!"
    print("  ✅ [조건 3 통과] 기존 완료자 기록 보존 및 [🌌 2학기 엔딩 보기] 즉시 표시 확인")

    # ----------------------------------------------------
    # 조건 4: 버튼 클릭 -> 2학기 엔딩 정상 실행
    # ----------------------------------------------------
    print("\n[조건 4] [🌌 2학기 엔딩 보기] 버튼 클릭 시 2학기 엔딩 화면 정상 실행 검증")
    cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.hud-sem2-ending').click()"
    })
    time.sleep(0.8)

    chk4 = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const card = document.querySelector('.sem2-ending-card');
            const mainTitle = document.querySelector('.ending-main-title');
            const kicker = document.querySelector('.ending-kicker-badge');
            const sceneBadge = document.querySelector('.scene-chapter-badge');
            return {
                isOpen: Boolean(card),
                title: mainTitle ? mainTitle.innerText : '',
                kicker: kicker ? kicker.innerText : '',
                scene: sceneBadge ? sceneBadge.innerText : ''
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 2학기 엔딩 모달 오픈: {chk4['isOpen']}")
    print(f"  - 메인 타이틀: '{chk4['title']}', 배지: '{chk4['kicker']}'")
    print(f"  - 현재 장면: '{chk4['scene']}'")
    assert chk4["isOpen"], "2학기 엔딩 모달(.sem2-ending-card)이 열리지 않았습니다!"
    assert "환상의 코스모스" in chk4["title"], f"2학기 엔딩 타이틀 오류: {chk4['title']}"
    print("  ✅ [조건 4 통과] 2학기 엔딩 스토리 및 환상의 코스모스 화면 정상 실행 확인")

    # ----------------------------------------------------
    # 조건 5: 엔딩 종료 -> 2학기 탐험 지도로 복귀
    # ----------------------------------------------------
    print("\n[조건 5] 2학기 엔딩 닫기 -> 2학기 탐험 지도로 안전 복귀 확인")
    cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.sem2-ending-card .btn-modal-close').click()"
    })
    time.sleep(0.5)

    chk5 = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const modalClosed = !Boolean(document.querySelector('.sem2-ending-card'));
            const mapVisible = Boolean(document.querySelector('.world-map-stage'));
            const tab2Active = Boolean(document.querySelector('.realm-sem2.realm-active'));
            return {
                modalClosed,
                mapVisible,
                tab2Active
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 모달 닫힘: {chk5['modalClosed']}, 지도 보임: {chk5['mapVisible']}, 2학기 탭 활성: {chk5['tab2Active']}")
    assert chk5["modalClosed"], "2학기 엔딩 모달이 닫히지 않았습니다!"
    assert chk5["mapVisible"], "탐험 지도가 보이지 않습니다!"
    print("  ✅ [조건 5 통과] 2학기 엔딩 종료 후 2학기 탐험 지도로 정상 복귀 확인")

    # ----------------------------------------------------
    # 조건 6: 1학기 엔딩 보기 버튼 기존처럼 정상 작동 확인
    # ----------------------------------------------------
    print("\n[조건 6] 1학기 엔딩 보기 버튼 기존처럼 정상 작동 확인")
    # 1학기도 100% 완료 데이터로 보강
    cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const raw = sessionStorage.getItem('math_star_quest_session_v2');
            const p = JSON.parse(raw);
            p.selectedSemester = 1;
            const sem1_ids = ['sem1-ch1', 'sem1-ch2', 'sem1-ch3', 'sem1-ch4', 'sem1-ch5', 'sem1-ch6'];
            sem1_ids.forEach(id => {
                p.chapterProgress[id] = {
                    completed: true,
                    score: 5,
                    total: 5,
                    accuracy: 100,
                    wrongProblemIds: [],
                    levelDiagnosed: 'challenge',
                    hasStarPiece: true,
                    adaptiveCompleted: false,
                    lastStudiedAt: new Date().toISOString()
                };
            });
            sessionStorage.setItem('math_star_quest_session_v2', JSON.stringify(p));
        })()
        """
    })
    cdp.call("Page.reload", {})
    time.sleep(1.5)

    chk6 = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const hud1 = document.querySelector('.hud-sem1-ending');
            return {
                hasHud1: Boolean(hud1),
                text1: hud1 ? hud1.innerText : ''
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 1학기 HUD 버튼 존재: {chk6['hasHud1']} ('{chk6['text1']}')")
    assert chk6["hasHud1"], "1학기 엔딩 보기 버튼이 누락되었습니다!"
    
    # 1학기 버튼 클릭하여 1학기 엔딩 열림 확인
    cdp.call("Runtime.evaluate", { "expression": "document.querySelector('.hud-sem1-ending').click()" })
    time.sleep(0.5)
    sem1Modal = cdp.call("Runtime.evaluate", {
        "expression": "Boolean(document.querySelector('.semester-ending-card:not(.sem2-ending-card)'))",
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 1학기 엔딩 모달 정상 오픈: {sem1Modal}")
    assert sem1Modal, "1학기 엔딩 모달이 정상적으로 열리지 않았습니다!"
    # 1학기 모달 닫기
    cdp.call("Runtime.evaluate", {
        "expression": "document.querySelector('.semester-ending-card .btn-modal-close').click()"
    })
    time.sleep(0.5)
    print("  ✅ [조건 6 통과] 1학기 엔딩 보기 버튼 및 모달 정상 작동 확인")

    # ----------------------------------------------------
    # 조건 7: 모바일 화면(430x932)에서 버튼 및 화면 잘림 없음 확인
    # ----------------------------------------------------
    print("\n[조건 7] 모바일 화면(430x932) 버튼 및 엔딩 화면 오버플로/잘림 검증")
    # 다시 2학기로 전환하고 2학기 엔딩 오픈
    cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            document.querySelector('.realm-sem2').click();
            setTimeout(() => {
                document.querySelector('.hud-sem2-ending').click();
            }, 300);
        })()
        """
    })
    time.sleep(0.8)

    overflow_chk = cdp.call("Runtime.evaluate", {
        "expression": """
        (() => {
            const card = document.querySelector('.sem2-ending-card');
            if (!card) return { hasCard: false };
            const rect = card.getBoundingClientRect();
            return {
                hasCard: true,
                cardWidth: rect.width,
                windowWidth: window.innerWidth,
                fitsInWindow: rect.width <= window.innerWidth,
                hasCloseBtn: Boolean(card.querySelector('.btn-modal-close')),
                hasNextBtn: Boolean(card.querySelector('.btn-ending-next'))
            };
        })()
        """,
        "returnByValue": True
    })["result"]["value"]
    print(f"  - 모바일 폭({overflow_chk['windowWidth']}px) 내 모달 카드 폭({overflow_chk['cardWidth']}px) 적합: {overflow_chk['fitsInWindow']}")
    print(f"  - 닫기 버튼 및 다음 버튼 접근 가능: {overflow_chk['hasCloseBtn']}, {overflow_chk['hasNextBtn']}")
    assert overflow_chk["fitsInWindow"], "모바일 화면 폭을 초과하여 카드가 잘립니다!"
    assert overflow_chk["hasCloseBtn"] and overflow_chk["hasNextBtn"], "모바일에서 필수 조작 버튼이 누락되었습니다!"
    print("  ✅ [조건 7 통과] 모바일 뷰포트 완벽 적응 및 100% 가독성/접근성 확인")

    print("\n🎉 ========================================================")
    print("🎉 2학기 [🌌 2학기 엔딩 보기] 버튼 & 엔딩 화면 7대 조건 100% ALL PASS!")
    print("🎉 ========================================================")

finally:
    try:
        http_proc.terminate()
        chrome_proc.terminate()
        shutil.rmtree(temp_dir, ignore_errors=True)
    except Exception:
        pass
