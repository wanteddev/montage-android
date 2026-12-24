// url=<FIGMA_PAGE_COUNTER>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/navigations/pagination/pagecounter/WantedPageCounter.kt
// component=WantedPageCounter

// [2026-11-16] WantedPageCounter.kt L54-60(totalPageCount·currentIndex(1부터 표시)·size·isAlternative).
// WantedPaginationCounterDefaults.kt L19(WantedPageCounterSize: Small·Normal). Figma Medium = Normal(기본).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { intFrom } from '../shared/b-items';

const I = figma.selectedInstance;
const b = composeBuilder();
const PC = `${P}.navigations.pagination.pagecounter`;

b.arg(`totalPageCount = ${intFrom(I.getString('Total Page'), 10)}`);
b.arg(`currentIndex = ${intFrom(I.getString('Current Page'), 1)}`);
if (I.getEnum('Size', { Small: true, Medium: false }) === true)
  b.arg('size = WantedPageCounterSize.Small', `${PC}.WantedPaginationCounterDefaults.WantedPageCounterSize`);
if (I.getEnum('Alternative', { True: true, False: false }) === true) b.arg('isAlternative = true');

export default {
  id: 'WantedPageCounter',
  imports: [`import ${PC}.WantedPageCounter`, ...b.imports],
  example: figma.code`${b.render('WantedPageCounter')}`,
  metadata: { nestable: true },
};
