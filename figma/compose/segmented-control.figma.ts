// url=<FIGMA_SEGMENTED_CONTROL>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/segmentedcontrol/WantedSegmentedControl.kt
// component=WantedSegmentedControl

// [2026-11-16] 텍스트만: WantedSegmentedControl.kt L78-84(items 오버로드). 아이콘 포함·Icon Only: L138-146(itemCount·item 슬롯·iconOnly)
// + WantedSegmentedControlItem.kt L66-71(isSelected·title·icon). 아이콘은 문서 예시대로 Modifier.fillMaxSize()로 슬롯을 채운다. 기본 size Medium.
// [2026-11-24] 아이콘 오버로드는 isSelected를 직접 계산하므로 selectedIndex와 같은 값을 보도록 selectedIndex 변수로 연결한다
// (텍스트 오버로드가 내부에서 index == selectedIndex로 잇는 것과 같은 방식, L91-95). 아이콘이 모두 같으면 목록 대신 하나만 쓴다.
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { readItem, activeIndex, kotlinList } from '../shared/b-items';
import { androidIcon, missingNote, BLANK_ICON, EMPTY } from '../shared/icon-name';
import { iconFromInstance } from '../shared/resolve-icon';

const I = figma.selectedInstance;
const b = composeBuilder();
const S = `${P}.input.segmentedcontrol`;

// Segment 1·2는 항상 보이고 3~6은 'Segment N' 불리언으로 켠다. 각 Knob: Text·Active, 아이콘은 안쪽 'Icon' 래퍼.
const segments = [1, 2, 3, 4, 5, 6]
  .filter((n) => n <= 2 || I.getBoolean(`Segment ${n}`) === true)
  .map((n) => readItem(I.findInstance(`Segment ${n}`), 'Text'));
const selected = activeIndex(segments);
if (segments.some((s) => !s.node)) b.notes.push(missingNote('세그먼트 라벨', EMPTY));
const size = I.getEnum('Size', { Small: 'Small', Medium: '', Large: 'Large' });
const iconOnly = I.getEnum('Icon Only', { True: true, False: false }) === true;
const withIcon = iconOnly || I.getEnum('Leading Icon', { True: true, False: false }) === true;

const notes: string[] = [];
const iconOf = (seg: (typeof segments)[number]): string => {
  const inner = seg.node && seg.node.type !== 'ERROR' ? seg.node.findInstance('Icon') : undefined;
  const found = iconFromInstance(inner, androidIcon) ?? BLANK_ICON;
  if (found.note && !notes.includes(found.note)) notes.push(found.note);
  return found.ref;
};

const fn = 'WantedSegmentedControl';
const imports = [`import ${S}.WantedSegmentedControl`];
if (withIcon) {
  const icons = segments.map(iconOf);
  b.arg(`itemCount = ${segments.length}`);
  b.arg('selectedIndex = selectedIndex');
  const itemArgs = ['isSelected = index == selectedIndex'];
  if (!iconOnly) itemArgs.push(`title = ${kotlinList(segments.map((s) => s.label))}[index]`);
  itemArgs.push(
    `icon = {\n                Icon(\n                    modifier = Modifier.fillMaxSize(),\n                    painter = painterResource(${new Set(icons).size === 1 ? icons[0] : `listOf(${icons.join(', ')})[index]`}),\n                    contentDescription = ${iconOnly ? `${kotlinList(segments.map((s) => s.label))}[index]` : 'null'}\n                )\n            }`,
  );
  b.arg(
    `item = { index ->\n        WantedSegmentedControlItem(\n            ${itemArgs.join(',\n            ')}\n        )\n    }`,
    `${S}.WantedSegmentedControlItem`,
    'androidx.compose.material3.Icon',
    'androidx.compose.ui.Modifier',
    'androidx.compose.foundation.layout.fillMaxSize',
    'androidx.compose.ui.res.painterResource',
  );
} else {
  b.arg(`items = ${kotlinList(segments.map((s) => s.label))}`);
  b.arg(`selectedIndex = ${selected}`);
}
if (size) b.arg(`size = SegmentedSize.${size}`, `${S}.WantedSegmentedDefaults.SegmentedSize`);
if (iconOnly) b.arg('iconOnly = true');

export default {
  id: 'WantedSegmentedControl',
  imports: [...imports, ...b.imports],
  example: figma.code`${[...notes, ...(withIcon ? [`// var selectedIndex by remember { mutableIntStateOf(${selected}) }`] : []), b.render(fn)].join('\n')}`,
  metadata: { nestable: true },
};
