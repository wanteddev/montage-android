// url=<FIGMA_SNACKBAR>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/feedback/snackbar/WantedSnackBar.kt
// component=WantedSnackBar

// [2026-11-16] 근거: WantedSnackBar.kt L55-58(호스트), WantedSnackbarVisuals.kt L22-30(message·actionLabel·description·icon).
// 띄우기는 Material SnackbarHostState.showSnackbar(visuals) (WantedSnackBar.kt L234-236와 같은 방식).
// Heading=false → message = ""(빈 문자열이면 생략, Visuals L12). Close Button은 Android 미지원(Visuals L15).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { flag, textOf } from '../shared/a-util';
import { missingNote } from '../shared/icon-name';

const I = figma.selectedInstance;
const b = composeBuilder();
const S = `${P}.feedback.snackbar`;
const safe = <T>(fn: () => T): T | undefined => { try { return fn(); } catch { return undefined; } };
const btn = safe(() => I.findInstance('Button'));
const actionRead = btn && btn.type !== 'ERROR' ? safe(() => btn.getString('Label')) : undefined;
if (actionRead === undefined) b.notes.push(missingNote('액션 버튼 라벨'));
const action = String(actionRead ?? '확인').replace(/"/g, '\\"');

const args: string[] = [];
args.push(`message = "${flag('Heading') ? textOf('┗ Text') : ''}"`);
args.push(`actionLabel = "${action}"`);
if (flag('Description')) args.push(`description = "${textOf('┗ Text​')}"`);
const imports = new Set<string>([`import ${S}.WantedSnackBar`, `import ${S}.WantedSnackbarVisuals`, 'import kotlinx.coroutines.launch']);
if (flag('Leading Icon')) {
  // 스낵바도 LocalContentColor를 주지 않아 tint가 없으면 검정 아이콘이 된다. 텍스트와 같은 staticWhite를 넣는다.
  args.push(`icon = {\n                Icon(\n                    painter = painterResource(${b.icon('Icon')}),\n                    contentDescription = null,\n                    tint = DesignSystemTheme.colors.staticWhite\n                )\n            }`);
  imports.add('import androidx.compose.material3.Icon');
  imports.add('import androidx.compose.ui.res.painterResource');
  imports.add(`import ${P}.theme.DesignSystemTheme`);
}

const lines = [
  '// val snackbarHostState = remember { SnackbarHostState() }',
  '// val scope = rememberCoroutineScope()',
  'WantedSnackBar(snackbarHostState = snackbarHostState)',
  '',
];
if (flag('Close Button')) lines.push('// Android WantedSnackBar는 닫기 버튼을 지원하지 않습니다.');
lines.push(...b.notes);
lines.push('// 이벤트 콜백 안에서 호출합니다.');
lines.push(`scope.launch {\n    snackbarHostState.showSnackbar(\n        WantedSnackbarVisuals(\n            ${args.join(',\n            ')}\n        )\n    )\n}`);
const code = lines.join('\n');

export default {
  id: 'WantedSnackBar',
  imports: [...imports],
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
