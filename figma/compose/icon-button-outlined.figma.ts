// url=<FIGMA_ICON_BUTTON_OUTLINED>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/actions/button/iconbutton/WantedIconButtonOutlined.kt
// component=WantedIconButtonOutlined

// [2026-11-16] size는 필수 인자(기본값 없음)라 항상 표기한다. WantedIconButtonSize.Medium / Small / Custom(boxSize).
// [2026-11-24] Figma Size=Custom은 WantedIconButtonSize.Custom(28.dp)(Figma Custom 심볼 크기). 매핑이 없으면 존재하지 않는 멤버가 나와 컴파일되지 않는다.
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';

const I = figma.selectedInstance;
const b = composeBuilder();
const T = `${P}.actions.button.iconbutton`;
const size = I.getEnum('Size', { Medium: 'Medium', Small: 'Small', Custom: 'Custom(28.dp)' });

b.arg(`icon = ${b.icon('Icon')}`);
b.arg(`size = WantedIconButtonSize.${size}`, `${T}.WantedIconButtonSize`, ...(size === 'Custom(28.dp)' ? ['androidx.compose.ui.unit.dp'] : []));
if (I.getBoolean('Disable') === true) b.arg('enabled = false');

export default {
  id: 'WantedIconButtonOutlined',
  imports: [`import ${T}.WantedIconButtonOutlined`, ...b.imports],
  example: figma.code`${b.render('WantedIconButtonOutlined')}`,
  metadata: { nestable: true },
};
