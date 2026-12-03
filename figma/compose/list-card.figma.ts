// url=<FIGMA_LIST_CARD>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/card/listcard/WantedListCard.kt
// component=WantedListCard

// [2026-11-16] 근거: WantedListCard.kt L76-90(시그니처, onClick 기본 {}이라 생략). Platform은 Android API가 없어 반영하지 않는다.
// 'Show \bLeading Content'는 Figma 속성명에 백스페이스 문자(U+0008)가 들어 있다.
// [2026-11-24] thumbnail은 넣지 않는다. null이면 기본 썸네일 박스(로딩 중엔 스켈레톤)를 그리고, 넘기면 로딩 중에도 그 람다를 그린다
// (WantedListCard.kt L163-171). 내용 없는 람다를 넘기면 썸네일이 사라져 카드 높이가 64dp → 44dp로 줄어든다.
import figma from 'figma';

import { P } from '../shared/compose';
import { wrapperContents } from '../shared/d-card';
import { composeCall, composeImportsOf, flag, lambda, mergeImports, text } from '../shared/d-util';

const args: string[] = [`title = "${text('Title', '제목')}"`];
if (flag('Caption')) args.push(`caption = "${text('┗ Text᠎', '캡션')}"`);
if (flag('Extra Caption')) args.push(`extraCaption = "${text('┗ Text', '추가 캡션')}"`);
if (flag('Skeleton')) args.push('isLoading = true');
const slot = (show: string, layer: string, param: string) => {
  if (!flag(show)) return;
  const items = wrapperContents(layer, 'android');
  args.push(`${param} = ${lambda(items.length ? items.join('\n') : '// 콘텐츠')}`);
};
slot('Show Top Content', 'Top Content', 'topContent');
slot('Show Bottom Content', 'Bottom Content', 'bottomContent');
slot('Show \u0008Leading Content', 'Leading Content', 'leadingContent');
slot('Show Trailing Content', 'Trailing Content', 'trailingContent');

const code = composeCall('WantedListCard', args);

export default {
  id: 'WantedListCard',
  imports: mergeImports([`import ${P}.contents.card.listcard.WantedListCard`], composeImportsOf(code)),
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
