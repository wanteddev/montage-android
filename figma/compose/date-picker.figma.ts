// url=<FIGMA_DATE_PICKER_ANDROID>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/picker/datepicker/WantedDatePicker.kt
// component=WantedDatePicker

// [2026-11-16] 근거: WantedDatePicker.kt L59-66 (confirm·cancel 필수, datePickerState로 표시 방식 지정),
// WantedDatePickerWheel.kt L76-86 (title·confirm·cancel·selectedYear·selectedMonth 필수).
// Type=Input·Picker는 Material3 DatePicker의 표시 모드(DisplayMode.Input / Picker), Wheel은 WantedDatePickerWheel.
// 콜백(onDateSelected·onSelect·onDismiss)은 기본값이 있어 생략한다.
import figma from 'figma';

const type = figma.selectedInstance.getPropertyValue('Type');
const P = 'com.wanted.android.wanted.design.input.picker.datepicker';

let code: string;
let imports: string[];
if (type === 'Wheel') {
  code =
    'WantedDatePickerWheel(\n' +
    '    title = "날짜 선택",\n' +
    '    confirm = "확인",\n' +
    '    cancel = "취소",\n' +
    '    selectedYear = 2024,\n' +
    '    selectedMonth = 9\n' +
    ')';
  imports = [`import ${P}.WantedDatePickerWheel`];
} else {
  const mode = type === 'Input' ? 'DisplayMode.Input' : 'DisplayMode.Picker';
  code =
    'WantedDatePicker(\n' +
    '    confirm = "확인",\n' +
    '    cancel = "취소",\n' +
    `    datePickerState = rememberDatePickerState(initialDisplayMode = ${mode})\n` +
    ')';
  imports = [
    `import ${P}.WantedDatePicker`,
    'import androidx.compose.material3.DisplayMode',
    'import androidx.compose.material3.rememberDatePickerState',
  ];
}

export default {
  id: 'WantedDatePicker',
  imports,
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
