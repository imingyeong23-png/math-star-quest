path = 'c:/Users/iming/수학별 탐험대/src/utils/storage.ts'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

old_fn = """export function checkSem1MasterAll100(profileOrProgress: UserProfile | Record<string, ChapterProgress>): boolean {
  const progressMap = 'chapterProgress' in profileOrProgress 
    ? profileOrProgress.chapterProgress 
    : profileOrProgress;
  const sem1ChapterIds = ['sem1-ch1', 'sem1-ch2', 'sem1-ch3', 'sem1-ch4', 'sem1-ch5', 'sem1-ch6'];
  return sem1ChapterIds.every(id => {
    const p = progressMap[id];
    return p && p.completed === true && p.accuracy === 100 && p.hasStarPiece === true;
  });
}"""

new_fn = """export function checkSem1MasterAll100(profileOrProgress: UserProfile | Record<string, ChapterProgress>): boolean {
  const progressMap: Record<string, ChapterProgress> = 'chapterProgress' in profileOrProgress 
    ? (profileOrProgress as UserProfile).chapterProgress 
    : (profileOrProgress as Record<string, ChapterProgress>);
  const sem1ChapterIds = ['sem1-ch1', 'sem1-ch2', 'sem1-ch3', 'sem1-ch4', 'sem1-ch5', 'sem1-ch6'];
  return sem1ChapterIds.every(id => {
    const p = progressMap[id];
    return p && p.completed === true && p.accuracy === 100 && p.hasStarPiece === true;
  });
}"""

text = text.replace(old_fn, new_fn)

with open(path, 'w', encoding='utf-8') as f:
    f.write(text)

print('Fixed checkSem1MasterAll100 typing')

