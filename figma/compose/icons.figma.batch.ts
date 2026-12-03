// [2026-11-16] 아이콘 노드 → Android drawable. 노드 목록은 montage-web figma/icons/icons.figma.batch.json과 같다.
import figma from 'figma';

import { androidIcon, nameFromComponent } from '../shared/icon-name';

const { variants } = figma.batch as {
  variants: Array<{ name: string; component: string }>;
};
const name = String(figma.selectedInstance.getPropertyValue('Name')).trim();
const { component } =
  variants.find((v) => v.name.trim() === name) ?? variants[0];
const { ref, note } = androidIcon(nameFromComponent(component));
const code = note ? `${note}\n${ref}` : ref;

export default {
  id: component,
  imports: [],
  example: figma.code`${code}`,
  metadata: { nestable: true, props: { icon: ref, note } },
};
