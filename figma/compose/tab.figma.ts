// url=<FIGMA_TAB>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/navigations/tab/WantedScrollableTabRow.kt
// component=WantedScrollableTabRow

// [2026-11-16] Resize=Hug → WantedScrollableTabRow.kt L83-97(가로 스크롤·여백·그라디언트·rightIcon),
// Resize=Fill → WantedTabRow.kt L49-57(균등 분할, modifier 필수, 여백·그라디언트·아이콘 인자 없음). 기본 tabSize Medium.
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { readItem, disabledIndices, activeIndex, kotlinList } from '../shared/b-items';
import { EMPTY, missingNote } from '../shared/icon-name';

const I = figma.selectedInstance;
const b = composeBuilder();
const T = `${P}.navigations.tab`;

// 'Tab 1'…'Tab 8' 불리언으로 켠 항목만. 각 항목: ┗ Text·Active·Disabled
const items = [1, 2, 3, 4, 5, 6, 7, 8]
  .filter((n) => I.getBoolean(`Tab ${n}`) === true)
  .map((n) => readItem(I.findInstance(`Tab ${n}`), '┗ Text'));
const disabled = disabledIndices(items);
if (items.some((i) => !i.node)) b.notes.push(missingNote('탭 라벨', EMPTY));
const fill = I.getEnum('Resize', { Hug: false, Fill: true }) === true;
const size = I.getEnum('Size', { Small: 'Small', Medium: '', Large: 'Large' });
const hPad = I.getEnum('Horizontal Padding', { True: true, False: false }) === true;
const iconButton = I.getBoolean('Trailing Icon Button') === true;

b.arg(`${fill ? 'itemSize' : 'itemCount'} = ${items.length}`);
b.arg(`selectedTabIndex = ${activeIndex(items)}`);
if (fill) b.arg('modifier = Modifier.fillMaxWidth()', 'androidx.compose.ui.Modifier', 'androidx.compose.foundation.layout.fillMaxWidth');
if (size) b.arg(`tabSize = TabSize.${size}`, `${T}.WantedTabDefaults.TabSize`);
if (disabled.length) b.arg(`disableIndexList = listOf(${disabled.join(', ')})`);
if (!fill) {
  if (hPad) b.arg('horizontalPadding = true');
  if (I.getBoolean('Gradient Left') === true) b.arg('isLeftGradient = true');
  if (I.getBoolean('Gradient Right') === true) b.arg('isRightGradient = true');
  if (iconButton)
    b.arg(
      `rightIcon = {\n        WantedIconButtonNormal(\n            icon = ${b.icon('Icon Button')}\n        )\n    }`,
      `${P}.actions.button.iconbutton.WantedIconButtonNormal`,
    );
}
b.arg(`content = { index -> ${kotlinList(items.map((i) => i.label))}[index] }`);

const fn = fill ? 'WantedTabRow' : 'WantedScrollableTabRow';
const skipped = fill && (hPad || iconButton)
  ? '// Resize=Fill(WantedTabRow)은 좌우 여백·우측 아이콘을 지원하지 않습니다.\n'
  : '';

export default {
  id: 'WantedScrollableTabRow',
  imports: [`import ${T}.${fn}`, ...b.imports],
  example: figma.code`${skipped}${b.render(fn)}`,
  metadata: { nestable: true },
};
