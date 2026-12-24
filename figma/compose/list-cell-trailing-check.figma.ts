// url=<FIGMA_LIST_CELL_TRAILING_CHECK>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/listcell/WantedListCell.kt
// component=WantedListCell

// [2026-11-16] 근거: WantedListCell.kt L60·L353-365(selected: trailingContent가 비어 있을 때만 Check). 콘텐츠로 넣지 않는다.
import figma from 'figma';

import { checkPart } from '../shared/d-list-cell';

export default checkPart('WantedListCell.selected', 'android');
