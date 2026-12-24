// url=<FIGMA_LIST_CELL_LEADING_THUMBNAIL>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/listcell/WantedListCell.kt
// component=WantedListCell

// [2026-11-25] 근거: WantedListCell.kt L125(leadingContent 슬롯). Android에는 썸네일 컴포넌트가 없어(card 템플릿과 같은 방식)
// 이미지 로더 자리로 둔다. Figma 25799:198765: Thumbnail 56dp 정사각(비율 1:1), Radius=True.
import figma from 'figma';

import { composePart } from '../shared/d-list-cell';

const code = '// 썸네일: 이미지 로더(GlideImage 등)로 채웁니다. 56dp 정사각(1:1), 모서리 둥글게, ContentScale.Crop';
export default composePart('WantedListCell.leadingContent', 'leading', code);
