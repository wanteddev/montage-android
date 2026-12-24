// url=<FIGMA_CHECK_MARK>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/input/WantedInput.kt
// component=WantedInput

// [2026-11-16] 근거: WantedInput.kt L67-96(시그니처), WantedInputDefaults.kt L37-41(WantedInputVariant.CheckMark).
// 라벨 포함 행은 WantedInput(variant = CheckMark). WantedCheckMark 자체는 internal(WantedCheckMark.kt L31).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { flag, textOf } from '../shared/a-util';

const I = figma.selectedInstance;
const b = composeBuilder();
const IN = `${P}.input.input`;
const size = I.getEnum('Size', { Medium: 'Medium', Small: 'Small' });

if (flag('Label')) b.arg(`label = "${textOf('┗ Text​')}"`);
b.arg('variant = WantedInputVariant.CheckMark', `${IN}.WantedInputDefaults.WantedInputVariant`);
if (size !== 'Medium') b.arg('size = WantedInputSize.Small', `${IN}.WantedInputDefaults.WantedInputSize`);
if (I.getPropertyValue('State') === 'Checked') b.arg('checkBoxState = CheckBoxState.Checked', `${IN}.control.CheckBoxState`);
if (flag('Tight')) b.arg('tight = true');
if (flag('Disable')) b.arg('enabled = false');

export default {
  id: 'WantedInput',
  imports: [`import ${IN}.WantedInput`, ...b.imports],
  example: figma.code`${b.render('WantedInput')}`,
  metadata: { nestable: true },
};
