// url=<FIGMA_PROGRESS_TRACKER_HORIZONTAL>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/navigations/progresstracker/WantedProgressTrackerHorizontal.kt
// component=WantedProgressTrackerHorizontal

// [2026-11-16] WantedProgressTrackerHorizontal.kt L48-53(stepCount·currentStep(1부터)·label: ((Int) -> String)?, index 0부터).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { kotlinList } from '../shared/b-items';

const I = figma.selectedInstance;
const b = composeBuilder();
const total = I.getEnum('Total Count', { '3': 3, '4': 4, '5': 5 }) ?? 3;
const step = I.getEnum('Current Step', { '1': 1, '2': 2, '3': 3, '4': 4, '5': 5 }) ?? 1;

b.arg(`stepCount = ${total}`);
b.arg(`currentStep = ${step}`);
if (I.getBoolean('Label') === true) {
  const labels = Array.from({ length: total }, (_, n) => I.getString(`Label ${n + 1}`));
  b.arg(`label = { index -> ${kotlinList(labels)}[index] }`);
}

export default {
  id: 'WantedProgressTrackerHorizontal',
  imports: [`import ${P}.navigations.progresstracker.WantedProgressTrackerHorizontal`, ...b.imports],
  example: figma.code`${b.render('WantedProgressTrackerHorizontal')}`,
  metadata: { nestable: true },
};
