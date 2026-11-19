path = 'c:/Users/iming/수학별 탐험대/src/data/chapters.ts'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace("from '../types';", "from '../types/index.ts';")

with open(path, 'w', encoding='utf-8') as f:
    f.write(text)
print('Updated chapters.ts imports')

