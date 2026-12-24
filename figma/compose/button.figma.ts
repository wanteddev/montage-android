// url=<FIGMA_BUTTON>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/actions/button/WantedButton.kt
// component=WantedButton

// [2026-11-16] Android 검수(성명윤 님) 반영. 아이콘은 Leading/Trailing/Icon 레이어의 실제 아이콘을 읽는다(없으면 icon_normal_blank).
// 근거: WantedButton.kt L57-68(공개 시그니처 1), util/ButtonUtils.kt L14-32(enum)
// 확인 필요: Icon Only는 공개 API에 전용 인자가 없어 text = "" + leadingDrawable로 표기(내부 text.isEmpty() 추론)
import figma from 'figma';

import { androidIcon, BLANK_ICON } from '../shared/icon-name';
import { iconFromLayer, type IconRef } from '../shared/resolve-icon';

const notes: string[] = [];
const iconRef = (layer: string): string => {
  const found: IconRef = iconFromLayer(layer, androidIcon) ?? BLANK_ICON;
  if (found.note && !notes.includes(found.note)) notes.push(found.note);
  return found.ref;
};

const variant = figma.selectedInstance.getEnum('Variant', {
  Solid: 'ButtonVariant.SOLID',
  Outlined: 'ButtonVariant.OUTLINED',
});
const type = figma.selectedInstance.getEnum('Color', {
  Primary: 'ButtonType.PRIMARY',
  Assistive: 'ButtonType.ASSISTIVE',
  Negative: 'ButtonType.NEGATIVE',
});
const size = figma.selectedInstance.getEnum('Size', {
  Xsmall: 'ButtonSize.XSMALL',
  Small: 'ButtonSize.SMALL',
  Medium: 'ButtonSize.MEDIUM',
  Large: 'ButtonSize.LARGE',
});
const iconOnly = figma.selectedInstance.getBoolean('Icon Only') === true;
const label = figma.selectedInstance.getString('Label');
const leading = !iconOnly && figma.selectedInstance.getBoolean('Leading Icon') === true;
const trailing = !iconOnly && figma.selectedInstance.getBoolean('Trailing Icon') === true;
const loading = figma.selectedInstance.getBoolean('Loading') === true;
const disabled = figma.selectedInstance.getBoolean('Disable') === true;

const args: string[] = [];
args.push(iconOnly ? 'text = ""' : `text = "${label}"`);
if (variant !== 'ButtonVariant.SOLID') args.push(`variant = ${variant}`);
if (type !== 'ButtonType.PRIMARY') args.push(`type = ${type}`);
if (size !== 'ButtonSize.LARGE') args.push(`size = ${size}`);
if (disabled) args.push('enabled = false');
if (loading) args.push('isLoading = true');
if (iconOnly) args.push(`leadingDrawable = ${iconRef('Icon')}`);
else if (leading) args.push(`leadingDrawable = ${iconRef('Leading Icon')}`);
if (trailing) args.push(`trailingDrawable = ${iconRef('Trailing Icon')}`);

// 2026-11-16 성명윤 님 검수: onClick 생략, 마지막 쉼표 없음, 인자 직접 전달, R은 R.drawable.* 만 표기
const code = [...notes, `WantedButton(\n    ${args.join(',\n    ')}\n)`].join('\n');

// enum import는 스니펫에서 실제로 쓴 것만
const used = args.join(' ');
const imports = ['import com.wanted.android.wanted.design.actions.button.WantedButton'];
for (const e of ['ButtonSize', 'ButtonType', 'ButtonVariant']) {
  if (used.includes(`${e}.`)) imports.push(`import com.wanted.android.wanted.design.util.${e}`);
}

export default {
  id: 'WantedButton',
  imports,
  example: figma.code`${code}`,
};
