// url=<FIGMA_RADIO>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/input/WantedInput.kt
// component=WantedInput

// [2026-11-16] WantedInput.kt L66-97. 라벨 포함 행은 WantedInput(variant = Radio)로 쓴다.
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';

const I = figma.selectedInstance;
const b = composeBuilder();
const IN = `${P}.input.input`;
const safeBool = (n: string) => { try { return I.getBoolean(n) === true; } catch { return false; } };
const state = String(I.getPropertyValue('State') ?? 'Unchecked');
const size = I.getEnum('Size', { Medium: 'Medium', Small: 'Small' });

if (safeBool('Label')) b.arg(`label = "${I.getString('┗ Text​')}"`);
b.arg('variant = WantedInputVariant.Radio', `${IN}.WantedInputDefaults.WantedInputVariant`);
if (size !== 'Medium') b.arg('size = WantedInputSize.Small', `${IN}.WantedInputDefaults.WantedInputSize`);
if (state !== 'Unchecked') b.arg(`checkBoxState = CheckBoxState.${state}`, `${IN}.control.CheckBoxState`);
if (safeBool('Bold')) b.arg('bold = true');
if (I.getBoolean('Tight') === true) b.arg('tight = true');
if (I.getBoolean('Disable') === true) b.arg('enabled = false');

export default {
  id: 'WantedInput',
  imports: [`import ${IN}.WantedInput`, ...b.imports],
  example: figma.code`${b.render('WantedInput')}`,
  metadata: { nestable: true },
};
