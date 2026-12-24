// url=<FIGMA_FRAMED_STYLE>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/framedstyle/WantedFramedStyle.kt
// component=framedStyle

// [2026-11-24] 근거: WantedFramedStyle.kt L67-73(Modifier.framedStyle(selected, status, shape, enabled, shadow)), L214(WantedFramedStyleStatus Normal·Negative).
// WRP-4504로 선택이 status에서 selected 인자로 분리됐다(Selected 상태값 없음 — 옛 표기는 컴파일되지 않는다).
// 기본 shape가 Figma와 같은 14dp라 생략한다. shadow 기본값은 null(그림자 없음)이라 Figma Shadow를 켰을 때만 넘기고,
// XSmall 기본 borderRadius(12dp)가 shape와 어긋나지 않게 14.dp를 같이 준다.
import figma from 'figma';

import { on, P, prop } from '../shared/c-input';

const I = figma.selectedInstance;
const FS = `${P}.input.framedstyle`;
const imports = [
  'import androidx.compose.foundation.layout.Box',
  'import androidx.compose.ui.Modifier',
  `import ${FS}.framedStyle`,
];
const params: string[] = [];
if (on(I, 'Selected')) params.push('selected = true');
if (prop(I, 'Status') === 'Negative') {
  params.push('status = WantedFramedStyleStatus.Negative');
  imports.push(`import ${FS}.WantedFramedStyleStatus`);
}
if (on(I, 'Disabled')) params.push('enabled = false');
if (on(I, 'Shadow')) {
  params.push('shadow = WantedShadowStyle.XSmall(borderRadius = 14.dp)');
  imports.push(`import ${P}.base.WantedDropShadowDefaults.WantedShadowStyle`, 'import androidx.compose.ui.unit.dp');
}

const modifier = params.length ? `Modifier.framedStyle(\n        ${params.join(',\n        ')}\n    )` : 'Modifier.framedStyle()';
const code = `Box(\n    modifier = ${modifier}\n) {\n    // 콘텐츠\n}`;

export default { id: 'framedStyle', imports, example: figma.code`${code}`, metadata: { nestable: true } };
