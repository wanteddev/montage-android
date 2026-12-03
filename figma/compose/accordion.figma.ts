// url=<FIGMA_ACCORDION>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/accordion/WantedAccordion.kt
// component=WantedAccordion

// [2026-11-16] 근거: WantedAccordion.kt L70-95(시그니처, onChangeExpanded 필수), WantedAccordionDefaults.kt L29-33(Padding16/12/8, 기본 Padding12).
// Fill Width=True → variant = WantedListCellDefaults.Variant.Full(L83). Expand → isExpanded(호출부 상태).
// 'Trailing Content'(접힘)/'Trailing Content᠎'(펼침) 교체 속성에 Accordion 파트가 있으면 trail로 넣는다.
// '┗ Icon'(제목 옆 아이콘)은 Android API가 없어 반영하지 않는다.
// [2026-11-24] 컴포넌트가 펼침 상태를 보관하지 않는다(KDoc L57). 리터럴·빈 콜백이면 눌러도 펼쳐지지 않으므로
// 호출부 상태 isExpanded를 연결하는 형태로 쓰고, 선언은 주석으로 보여 준다(초기값 = Figma Expand).
import figma from 'figma';

import { P } from '../shared/compose';
import {
  androidIconOf,
  composeCall,
  composeIcon,
  composeImportsOf,
  flag,
  I,
  lambda,
  mergeImports,
  run,
  safe,
  text,
} from '../shared/d-util';

const expanded = flag('Expand');
const args: string[] = [`title = "${text('Heading', '제목')}"`];
if (flag('Description')) args.push(`description = "${text('┗ Text', '설명')}"`);
args.push('isExpanded = isExpanded');
if (flag('Fill Width')) args.push('variant = WantedListCellDefaults.Variant.Full');
if (!flag('Divider')) args.push('divider = false');
const padding = ({ Small: 'Padding8', Large: 'Padding16' } as Record<string, string>)[String(I.getPropertyValue('Vertical Padding'))];
if (padding) args.push(`verticalPadding = VerticalPadding.${padding}`);
if (flag('Leading Icon')) {
  const byPath = safe(() => I.findInstance('Icon', { path: ['Leading Content'] }));
  const icon = byPath && byPath.type !== 'ERROR' ? byPath : safe(() => I.findInstance('Icon'));
  args.push(`leadingIcon = ${lambda(composeIcon(androidIconOf(icon)))}`);
}
const trail = run(safe(() => I.getInstanceSwap(expanded ? 'Trailing Content᠎' : 'Trailing Content')));
if (trail) args.push(`trail = ${lambda(trail.code)}`);
if (flag('Show Content')) args.push(`content = ${lambda('// 콘텐츠')}`);
args.push('onChangeExpanded = { isExpanded = it }');

const code = composeCall('WantedAccordion', args, [`// var isExpanded by remember { mutableStateOf(${expanded}) }`]);
const imports = mergeImports(
  [`import ${P}.contents.accordion.WantedAccordion`],
  code.includes('VerticalPadding.') ? [`import ${P}.contents.accordion.WantedAccordionDefaults.VerticalPadding`] : [],
  code.includes('WantedListCellDefaults.') ? [`import ${P}.contents.listcell.WantedListCellDefaults`] : [],
  trail?.props.imports,
  composeImportsOf(code),
);

export default {
  id: 'WantedAccordion',
  imports,
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
