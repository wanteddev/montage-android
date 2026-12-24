// url=<FIGMA_CONTROL_CHECK_MARK>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/input/control/WantedCheckbox.kt
// component=WantedCheckBox

// [2026-11-16] 근거: WantedCheckbox.kt L88-97(시그니처, onCheckedChange 필수), L125-134(style = Check → WantedCheckMark),
// WantedCheckboxTypes.kt(CheckBoxStyle.Check, CheckBoxSize Normal|Small).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { flag } from '../shared/a-util';

const I = figma.selectedInstance;
const b = composeBuilder();
const CT = `${P}.input.input.control`;
const size = I.getEnum('Size', { Normal: 'Normal', Small: 'Small' });

b.arg('style = CheckBoxStyle.Check', `${CT}.CheckBoxStyle`);
if (I.getPropertyValue('State') === 'Checked') b.arg('checkState = CheckBoxState.Checked', `${CT}.CheckBoxState`);
if (size !== 'Normal') b.arg('size = CheckBoxSize.Small', `${CT}.CheckBoxSize`);
if (flag('Tight')) b.arg('tight = true');
if (flag('Disable')) b.arg('enabled = false');
b.arg('onCheckedChange = { }');

export default {
  id: 'WantedCheckBox',
  imports: [`import ${CT}.WantedCheckBox`, ...b.imports],
  example: figma.code`${b.render('WantedCheckBox')}`,
  metadata: { nestable: true },
};
