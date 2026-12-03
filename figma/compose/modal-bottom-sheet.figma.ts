// url=<FIGMA_MODAL_BOTTOM_SHEET>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/presentation/modal/bottomsheet/WantedModalBottomSheet.kt
// component=WantedModalBottomSheet

// [2026-11-16] 근거: WantedModalBottomSheet.kt L67-78, WantedModalContract.kt L21-87(ModalType).
// Resize 매핑: Hug→FixedWrapContent(), Flexible→Flexible(기본, 생략), Fill→FixedFullScreen(), Fixed→Fixed(height).
// isShow·onDismissRequest·content는 필수라 남긴다. bottomBar의 WantedActionArea 문구는 Figma Main Action Label을 읽는다.
// [2026-11-24] Fill: FixedFullScreen()이면 sheetDefault 기본값이 Full Modal 여백(getFullDefault)으로 바뀐다(WantedBottomSheetDefaults.kt L236-239).
// Figma Fill은 Bottom Sheet 여백(본문 좌우 28)을 쓰므로 sheetDefault = getDefault()를 같이 넘긴다.
import figma from 'figma';

import { P } from '../shared/compose';
import { call, slot } from '../shared/e-modal';
import { bool, prop } from '../shared/e-nav';
import { androidActionArea } from '../shared/e-popup';

const I = figma.selectedInstance;
const imports = new Set<string>([`import ${P}.presentation.modal.bottomsheet.WantedModalBottomSheet`]);
const pre: string[] = ['// var showSheet by remember { mutableStateOf(false) }'];
const resize = String(prop(I, 'Resize') ?? 'Hug');
const args = ['isShow = showSheet', 'onDismissRequest = { }'];
const TYPE: Record<string, string> = {
  Hug: 'ModalType.FixedWrapContent()',
  Fill: 'ModalType.FixedFullScreen()',
  Fixed: 'ModalType.Fixed(height = 480.dp)',
};
if (TYPE[resize]) {
  args.push(`type = ${TYPE[resize]}`);
  imports.add(`import ${P}.presentation.modal.WantedModalContract.ModalType`);
}
if (resize === 'Fill') {
  args.push('sheetDefault = WantedBottomSheetDefaults.getDefault()');
  imports.add(`import ${P}.presentation.modal.bottomsheet.WantedBottomSheetDefaults`);
}
if (resize === 'Fixed') {
  imports.add('import androidx.compose.ui.unit.dp');
  pre.push('// Resize=Fixed: 높이(480.dp)는 예시 값입니다.');
}
if (bool(I, 'Action') === true) args.push(slot('bottomBar', [androidActionArea(I, imports)]));
args.push(slot('content', ['// 콘텐츠']));

const code = [...pre, call('WantedModalBottomSheet', args)].join('\n');

export default { id: 'WantedModalBottomSheet', imports: [...imports].sort(), example: figma.code`${code}`, metadata: { nestable: true } };
