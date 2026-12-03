// url=<FIGMA_LIST_CELL_TRAILING_ICON>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/listcell/WantedListCell.kt
// component=WantedListCell

// [2026-11-16] 근거: WantedListCell.kt L126(trailingContent 슬롯). Icon + painterResource.
// [2026-11-24] 슬롯은 Row로만 감싸고 색·크기를 주지 않아(WantedListCell.kt L474-527) Figma 값(아이콘 22dp, Foreground/Neutral/Tertiary)을 직접 넣는다.
import figma from 'figma';

import { composePart } from '../shared/d-list-cell';
import { I, androidIconOf, composeIcon, safe } from '../shared/d-util';

const code = composeIcon(androidIconOf(safe(() => I.findInstance('Icons'))), {
  size: 22,
  tint: 'foregroundNeutralTertiary',
});
export default composePart('WantedListCell.trailingContent', 'trailing', code);
