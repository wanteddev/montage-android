// url=<FIGMA_LIST_CELL_LEADING_AVATAR>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/listcell/WantedListCell.kt
// component=WantedListCell

// [2026-11-16] 근거: WantedListCell.kt L125(leadingContent). 안쪽 Avatar의 WantedAvatar 템플릿을 쓴다.
import figma from 'figma';

import { composePart, innerCode } from '../shared/d-list-cell';

const code = innerCode(['Avatar'], '// val imageUrl: Any = \"https://…\" // 이미지 URL·Uri·drawable 등(WantedAvatar model: Any?)\nWantedAvatar(\n    type = WantedAvatarType.Person,\n    model = imageUrl\n)');
export default composePart('WantedListCell.leadingContent', 'leading', code);
