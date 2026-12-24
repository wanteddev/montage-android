// url=<FIGMA_CARD>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/card/WantedCard.kt
// component=WantedCard

// [2026-11-16] 근거: WantedCard.kt L63-78(시그니처). Platform(Desktop/Mobile)은 Android API가 없어 반영하지 않는다.
// Android에는 썸네일 컴포넌트가 없어 thumbnail 람다 안은 이미지 로더 자리로 둔다. 오버레이 토글 아이콘은 overlayToggleIcon 람다.
// [2026-11-24] Skeleton이면 WantedCardSkeleton이 thumbnail·overlay·title·caption을 쓰지 않아(WantedCard.kt L79-90) isLoading만 넣는다.
// 썸네일 오버레이 위 토글 아이콘은 LocalContentColor가 없어 tint = staticWhite를 넣는다.
import figma from 'figma';

import { P } from '../shared/compose';
import { wrapperContents } from '../shared/d-card';
import {
  androidIconOf,
  composeCall,
  composeIcon,
  composeImportsOf,
  findFirst,
  flag,
  I,
  lambda,
  mergeImports,
  safe,
  text,
} from '../shared/d-util';

const skeleton = flag('Skeleton');
const args: string[] = [
  `thumbnail = ${lambda('// 이미지 로더(GlideImage 등)로 채웁니다. 가로 꽉 채움, 비율 4:3, ContentScale.Crop')}`,
];
const overlay = flag('Thumbnail Overlay');
if (overlay && flag('┗ Overlay Caption')) args.push(`overlayCaption = "${text('ㅤ┗ Text', '오버레이 캡션')}"`);
args.push(`title = "${text('Title', '제목')}"`);
if (flag('Caption')) args.push(`caption = "${text('┗ Text', '캡션')}"`);
if (flag('Sub Caption')) args.push(`subCaption = "${text('┗ Text᠎᠎᠎', '보조 캡션')}"`);
if (flag('Extra Caption')) args.push(`extraCaption = "${text('┗ Text᠎᠎', '추가 캡션')}"`);
if (flag('Skeleton')) args.push('isLoading = true');
if (overlay && flag('Toggle Icon')) {
  const toggle = findFirst(I, ['Toggle Icon']);
  const icon = findFirst(toggle, ['Icon/Normal/Bookmark', 'Icon']) ?? safe(() => toggle.getInstanceSwap('Icon'));
  args.push(`overlayToggleIcon = ${lambda(composeIcon(androidIconOf(icon), { tint: 'staticWhite' }))}`);
}
const slot = (show: string, layer: string, param: string) => {
  if (!flag(show)) return;
  const items = wrapperContents(layer, 'android');
  args.push(`${param} = ${lambda(items.length ? items.join('\n') : '// 콘텐츠')}`);
};
slot('Show Top Content', 'Top Content', 'topContent');
slot('Show Bottom Content', 'Bottom Content', 'bottomContent');

const code = skeleton ? composeCall('WantedCard', ['isLoading = true']) : composeCall('WantedCard', args);

export default {
  id: 'WantedCard',
  imports: mergeImports([`import ${P}.contents.card.WantedCard`], composeImportsOf(code)),
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
