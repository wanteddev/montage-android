// url=<FIGMA_FALLBACK_VIEW>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/feedback/fallback/WantedFallbackView.kt
// component=WantedFallbackView

// [2026-11-16] 근거: WantedFallbackView.kt L60-71(시그니처, onClickMain·onClickAlternative는 기본 {}이라 생략),
// L336-339(WantedFallbackButtonVariant Single·Horizontal·Vertical), L351-353(WantedFallbackPadding Normal·Compact). 구 Empty State.
// main이 null이면 버튼을 그리지 않으므로 Action Area=False면 main을 넣지 않는다. Platform은 Android API가 없어 반영하지 않는다.
import figma from 'figma';

import { P } from '../shared/compose';
import { readButtons } from '../shared/d-fallback';
import { composeCall, findFirst, flag, I, mergeImports, text } from '../shared/d-util';
import { missingNote } from '../shared/icon-name';

const F = `${P}.feedback.fallback`;
const args: string[] = [];
const imports: string[] = [];
if (I.getPropertyValue('Padding') === 'Compact') {
  args.push('padding = WantedFallbackPadding.Compact');
  imports.push(`import ${F}.WantedFallbackPadding`);
}
const buttons = flag('Action Area') ? readButtons(findFirst(I, ['Action Area'])) : undefined;
if (buttons && buttons.variant !== 'Single') {
  args.push(`buttonVariant = WantedFallbackButtonVariant.${buttons.variant}`);
  imports.push(`import ${F}.WantedFallbackButtonVariant`);
}
if (flag('Heading')) args.push(`heading = "${text('┗ Text', '타이틀이 들어가요.')}"`);
args.push(`description = "${text('Description', '설명')}"`);
if (buttons) {
  args.push(`main = "${buttons.main}"`);
  if (buttons.alternative !== undefined) args.push(`alternative = "${buttons.alternative}"`);
}

const code = composeCall('WantedFallbackView', args, buttons?.missing ? [missingNote('버튼 라벨')] : []);

export default {
  id: 'WantedFallbackView',
  imports: mergeImports([`import ${F}.WantedFallbackView`], imports),
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
