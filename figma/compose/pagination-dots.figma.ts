// url=<FIGMA_PAGINATION_DOTS>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/navigations/pagination/paginationdots/WantedDotIndicator.kt
// component=WantedDotIndicator

// [2026-11-16] WantedDotIndicator.kt L73-80(totalPageCount·visibleDotCount·currentIndex(0부터)·size·type).
// WantedPaginationDotDefaults.kt L16/L28(Size Small·Medium, Type Normal·White). totalPageCount는 Figma에서 켠 점 개수,
// visibleDotCount는 Figma 최대 표시 개수와 같은 5로 둔다(필수 인자).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { readDots } from '../shared/b-dots';

const I = figma.selectedInstance;
const b = composeBuilder();
const D = `${P}.navigations.pagination.paginationdots`;
const { total, index } = readDots();

b.arg(`totalPageCount = ${total}`);
b.arg('visibleDotCount = 5');
b.arg(`currentIndex = ${index}`);
if (I.getEnum('Size', { Small: true, Medium: false }) === true)
  b.arg('size = WantedDotIndicatorSize.Small', `${D}.WantedPaginationDotDefaults.WantedDotIndicatorSize`);
if (I.getEnum('Variant', { Normal: false, White: true }) === true)
  b.arg('type = WantedDotIndicatorType.White', `${D}.WantedPaginationDotDefaults.WantedDotIndicatorType`);

export default {
  id: 'WantedDotIndicator',
  imports: [`import ${D}.WantedDotIndicator`, ...b.imports],
  example: figma.code`${b.render('WantedDotIndicator')}`,
  metadata: { nestable: true },
};
