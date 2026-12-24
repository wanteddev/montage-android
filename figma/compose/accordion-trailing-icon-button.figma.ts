// url=<FIGMA_ACCORDION_TRAILING_ICON_BUTTON>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/accordion/WantedAccordion.kt
// component=WantedAccordion.trail

// [2026-11-16] 근거: WantedAccordion.kt L87-92(trail: @Composable () -> Unit, 기본값 화살표). 안쪽 Icon Button의 Compose 템플릿 결과를 그대로 쓴다.
import figma from 'figma';

import { composeImportsOf, I, indent, run, safe } from '../shared/d-util';
import { missingNote, PLACEHOLDER } from '../shared/icon-name';

const inner = run(safe(() => I.findInstance('Icon Button')));
const code = inner?.code ?? `${missingNote('안쪽 Icon Button', PLACEHOLDER)}\n// 콘텐츠`;
const imports = composeImportsOf(code);

export default {
  id: 'WantedAccordion.trail',
  imports,
  example: figma.code`${`trail = {\n    ${indent(code, 4)}\n}`}`,
  metadata: { nestable: true, props: { code, imports } },
};
