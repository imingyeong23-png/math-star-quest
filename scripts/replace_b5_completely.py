import re

# 1. Update sem1_ch4_length.ts
path = 'c:/Users/iming/수학별 탐험대/src/data/problems/sem1_ch4_length.ts'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

old_b5_regex = re.compile(r'\{\s*id:\s*[\'"]sem1-ch4-b5[\'"][\s\S]*?explanation:[\s\S]*?\},')

new_b5 = """{
    id: 'sem1-ch4-b5',
    chapterId: 'sem1-ch4',
    level: 'basic',
    type: 'number',
    unit: 'cm',
    storyContext: '탐험선 수리에 필요한 마법 테이프 길이 비교!',
    question: '수학별 탐험선에 필요한 파란색 테이프는 14cm이고, 빨간색 테이프는 9cm입니다. 파란색 테이프는 빨간색 테이프보다 몇 cm 더 길까요? (숫자만 쓰세요)',
    visual: {
      type: 'table',
      tableHeaders: ['테이프 종류', '파란색 테이프', '빨간색 테이프'],
      tableRows: [
        ['길이', '14cm', '9cm']
      ],
      caption: '탐험선 수리에 사용할 마법 테이프의 길이'
    },
    answer: '5',
    displayAnswer: '5cm (14 - 9 = 5cm)',
    hint: '파란색 테이프(14cm)의 길이에서 빨간색 테이프(9cm)의 길이를 빼보세요. (14 - 9 = ?)',
    explanation: '파란색 테이프(14cm)에서 빨간색 테이프(9cm)를 빼면 14 - 9 = 5cm입니다. 따라서 파란색 테이프가 5cm 더 깁니다.'
  },"""

if not old_b5_regex.search(content):
    print('Error: old_b5 not found!')
    exit(1)

content = old_b5_regex.sub(new_b5, content, count=1)
with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print('SUCCESS: sem1_ch4_length.ts updated with tape length difference problem!')

# 2. Update similarProblems.ts
sim_path = 'c:/Users/iming/수학별 탐험대/src/data/similarProblems.ts'
with open(sim_path, 'r', encoding='utf-8') as f:
    sim_content = f.read()

old_sim_regex = re.compile(r"'sem1-ch4-b5':\s*\{[\s\S]*?id:\s*'sem1-ch4-b5-sim'[\s\S]*?explanation:[\s\S]*?\},")
new_sim = """'sem1-ch4-b5': {
    id: 'sem1-ch4-b5-sim',
    chapterId: 'sem1-ch4',
    level: 'basic',
    type: 'choice',
    storyContext: '[유사 문제] 테이프 길이의 차 구하기!',
    question: '노란색 테이프는 12cm이고, 초록색 테이프는 8cm입니다. 노란색 테이프는 초록색 테이프보다 몇 cm 더 길까요?',
    options: ['4cm', '5cm', '6cm', '20cm'],
    answer: '4cm',
    displayAnswer: '4cm (12 - 8 = 4cm)',
    hint: '노란색 테이프(12cm)에서 초록색 테이프(8cm)를 빼보세요. (12 - 8 = ?)',
    explanation: '12 - 8 = 4이므로 노란색 테이프가 초록색 테이프보다 4cm 더 깁니다.'
  },"""

if not old_sim_regex.search(sim_content):
    print('Error: old_sim not found!')
    exit(1)

sim_content = old_sim_regex.sub(new_sim, sim_content, count=1)
with open(sim_path, 'w', encoding='utf-8') as f:
    f.write(sim_content)

print('SUCCESS: similarProblems.ts updated with tape length difference similar problem!')

