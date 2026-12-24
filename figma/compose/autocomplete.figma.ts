// url=<FIGMA_AUTOCOMPLETE>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/presentation/autocomplete/WantedAutoComplete.kt
// component=WantedAutoComplete

// [2026-11-16] 근거: WantedAutoComplete.kt L93-106(ExposedDropdownMenuBoxScope 확장, expanded·onDismissRequest·sectionCount·sectionItemCount·sectionItem 필수),
// docstring L42-70 사용 예. Title → sectionTitle, Direct Input(+Position) → topDirectInput/bottomDirectInput.
// iOS는 별도 컴포넌트가 없다(TextField autoCompletionDataSource로 내장).
import figma from 'figma';

import { kt, lambda, on, prop } from '../shared/c-input';

const I = figma.selectedInstance;
let cells = 0;
try {
  cells = I.findLayers((l) => l.type === 'INSTANCE' && l.name === 'Cell').length;
} catch {
  cells = 0;
}
const args = [
  'expanded = expanded',
  'onDismissRequest = { expanded = it }',
  'sectionCount = 1',
  `sectionItemCount = { ${cells || 3} }`,
  `sectionItem = { _, _ ->\n        // ListCell 등 항목(section·index 가 필요하면 이름을 붙여 씁니다)\n    }`,
];
if (on(I, 'Title')) {
  let title = '제목';
  try {
    const t = I.findInstance('Title').findText('제목');
    if (t && t.type !== 'ERROR' && t.textContent) title = t.textContent;
  } catch {
    // 기본 제목 사용
  }
  args.push(`sectionTitle = { "${kt(title)}" }`);
}
if (on(I, 'Direct Input')) {
  const slot = prop(I, 'Direct Input Position') === 'Top' ? 'topDirectInput' : 'bottomDirectInput';
  args.push(`${slot} = ${lambda('// 직접 입력 항목')}`);
}

const code = `// var expanded by remember { mutableStateOf(false) }\n// ExposedDropdownMenuBox { … } 안에서 호출합니다.\nWantedAutoComplete(\n    ${args.join(',\n    ')}\n)`;

export default {
  id: 'WantedAutoComplete',
  imports: ['import com.wanted.android.wanted.design.presentation.autocomplete.WantedAutoComplete'],
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
