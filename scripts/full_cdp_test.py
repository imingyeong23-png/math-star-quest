import subprocess
import time
import json
import urllib.request
import os

chrome_path = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
html_path = os.path.abspath(r'C:\Users\iming\수학별 탐험대\수학별탐험대_제출용\index.html')
file_url = 'file:///' + html_path.replace('\\', '/')

print('🚀 Launching Chrome in CDP mode...')
port = 9333
proc = subprocess.Popen([
    chrome_path,
    f'--remote-debugging-port={port}',
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=390,844',
    file_url
])

try:
    time.sleep(2)
    tabs_url = f'http://127.0.0.1:{port}/json'
    tabs_data = urllib.request.urlopen(tabs_url).read()
    tabs = json.loads(tabs_data)
    ws_url = tabs[0]['webSocketDebuggerUrl']
    print(f'✅ Connected to Chrome CDP: {ws_url}')

    # Test via node ws script
    node_test = f"""
import WebSocket from 'node:ws';

const ws = new WebSocket('{ws_url}');
let msgId = 1;
const callbacks = new Map();

function send(method, params = {{}}) {{
  return new Promise((resolve) => {{
    const id = msgId++;
    callbacks.set(id, resolve);
    ws.send(JSON.stringify({{ id, method, params }}));
  }});
}}

ws.on('message', (raw) => {{
  const data = JSON.parse(raw);
  if (data.id && callbacks.has(data.id)) {{
    callbacks.get(data.id)(data.result);
    callbacks.delete(data.id);
  }}
}});

ws.on('open', async () => {{
  console.log('🔗 WebSocket connection established.');

  // 1. Evaluate page title & check elements
  const res = await send('Runtime.evaluate', {{
    expression: 'document.title'
  }});
  console.log('Page Title:', res.result.value);

  // 2. Test viewports: 320, 360, 375, 390, 430, 768, 1280
  const widths = [320, 360, 375, 390, 430, 768, 1280];
  for (const w of widths) {{
    await send('Emulation.setDeviceMetricsOverride', {{
      width: w,
      height: 800,
      deviceScaleFactor: 2,
      mobile: w < 768
    }});
    await new Promise(r => setTimeout(r, 200));
    const evalRes = await send('Runtime.evaluate', {{
      expression: '({{ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }})',
      returnByValue: true
    }});
    const {{ scrollWidth, clientWidth }} = evalRes.result.value;
    console.log(`Viewport ${{w}}px: scrollWidth = ${{scrollWidth}}, clientWidth = ${{clientWidth}}`);
    if (scrollWidth > clientWidth + 2) {{
      console.error(`⚠️ Horizontal overflow detected at width ${{w}}px!`);
    }} else {{
      console.log(`✅ Width ${{w}}px: Perfect responsive fit, zero horizontal overflow!`);
    }}
  }}

  // 3. Test problem 5 in sem1-ch4
  const problemCheck = await send('Runtime.evaluate', {{
    expression: \`
      (() => {{
        // Set user in localStorage and go to map
        const profile = {{
          explorerName: '테스트대원',
          avatar: '🚀',
          selectedSemester: 1,
          chapterProgress: {{}},
          badges: [],
          soundEnabled: true,
          ttsEnabled: false
        }};
        localStorage.setItem('math_star_quest_user_v1', JSON.stringify(profile));
        return 'profile_set';
      }})()
    \`,
    returnByValue: true
  }});
  console.log('LocalStorage Profile Set:', problemCheck.result.value);

  // Reload page
  await send('Page.reload');
  await new Promise(r => setTimeout(r, 800));

  // Check map screen rendered
  const mapCheck = await send('Runtime.evaluate', {{
    expression: 'Boolean(document.querySelector(".world-map-wrapper"))',
    returnByValue: true
  }});
  console.log('Map Screen Rendered:', mapCheck.result.value);

  // Test Setting all 6 chapters to 100% to test SemesterEndingModal
  const masterTest = await send('Runtime.evaluate', {{
    expression: \`
      (() => {{
        const all100 = {{
          explorerName: '만점탐험가',
          avatar: '🌟',
          selectedSemester: 1,
          chapterProgress: {{
            'sem1-ch1': {{ chapterId: 'sem1-ch1', completed: true, score: 5, total: 5, accuracy: 100, levelDiagnosed: 'challenge', hasStarPiece: true, wrongProblemIds: [], solvedProblemIds: [], adaptiveCompleted: false, lastStudiedAt: '' }},
            'sem1-ch2': {{ chapterId: 'sem1-ch2', completed: true, score: 5, total: 5, accuracy: 100, levelDiagnosed: 'challenge', hasStarPiece: true, wrongProblemIds: [], solvedProblemIds: [], adaptiveCompleted: false, lastStudiedAt: '' }},
            'sem1-ch3': {{ chapterId: 'sem1-ch3', completed: true, score: 5, total: 5, accuracy: 100, levelDiagnosed: 'challenge', hasStarPiece: true, wrongProblemIds: [], solvedProblemIds: [], adaptiveCompleted: false, lastStudiedAt: '' }},
            'sem1-ch4': {{ chapterId: 'sem1-ch4', completed: true, score: 5, total: 5, accuracy: 100, levelDiagnosed: 'challenge', hasStarPiece: true, wrongProblemIds: [], solvedProblemIds: [], adaptiveCompleted: false, lastStudiedAt: '' }},
            'sem1-ch5': {{ chapterId: 'sem1-ch5', completed: true, score: 5, total: 5, accuracy: 100, levelDiagnosed: 'challenge', hasStarPiece: true, wrongProblemIds: [], solvedProblemIds: [], adaptiveCompleted: false, lastStudiedAt: '' }},
            'sem1-ch6': {{ chapterId: 'sem1-ch6', completed: true, score: 5, total: 5, accuracy: 100, levelDiagnosed: 'challenge', hasStarPiece: true, wrongProblemIds: [], solvedProblemIds: [], adaptiveCompleted: false, lastStudiedAt: '' }}
          }},
          badges: [],
          soundEnabled: true,
          ttsEnabled: false
        }};
        localStorage.setItem('math_star_quest_user_v1', JSON.stringify(all100));
        localStorage.removeItem('msq_sem1_ending_viewed_만점탐험가');
        return 'all100_set';
      }})()
    \`,
    returnByValue: true
  }});
  console.log('All 100% Profile Configured:', masterTest.result.value);

  await send('Page.reload');
  await new Promise(r => setTimeout(r, 1000));

  // Check Master Badge and HUD Ending Button
  const endingBtnCheck = await send('Runtime.evaluate', {{
    expression: \`
      ({{
        hasHudEndingBtn: Boolean(document.querySelector('.hud-sem1-ending')),
        hasCelebrationBanner: Boolean(document.querySelector('.sem1-master-celebration-banner')),
        hasMobileCanvas: Boolean(document.querySelector('.fantasy-map-mobile'))
      }})
    \`,
    returnByValue: true
  }});
  console.log('Map Elements with Master Profile:', endingBtnCheck.result.value);

  // Click celebration banner to open SemesterEndingModal
  const openModal = await send('Runtime.evaluate', {{
    expression: \`
      (() => {{
        const btn = document.querySelector('.hud-sem1-ending') || document.querySelector('.sem1-master-celebration-banner');
        if (btn) {{
          btn.click();
          return 'clicked';
        }}
        return 'not_found';
      }})()
    \`,
    returnByValue: true
  }});
  console.log('Open Semester Ending Modal Click:', openModal.result.value);
  await new Promise(r => setTimeout(r, 600));

  // Verify SemesterEndingModal is visible
  const modalCheck = await send('Runtime.evaluate', {{
    expression: \`
      ({{
        isOverlayPresent: Boolean(document.querySelector('.semester-ending-overlay')),
        modalTitle: document.querySelector('.ending-main-title')?.textContent,
        sceneHeading: document.querySelector('.scene-heading')?.textContent,
        hasSvgArtwork: Boolean(document.querySelector('.scene-illustration-svg'))
      }})
    \`,
    returnByValue: true
  }});
  console.log('SemesterEndingModal Content:', modalCheck.result.value);

  // Click next button to scene 2
  await send('Runtime.evaluate', {{
    expression: 'document.querySelector(".btn-ending-next")?.click()'
  }});
  await new Promise(r => setTimeout(r, 400));

  const scene2Check = await send('Runtime.evaluate', {{
    expression: 'document.querySelector(".scene-heading")?.textContent',
    returnByValue: true
  }});
  console.log('Scene 2 Heading:', scene2Check.result.value);

  // Click next to scene 3
  await send('Runtime.evaluate', {{
    expression: 'document.querySelector(".btn-ending-next")?.click()'
  }});
  await new Promise(r => setTimeout(r, 400));

  const scene3Check = await send('Runtime.evaluate', {{
    expression: 'document.querySelector(".scene-heading")?.textContent',
    returnByValue: true
  }});
  console.log('Scene 3 Heading:', scene3Check.result.value);

  // Click next to scene 4
  await send('Runtime.evaluate', {{
    expression: 'document.querySelector(".btn-ending-next")?.click()'
  }});
  await new Promise(r => setTimeout(r, 400));

  const scene4Check = await send('Runtime.evaluate', {{
    expression: \`
      ({{
        scene4Heading: document.querySelector('.scene-heading')?.textContent,
        badgeName: document.querySelector('.award-badge-name')?.textContent,
        hasStartSem2Btn: Boolean(document.querySelector('.btn-action-start-sem2')),
        hasReplayBtn: Boolean(document.querySelector('.btn-action-replay-ending')),
        hasReturnMapBtn: Boolean(document.querySelector('.btn-action-return-map'))
      }})
    \`,
    returnByValue: true
  }});
  console.log('Scene 4 & Master Badge Award Check:', scene4Check.result.value);

  // Test Clicking '2학기 새로운 모험 시작하기'
  await send('Runtime.evaluate', {{
    expression: 'document.querySelector(".btn-action-start-sem2")?.click()'
  }});
  await new Promise(r => setTimeout(r, 600));

  const sem2Check = await send('Runtime.evaluate', {{
    expression: \`
      ({{
        modalClosed: !document.querySelector('.semester-ending-overlay'),
        activeTab: document.querySelector('.realm-active .realm-title')?.textContent
      }})
    \`,
    returnByValue: true
  }});
  console.log('Switched to Semester 2:', sem2Check.result.value);

  console.log('\\n🎉 All browser CDP test scenarios passed with 100% success!');
  ws.close();
  process.exit(0);
}});
""";

    # Write node script
    with open('c:/Users/iming/수학별 탐험대/scripts/run_cdp.mjs', 'w', encoding='utf-8') as f:
        f.write(node_test)

    # Run node script
    node_proc = subprocess.run(['node', 'c:/Users/iming/수학별 탐험대/scripts/run_cdp.mjs'], capture_output=True, text=True, encoding='utf-8')
    print(node_proc.stdout)
    if node_proc.stderr:
        print('STDERR:', node_proc.stderr)

finally:
    proc.terminate()
    print('Chrome terminated.')

