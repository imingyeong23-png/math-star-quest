import os
import re

print("=== 1. Checking sem1-ch2-b9 in sem1_ch2_bank.ts ===")
p_bank2 = r'c:\Users\iming\수학별 탐험대\src\data\questionBank\sem1_ch2_bank.ts'
with open(p_bank2, 'r', encoding='utf-8') as f:
    c2 = f.read()

assert "'sem1-ch2-b9'" in c2, "sem1-ch2-b9 missing!"
assert "answer: '9'" in c2, "sem1-ch2-b9 answer must be '9'!"
assert "grid_2x2" in c2, "sem1-ch2-b9 visual must have grid_2x2!"
assert "그림과 같이 크기가 같은 정사각형 4개를 붙였습니다" in c2, "Question prompt updated!"
assert "작은 정사각형 두 개를 붙여서 만들 수 있는 사각형도 찾아보세요" in c2, "Hint updated!"
assert "4 + 2 + 2 + 1 = 9개" in c2, "Explanation has 9!"
print("PASS: sem1-ch2-b9 correctly configured with answer 9 and grid_2x2 visual!")

print("\n=== 2. Checking Forbidden Terms (평행사변형, 마름모) ===")
forbidden = ['평행사변형', '마름모']
src_dir = r'c:\Users\iming\수학별 탐험대\src'
found_forbidden = []
for root, dirs, files in os.walk(src_dir):
    for fn in files:
        if fn.endswith(('.ts', '.tsx')):
            fp = os.path.join(root, fn)
            with open(fp, 'r', encoding='utf-8') as f:
                content = f.read()
                # Exclude comments in questionSelector about blocking forbidden terms
                lines = content.splitlines()
                for line_idx, line in enumerate(lines, 1):
                    if 'forbiddenGeometryTerms' in line or 'contains 2nd grade forbidden term' in line or '미학습 도형 용어' in line:
                        continue
                    for term in forbidden:
                        if term in line:
                            found_forbidden.append(f"{fn}:{line_idx} [{term}] {line.strip()}")

if found_forbidden:
    print("Found forbidden terms:")
    for ff in found_forbidden:
        print(" ", ff)
    raise SystemExit("FAILED: Forbidden terms still present!")
else:
    print("PASS: Zero forbidden terms found in active code and data!")

print("\n=== 3. Checking sem1-ch4-b2 (ruler nail) ===")
p_bank4 = r'c:\Users\iming\수학별 탐험대\src\data\questionBank\sem1_ch4_bank.ts'
with open(p_bank4, 'r', encoding='utf-8') as f:
    c4 = f.read()

assert "'sem1-ch4-b2'" in c4, "sem1-ch4-b2 missing!"
assert '"startCm": 1' in c4, "startCm: 1 missing!"
assert '"lengthCm": 6' in c4, "lengthCm: 6 missing!"
assert '"endCm": 7' in c4, "endCm: 7 missing!"
assert '"objectName": "쇠못"' in c4, "objectName 쇠못 missing!"
assert '7 - 1 = 6 cm' not in c4[:c4.find("explanation: '못의")], "Hint must not leak formula!"
print("PASS: sem1-ch4-b2 ruler coords: startCm=1, lengthCm=6, endCm=7, object=쇠못!")

print("\n=== 4. Checking VisualAid.tsx SVG implementations ===")
p_visual = r'c:\Users\iming\수학별 탐험대\src\components\VisualAid.tsx'
with open(p_visual, 'r', encoding='utf-8') as f:
    cv = f.read()

assert "shapeType === 'grid_2x2'" in cv, "grid_2x2 renderer missing in VisualAid.tsx!"
assert "ruler-object-nail" in cv, "nail SVG renderer missing in VisualAid.tsx!"
assert "nailGrad" in cv, "metallic gradient missing in VisualAid.tsx!"
assert "단위: cm" in cv, "unit badge present!"
print("PASS: VisualAid.tsx contains grid_2x2 and metallic nail SVG ruler!")

print("\n=== 5. Checking standalone index.html bundle ===")
p_html = r'c:\Users\iming\수학별 탐험대\수학별탐험대_제출용\index.html'
with open(p_html, 'r', encoding='utf-8') as f:
    chtml = f.read()

assert "grid_2x2" in chtml, "grid_2x2 missing in bundled index.html!"
assert "nailGrad" in chtml, "nailGrad missing in bundled index.html!"
assert "4 + 2 + 2 + 1 = 9개" in chtml, "4+2+2+1=9 missing in bundled index.html!"
print("PASS: standalone index.html is fully updated with all fixes!")

print("\n🎉 ALL VERIFICATION CHECKS PASSED PERFECTLY! 🎉")
