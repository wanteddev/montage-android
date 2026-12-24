// url=<FIGMA_TOAST>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/feedback/toast/WantedGlobalToastManager.kt
// component=WantedGlobalToastManager.showToast

// [2026-11-16] 근거: WantedGlobalToastManager.kt L169-175(showToast(text, duration, padding, variant, icon)), WantedToastVariant.kt(Normal·Positive·Cautionary·Negative).
// icon 슬롯은 Normal에서만 표시되고 그 외 variant는 고유 아이콘이 항상 표시된다(WantedToast.kt L94-115).
// 아이콘이 필요한 Normal을 한 가지 API로 덮으려고 SnackbarHostState.showToast(아이콘 인자 없음) 대신 이 함수를 쓴다.
// [2026-11-24] 토스트는 텍스트 색만 주고 LocalContentColor는 주지 않아(WantedToast.kt L165-171) tint를 빼면 검정 아이콘이 된다.
// Figma 아이콘은 semantic-static-white라 tint = staticWhite를 넣는다(프리뷰 L282-288과 같음).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { flag, textOf } from '../shared/a-util';

const I = figma.selectedInstance;
const b = composeBuilder();
const T = `${P}.feedback.toast`;
const variant = I.getEnum('Variant', { Normal: 'Normal', Positive: 'Positive', Cautionary: 'Cautionary', Negative: 'Negative' });
const leading = flag('Leading Icon');

b.arg(`text = "${textOf('Text')}"`);
if (variant !== 'Normal') b.arg(`variant = WantedToastVariant.${variant}`, `${T}.WantedToastVariant`);
if (variant === 'Normal' && leading)
  b.arg(
    `icon = {\n        Icon(\n            painter = painterResource(${b.icon('Icon')}),\n            contentDescription = null,\n            tint = DesignSystemTheme.colors.staticWhite\n        )\n    }`,
    'androidx.compose.material3.Icon',
    'androidx.compose.ui.res.painterResource',
    `${P}.theme.DesignSystemTheme`,
  );

const lines = ['// 이벤트 콜백 안에서 호출합니다.'];
if (variant !== 'Normal' && !leading) lines.push('// 이 상태는 아이콘을 숨길 수 없어 아이콘이 함께 표시됩니다.');
const code = [...lines, b.render('WantedGlobalToastManager.showToast')].join('\n');

export default {
  id: 'WantedGlobalToastManager.showToast',
  imports: [`import ${T}.WantedGlobalToastManager`, ...b.imports],
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
