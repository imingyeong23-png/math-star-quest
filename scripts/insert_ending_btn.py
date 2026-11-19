import re

path = 'c:/Users/iming/수학별 탐험대/src/components/MapScreen.tsx'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

teacher_btn_pattern = re.compile(r'(<button\s+className=["\']hud-btn hud-teacher["\'][\s\S]*?<\/button>)')

btn_to_insert = """{isSem1Master && onOpenSem1Ending && (
            <button
              className="hud-btn hud-sem1-ending pulse-animation"
              onClick={onOpenSem1Ending}
              title="1학기 특별 대단원 엔딩 보기"
            >
              ✨ 1학기 엔딩
            </button>
          )}
          \\1"""

text = teacher_btn_pattern.sub(btn_to_insert, text, count=1)

with open(path, 'w', encoding='utf-8') as f:
    f.write(text)

print('Inserted hud-sem1-ending button')

