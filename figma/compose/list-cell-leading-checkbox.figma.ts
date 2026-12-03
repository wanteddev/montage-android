// url=<FIGMA_LIST_CELL_LEADING_CHECKBOX>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/listcell/WantedListCell.kt
// component=WantedListCell

// [2026-11-16] 근거: WantedListCell.kt L125(leadingContent). 안쪽 Checkbox 컨트롤의 WantedCheckBox 템플릿을 쓴다. 컨트롤이라 상위에서 enabledInnerTouch를 켠다(L127).
import figma from 'figma';

import { composePart, innerCode } from '../shared/d-list-cell';

const code = innerCode(['Checkbox'], 'WantedCheckBox(\n    onCheckedChange = { }\n)');
export default composePart('WantedListCell.leadingContent', 'leading', code, true);
