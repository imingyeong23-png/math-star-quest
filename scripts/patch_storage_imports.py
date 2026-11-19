path = 'c:/Users/iming/수학별 탐험대/src/utils/storage.ts'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace("from '../types';", "from '../types/index.ts';")
text = text.replace("from '../data/chapters';", "from '../data/chapters.ts';")

with open(path, 'w', encoding='utf-8') as f:
    f.write(text)
print('Updated storage.ts imports')

