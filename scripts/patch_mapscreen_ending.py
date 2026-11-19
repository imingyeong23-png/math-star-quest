path = 'c:/Users/iming/수학별 탐험대/src/components/MapScreen.tsx'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

# 1. Add props to MapScreenProps
old_props = """interface MapScreenProps {
  profile: UserProfile;
  onSelectChapter: (chapter: Chapter) => void;
  onSelectSemester: (semester: Semester) => void;
  onOpenProfile: () => void;
  onOpenTeacher: () => void;
  onToggleSound: () => void;
}"""

new_props = """interface MapScreenProps {
  profile: UserProfile;
  onSelectChapter: (chapter: Chapter) => void;
  onSelectSemester: (semester: Semester) => void;
  onOpenProfile: () => void;
  onOpenTeacher: () => void;
  onToggleSound: () => void;
  isSem1Master?: boolean;
  onOpenSem1Ending?: () => void;
}"""

text = text.replace(old_props, new_props)

# 2. Add props to component arguments
old_args = """export const MapScreen: React.FC<MapScreenProps> = ({
  profile,
  onSelectChapter,
  onSelectSemester,
  onOpenProfile,
  onOpenTeacher,
  onToggleSound,
}) => {"""

new_args = """export const MapScreen: React.FC<MapScreenProps> = ({
  profile,
  onSelectChapter,
  onSelectSemester,
  onOpenProfile,
  onOpenTeacher,
  onToggleSound,
  isSem1Master,
  onOpenSem1Ending,
}) => {"""

text = text.replace(old_args, new_args)

# 3. Add button in status-right-group
hud_teacher_btn = """          <button className="hud-btn hud-teacher" onClick={onOpenTeacher} title="선생님 지도 대시보드">
            🧑‍🏫 교사용
          </button>"""

sem1_hud_btn = """          {isSem1Master && onOpenSem1Ending && (
            <button
              className="hud-btn hud-sem1-ending pulse-animation"
              onClick={onOpenSem1Ending}
              title="1학기 특별 대단원 엔딩 보기"
            >
              ✨ 1학기 엔딩
            </button>
          )}
""" + hud_teacher_btn

text = text.replace(hud_teacher_btn, sem1_hud_btn)

# 4. Add celebration banner on canvas when semester 1 is 100% complete
canvas_top = """            {isMobile && (
              <div className="mobile-map-scroll-hint">
                <span>✨ 위아래로 스크롤하여 6개 지역을 순서대로 모험해보세요! ✨</span>
              </div>
            )}"""

canvas_celebration = canvas_top + """

            {/* 1학기 100% 마스터 축하 특별 엔딩 배너 */}
            {isSem1Master && currentSemester === 1 && onOpenSem1Ending && (
              <div
                className="sem1-master-celebration-banner pulse-animation"
                onClick={onOpenSem1Ending}
                role="button"
                tabIndex={0}
                title="1학기 특별 대단원 엔딩 감상하기"
              >
                <span>🏆 1학기 6개 나라 100% 완벽 정복! [✨ 특별 엔딩 극장 보기]</span>
              </div>
            )}"""

text = text.replace(canvas_top, canvas_celebration)

with open(path, 'w', encoding='utf-8') as f:
    f.write(text)

print('SUCCESS: MapScreen.tsx updated with isSem1Master and onOpenSem1Ending!')

