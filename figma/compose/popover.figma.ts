// url=<FIGMA_POPOVER>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/presentation/popover/WantedPopover.kt
// component=WantedPopover

// [2026-11-16] 근거: WantedPopover.kt L391-403(text·heading 오버로드), L86-96(body·content 오버로드), L596(rememberPopoverState).
// modifier는 기본값이 없어 필수, closeButton 기본값은 false(Figma 기본 true와 다름). state가 없으면 표시되지 않아 넣는다.
// Position: Android는 위·아래만(positionTop)이라 Left and Right는 지원하지 않는다.
import figma from 'figma';

import { P } from '../shared/compose';
import { call, slot } from '../shared/e-modal';
import { q } from '../shared/e-nav';
import { readPopover } from '../shared/e-popover';

const m = readPopover();
const PO = `${P}.presentation.popover`;
const TBN = `${P}.actions.button.textbutton`;
const imports = new Set<string>([`import ${PO}.WantedPopover`, 'import androidx.compose.ui.Modifier']);
const pre: string[] = ['// val popoverState = rememberPopoverState()'];
if (m.horizontal) pre.push('// Android Popover는 위·아래 배치만 지원합니다(Left and Right 미지원).');
const args = ['modifier = Modifier'];
if (m.custom) {
  args.push('state = popoverState');
  args.push(slot('body', ['// 팝오버 내용']));
} else {
  args.push(`text = ${q(m.text)}`);
  if (m.heading !== undefined) args.push(`heading = ${q(m.heading)}`);
  args.push('state = popoverState');
  if (m.closeButton) args.push('closeButton = true');
  if (m.action !== undefined) {
    imports.add(`import ${TBN}.WantedTextButton`);
    imports.add(`import ${TBN}.WantedTextButtonSize`);
    const btns: string[] = [];
    if (m.subAction !== undefined) {
      imports.add(`import ${TBN}.WantedTextButtonColor`);
      btns.push(call('WantedTextButton', [`text = ${q(m.subAction)}`, 'color = WantedTextButtonColor.ASSISTIVE', 'size = WantedTextButtonSize.SMALL']));
    }
    btns.push(call('WantedTextButton', [`text = ${q(m.action)}`, 'size = WantedTextButtonSize.SMALL']));
    args.push(slot('action', btns));
  }
}
args.push(slot('content', ['// 팝오버를 띄울 대상']));

const code = [...pre, call('WantedPopover', args)].join('\n');

export default { id: 'WantedPopover', imports: [...imports].sort(), example: figma.code`${code}`, metadata: { nestable: true } };
