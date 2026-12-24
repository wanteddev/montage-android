// url=<FIGMA_LIST_CELL_LABEL_TRAILING_CONTENT_BADGE>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/listcell/WantedListCell.kt
// component=WantedListCell

// [2026-11-16] 근거: WantedListCell.kt L123(labelTrailingContent). 안쪽 Content Badge의 WantedContentBadge 템플릿을 쓴다.
import figma from 'figma';

import { composePart, innerCode } from '../shared/d-list-cell';

const code = innerCode(['Content Badge/Content Badge', 'Content Badge'], 'WantedContentBadge(\n    text = "텍스트"\n)');
export default composePart('WantedListCell.labelTrailingContent', 'labelTrailing', code);
