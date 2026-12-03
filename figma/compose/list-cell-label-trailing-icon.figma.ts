// url=<FIGMA_LIST_CELL_LABEL_TRAILING_VERIFIED_CHECK>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/listcell/WantedListCell.kt
// component=WantedListCell

// [2026-11-16] 근거: WantedListCell.kt L123(labelTrailingContent 슬롯, 높이 22dp 고정). Icon + painterResource.
import figma from 'figma';

import { composePart } from '../shared/d-list-cell';
import { I, androidIconOf, composeIcon, safe } from '../shared/d-util';

const code = composeIcon(androidIconOf(safe(() => I.findInstance('Icon/Normal/Verified Check'))));
export default composePart('WantedListCell.labelTrailingContent', 'labelTrailing', code);
