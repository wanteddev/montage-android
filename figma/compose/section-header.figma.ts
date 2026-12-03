// url=<FIGMA_SECTION_HEADER>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/sectionheader/WantedSectionHeader.kt
// component=WantedSectionHeader

// [2026-11-16] 근거: WantedSectionHeader.kt L57-65(시그니처, modifier는 기본값이 없어 필수), WantedSectionHeaderDefaults.kt L25-30(Size, 기본 Medium).
// Platform(Mobile/Desktop)은 Android API가 없어 반영하지 않는다. 헤딩 옆 슬롯 이름은 headingContents(복수형).
import figma from 'figma';

import { P } from '../shared/compose';
import { headerSlot } from '../shared/d-section-header';
import { composeCall, composeImportsOf, flag, I, lambda, mergeImports, text } from '../shared/d-util';

const args = [`title = "${text('Heading', '제목')}"`, 'modifier = Modifier'];
const size = ({ XSmall: 'XSmall', Small: 'Small', Large: 'Large' } as Record<string, string>)[String(I.getPropertyValue('Size'))];
if (size) args.push(`size = Size.${size}`);
if (flag('Show Heading Content')) args.push(`headingContents = ${lambda(headerSlot('Heading Content'))}`);
if (flag('Show Trailing Content')) args.push(`trailingContent = ${lambda(headerSlot('Trailing Content'))}`);

const code = composeCall('WantedSectionHeader', args);
const imports = mergeImports(
  [`import ${P}.contents.sectionheader.WantedSectionHeader`],
  size ? [`import ${P}.contents.sectionheader.WantedSectionHeaderDefaults.Size`] : [],
  composeImportsOf(code),
);

export default {
  id: 'WantedSectionHeader',
  imports,
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
