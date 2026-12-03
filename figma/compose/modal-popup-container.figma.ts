// url=<FIGMA_MODAL_POPUP_CONTAINER>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/presentation/modal/popup/WantedPopup.kt
// component=WantedPopup

// [2026-11-16] 근거: WantedPopup.kt L146-155, WantedPopupDefaults.kt L16-17(모바일 Popup은 Medium 한 가지).
// Modal/Resource/Modal(Popup 본체)를 단독으로 쓴 경우.
import figma from 'figma';

import { renderAndroidPopup } from '../shared/e-popup';

const r = renderAndroidPopup(figma.selectedInstance);

export default { id: 'WantedPopup', imports: r.imports, example: figma.code`${r.code}`, metadata: { nestable: true } };
