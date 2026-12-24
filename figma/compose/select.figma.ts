// url=<FIGMA_SELECT>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/select/WantedSelect.kt
// component=WantedSelect

// [2026-11-16] 근거: WantedSelect.kt L348(단일·String 오버로드), L435(다중·String 오버로드, render·overflow), WantedSelectDefaults.kt.
// Render=Text는 단일, Render=Chip은 다중(render = Chip). 메뉴 목록은 selectValueList 예시값.
import figma from 'figma';

import { composeSelect } from '../shared/c-input';

const r = composeSelect(figma.selectedInstance);

export default { id: 'WantedSelect', imports: r.imports, example: figma.code`${r.code}`, metadata: { nestable: true } };
