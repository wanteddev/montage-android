// url=<FIGMA_AVATAR>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/contents/avatar/WantedAvatar.kt
// component=WantedAvatar

// [2026-11-16] 근거: WantedAvatar.kt L71-85(시그니처, size 기본 Small), WantedAvatarDefaults.kt L29-67(Size), L145(Type).
// Interaction=true → onClick(클릭·리플 영역 +8dp). Placeholder=True → model 생략(type별 기본 placeholder).
import figma from 'figma';

import { composeBuilder, P } from '../shared/compose';
import { flag } from '../shared/a-util';

const I = figma.selectedInstance;
const b = composeBuilder();
const D = `${P}.contents.avatar.WantedAvatarDefaults`;
const type = I.getEnum('Variant', { Person: 'Person', Company: 'Company', Academy: 'Academy' });
const size = I.getEnum('Size', { XSmall: 'XSmall', Small: 'Small', Medium: 'Medium', Large: 'Large', XLarge: 'XLarge' });

b.arg(`type = WantedAvatarType.${type}`, `${D}.WantedAvatarType`);
if (size !== 'Small') b.arg(`size = WantedAvatarSize.${size}`, `${D}.WantedAvatarSize`);
if (!flag('Placeholder')) {
  b.notes.push('// val imageUrl: Any = "https://…" // 이미지 URL·Uri·drawable 등(WantedAvatar model: Any?)');
  b.arg('model = imageUrl');
}
if (flag('Push Badge')) b.arg('pushBadge = true');
if (flag('Interaction')) b.arg('onClick = { }');

export default {
  id: 'WantedAvatar',
  imports: [`import ${P}.contents.avatar.WantedAvatar`, ...b.imports],
  example: figma.code`${b.render('WantedAvatar')}`,
  metadata: { nestable: true },
};
