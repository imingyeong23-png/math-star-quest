# Fix type imports
with open('c:/Users/iming/수학별 탐험대/src/data/chapters.ts', 'r', encoding='utf-8') as f:
    text = f.read()
text = text.replace("import { Chapter } from '../types/index.ts';", "import type { Chapter } from '../types/index.ts';")
text = text.replace("import { Chapter } from '../types';", "import type { Chapter } from '../types/index.ts';")
with open('c:/Users/iming/수학별 탐험대/src/data/chapters.ts', 'w', encoding='utf-8') as f:
    f.write(text)

with open('c:/Users/iming/수학별 탐험대/src/utils/storage.ts', 'r', encoding='utf-8') as f:
    text2 = f.read()
text2 = text2.replace("import { UserProfile, ChapterProgress, DiagnosisLevel } from '../types/index.ts';", "import type { UserProfile, ChapterProgress, DiagnosisLevel } from '../types/index.ts';")
text2 = text2.replace("import { UserProfile, ChapterProgress, DiagnosisLevel } from '../types';", "import type { UserProfile, ChapterProgress, DiagnosisLevel } from '../types/index.ts';")
with open('c:/Users/iming/수학별 탐험대/src/utils/storage.ts', 'w', encoding='utf-8') as f:
    f.write(text2)

print('Type imports fixed!')

