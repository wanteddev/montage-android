// url=<FIGMA_LIST_CELL_LEADING_RADIO>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/listcell/WantedListCell.kt
// component=WantedListCell

// [2026-11-16] 근거: WantedListCell.kt L125(leadingContent). 안쪽 Radio 컨트롤의 WantedCheckBox(style = Radio) 템플릿을 쓴다.
import figma from 'figma';

import { composePart, innerCode } from '../shared/d-list-cell';

const code = innerCode(['Radio'], 'WantedCheckBox(\n    style = CheckBoxStyle.Radio,\n    onCheckedChange = { }\n)');
export default composePart('WantedListCell.leadingContent', 'leading', code, true);
