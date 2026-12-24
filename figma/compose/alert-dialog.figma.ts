// url=<FIGMA_DIALOG>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/feedback/alert/WantedAlert.kt
// component=WantedAlert

// [2026-11-16] 근거: WantedAlert.kt L66-77(message·confirm·onClickConfirm 필수, title·isNegative·cancel·onClickCancel 선택).
// Figma Dialog/Dialog의 'Alert'(Dialog/Resource/Dialog): Heading + ┗ Text(제목), Body(본문),
// 'Action'(Dialog/Resource/Action) Variant Normal → confirm, Negative → confirm + isNegative, Assistive → cancel.
// Platform=iOS는 OS 기본 알림(Presentation/Alert/Alert)이라 Montage 대응이 없다.
// [2026-11-24] onClickCancel이 null이면 보조 버튼이 반응하지 않고 다이얼로그도 스스로 닫히지 않아(WantedAlert.kt L92-99) cancel과 함께 넣는다.
import figma from 'figma';

import { P } from '../shared/compose';
import { call } from '../shared/e-modal';
import { bool, find, ok, prop, q, safe, str, type H } from '../shared/e-nav';
import { EMPTY, missingNote } from '../shared/icon-name';

const I = figma.selectedInstance;
const platform = prop(I, 'Platform');
let code: string;
let imports: string[] = [];
if (platform === 'iOS') {
  code = '// Platform=iOS는 OS 기본 알림입니다. Android는 Platform=Android의 WantedAlert를 쓰세요.';
} else {
  const alert = find(I, 'Alert') ?? I;
  const args: string[] = [];
  if (bool(alert, 'Heading') === true) args.push(`title = ${q(str(alert, '┗ Text'))}`);
  args.push(`message = ${q(str(alert, 'Body'))}`);
  const actions = (safe(() => alert.findLayers((l: H) => l.type === 'INSTANCE' && l.name === 'Action')) ?? []) as H[];
  let confirm = '';
  let cancel: string | undefined;
  let negative = false;
  for (const a of actions) {
    if (!ok(a)) continue;
    const label = str(find(a, 'Button'), 'Label') ?? '';
    const v = prop(a, 'Variant');
    if (v === 'Assistive') cancel = label;
    else {
      confirm = label;
      negative = v === 'Negative';
    }
  }
  const missing = confirm === '' ? [missingNote('확인 버튼 라벨', EMPTY)] : [];
  args.push(`confirm = ${q(confirm)}`, 'onClickConfirm = { }');
  if (negative) args.push('isNegative = true');
  if (cancel !== undefined) args.push(`cancel = ${q(cancel)}`, 'onClickCancel = { }');
  code = [...(platform === 'Web' ? ['// Platform=Web 시안입니다. Android 기준으로 표시합니다.'] : []), ...missing, call('WantedAlert', args)].join('\n');
  imports = [`import ${P}.feedback.alert.WantedAlert`];
}

export default { id: 'WantedAlert', imports, example: figma.code`${code}`, metadata: { nestable: true } };
