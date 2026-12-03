// url=<FIGMA_SLIDER>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/slider/WantedSlider.kt
// component=WantedSlider

// [2026-11-16] 단일: WantedSlider.kt L65-73(value: Float, header, label). 범위: L121-130(value: 범위, header, labelMin·labelMax).
// valueRange 시작값은 0f여야 한다(L41). Figma Percent를 0f..100f 기준 값으로 옮긴다. onValueChange는 필수라 빈 람다.
// 헤더: 단일은 ┗ Label, 범위는 "┗ First ~ ┗ Last"(Figma 표시와 같은 모양).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { kotlinStr } from '../shared/b-items';

const I = figma.selectedInstance;
const b = composeBuilder();
const on = (prop: string): boolean => I.getEnum(prop, { True: true, False: false }) === true;

const range = on('Range');
const percent = I.getEnum('Percent', { '25%': 25, '50%': 50, '75%': 75, '100%': 100 }) ?? 50;
const heading = I.getBoolean('Heading') === true;
const label = I.getBoolean('Label') === true;

if (range) {
  const first = I.getString('┗ First');
  const last = I.getString('┗ Last');
  b.arg(`value = 0f..${percent}f`);
  b.arg('valueRange = 0f..100f');
  if (heading) b.arg(`header = ${kotlinStr(`${first} ~ ${last}`)}`);
  if (label) {
    b.arg(`labelMin = ${kotlinStr(first)}`);
    b.arg(`labelMax = ${kotlinStr(last)}`);
  }
} else {
  const text = I.getString('┗ Label');
  b.arg(`value = ${percent}f`);
  b.arg('valueRange = 0f..100f');
  if (heading) b.arg(`header = ${kotlinStr(text)}`);
  if (label) b.arg(`label = ${kotlinStr(text)}`);
}
if (on('Disable')) b.arg('enabled = false');
b.arg('onValueChange = { }');

export default {
  id: 'WantedSlider',
  imports: [`import ${P}.input.slider.WantedSlider`, ...b.imports],
  example: figma.code`${b.render('WantedSlider')}`,
  metadata: { nestable: true },
};
