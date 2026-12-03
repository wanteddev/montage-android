// url=<FIGMA_CONTENT_BADGE>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/contentbadge/WantedContentBadge.kt
// component=WantedContentBadge

// [2026-11-16] WantedContentBadge.kt L143-158. Accent 색(변수 모드)은 Figma에서 읽을 수 없어 accentDefault는 생략한다.
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';

const I = figma.selectedInstance;
const b = composeBuilder();
const C = `${P}.contents.contentbadge`;
const type = I.getEnum('Variant', { Solid: 'Solid', Outlined: 'Outlined' });
const size = I.getEnum('Size', { XSmall: 'XSmall', Small: 'Small', Medium: 'Medium' });
const color = I.getEnum('Color', { Neutral: 'Neutral', Accent: 'Accent' });

b.arg(`text = "${I.getString('Text')}"`);
if (type !== 'Solid') b.arg(`type = ContentBadgeType.${type}`, `${C}.ContentBadgeType`);
if (size !== 'Small') b.arg(`size = ContentBadgeSize.${size}`, `${C}.ContentBadgeSize`);
if (color !== 'Neutral') b.arg(`color = ContentBadgeColor.${color}`, `${C}.ContentBadgeColor`);
if (I.getBoolean('Leading Icon') === true) b.arg(`leadingDrawable = ${b.icon('Leading Icon')}`);
if (I.getBoolean('Trailing Icon') === true) b.arg(`trailingDrawable = ${b.icon('Trailing Icon')}`);

export default {
  id: 'WantedContentBadge',
  imports: [`import ${C}.WantedContentBadge`, ...b.imports],
  example: figma.code`${b.render('WantedContentBadge')}`,
  metadata: { nestable: true },
};
