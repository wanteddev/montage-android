// url=<FIGMA_TOOLTIP>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/presentation/tooltip/WantedTooltip.kt
// component=WantedTooltip

// [2026-11-16] 근거: WantedTooltip.kt L119-129, L850(rememberTooltipState), L871-874(WantedTooltipSize), L884-888(WantedTooltipAlign).
// modifier는 필수. Position Top → positionTop = true, Bottom → 기본. Left·Right 배치는 Android에 없다.
// Arrow Align(Leading·Center·Trailing) → align(Left·Center·Right, 기본 Left). Shortcut은 Android에 없다.
import figma from 'figma';

import { P } from '../shared/compose';
import { call, slot } from '../shared/e-modal';
import { q } from '../shared/e-nav';
import { readTooltip } from '../shared/e-tooltip';

const m = readTooltip();
const T = `${P}.presentation.tooltip`;
const imports = new Set<string>([`import ${T}.WantedTooltip`, 'import androidx.compose.ui.Modifier']);
const pre: string[] = ['// val tooltipState = rememberTooltipState()'];
if (m.position === 'Left' || m.position === 'Right')
  pre.push(`// Android Tooltip은 위·아래 배치만 지원합니다(Position=${m.position} → 아래로 표시).`);
if (m.shortcut) pre.push('// Android Tooltip은 단축키(Shortcut) 표시를 지원하지 않습니다.');
const args = ['modifier = Modifier', 'tooltipState = tooltipState', `text = ${q(m.label)}`];
if (m.size === 'Small') {
  args.push('size = WantedTooltipSize.Small');
  imports.add(`import ${T}.WantedTooltipSize`);
}
const vertical = m.position === 'Top' || m.position === 'Bottom';
const align = vertical ? ({ Center: 'Center', Trailing: 'Right' } as Record<string, string>)[m.align] : undefined;
if (align) {
  args.push(`align = WantedTooltipAlign.${align}`);
  imports.add(`import ${T}.WantedTooltipAlign`);
}
if (m.position === 'Top') args.push('positionTop = true');
args.push(slot('content', ['// 툴팁을 띄울 대상']));

const code = [...pre, call('WantedTooltip', args)].join('\n');

export default { id: 'WantedTooltip', imports: [...imports].sort(), example: figma.code`${code}`, metadata: { nestable: true } };
