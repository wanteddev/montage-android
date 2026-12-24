// url=<FIGMA_LIST_CELL_LEADING_LARGE_ICON>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/listcell/WantedListCell.kt
// component=WantedListCell

// [2026-11-25] 근거: WantedListCell.kt L125(leadingContent 슬롯). Android에 Large Icon 전용 컴포넌트가 없어 Figma 값을 그대로 옮긴다.
// Figma 25083:77792: 36dp 박스, 모서리 12dp, Surface/Neutral/Secondary 배경, 안쪽 아이콘 20dp(Foreground/Neutral/Secondary).
import figma from 'figma';

import { composePart } from '../shared/d-list-cell';
import { I, androidIconOf, composeIcon, safe } from '../shared/d-util';

const icon = composeIcon(androidIconOf(safe(() => I.findInstance('Icon'))), {
  size: 20,
  tint: 'foregroundNeutralSecondary',
});
const code = [
  'Box(',
  '    modifier = Modifier',
  '        .size(36.dp)',
  '        .background(DesignSystemTheme.colors.surfaceNeutralSecondary, RoundedCornerShape(12.dp)),',
  '    contentAlignment = Alignment.Center',
  ') {',
  ...icon.split('\n').map((l) => `    ${l}`),
  '}',
].join('\n');
export default composePart('WantedListCell.leadingContent', 'leading', code);
