// url=<FIGMA_LIST_CELL_TRAILING_VALUE>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/listcell/WantedListCell.kt
// component=WantedListCell

// [2026-11-16] 근거: WantedListCell.kt L126(trailingContent). 값 텍스트는 전용 API가 없어 라이브러리 프리뷰(L630-640)처럼 Text로 쓴다.
// [2026-11-24] 슬롯이 텍스트 스타일·색을 주지 않아 Figma 값(Body 2/Normal-Regular, Foreground/Neutral/Tertiary)을 직접 넣는다.
import figma from 'figma';

import { composePart } from '../shared/d-list-cell';
import { text } from '../shared/d-util';

const code = `Text(\n    text = "${text('Text', '값')}",\n    style = DesignSystemTheme.typography.body2Regular,\n    color = DesignSystemTheme.colors.foregroundNeutralTertiary\n)`;
export default composePart('WantedListCell.trailingContent', 'trailing', code);
