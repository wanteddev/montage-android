// url=<FIGMA_LIST_CELL_TRAILING_ICON_BUTTON>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/listcell/WantedListCell.kt
// component=WantedListCell

// [2026-11-16] 근거: WantedListCell.kt L126(trailingContent). 안쪽 Icon Button의 WantedIconButtonNormal 템플릿을 쓴다.
import figma from 'figma';

import { composePart, innerCode } from '../shared/d-list-cell';

const code = innerCode(['Icon Button'], 'WantedIconButtonNormal(\n    icon = R.drawable.icon_normal_blank\n)');
export default composePart('WantedListCell.trailingContent', 'trailing', code, true);
