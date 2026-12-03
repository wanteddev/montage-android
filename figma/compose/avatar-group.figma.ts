// url=<FIGMA_AVATAR_GROUP>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/avatar/avatargroup/WantedAvatarGroup.kt
// component=WantedAvatarGroup

// [2026-11-16] 근거: WantedAvatarGroup.kt L70-80(modelList·size 필수, trailingContent), WantedAvatarGroupDefaults.kt L37(Size),
// WantedAvatarGroupTrailing.kt L42(TrailingText), L83(TrailingTextButton, onClick 필수).
// Trailing Content 교체 리소스: Text Button → TrailingTextButton, Text → TrailingText, Custom → 자리표시.
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { flag } from '../shared/a-util';

const I = figma.selectedInstance;
const b = composeBuilder();
const G = `${P}.contents.avatar.avatargroup`;
const size = I.getEnum('Size', { XSmall: 'XSmall', Small: 'Small' });
const safe = <T>(fn: () => T): T | undefined => { try { return fn(); } catch { return undefined; } };
const ok = (n: unknown) => !!n && (n as { type?: string }).type !== 'ERROR';

b.notes.push('// val imageUrls: List<Any> = listOf("https://…") // 이미지 URL·Uri·drawable 목록(WantedAvatarGroup modelList)');
b.arg('modelList = imageUrls');
b.arg(`size = WantedAvatarGroupSize.${size}`, `${G}.WantedAvatarGroupDefaults.WantedAvatarGroupSize`);
if (flag('Trailing Content')) {
  const trailing = safe(() => I.findInstance('Trailing Content'));
  const tb = ok(trailing) ? safe(() => trailing!.findInstance('Text Button/Text Button')) : undefined;
  const tx = ok(trailing) ? safe(() => trailing!.findText('텍스트')) : undefined;
  if (ok(tb)) {
    const label = String(safe(() => tb!.getString('Label')) ?? '').replace(/"/g, '\\"');
    b.arg(`trailingContent = {\n        WantedAvatarGroupTrailingTextButton(text = "${label}", onClick = { })\n    }`, `${G}.WantedAvatarGroupTrailingTextButton`);
  } else if (ok(tx)) {
    const t = String(safe(() => tx!.textContent) ?? '').replace(/"/g, '\\"');
    b.arg(`trailingContent = {\n        WantedAvatarGroupTrailingText(text = "${t}")\n    }`, `${G}.WantedAvatarGroupTrailingText`);
  } else {
    b.arg('trailingContent = { /* 콘텐츠 */ }');
  }
}

export default {
  id: 'WantedAvatarGroup',
  imports: [`import ${G}.WantedAvatarGroup`, ...b.imports],
  example: figma.code`${b.render('WantedAvatarGroup')}`,
  metadata: { nestable: true },
};
