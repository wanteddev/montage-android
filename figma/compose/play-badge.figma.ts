// url=<FIGMA_PLAY_BADGE>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/playtime/playbadge/WantedPlayBadge.kt
// component=WantedPlayBadge

// [2026-11-16] 근거: WantedPlayBadge.kt L50-54(size 기본 Medium, isAlternative, modifier 필수), WantedPlayBadgeDefaults.kt L30-34(Size).
// modifier는 기본값이 없는 필수 인자라 Modifier로 남긴다.
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { flag } from '../shared/a-util';

const I = figma.selectedInstance;
const b = composeBuilder();
const PB = `${P}.contents.playtime.playbadge`;
const size = I.getEnum('Size', { Small: 'Small', Medium: 'Medium', Large: 'Large' });
if (size !== 'Medium') b.arg(`size = WantedPlayBadgeDefaults.Size.${size}`, `${PB}.WantedPlayBadgeDefaults`);
if (flag('Alternative')) b.arg('isAlternative = true');
b.arg('modifier = Modifier', 'androidx.compose.ui.Modifier');

export default {
  id: 'WantedPlayBadge',
  imports: [`import ${PB}.WantedPlayBadge`, ...b.imports],
  example: figma.code`${b.render('WantedPlayBadge')}`,
  metadata: { nestable: true },
};
