// url=<FIGMA_TOP_NAVIGATION_LEADING_ANDROID>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/navigations/topbar/WantedTopAppBarIconButton.kt
// component=WantedTopAppBarIconButton

// [2026-11-16] 근거: WantedTopAppBarIconButton.kt L50-60, WantedTopAppBar.kt L308-312(Back = icon_normal_arrow_left).
// Top Navigation/Resource/Leading/Normal/Android (Type = Back·Icon Button·Text Button). navigationIcon 슬롯에 들어간다.
import figma from 'figma';

import { androidIcon } from '../shared/icon-name';
import { renderAndroidLeading } from '../shared/e-modal';
import { readLeading } from '../shared/e-nav';

const notes: string[] = [];
const l = readLeading(figma.selectedInstance, (n) => {
  const r = androidIcon(n);
  if (r.note) notes.push(r.note);
  return r;
});
const imports = new Set<string>();
const code = [...notes, l ? renderAndroidLeading(l, imports) : ''].join('\n');

export default { id: 'WantedTopAppBarIconButton', imports: [...imports].sort(), example: figma.code`${code}`, metadata: { nestable: true } };
