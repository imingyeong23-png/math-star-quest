path = 'c:/Users/iming/수학별 탐험대/src/utils/storage.ts'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

# 1. Add checkSem1MasterAll100 function and awardSem1MasterBadge
helper_funcs = """
/**
 * 1학기 1~6단원 모두 완료 & 각각 100% 달성 & 별 보상 획득 여부 정밀 확인
 */
export function checkSem1MasterAll100(profileOrProgress: UserProfile | Record<string, ChapterProgress>): boolean {
  const progressMap = 'chapterProgress' in profileOrProgress 
    ? profileOrProgress.chapterProgress 
    : profileOrProgress;
  const sem1ChapterIds = ['sem1-ch1', 'sem1-ch2', 'sem1-ch3', 'sem1-ch4', 'sem1-ch5', 'sem1-ch6'];
  return sem1ChapterIds.every(id => {
    const p = progressMap[id];
    return p && p.completed === true && p.accuracy === 100 && p.hasStarPiece === true;
  });
}

/**
 * 1학기 수학별 마스터 특별 배지 수여 및 영구 저장
 */
export function awardSem1MasterBadge(profile: UserProfile): UserProfile {
  const newBadges = new Set(profile.badges);
  newBadges.add('1학기 수학별 마스터');
  const updated: UserProfile = {
    ...profile,
    badges: Array.from(newBadges),
  };
  saveProfile(updated);
  return updated;
}
"""

if 'checkSem1MasterAll100' not in text:
    text += "\n" + helper_funcs

# 2. Inside recordChapterCompletion, check if Sem1 is all 100%
old_badge_check = "if (starPieceCount >= 12) newBadges.add('수학별 대마법사');"
if old_badge_check not in text:
    old_badge_check = "if (starPieceCount >= 12)"
    idx = text.find(old_badge_check)
    if idx != -1:
        end_idx = text.find(';', idx) + 1
        sub = text[idx:end_idx]
        text = text.replace(sub, sub + "\n\n  // 1학기 6개 단원 100% 완벽 달성 시 '1학기 수학별 마스터' 배지 수여\n  if (checkSem1MasterAll100(newChapterProgress)) {\n    newBadges.add('1학기 수학별 마스터');\n  }")
else:
    text = text.replace(
        old_badge_check,
        old_badge_check + "\n\n  // 1학기 6개 단원 100% 완벽 달성 시 '1학기 수학별 마스터' 배지 수여\n  if (checkSem1MasterAll100(newChapterProgress)) {\n    newBadges.add('1학기 수학별 마스터');\n  }"
    )

with open(path, 'w', encoding='utf-8') as f:
    f.write(text)

print('SUCCESS: storage.ts updated with checkSem1MasterAll100 and badge award!')

