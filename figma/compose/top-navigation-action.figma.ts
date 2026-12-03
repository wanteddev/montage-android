// url=<FIGMA_TOP_NAVIGATION_ACTION>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/navigations/topbar/WantedTopAppBarIconButton.kt
// component=WantedTopAppBarIconButton

// [2026-11-16] 근거: WantedTopAppBarIconButton.kt L50-60(painter·badge, onClick 기본값 있음). Text는 WantedTextButton.
// Top Navigation/Resource/Action/Normal (Variant = Icon·Text). actions 슬롯에 들어간다.
import figma from 'figma';

import { androidIcon } from '../shared/icon-name';
import { renderAndroidAction } from '../shared/e-modal';
import { readAction } from '../shared/e-nav';

const notes: string[] = [];
const t = readAction(figma.selectedInstance, (n) => {
  const r = androidIcon(n);
  if (r.note) notes.push(r.note);
  return r;
});
const imports = new Set<string>();
const code = [...notes, t ? renderAndroidAction(t, imports) : ''].join('\n');

export default { id: 'WantedTopAppBarIconButton', imports: [...imports].sort(), example: figma.code`${code}`, metadata: { nestable: true } };
