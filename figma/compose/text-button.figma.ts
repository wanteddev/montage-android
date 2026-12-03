// url=<FIGMA_TEXT_BUTTON>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/actions/button/textbutton/WantedTextButton.kt
// component=WantedTextButton

// [2026-11-16] WantedTextButton.kt L134-150. enum은 대문자(PRIMARY·SMALL).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';

const I = figma.selectedInstance;
const b = composeBuilder();
const T = `${P}.actions.button.textbutton`;
const color = I.getEnum('Color', { Primary: 'PRIMARY', Assistive: 'ASSISTIVE' });
const size = I.getEnum('Size', { Small: 'SMALL', Medium: 'MEDIUM' });

b.arg(`text = "${I.getString('Label')}"`);
if (color !== 'PRIMARY') b.arg(`color = WantedTextButtonColor.${color}`, `${T}.WantedTextButtonColor`);
if (size !== 'MEDIUM') b.arg(`size = WantedTextButtonSize.${size}`, `${T}.WantedTextButtonSize`);
if (I.getBoolean('Disable') === true) b.arg('enabled = false');
if (I.getBoolean('Loading') === true) b.arg('isLoading = true');
if (I.getBoolean('Leading Icon') === true) b.arg(`leadingDrawable = ${b.icon('Leading Icon')}`);
if (I.getBoolean('Trailing Icon') === true) b.arg(`trailingDrawable = ${b.icon('Trailing Icon')}`);

export default {
  id: 'WantedTextButton',
  imports: [`import ${T}.WantedTextButton`, ...b.imports],
  example: figma.code`${b.render('WantedTextButton')}`,
  metadata: { nestable: true },
};
