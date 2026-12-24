// url=<FIGMA_ACTION_AREA>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/actions/actionarea/WantedActionArea.kt
// component=WantedActionArea

// [2026-11-16] 근거: WantedActionArea.kt L82-103(문자열 오버로드: type·main·onClickMain 필수), L67·L69(alternative·sub는
// onClickAlternative·onClickSub가 null이면 그리지 않아 콜백을 함께 넣는다), L76(divider는 extra가 있을 때만 의미),
// WantedActionAreaDefaults.kt ActionAreaType(Strong·Neutral·Cancel), CAPTION_ICON(icon_normal_circle_info).
// Compact (Web Only)는 Android 값이 없어 Strong으로 쓰고 주석. 로딩은 API가 없어 주석.
import figma from 'figma';

import { P } from '../shared/compose';
import { readActionArea } from '../shared/d-action-area';
import { androidIconOf, composeCall, composeImportsOf, lambda, mergeImports } from '../shared/d-util';
import { missingNote } from '../shared/icon-name';

const a = readActionArea();
const notes: string[] = [];
const type = ({ Neutral: 'Neutral', Cancel: 'Cancel' } as Record<string, string>)[a.variant] ?? 'Strong';
if (a.variant.startsWith('Compact')) notes.push('// Compact는 Web 전용이라 Android에서는 Strong으로 표시됩니다.');
if (a.main.loading) notes.push('// WantedActionArea에는 메인 버튼 로딩 상태가 없습니다.');
if (type === 'Cancel' && (a.sub || a.alternative)) notes.push('// Cancel은 main 버튼만 표시합니다.');
a.missing.forEach((m) => notes.push(missingNote(m)));

const args = [`type = ActionAreaType.${type}`, `main = "${a.main.label}"`];
if (a.main.disabled) args.push('isEnableMain = false');
args.push('onClickMain = { }');
const alt = type !== 'Cancel' && a.alternative;
const sub = type !== 'Cancel' && a.sub;
if (alt) args.push(`alternative = "${a.alternative}"`);
if (sub) args.push(`sub = "${a.sub}"`);
if (a.caption) args.push(`caption = "${a.caption}"`);
if (a.captionIcon !== undefined) {
  const ref = a.captionIcon ? androidIconOf(a.captionIcon).ref : 'R.drawable.icon_normal_circle_info';
  args.push(ref === 'R.drawable.icon_normal_circle_info' ? 'captionIcon = WantedActionAreaDefaults.CAPTION_ICON' : `captionIcon = ${ref}`);
}
if (a.extra && !a.divider) args.push('divider = false');
if (alt) args.push('onClickAlternative = { }');
if (sub) args.push('onClickSub = { }');
if (a.extra) args.push(`extra = ${lambda('// 추가 콘텐츠')}`);

const code = composeCall('WantedActionArea', args, notes);
const AA = `${P}.actions.actionarea`;
const imports = mergeImports(
  [`import ${AA}.WantedActionArea`, `import ${AA}.ActionAreaType`],
  code.includes('WantedActionAreaDefaults.') ? [`import ${AA}.WantedActionAreaDefaults`] : [],
  composeImportsOf(code),
);

export default {
  id: 'WantedActionArea',
  imports,
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
