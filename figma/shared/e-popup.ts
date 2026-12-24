// 그룹 e: Popup·Bottom Sheet·Full 공통 조각 (2026-11-16)
// 근거
// - iOS  Popup.swift L39-45(Resize), L422-441(View.popup), BottomSheet.swift L56-69(Resize), L522-546(View.bottomSheet)
// - Android popup/WantedPopup.kt L146-155(topBar/bottomBar 오버로드), WantedPopupContract.kt L18-35(Resize),
//   bottomsheet/WantedModalBottomSheet.kt L67-78, WantedModalContract.kt L21-87(ModalType),
//   actions/actionarea/WantedActionArea.kt L232-248(main/onClickMain 오버로드)
import { P } from './compose';
import { call, findModalNav, NAV_MISSING_NOTE, renderAndroidModalNav, renderIosModalNav, slot } from './e-modal';
import { bool, find, indent, iosActionAreaPlaceholder, ok, prop, q, str, type H } from './e-nav';
import { missingNote } from './icon-name';

export const IOS_CONTENT = '{\n    // 콘텐츠\n}';

/** 내용(Action Area의 버튼 문구 등)은 Action Area 인스턴스의 Code Connect를 따른다. */
export const iosActionArea = (owner: H): string => {
  const actions = find(find(owner, 'Action Area'), 'Actions');
  return iosActionAreaPlaceholder(prop(actions, 'Variant'));
};

/**
 * 컨테이너(Popup·Bottom Sheet·Full)의 bottomBar에 넣는 WantedActionArea.
 * - type은 필수다. 빼면 @Deprecated(level = ERROR) 오버로드로 해석돼 컴파일되지 않는다(WantedActionArea.kt L84, L230).
 * - 컨테이너가 bottomBar에 actionPadding을 이미 넣으므로 safeArea = false(WantedPopup.kt L98-103·L166과 같은 방식).
 * - 버튼 문구는 안쪽 Action Area > Actions > ┗ Main Action의 Label을 읽는다.
 */
export const androidActionArea = (owner: H, imports: Set<string>): string => {
  const A = `${P}.actions.actionarea`;
  imports.add(`import ${A}.WantedActionArea`);
  imports.add(`import ${A}.ActionAreaType`);
  const actions = find(find(owner, 'Action Area'), 'Actions');
  const v = String(prop(actions, 'Variant') ?? 'Strong');
  const type = v === 'Neutral' || v === 'Cancel' ? v : 'Strong';
  const label = str(find(actions, '┗ Main Action'), 'Label');
  const main = label || '확인';
  const note = !ok(actions) ? [missingNote('Action Area 버튼 구성(Actions)')] : !label ? [missingNote('메인 버튼 라벨')] : [];
  return [...note, call('WantedActionArea', [
    `type = ActionAreaType.${type}`,
    `main = ${q(main)}`,
    'onClickMain = { }',
    'safeArea = false',
  ])].join('\n');
};

/** iOS 수정자 호출: .name(\n    args\n) {\n    // 콘텐츠\n} */
export const iosModifierCall = (name: string, args: string[]): string =>
  `.${name}(\n    ${args.map((a) => indent(a)).join(',\n    ')}\n) ${IOS_CONTENT}`;

export const iosClosureArg = (label: string, body: string): string =>
  `${label}: {\n    ${indent(body)}\n}`;

// ── Popup (Modal/Resource/Modal 본체) ─────────────────────

export const renderIosPopup = (body: H): string => {
  const pre: string[] = [];
  const args = ['isPresented: $isPresented'];
  if (prop(body, 'Resize') === 'Fixed') args.push('resize: .fixed(<#높이#>)');
  const size = prop(body, 'Size');
  if (size && size !== 'Medium') pre.push(`// iOS Popup에는 크기 축이 없습니다(Size=${size} → 화면 폭 기준 Medium으로 표시).`);
  if (bool(body, 'Navigation') === true) {
    const nav = find(body, 'Navigation');
    if (ok(nav)) args.push(iosClosureArg('navigation', renderIosModalNav(nav)));
  }
  if (bool(body, 'Action') === true) args.push(iosClosureArg('actionArea', iosActionArea(body)));
  return [...pre, iosModifierCall('popup', args)].join('\n');
};

export const renderAndroidPopup = (body: H): { code: string; imports: string[] } => {
  const imports = new Set<string>([`import ${P}.presentation.modal.popup.WantedPopup`]);
  const pre: string[] = [];
  const args = ['onDismissRequest = { }'];
  if (prop(body, 'Resize') === 'Fixed') {
    args.push('resize = Resize.Fixed(height = 480.dp)');
    imports.add(`import ${P}.presentation.modal.popup.WantedPopupContract.Resize`);
    imports.add('import androidx.compose.ui.unit.dp');
    pre.push('// Resize=Fixed: 높이(480.dp)는 예시 값입니다.');
  }
  const size = prop(body, 'Size');
  if (size && size !== 'Medium') pre.push(`// 모바일 Popup은 Medium 한 가지입니다(Size=${size} 미지원).`);
  if (bool(body, 'Navigation') === true) {
    const nav = renderAndroidModalNav(findModalNav(body));
    if (nav.code) {
      pre.push(...nav.notes);
      nav.imports.forEach((i) => imports.add(i));
      args.push(slot('topBar', [nav.code]));
    } else {
      pre.push(NAV_MISSING_NOTE);
    }
  }
  if (bool(body, 'Action') === true) args.push(slot('bottomBar', [androidActionArea(body, imports)]));
  args.push(slot('content', ['// 콘텐츠']));
  return { code: [...pre, call('WantedPopup', args)].join('\n'), imports: [...imports].sort() };
};
