// url=<FIGMA_SKELETON_TEXT>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/loading/skeleton/WantedSkeletonText.kt
// component=WantedSkeletonText

// [2026-11-16] 근거: WantedSkeletonText.kt L48-53(length 오버로드, color 인자 없음), L76-82(widthRadio 오버로드, color 있음),
// L132-138(WantedSkeletonLength Ratio100/75/50/25), L149-152(WantedSkeAlign Left/Center/Right).
// Color=White는 color 인자가 있는 widthRadio 오버로드로 쓴다.
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';

const I = figma.selectedInstance;
const b = composeBuilder();
const S = `${P}.loading.skeleton`;
const length = I.getEnum('Length', { '100%': '100', '75%': '75', '50%': '50', '25%': '25' });
const align = I.getEnum('Align', { Leading: 'Left', Center: 'Center', Trailing: 'Right' });
const white = I.getPropertyValue('Color') === 'White';

if (white) b.arg(`widthRadio = ${Number(length) / 100}f`);
else b.arg(`length = WantedSkeletonLength.Ratio${length}`, `${S}.WantedSkeletonLength`);
if (align !== 'Left') b.arg(`align = WantedSkeAlign.${align}`, `${S}.WantedSkeAlign`);
if (white) b.arg('color = DesignSystemTheme.colors.staticWhite.copy(alpha = OPACITY_28)', `${P}.theme.DesignSystemTheme`, `${P}.util.OPACITY_28`);

export default {
  id: 'WantedSkeletonText',
  imports: [`import ${S}.WantedSkeletonText`, ...b.imports],
  example: figma.code`${b.render('WantedSkeletonText')}`,
  metadata: { nestable: true },
};
