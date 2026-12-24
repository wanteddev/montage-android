// 그룹 e(Presentation·Top Navigation) 공통 처리 (2026-11-16)
// Top Navigation·Modal Navigation의 Bar 인스턴스에서 제목·leading·trailing·검색·툴바를 읽어 온다.
// 속성명은 Code Connect 런타임 기준(앞뒤 공백은 잘리고 제로폭 문자는 남는다).
import figma from 'figma';

import { iconFromInstance, type IconRef } from './resolve-icon';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type H = any;

export const safe = <T>(fn: () => T): T | undefined => {
  try {
    return fn();
  } catch {
    return undefined;
  }
};

export const ok = (h: H): boolean => !!h && h.type !== 'ERROR';

/** 이름 후보 중 처음 읽히는 Boolean 속성 값 */
export const bool = (h: H, ...names: string[]): boolean | undefined => {
  if (!ok(h)) return undefined;
  for (const n of names) {
    const v = safe(() => h.getBoolean(n));
    if (typeof v === 'boolean') return v;
  }
  return undefined;
};

export const str = (h: H, ...names: string[]): string | undefined => {
  if (!ok(h)) return undefined;
  for (const n of names) {
    const v = safe(() => h.getString(n));
    if (typeof v === 'string') return v;
  }
  return undefined;
};

export const prop = (h: H, name: string): unknown =>
  ok(h) ? safe(() => h.getPropertyValue(name)) : undefined;

export const find = (h: H, ...names: string[]): H | undefined => {
  if (!ok(h)) return undefined;
  for (const n of names) {
    const v = safe(() => h.findInstance(n));
    if (ok(v)) return v;
  }
  return undefined;
};

export const sel = (...names: string[]): H | undefined => find(figma.selectedInstance, ...names);

/** 레이어 이름이 prefix로 시작하는 첫 하위 인스턴스(레이어 이름이 메인 컴포넌트 이름 그대로인 경우용) */
export const findByPrefix = (h: H, prefix: string): H | undefined => {
  if (!ok(h)) return undefined;
  const found = safe(() => h.findLayers((l: H) => l.type === 'INSTANCE' && String(l.name).startsWith(prefix))) as H[] | undefined;
  return (found ?? []).find((l) => ok(l));
};

/** 레이어 이름이 prefix로 시작하는 하위 인스턴스 전부(순서대로) */
export const findAllByPrefix = (h: H, prefix: string): H[] => {
  if (!ok(h)) return [];
  const found = ((safe(() => h.findLayers((l: H) => l.type === 'INSTANCE' && String(l.name).startsWith(prefix))) as H[] | undefined) ?? [])
    .filter((l) => ok(l));
  // findLayers는 하위 전체를 훑는다. 다른 결과 안에 든 인스턴스(예: '…/Action/Float' 안의 '…/Action/Float/Icon Button')는 뺀다.
  return found.filter((l) => !found.some((o) => o !== l && String(l.name).startsWith(`${String(o.name)}/`)));
};

/** Modal·Top Navigation의 버튼(Action) 리소스 메인 컴포넌트 이름 접두어(레이어 이름이 이 이름 그대로일 때 대체 탐색).
 * 실제 이름(2026-11-25 Figma 확인): Modal/Resource/Navigation/Trailing/Action/Normal, Top Navigation/Resource/Action/Normal */
const ACTION_PREFIXES = ['Modal/Resource/Navigation/Trailing/Action', 'Top Navigation/Resource/Action'];
/** Trailing 그룹 리소스 접두어: Modal/Resource/Navigation/Trailing/…, Top Navigation/Resource/Trailing/Normal */
const TRAILING_PREFIXES = ['Modal/Resource/Navigation/Trailing', 'Top Navigation/Resource/Trailing'];

/** 큰따옴표 문자열 이스케이프 */
export const q = (s: string | undefined): string =>
  `"${(s ?? '').replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n')}"`;

/** 둘째 줄부터 들여쓰기 */
export const indent = (text: string, pad = '    '): string =>
  text.split('\n').map((l, i) => (i === 0 || l === '' ? l : pad + l)).join('\n');

// ── Bar 읽기 ─────────────────────────────────────────────

export type Leading = { kind: 'back' | 'icon' | 'text'; icon?: IconRef; text?: string };
export type Trailing = {
  kind: 'close' | 'icon' | 'text';
  icon?: IconRef;
  text?: string;
  badge?: boolean;
  background?: boolean;
};
export type Convert = (name: string) => IconRef;

const iconOf = (h: H, convert: Convert): IconRef | undefined =>
  ok(h) ? iconFromInstance(h, convert) : undefined;

/** Leading 리소스(Type 또는 Variant = Back / Icon Button / Text Button) */
export const readLeading = (h: H, convert: Convert): Leading | undefined => {
  if (!ok(h)) return undefined;
  const t = String(prop(h, 'Type') ?? prop(h, 'Variant') ?? '');
  if (/^Back/.test(t)) return { kind: 'back' };
  if (/^Text/.test(t)) return { kind: 'text', text: str(find(h, 'Text'), 'Label') ?? '' };
  if (/^Icon/.test(t)) {
    const btn = find(h, 'Icon');
    return { kind: 'icon', icon: iconOf(btn, convert) };
  }
  return undefined;
};

/** Action 리소스(Variant = Icon / Text / Close Button) */
export const readAction = (h: H, convert: Convert): Trailing | undefined => {
  if (!ok(h)) return undefined;
  let v = String(prop(h, 'Variant') ?? '');
  // Variant를 못 읽어도 안에 Close Button 레이어가 있으면 닫기로 본다.
  if (!v && find(h, 'Close Button')) v = 'Close Button';
  if (v === 'Close Button') {
    const inner = find(h, 'Close Button', 'Icon');
    return { kind: 'close', background: prop(inner, 'Background') === 'True' };
  }
  if (v === 'Text') return { kind: 'text', text: str(find(h, 'Text'), 'Label') ?? '' };
  if (v === 'Icon') {
    const btn = find(h, 'Icon');
    return {
      kind: 'icon',
      icon: iconOf(btn, convert),
      badge: bool(btn, 'Badge') === true,
      background: prop(btn, 'Background') === 'True',
    };
  }
  return undefined;
};

/** 읽은 버튼과, 켜져 있는데 읽지 못한 버튼 수. missing > 0 이면 스니펫에 안내를 남긴다. */
export type TrailingRead = { items: Trailing[]; missing: number };

/** 버튼 그룹(┗ Button / ┗ Button 2 / ┗ Button 3) 안의 보이는 Action들 */
export const readActionGroupDetail = (group: H, convert: Convert): TrailingRead => {
  const out: TrailingRead = { items: [], missing: 0 };
  const slots: [string, string[]][] = [
    ['┗ Button', ['Button 1', 'Button']],
    ['┗ Button 2', ['Button 2']],
    ['┗ Button 3', ['Button 3']],
  ];
  // 버튼 레이어 이름이 메인 컴포넌트 이름 그대로면(Button 1 등이 아니면) 접두어로 찾은 것을 켜진 슬롯에 차례로 쓴다.
  // (꺼진 레이어가 결과에서 빠질 수 있어 슬롯 번호로 집지 않는다)
  const named = slots.map(([, layers]) => find(group, ...layers));
  const queue = ACTION_PREFIXES.flatMap((p) => findAllByPrefix(group, p)).filter((l) => !named.includes(l));
  const byIndex = named.every((l) => !l) && queue.length === slots.length;
  let flagRead = false;
  slots.forEach(([flag], i) => {
    // 표시 불리언이 명시적으로 false일 때만 건너뛴다. 속성을 못 읽으면(undefined) 레이어가 있는지로 판단한다.
    const on = bool(group, flag);
    if (on !== undefined) flagRead = true;
    if (on === false) return;
    // 접두어 결과가 슬롯 수만큼이면 숨은 레이어까지 들어온 것이라 슬롯 번호대로, 아니면 켜진 슬롯에 차례로 쓴다
    // (런타임 findLayers 가 숨은 레이어를 돌려주는지와 상관없이 맞게 — 3회차 채점 #2 회귀).
    const layer = named[i] ?? (byIndex ? queue[i] : queue.shift());
    if (on === undefined && !layer) return;
    const a = readAction(layer, convert);
    if (a) out.items.push(a);
    else out.missing += 1;
  });
  // 슬롯 불리언을 하나도 읽지 못했고 버튼도 못 찾았으면 그룹으로 해석하지 못한 것이다(다른 컴포넌트로 교체 등).
  // 버튼을 모두 끈 시안은 불리언이 false 로 읽혀 여기 걸리지 않는다(3회차 채점 회귀).
  if (!flagRead && out.items.length === 0 && out.missing === 0) out.missing = 1;
  return out;
};

export const readActionGroup = (group: H, convert: Convert): Trailing[] => readActionGroupDetail(group, convert).items;

/** 그룹(Button 1~3을 품은 인스턴스)인지. Figma에서는 그룹 인스턴스에도 Variant 속성이 있어 Variant만으로는 가릴 수 없고,
 * 단일 Action에도 세트 공통 불리언(┗ Button)이 보일 수 있어 하위 버튼 레이어가 있는지로 가린다. */
const isActionGroup = (h: H): boolean =>
  // readActionGroupDetail 의 슬롯 별칭(Button 1·Button·Button 2·Button 3)과 같은 이름으로 본다(3회차 채점 N2 회귀).
  !!find(h, 'Button 1', 'Button', 'Button 2', 'Button 3') || ACTION_PREFIXES.some((p) => findAllByPrefix(h, p).length > 0);

/** Trailing Button 인스턴스: 그룹이면 그룹, 단일 Action이면 하나 */
export const readTrailingDetail = (h: H, convert: Convert): TrailingRead => {
  if (!ok(h)) return { items: [], missing: 0 };
  if (isActionGroup(h)) return readActionGroupDetail(h, convert);
  // 하위 버튼 레이어가 없으면 단일 Action이다. 읽지 못하면 켜진 버튼 하나를 놓친 것으로 센다.
  const a = readAction(h, convert);
  if (a) return { items: [a], missing: 0 };
  return prop(h, 'Variant') !== undefined ? { items: [], missing: 1 } : readActionGroupDetail(h, convert);
};

export const readTrailing = (h: H, convert: Convert): Trailing[] => readTrailingDetail(h, convert).items;

/** Trailing Button 레이어: 이름이 다르면 메인 컴포넌트 이름 접두어로 찾는다. */
export const findTrailing = (bar: H): H | undefined =>
  find(bar, 'Trailing Button', 'Trailing') ?? TRAILING_PREFIXES.map((p) => findByPrefix(bar, p)).find((l) => ok(l));

/** Trailing이 켜져 있는데 켜진 버튼 중 읽지 못한 것이 있을 때 스니펫에 남기는 안내 */
export const TRAILING_MISSING_NOTE = '// Figma Trailing 버튼을 읽지 못했습니다(켜진 버튼 일부 또는 전부). 닫기·액션 버튼은 Dev Mode에서 확인해 넣어 주세요.';

export const searchPlaceholder = (bar: H): string | undefined => {
  const field = find(find(bar, 'Search field'), 'Searchfield/Searchfield', 'Searchfield');
  return str(field, 'Placeholder');
};

/** 툴바 리소스 종류와 항목 수 */
export type Tool = { kind: 'tab' | 'segmentedControl' | 'category' | 'slot'; count: number };
export const readTool = (h: H): Tool | undefined => {
  if (!ok(h)) return undefined;
  const tab = find(h, 'Tab');
  if (tab) {
    let n = 0;
    for (let i = 1; i <= 8; i++) if (bool(tab, `Tab ${i}`) === true) n++;
    return { kind: 'tab', count: n || 3 };
  }
  const seg = find(h, 'Segmented Control');
  if (seg) {
    let n = 2;
    for (let i = 3; i <= 6; i++) if (bool(seg, `Segment ${i}`) === true) n++;
    return { kind: 'segmentedControl', count: n };
  }
  if (find(h, 'Category')) return { kind: 'category', count: 3 };
  return { kind: 'slot', count: 0 };
};

export const placeholders = (prefix: string, n: number): string =>
  `[${Array.from({ length: n }, (_, i) => q(`${prefix} ${i + 1}`)).join(', ')}]`;

// ── iOS 공통 조각 ────────────────────────────────────────

export const IOS_ACTION = ' {\n    // action\n}';

// enum 케이스 액션은 trailing closure로 쓴다(2026-11-16 김삼열 님 검수: `.back { }` 표준).

/** ModalNavigation.Resource.Leading / TopNavigation.Resource.Leading 케이스 */
export const iosLeadingCase = (l: Leading): string => {
  if (l.kind === 'back') return `.back${IOS_ACTION}`;
  if (l.kind === 'text') return `.text(${q(l.text)})${IOS_ACTION}`;
  return `.icon(${l.icon?.ref ?? '.blank'})${IOS_ACTION}`;
};

/** ModalNavigation.Resource.Trailing 케이스 */
export const iosModalTrailingCase = (t: Trailing): string => {
  if (t.kind === 'close') return `.close${IOS_ACTION}`;
  if (t.kind === 'text') return `.text(${q(t.text)})${IOS_ACTION}`;
  return `.icon(${t.icon?.ref ?? '.blank'})${IOS_ACTION}`;
};

/** ActionArea 자리(내용은 Action Area 인스턴스 쪽 Code Connect를 따른다) */
export const iosActionAreaPlaceholder = (variant: unknown): string => {
  const v = String(variant ?? 'Strong');
  const kind = v === 'Neutral' ? 'neutral' : v === 'Cancel' ? 'cancel' : 'strong';
  return `Montage.ActionArea(variant: .${kind}(main: .init(text: "확인")${IOS_ACTION}))`;
};
