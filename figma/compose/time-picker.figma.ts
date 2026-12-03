// url=<FIGMA_TIME_PICKER_ANDROID>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/picker/timepicker/WantedTimePicker.kt
// component=WantedTimePicker

// [2026-11-16] 근거: WantedTimePicker.kt L83-94 (title·confirm·onClickConfirm·onClickChangeMode·onDismissRequest 필수,
// isEnableClock true=Dial / false=Input), WantedTimePickerWheel.kt L81-92 (isAm·hour·minute·confirm·cancel 필수).
// Figma Format(12/24 Hour)은 WantedTimePicker에 대응 인자가 없다(기기 설정을 따름).
// [2026-11-24] cancel 기본값이 null이라 빼면 취소 버튼이 사라진다(WantedTimePicker.kt L170). Wheel title 기본값은 ""(L88).
// 예시 값은 Figma에 맞춘다: Input 제목 "시간 입력", Dial 제목 "시간 선택", Wheel 오후 8:00.
import figma from 'figma';

const type = figma.selectedInstance.getPropertyValue('Type');
const P = 'com.wanted.android.wanted.design.input.picker.timepicker';

let code: string;
let imports: string[];
if (type === 'Wheel') {
  code =
    'WantedTimePickerWheel(\n' +
    '    isAm = false,\n' +
    '    hour = 8,\n' +
    '    minute = 0,\n' +
    '    confirm = "확인",\n' +
    '    cancel = "취소",\n' +
    '    title = "시간 선택"\n' +
    ')';
  imports = [`import ${P}.WantedTimePickerWheel`];
} else {
  const args = [
    `title = "${type === 'Input' ? '시간 입력' : '시간 선택'}"`,
    'confirm = "확인"',
    'onClickConfirm = { }',
    'onClickChangeMode = { }',
    'onDismissRequest = { }',
    'cancel = "취소"',
  ];
  if (type === 'Input') args.push('isEnableClock = false');
  code = `WantedTimePicker(\n    ${args.join(',\n    ')}\n)`;
  imports = [`import ${P}.WantedTimePicker`];
}

export default {
  id: 'WantedTimePicker',
  imports,
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
