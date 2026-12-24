// url=<FIGMA_LOADING_CIRCULAR>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/loading/loading/WantedCircularProgressIndicator.kt
// component=WantedCircularProgressIndicator

// [2026-11-16] Figma 'Animate'는 미리보기용 variant라 코드에 대응값이 없다.
// [2026-11-24] Figma 기준으로 맞춘다: Figma Loading Circular는 28 × 28 인디케이터 단독이라
// 부모 영역을 덮는 WantedCircularLoading이 아니라 WantedCircularProgressIndicator로 매핑하고,
// 코드 기본 크기(24dp)와 달라 Modifier.size(28.dp)를 넘긴다(WantedCircularProgressIndicator.kt L35-47).
import figma from 'figma';

import { P } from '../shared/compose';

export default {
  id: 'WantedCircularProgressIndicator',
  imports: [
    'import androidx.compose.foundation.layout.size',
    'import androidx.compose.ui.Modifier',
    'import androidx.compose.ui.unit.dp',
    `import ${P}.loading.loading.WantedCircularProgressIndicator`,
  ],
  example: figma.code`WantedCircularProgressIndicator(modifier = Modifier.size(28.dp))`,
  metadata: { nestable: true },
};
