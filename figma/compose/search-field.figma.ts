// url=<FIGMA_SEARCH_FIELD>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/search/WantedSearchField.kt
// component=WantedSearchField

// [2026-11-16] 근거: WantedSearchField.kt L88-104(String 오버로드), WantedSearchFieldDefaults.kt(Variant enum, Size sealed).
// Active=True면 입력값(Figma 'Text' 속성, 이름 끝에 U+180E 포함)을 text로 쓴다.
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { kt, on, prop, str } from '../shared/c-input';

const I = figma.selectedInstance;
const b = composeBuilder();
const D = `${P}.input.search.WantedSearchFieldDefaults`;
b.arg(`text = "${on(I, 'Active') ? kt(str(I, 'Text\u180E')) : ''}"`);
b.arg(`placeholder = "${kt(str(I, 'Placeholder'))}"`);
if (on(I, 'Disable')) b.arg('enabled = false');
if (prop(I, 'Variant') === 'Outlined') b.arg('variant = WantedSearchFieldDefaults.Variant.Outlined', D);
if (prop(I, 'Size') === 'Medium') b.arg('size = WantedSearchFieldDefaults.Size.Medium', D);

export default {
  id: 'WantedSearchField',
  imports: [`import ${P}.input.search.WantedSearchField`, ...b.imports],
  example: figma.code`${b.render('WantedSearchField')}`,
  metadata: { nestable: true },
};
