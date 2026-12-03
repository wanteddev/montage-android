// url=<FIGMA_MODAL_FULL_NAVIGATION>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/navigations/topbar/dialogtopbar/WantedDialogTopAppBar.kt
// component=WantedDialogTopAppBar

// [2026-11-16] Full 전용(Normal·Emphasized·Floating·Search). 근거: WantedDialogTopAppBar.kt L78-89(WantedDialogTopAppBar), L137-148(WantedDialogCloseTopAppBar),
// L247-264(WantedDialogSearchTopAppBar), WantedDialogTopAppBarContract.kt L18-55(Variant: Normal·Emphasized·Floating(iconBackground)·Search).
// 닫기 버튼 하나만 있으면 WantedDialogCloseTopAppBar, 검색이면 WantedDialogSearchTopAppBar, 그 외는 WantedDialogTopAppBar + actions.
import figma from 'figma';

import { renderAndroidModalNav } from '../shared/e-modal';

const r = renderAndroidModalNav(figma.selectedInstance);
const code = [...r.notes, r.code].join('\n');

export default { id: 'WantedDialogTopAppBar', imports: [...r.imports].sort(), example: figma.code`${code}`, metadata: { nestable: true } };
