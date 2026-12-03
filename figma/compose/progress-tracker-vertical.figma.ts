// url=<FIGMA_PROGRESS_TRACKER_VERTICAL>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/navigations/progresstracker/WantedProgressTrackerVertical.kt
// component=WantedProgressTrackerVertical

// [2026-11-16] WantedProgressTrackerVertical.kt L58-65(stepCount·currentStep(1부터)·label·labelContent·content(필수)).
// Figma 슬롯(Label Content·Content) 내용은 읽지 않고 주석 자리표시로 둔다. Show Content가 꺼져 있으면 content는 빈 람다.
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { kotlinList } from '../shared/b-items';

const I = figma.selectedInstance;
const b = composeBuilder();
const total = I.getEnum('Total Count', { '3': 3, '4': 4, '5': 5 }) ?? 3;
const step = I.getEnum('Current Step', { '1': 1, '2': 2, '3': 3, '4': 4, '5': 5 }) ?? 1;
const showLabel = I.getBoolean('Label') === true;

b.arg(`stepCount = ${total}`);
b.arg(`currentStep = ${step}`);
if (showLabel) {
  const labels = Array.from({ length: total }, (_, n) => I.getString(`Label ${n + 1}`));
  b.arg(`label = { index -> ${kotlinList(labels)}[index] }`);
  if (I.getBoolean('┗ Show Label Content') === true)
    b.arg('labelContent = {\n        // 라벨 오른쪽 콘텐츠(단계 인덱스는 it)\n    }');
}
b.arg(
  I.getBoolean('Show Content') === true
    ? 'content = {\n        // 단계별 콘텐츠(단계 인덱스는 it)\n    }'
    : 'content = { }',
);

export default {
  id: 'WantedProgressTrackerVertical',
  imports: [`import ${P}.navigations.progresstracker.WantedProgressTrackerVertical`, ...b.imports],
  example: figma.code`${b.render('WantedProgressTrackerVertical')}`,
  metadata: { nestable: true },
};
