// url=<FIGMA_CONTROL_SWITCH>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/input/control/WantedCheckbox.kt
// component=WantedCheckBox

// [2026-11-16] WantedCheckbox.kt L87-97. 컨트롤 단독은 WantedCheckBox(style = CheckBoxStyle.Switch).
// onCheckedChange는 필수 인자라 남긴다. Radio·Switch 전용 공개 함수는 없다(internal).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';

const I = figma.selectedInstance;
const b = composeBuilder();
const CT = `${P}.input.input.control`;
const size = I.getEnum('Size', { Medium: 'Normal', Small: 'Small' });
const platform = I.getPropertyValue('Platform');
const state = I.getBoolean('Active') === true ? 'Checked' : 'Unchecked';
b.arg('style = CheckBoxStyle.Switch', `${CT}.CheckBoxStyle`);
if (state !== 'Unchecked') b.arg(`checkState = CheckBoxState.${state}`, `${CT}.CheckBoxState`);
if (size !== 'Normal') b.arg('size = CheckBoxSize.Small', `${CT}.CheckBoxSize`);
if (I.getBoolean('Disable') === true) b.arg('enabled = false');
b.arg('onCheckedChange = { }');

const code = platform === 'Normal'
  ? b.render('WantedCheckBox')
  : `// Platform=${platform}는 OS 기본 스위치입니다. Montage 컴포넌트는 Platform=Normal을 쓰세요.`;

export default {
  id: 'WantedCheckBox',
  imports: platform === 'Normal' ? [`import ${CT}.WantedCheckBox`, ...b.imports] : [],
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
