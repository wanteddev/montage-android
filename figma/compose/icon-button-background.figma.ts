// url=<FIGMA_ICON_BUTTON_BACKGROUND>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/actions/button/iconbutton/WantedIconButtonBackground.kt
// component=WantedIconButtonBackground

// [2026-11-16] WantedIconButtonBackground.kt L73-87. size 기본 Default(32).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';

const I = figma.selectedInstance;
const b = composeBuilder();
const T = `${P}.actions.button.iconbutton`;

b.arg(`icon = ${b.icon('Icon')}`);
if (I.getBoolean('Disable') === true) b.arg('enabled = false');
if (I.getBoolean('Alternative') === true) b.arg('alternative = true');

export default {
  id: 'WantedIconButtonBackground',
  imports: [`import ${T}.WantedIconButtonBackground`, ...b.imports],
  example: figma.code`${b.render('WantedIconButtonBackground')}`,
  metadata: { nestable: true },
};
