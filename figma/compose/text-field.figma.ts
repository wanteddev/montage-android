// url=<FIGMA_TEXT_FIELD>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/textinput/textfield/WantedTextField.kt
// component=WantedTextField

// [2026-11-16] 근거: WantedTextField.kt L134-161(비-deprecated 본체 오버로드. title·description 오버로드 L634/L813은 deprecated).
// 필수 인자 13개는 기본값이 없어 항상 표기한다. Status는 error/complete, 비활성은 enabled.
import figma from 'figma';

import { composeTextField } from '../shared/c-input';

const r = composeTextField(figma.selectedInstance);

export default { id: 'WantedTextField', imports: r.imports, example: figma.code`${r.code}`, metadata: { nestable: true } };
