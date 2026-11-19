path = 'c:/Users/iming/수학별 탐험대/src/components/ProfileModal.tsx'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

# 1. Update interface
old_interface = """interface ProfileModalProps {
  profile: UserProfile;
  onClose: () => void;
  onResetData: () => void;
  onOpenWrongAll: () => void;
}"""

new_interface = """interface ProfileModalProps {
  profile: UserProfile;
  onClose: () => void;
  onResetData: () => void;
  onOpenWrongAll: () => void;
  isSem1Master?: boolean;
  onOpenSem1Ending?: () => void;
}"""

text = text.replace(old_interface, new_interface)

# 2. Update component signature
old_sig = """export const ProfileModal: React.FC<ProfileModalProps> = ({
  profile,
  onClose,
  onResetData,
  onOpenWrongAll,
}) => {"""

new_sig = """export const ProfileModal: React.FC<ProfileModalProps> = ({
  profile,
  onClose,
  onResetData,
  onOpenWrongAll,
  isSem1Master,
  onOpenSem1Ending,
}) => {"""

text = text.replace(old_sig, new_sig)

# 3. Add ending replay button in profile-footer-actions
footer_target = '<div className="profile-footer-actions">'
button_code = """<div className="profile-footer-actions">
            {isSem1Master && onOpenSem1Ending && (
              <button
                type="button"
                className="btn-replay-sem1-ending pulse-animation"
                onClick={onOpenSem1Ending}
                title="1학기 특별 대단원 엔딩 다시 보기"
              >
                ✨ 1학기 특별 엔딩 극장 다시 보기
              </button>
            )}"""

text = text.replace(footer_target, button_code)

with open(path, 'w', encoding='utf-8') as f:
    f.write(text)

print('SUCCESS: ProfileModal.tsx updated!')

