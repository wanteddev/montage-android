// url=<FIGMA_TEXT_AREA>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/textinput/textarea/WantedTextArea.kt
// component=WantedTextArea

// [2026-11-16] 근거: WantedTextArea.kt L638-662(비-deprecated 오버로드, onValueChange 필수), WantedTextAreaDefaults.kt(Status·Size·Resize).
// 하단 Trailing Content Type=Button은 button 인자, 나머지는 leadingContent/trailingContent 슬롯.
import figma from 'figma';

import { composeTextArea } from '../shared/c-input';

const r = composeTextArea(figma.selectedInstance);

export default { id: 'WantedTextArea', imports: r.imports, example: figma.code`${r.code}`, metadata: { nestable: true } };
