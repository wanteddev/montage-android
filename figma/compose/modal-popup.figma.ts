// url=<FIGMA_MODAL_POPUP>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/presentation/modal/popup/WantedPopup.kt
// component=WantedPopup

// [2026-11-16] 근거: WantedPopup.kt L146-155(topBar/bottomBar 오버로드), WantedPopupContract.kt L18-35(Resize).
// 본체는 'Modal'(Modal/Resource/Modal) 레이어. onDismissRequest는 필수라 남긴다.
// topBar는 WantedDialog*TopAppBar, bottomBar의 WantedActionArea 문구는 예시다.
import figma from 'figma';

import { find } from '../shared/e-nav';
import { renderAndroidPopup } from '../shared/e-popup';

const r = renderAndroidPopup(find(figma.selectedInstance, 'Modal') ?? figma.selectedInstance);

export default { id: 'WantedPopup', imports: r.imports, example: figma.code`${r.code}`, metadata: { nestable: true } };
