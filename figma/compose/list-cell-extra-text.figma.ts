// url=<FIGMA_LIST_CELL_EXTRA_CONTENT_TEXT>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/listcell/WantedListCell.kt
// component=WantedListCell

// [2026-11-16] 근거: WantedListCell.kt L124(extraContent 자유 슬롯). 라이브러리 프리뷰(L612-620)처럼 Text로 쓴다. Figma 파트에 TEXT 속성이 없어 텍스트 레이어 내용을 읽는다.
import figma from 'figma';

import { composePart } from '../shared/d-list-cell';
import { I, esc, safe } from '../shared/d-util';

const layers = (safe(() => I.findLayers((n: { type: string }) => n.type === 'TEXT')) ?? []) as Array<{ textContent?: string }>;
const code = `Text(\n    text = "${esc(layers[0]?.textContent ?? '설명')}"\n)`;
export default composePart('WantedListCell.extraContent', 'extra', code);
