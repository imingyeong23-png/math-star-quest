path = 'c:/Users/iming/수학별 탐험대/scripts/test_browser_simple.py'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

old_click = """    # 2. Test User Start -> Map Screen
    cdp.call("Runtime.evaluate", {
        "expression": \"\"\"
          (() => {
            const input = document.querySelector('#explorer-name-input');
            if (input) {
              input.value = '민경대원';
              input.dispatchEvent(new Event('input', { bubbles: true }));
              const form = document.querySelector('.explorer-form');
              if (form) form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
            }
          })()
        \"\"\"
    })
    time.sleep(0.5)"""

new_click = """    # 2. Test User Start -> Map Screen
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

text = text.replace(old_click, new_click)

with open(path, 'w', encoding='utf-8') as f:
    f.write(text)

print('Updated click in test_browser_simple.py')

