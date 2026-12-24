// url=<FIGMA_LOADING_WANTED>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/loading/loading/WantedLogoLoading.kt
// component=WantedLogoLoading

// [2026-11-16] 근거: WantedLogoLoading.kt L31-34(isUseDim 기본 false). 부모 영역을 채우고 가운데 표시.
// Figma 'Animate'는 미리보기용 variant라 코드에 대응값이 없다.
import figma from 'figma';

import { P } from '../shared/compose';

export default {
  id: 'WantedLogoLoading',
  imports: [`import ${P}.loading.loading.WantedLogoLoading`],
  example: figma.code`WantedLogoLoading()`,
  metadata: { nestable: true },
};
