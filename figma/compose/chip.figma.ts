// url=<FIGMA_CHIP>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/actions/chip/WantedChip.kt
// component=WantedChip

// [2026-11-16] WantedChip.kt L76-88(오버로드 A). 선택은 isActive, 비활성은 isEnable(enabled 아님).
// [2026-11-24] onClick은 기본 null이고 null이면 클릭·리플이 꺼진다(L259). 콜백 규칙의 예외로 항상 넣는다.
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';

const I = figma.selectedInstance;
const b = composeBuilder();
const C = `${P}.actions.chip`;
const size = I.getEnum('Size', { XSmall: 'XSmall', Small: 'Small', Medium: 'Medium', Large: 'Large' });
const variant = I.getEnum('Variant', { Solid: 'Solid', Outlined: 'Outlined' });

b.arg(`text = "${I.getString('Text')}"`);
if (size !== 'Medium') b.arg(`size = ChipSize.${size}`, `${C}.WantedChipContract.ChipSize`);
if (variant !== 'Solid') b.arg(`variant = ChipVariant.${variant}`, `${C}.WantedChipContract.ChipVariant`);
if (I.getBoolean('Active') === true) b.arg('isActive = true');
if (I.getBoolean('Disable') === true) b.arg('isEnable = false');
if (I.getBoolean('Leading Content') === true) b.arg(`leadingContent = ${b.icon('Leading Content')}`);
if (I.getBoolean('Trailing Content') === true) b.arg(`trailingContent = ${b.icon('Trailing Content')}`);
b.arg('onClick = { }');

export default {
  id: 'WantedChip',
  imports: [`import ${C}.WantedChip`, ...b.imports],
  example: figma.code`${b.render('WantedChip')}`,
  metadata: { nestable: true },
};
