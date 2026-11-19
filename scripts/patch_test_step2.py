path = 'c:/Users/iming/수학별 탐험대/scripts/test_browser_simple.py'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

# Instead of typing into input, set profile in localStorage and reload
old_step2 = """    # 2. Test User Start -> Map Screen
    cdp.call("Runtime.evaluate", {
        "expression": \"\"\"
          (() => {
            const input = document.querySelector('#explorer-name-input');
            if (input) {
              // React 19 value setter
              const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
              nativeInputValueSetter.call(input, '민경대원');
              input.dispatchEvent(new Event('input', { bubbles: true }));
              input.dispatchEvent(new Event('change', { bubbles: true }));
              
              const btn = document.querySelector('.btn-primary-large');
              if (btn) btn.click();
              return 'clicked';
            }
            return 'no_input';
          })()
        \"\"\"
    })
    time.sleep(0.8)"""

new_step2 = """    # 2. Test User Start -> Set Profile in localStorage and reload to enter MapScreen
    cdp.call("Runtime.evaluate", {
        "expression": \"\"\"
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
        \"\"\"
    })
    cdp.call("Page.reload")
    time.sleep(1.0)"""

text = text.replace(old_step2, new_step2)

with open(path, 'w', encoding='utf-8') as f:
    f.write(text)

print('Updated step 2 to set profile in localStorage')

