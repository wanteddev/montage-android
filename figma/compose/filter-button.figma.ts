// url=<FIGMA_FILTER_BUTTON>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/filterbutton/WantedFilterButton.kt
// component=WantedFilterButton

// [2026-11-16] WantedFilterButton.kt L77-88(오버로드 A). size·variant·isActive·isEnable을 하나도 안 넘기면
// filterButtonDefault 오버로드(L136)가 골라지므로(L53 주석) size는 기본값(Small)이어도 항상 표기한다.
// activeLabel은 본문 뒤에 붙고 isActive와 무관하게 비어 있지 않으면 표시된다 → Figma Active·Active Label이 모두 켜졌을 때만 넣는다.
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { kotlinStr } from '../shared/b-items';

const I = figma.selectedInstance;
const b = composeBuilder();
const F = `${P}.input.filterbutton`;
const on = (prop: string): boolean => I.getEnum(prop, { True: true, False: false }) === true;

const size = I.getEnum('Size', { XSmall: 'XSmall', Small: 'Small', Medium: 'Medium', Large: 'Large' });
const variant = I.getEnum('Variant', { Solid: '', Outlined: 'Outlined' });
const active = on('Active');

b.arg(`text = ${kotlinStr(I.getString('Label'))}`);
if (active && I.getBoolean('Active Label') === true) b.arg(`activeLabel = ${kotlinStr(I.getString('┗ Text'))}`);
b.arg(`size = FilterButtonSize.${size}`, `${F}.WantedFilterButtonContract.FilterButtonSize`);
if (variant) b.arg(`variant = FilterButtonVariant.${variant}`, `${F}.WantedFilterButtonContract.FilterButtonVariant`);
if (active) b.arg('isActive = true');
if (on('Disable')) b.arg('isEnable = false');
if (on('Expanded')) b.arg('isExpanded = true');

export default {
  id: 'WantedFilterButton',
  imports: [`import ${F}.WantedFilterButton`, ...b.imports],
  example: figma.code`${b.render('WantedFilterButton')}`,
  metadata: { nestable: true },
};
