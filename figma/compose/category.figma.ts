// url=<FIGMA_CATEGORY>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/navigations/category/WantedCategory.kt
// component=WantedCategory

// [2026-11-16] WantedCategory.kt L79-92(문자열 목록 오버로드). onClick은 필수라 빈 람다로 둔다.
// 좌우 그라디언트는 스크롤 가능 방향으로 자동 표시(L216-220, Gradient 속성 무시). 항목은 문자열로 식별된다.
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { readItemsByName, kotlinList } from '../shared/b-items';

const I = figma.selectedInstance;
const b = composeBuilder();
const C = `${P}.navigations.category`;

// 'Chip list' 슬롯 안의 'Chip 1'… 인스턴스: Text·Active·Disabled
const items = readItemsByName(/^Chip \d+$/, 'Text');
// [2026-11-24] 선택 판정이 문자열 포함 여부라(WantedCategory.kt L108) 같은 문구가 겹치면 그 항목이 전부 선택으로 그려진다.
// 문구가 겹치면 뒤에 번호를 붙여 구분한다(Figma 기본값은 8개 모두 "텍스트").
const raw = items.length ? items.map((i) => i.label) : ['텍스트'];
const dup = new Set(raw.filter((l, n) => raw.indexOf(l) !== n));
const labels = raw.map((l, n) => (dup.has(l) ? `${l}${n + 1}` : l));
const selected = items.flatMap((i, n) => (i.active ? [labels[n]] : []));
const disabled = items.flatMap((i, n) => (i.disabled ? [labels[n]] : []));

const size = I.getEnum('Size', { Small: 'Small', Medium: '', Large: 'Large', XLarge: 'XLarge' });
const alternative = I.getEnum('Variant', { Normal: false, Alternative: true }) === true;

b.arg(`itemList = ${kotlinList(labels)}`);
b.arg(`selectedList = ${kotlinList(selected)}`);
if (disabled.length) b.arg(`disableItemList = ${kotlinList(disabled)}`);
if (size) b.arg(`size = Size.${size}`, `${C}.WantedCategoryDefaults.Size`);
if (I.getEnum('Horizontal Padding', { True: true, False: false }) === true) b.arg('horizontalPadding = true');
if (I.getBoolean('Vertical Padding') === true) b.arg('isVerticalPadding = true');
if (alternative) b.arg('variant = Variant.Alternative', `${C}.WantedCategoryDefaults.Variant`);
if (I.getBoolean('Icon Button') === true)
  b.arg(
    `rightIcon = {\n        WantedIconButtonNormal(\n            icon = ${b.icon('Icon Button')}\n        )\n    }`,
    `${P}.actions.button.iconbutton.WantedIconButtonNormal`,
  );
b.arg('onClick = { _, _ -> }');

export default {
  id: 'WantedCategory',
  imports: [`import ${C}.WantedCategory`, ...b.imports],
  example: figma.code`${b.render('WantedCategory')}`,
  metadata: { nestable: true },
};
