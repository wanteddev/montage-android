// url=<FIGMA_PROGRESS_INDICATOR>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/navigations/progressindicator/WantedLinearProgressIndicator.kt
// component=WantedLinearProgressIndicator

// [2026-11-16] WantedLinearProgressIndicator.kt L38-41(currentProgress: Float, 0.0~1.0).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';

const I = figma.selectedInstance;
const b = composeBuilder();
const value = I.getEnum('Percent', { '0%': '0f', '50%': '0.5f', '100%': '1f' });
b.arg(`currentProgress = ${value}`);

export default {
  id: 'WantedLinearProgressIndicator',
  imports: [`import ${P}.navigations.progressindicator.WantedLinearProgressIndicator`, ...b.imports],
  example: figma.code`${b.render('WantedLinearProgressIndicator')}`,
  metadata: { nestable: true },
};
