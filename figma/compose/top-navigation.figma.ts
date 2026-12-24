// url=<FIGMA_TOP_NAVIGATION>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/navigations/topbar/WantedTopAppBar.kt
// component=WantedTopAppBar

// [2026-11-16] 근거: WantedTopAppBar.kt L71-83(슬롯형), L205-217(title: String), L287-299(WantedBackTopAppBar),
// L469-491(WantedSearchTopAppBar text 오버로드), WantedTopAppBarContract.kt L21-26(Variant),
// WantedTopAppBarIconButton.kt L50-60, WantedTopAppBarToolbarSlot.kt L48-51
// Figma 4.0.0 Normal은 제목이 가운데(Android variant도 동일) → titleAlignCenter = true.
// Leading이 Back이면 WantedBackTopAppBar, Search면 WantedSearchTopAppBar(뒤로가기 내장)를 쓴다.
// [2026-11-24] Bar 안 leading 레이어 이름이 'Leading Button'이 아니라 메인 컴포넌트 이름
// ('Top Navigation/Resource/Leading/Normal/Default')인 variant가 있어 접두어로도 찾는다(못 찾으면 Back이 빠짐).
// Tab·Segmented Control·Category 툴바는 toolbar 슬롯에 해당 컴포넌트를 직접 넣는다(WRP-3300으로 슬롯 추가됨). Floating은 toolbar를 무시한다.
import figma from 'figma';

import { P } from '../shared/compose';
import { androidIcon } from '../shared/icon-name';
import { call, renderAndroidAction, renderAndroidLeading, slot, TB } from '../shared/e-modal';
import {
  bool,
  find,
  findByPrefix,
  prop,
  q,
  readLeading,
  readTool,
  readTrailingDetail,
  findTrailing,
  TRAILING_MISSING_NOTE,
  searchPlaceholder,
  str,
} from '../shared/e-nav';

const I = figma.selectedInstance;
const notes: string[] = [];
const convert = (n: string) => {
  const r = androidIcon(n);
  if (r.note && !notes.includes(r.note)) notes.push(r.note);
  return r;
};
const imports = new Set<string>();
const variantName = String(prop(I, 'Variant') ?? 'Normal');
const bar = find(I, variantName === 'Floating' ? 'Nav Bar' : 'Bar', 'Bar', 'Nav Bar');

const titleOn =
  variantName === 'Normal' || variantName === 'Floating'
    ? bool(bar, 'Title')
    : variantName === 'Display'
      ? bool(bar, '┗ Title')
      : false;
const title = titleOn === true ? str(bar, '┗ Text') : undefined;
const leading =
  variantName !== 'Display' && bool(bar, '┗ Leading Button') === true
    ? readLeading(
        find(bar, 'Leading Button') ?? findByPrefix(bar, 'Top Navigation/Resource/Leading'),
        convert,
      )
    : undefined;
const trailingOn = bool(bar, '┗ Trailing Button') === true;
const trailingLayer = trailingOn ? findTrailing(bar) : undefined;
const trailingRead = trailingLayer ? readTrailingDetail(trailingLayer, convert) : { items: [], missing: trailingOn ? 1 : 0 };
const trailing = trailingRead.items;
// 켜진 버튼 중 하나라도 못 읽으면 안내한다(버튼을 모두 끈 시안에는 안내하지 않는다).
if (trailingRead.missing > 0) notes.push(TRAILING_MISSING_NOTE);

const args: string[] = [];
let fn = 'WantedTopAppBar';
if (variantName === 'Search') {
  fn = 'WantedSearchTopAppBar';
  args.push('text = ""');
  const ph = searchPlaceholder(bar);
  if (ph) args.push(`placeholder = ${q(ph)}`);
} else {
  if (leading?.kind === 'back') fn = 'WantedBackTopAppBar';
  if (variantName === 'Display' || variantName === 'Floating') {
    args.push(`variant = Variant.${variantName}`);
    imports.add(`import ${TB}.WantedTopAppBarContract.Variant`);
  }
  if (title !== undefined) args.push(`title = ${q(title)}`);
  if (title !== undefined && variantName === 'Normal') args.push('titleAlignCenter = true');
  if (leading && leading.kind !== 'back') args.push(slot('navigationIcon', [renderAndroidLeading(leading, imports)]));
}
if (bool(I, 'Background') === false) args.push('background = false');

// Toolbar
if (variantName !== 'Floating' && bool(I, 'Tool Bar') === true) {
  const tool = readTool(find(I, 'Tool Bar'));
  if (tool?.kind === 'slot') {
    imports.add(`import ${TB}.WantedTopAppBarToolbarSlot`);
    args.push(slot('toolbar', ['WantedTopAppBarToolbarSlot {\n    // 툴바 콘텐츠\n}']));
  } else {
    // toolbar 슬롯에 컴포넌트를 직접 넣는다(WantedTopAppBar.kt toolbar, WRP-3300). 항목 문구는 예시다.
    const n = tool?.count ?? 3;
    const list = (prefix: string) => `listOf(${Array.from({ length: n }, (_, i) => q(`${prefix}${i + 1}`)).join(', ')})`;
    let body: string;
    if (tool?.kind === 'segmentedControl') {
      imports.add(`import ${P}.input.segmentedcontrol.WantedSegmentedControl`);
      body = call('WantedSegmentedControl', [`items = ${list('항목 ')}`, 'selectedIndex = 0']);
    } else if (tool?.kind === 'category') {
      imports.add(`import ${P}.navigations.category.WantedCategory`);
      body = call('WantedCategory', [`itemList = ${list('텍스트')}`, `selectedList = listOf(${q('텍스트1')})`, 'onClick = { _, _ -> }']);
    } else {
      imports.add(`import ${P}.navigations.tab.WantedScrollableTabRow`);
      body = call('WantedScrollableTabRow', [`itemCount = ${n}`, 'selectedTabIndex = 0', `content = { index -> ${list('탭 ')}[index] }`]);
    }
    args.push(slot('toolbar', [body]));
  }
}

const items = trailing.map((t) => renderAndroidAction(t, imports));
if (variantName === 'Display' && bool(bar, '┗ Avatar') === true) items.push('// Avatar');
if (items.length) args.push(slot('actions', items));

imports.add(`import ${TB}.${fn}`);
const code = [...notes, call(fn, args)].join('\n');

export default {
  id: 'WantedTopAppBar',
  imports: [...imports].sort(),
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
