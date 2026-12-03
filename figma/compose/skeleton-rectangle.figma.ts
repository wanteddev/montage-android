// url=<FIGMA_SKELETON_RECTANGLE>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/loading/skeleton/WantedSkeletonRectangle.kt
// component=WantedSkeletonRectangle

// [2026-11-16] 근거: WantedSkeletonRectangle.kt L40-44(modifier·color 기본값). Color=White는 Static White 28%로 표기(WantedThumbnailOverly.kt L41의 copy(alpha = OPACITY_xx) 방식).
// 크기는 modifier로 정한다(Figma 인스턴스 크기는 고정값이 아님). 본체가 내용 없는 Box라 크기를 빼면 0×0으로 보이지 않는다.
// [2026-11-24] 예시 크기는 Figma 기본 인스턴스(64×64).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';

const I = figma.selectedInstance;
const b = composeBuilder();
b.arg('modifier = Modifier.size(64.dp)', 'androidx.compose.ui.Modifier', 'androidx.compose.foundation.layout.size', 'androidx.compose.ui.unit.dp');
if (I.getPropertyValue('Color') === 'White')
  b.arg('color = DesignSystemTheme.colors.staticWhite.copy(alpha = OPACITY_28)', `${P}.theme.DesignSystemTheme`, `${P}.util.OPACITY_28`);

export default {
  id: 'WantedSkeletonRectangle',
  imports: [`import ${P}.loading.skeleton.WantedSkeletonRectangle`, ...b.imports],
  example: figma.code`${b.render('WantedSkeletonRectangle')}`,
  metadata: { nestable: true },
};
