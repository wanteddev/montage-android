// url=<FIGMA_LIST_CELL>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/listcell/WantedListCell.kt
// component=WantedListCell

// [2026-11-16] 근거: WantedListCell.kt L108-129(String 오버로드 시그니처), L60(selected: trailingContent가 비면 Check),
// L64(chevrons), L66(enabledInnerTouch), WantedListCellDefaults.kt L67-93(Variant·VerticalPadding).
// 슬롯 4개는 안에 든 하위 파트(List Cell/Resource/*) Compose 템플릿이 넘긴 코드를 람다 안에 넣는다.
// Interaction=True면 onClick을 표기한다(onClick이 null이면 클릭되지 않는다).
// [2026-11-24] isEnable = false는 제목만 흐리게 하고 슬롯은 그대로라(KDoc L94) Disable이면 슬롯 색을 foregroundDisablePrimary로 바꾼다.
// 슬롯에 컨트롤이 있어도 enabledInnerTouch는 자동으로 켜지 않는다. 실서비스는 false로 두고 셀 onClick에서 상태를 바꾼다.
import figma from 'figma';

import { P } from '../shared/compose';
import {
  composeCall,
  composeImportsOf,
  flag,
  I,
  lambda,
  mergeImports,
  safe,
  slotParts,
  slotInstanceCount,
  text,
} from '../shared/d-util';

const D = 'WantedListCellDefaults';
const notes: string[] = [];
const disabledCell = flag('Disable');
const variantOf = (name: string): string => String(safe(() => I.getPropertyValue(name)) ?? '');
const args: string[] = [`text = "${text('Label', '텍스트')}"`];
let inner = false;
const partImports: unknown[] = [];

const NO_TEMPLATE_NOTE = '// 콘텐츠: 이 파트는 Compose 템플릿이 없습니다. Figma 파트를 보고 채워 주세요.';

const content = (show: string, slot: string): string | undefined => {
  if (!flag(show)) return undefined;
  const parts = slotParts(slot);
  const codes = parts.filter((p) => !p.selectedCheck && typeof p.code === 'string');
  // 파트는 들어 있는데 Compose 템플릿이 없는 것이 있으면 빈 슬롯과 구분되게 알린다(템플릿 있는 파트와 섞여도).
  const noTemplate = slotInstanceCount(slot) > parts.length;
  if (codes.length === 0) {
    if (parts.some((p) => p.selectedCheck) && !noTemplate) return undefined;
    return lambda(noTemplate ? NO_TEMPLATE_NOTE : '// 콘텐츠');
  }
  codes.forEach((p) => {
    if (p.interactive) inner = true;
    partImports.push(p.imports);
  });
  const body = [...codes.map((p) => p.code as string), ...(noTemplate ? [NO_TEMPLATE_NOTE] : [])].join('\n');
  return lambda(disabledCell ? body.replace(/foregroundNeutralTertiary/g, 'foregroundDisablePrimary') : body);
};

if (flag('Description')) args.push(`description = "${text('┗ Text', '설명')}"`);
if (variantOf('Variant') === 'Full') args.push(`variant = ${D}.Variant.Full`);
const padding = ({ None: 'None', Small: 'Small', Large: 'Large' } as Record<string, string>)[
  variantOf('Vertical Padding')
];
if (padding) args.push(`verticalPadding = ${D}.VerticalPadding.${padding}`);
if (flag('Divider')) args.push('divider = true');
if (flag('Disable')) args.push('isEnable = false');
if (flag('Selected')) args.push('selected = true');
if (flag('Text Ellipsis')) args.push('ellipsis = true');
if (variantOf('Vertical Align') === 'Center') args.push('verticalAlignCenter = true');
const chevron = flag('Show Trailing Content') && flag('┗ Chevron');
if (chevron) args.push('chevrons = true');
const labelTrailing = content('Show Label Trailing', 'Label Trailing');
const extra = content('Show Extra Content', 'Extra Content');
const leading = content('Show Leading Content', 'Leading Content');
const trailing = content('Show Trailing Content', 'Trailing Content');
if (labelTrailing) args.push(`labelTrailingContent = ${labelTrailing}`);
if (extra) args.push(`extraContent = ${extra}`);
if (leading) args.push(`leadingContent = ${leading}`);
if (trailing) args.push(`trailingContent = ${trailing}`);
if (inner) notes.push('// 슬롯 컨트롤이 셀과 다른 동작을 해야 하면 enabledInnerTouch = true를 넣습니다.');
if (flag('Interaction')) args.push('onClick = { }');

if (chevron && flag('Selected') && !trailing)
  notes.push('// selected와 chevrons를 함께 켜면 Android는 Check 대신 chevron만 표시합니다(L60).');
const code = composeCall('WantedListCell', args, notes);
const imports = mergeImports(
  [`import ${P}.contents.listcell.WantedListCell`],
  code.includes(`${D}.`) ? [`import ${P}.contents.listcell.${D}`] : [],
  ...partImports,
  composeImportsOf(code),
);

export default {
  id: 'WantedListCell',
  imports,
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
