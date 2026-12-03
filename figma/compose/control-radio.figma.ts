// url=<FIGMA_CONTROL_RADIO>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/input/control/WantedCheckbox.kt
// component=WantedCheckBox

// [2026-11-16] WantedCheckbox.kt L87-97. 컨트롤 단독은 WantedCheckBox(style = CheckBoxStyle.Radio).
// onCheckedChange는 필수 인자라 남긴다. Radio·Switch 전용 공개 함수는 없다(internal).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';

const I = figma.selectedInstance;
const b = composeBuilder();
const CT = `${P}.input.input.control`;
const size = I.getEnum('Size', { Medium: 'Normal', Small: 'Small' });
const state = String(I.getPropertyValue('State') ?? 'Unchecked');
b.arg('style = CheckBoxStyle.Radio', `${CT}.CheckBoxStyle`);
if (state !== 'Unchecked') b.arg(`checkState = CheckBoxState.${state}`, `${CT}.CheckBoxState`);
if (size !== 'Normal') b.arg('size = CheckBoxSize.Small', `${CT}.CheckBoxSize`);
if (I.getBoolean('Tight') === true) b.arg('tight = true');
if (I.getBoolean('Disable') === true) b.arg('enabled = false');
b.arg('onCheckedChange = { }');

const code = b.render('WantedCheckBox');

export default {
  id: 'WantedCheckBox',
  imports: [`import ${CT}.WantedCheckBox`, ...b.imports],
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
