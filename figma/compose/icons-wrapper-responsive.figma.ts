// url=<FIGMA_ICONS_WRAPPER_RESPONSIVE>
// source=https://github.com/wanteddev/android/tree/master/core/wanted-library-design-system/src/main/res/drawable
// component=R.drawable

// [2026-11-16] Icons 래퍼: 안에 교체된 아이콘을 Android drawable로 보여 주고, 상위 템플릿에 넘긴다.
import figma from 'figma';

import { androidIcon, BLANK_ICON } from '../shared/icon-name';
import { iconFromInstance } from '../shared/resolve-icon';

const found = iconFromInstance(
  figma.selectedInstance.getInstanceSwap('Icon'),
  androidIcon,
);
const icon = (found ?? BLANK_ICON).ref;
const note = (found ?? BLANK_ICON).note;
const code = note ? `${note}\n${icon}` : icon;

export default {
  id: 'IconsWrapperResponsive',
  imports: [],
  example: figma.code`${code}`,
  metadata: { nestable: true, props: { icon, note } },
};
