// url=<FIGMA_MODAL_FULL>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/presentation/modal/bottomsheet/WantedModalBottomSheet.kt
// component=WantedModalBottomSheet

// [2026-11-16] 근거: WantedModalBottomSheet.kt L67-78, WantedModalContract.kt L68-71(ModalType.FixedFullScreen),
// WantedBottomSheetDefaults.kt L236-238(FixedFullScreen은 Full 전용 sheetDefault).
// topBar는 Modal/Full/Resource/Navigation 인스턴스에서 읽는다(WantedDialog*TopAppBar). bottomBar 문구는 예시다.
// [2026-11-24] Figma Full에는 드래그 핸들이 없지만 FixedFullScreen()은 핸들을 그린다(isCloseable 기본 true).
// isCloseable = false로 없애면 스와이프 닫기도 막혀서, 핸들을 그리는 현재 동작을 유지하기로 했다.
import figma from 'figma';

import { P } from '../shared/compose';
import { call, findModalNav, NAV_MISSING_NOTE, renderAndroidModalNav, slot } from '../shared/e-modal';
import { bool } from '../shared/e-nav';
import { androidActionArea } from '../shared/e-popup';

const I = figma.selectedInstance;
const imports = new Set<string>([
  `import ${P}.presentation.modal.bottomsheet.WantedModalBottomSheet`,
  `import ${P}.presentation.modal.WantedModalContract.ModalType`,
]);
const args = ['isShow = showSheet', 'onDismissRequest = { }', 'type = ModalType.FixedFullScreen()'];
// Full에는 Navigation 인스턴스가 늘 있다(Figma 9150:13947). 명시적으로 꺼지지 않았는데 못 읽으면 안내한다.
const nav = bool(I, 'Navigation') === false ? undefined : renderAndroidModalNav(findModalNav(I));
if (nav?.code) {
  nav.imports.forEach((i) => imports.add(i));
  args.push(slot('topBar', [nav.code]));
}
const navNotes = nav && !nav.code ? [NAV_MISSING_NOTE] : (nav?.notes ?? []);
if (bool(I, 'Action') === true) args.push(slot('bottomBar', [androidActionArea(I, imports)]));
args.push(slot('content', ['// 콘텐츠']));

const code = [...navNotes, '// var showSheet by remember { mutableStateOf(false) }', call('WantedModalBottomSheet', args)].join('\n');

export default { id: 'WantedModalBottomSheet', imports: [...imports].sort(), example: figma.code`${code}`, metadata: { nestable: true } };
