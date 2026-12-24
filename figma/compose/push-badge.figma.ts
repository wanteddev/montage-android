// url=<FIGMA_PUSH_BADGE>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/feedback/pushbadge/WantedPushBadge.kt
// component=WantedPushBadge

// [2026-11-16] 근거: WantedPushBadge.kt L80-93(시그니처), PushBadgeTypes.kt L19-38(Variant·Size).
// MaxCount는 text를 정수로 해석해 maxCount(99) 초과 시 "99+"(L182-185). Figma "99+"는 속성에 묶이지 않은 고정 텍스트라
// maxCount를 넘는 리터럴 "100"으로 표기한다(정의되지 않은 변수를 쓰면 붙여 넣었을 때 컴파일되지 않는다).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { flag, textOf } from '../shared/a-util';

const I = figma.selectedInstance;
const b = composeBuilder();
const T = `${P}.feedback.pushbadge.PushBadgeTypes`;
const variant = I.getEnum('Variant', { Dot: 'Dot', Text: 'Text', 'Max Count': 'MaxCount' });
const size = I.getEnum('Size', { XSmall: 'XSmall', Small: 'Small', Medium: 'Medium' });

if (variant !== 'Dot') b.arg(`variant = PushBadgeVariant.${variant}`, `${T}.PushBadgeVariant`);
if (size !== 'XSmall') b.arg(`size = PushBadgeSize.${size}`, `${T}.PushBadgeSize`);
if (variant === 'Text') b.arg(`text = "${textOf('Text')}"`);
if (variant === 'MaxCount') b.arg('text = "100"');
if (flag('Outline Border')) b.arg('outlineBorder = true');

export default {
  id: 'WantedPushBadge',
  imports: [`import ${P}.feedback.pushbadge.WantedPushBadge`, ...b.imports],
  example: figma.code`${b.render('WantedPushBadge')}`,
  metadata: { nestable: true },
};
