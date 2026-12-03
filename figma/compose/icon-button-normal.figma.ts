// url=<FIGMA_ICON_BUTTON_NORMAL>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/actions/button/iconbutton/WantedIconButtonNormal.kt
// component=WantedIconButtonNormal

// [2026-11-16] WantedIconButtonNormal.kt L76-89. interactionEffect·interactionOverflow는 Normal 전용.
// Push Badge는 pushBadge 슬롯으로 넣는다. Figma 배지(Dot·XSmall)가 WantedPushBadge 기본값과 같아 인자 없이 호출한다(빈 람다는 배지를 그리지 않음, L198).
// [2026-11-24] Disable=True면 터치 영역이 꺼져 interactionEffect가 결과에 영향이 없으므로 넣지 않는다(L109·L120).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';

const I = figma.selectedInstance;
const b = composeBuilder();
const T = `${P}.actions.button.iconbutton`;
const size = I.getEnum('Size', { Xlarge: 'Xlarge', Large: 'Large', Medium: 'Medium', Small: 'Small' });
const effect = I.getEnum('Interaction Effect', { Highlight: '', Dim: 'Dim', None: 'None' });

b.arg(`icon = ${b.icon('Icon')}`);
if (size !== 'Xlarge') b.arg(`size = WantedIconButtonNormalSize.${size}`, `${T}.WantedIconButtonNormalSize`);
const disabled = I.getBoolean('Disable') === true;
if (disabled) b.arg('enabled = false');
if (effect && !disabled) b.arg(`interactionEffect = IconButtonInteractionEffect.${effect}`, `${T}.IconButtonInteractionEffect`);
if (I.getBoolean('Interaction Overflow') === true) b.arg('interactionOverflow = true');
if (I.getPropertyValue('Badge') === true) b.arg('pushBadge = { WantedPushBadge() }', `${P}.feedback.pushbadge.WantedPushBadge`);

export default {
  id: 'WantedIconButtonNormal',
  imports: [`import ${T}.WantedIconButtonNormal`, ...b.imports],
  example: figma.code`${b.render('WantedIconButtonNormal')}`,
  metadata: { nestable: true },
};
