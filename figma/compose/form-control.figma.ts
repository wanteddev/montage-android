// url=<FIGMA_FORM_CONTROL>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/input/formcontrol/WantedFormControl.kt
// component=WantedFormControl

// [2026-11-16] 근거: WantedFormControl.kt L70-81(시그니처, input은 마지막 필수 슬롯), WantedFormControlDefaults.kt(Status·Size·LabelPlacement).
// Android FormControl은 status·size를 input에 전달하지 않는다(L28 docstring) → 입력 스니펫에 FormControl 값을 직접 넣는다.
// 입력은 고정 인스턴스 'Input'(Form Control/Resource/Input)의 Type으로 고른다(shared/c-form-control.ts).
import figma from 'figma';

import { composeSelect, composeTextArea, composeTextField, indent, kt, lambda, on, P, prop, str } from '../shared/c-input';
import { footerMessage, formControlInput } from '../shared/c-form-control';

const I = figma.selectedInstance;
const F = `${P}.input.formcontrol`;
const imports = new Set<string>([`import ${F}.WantedFormControl`]);
const size = prop(I, 'Size') as string | undefined;
const status = prop(I, 'Status') as string | undefined;

const { kind, inner } = formControlInput(I);
const opts = { size, status };
const r =
  kind === 'TextField' ? composeTextField(inner, opts)
  : kind === 'TextArea' ? composeTextArea(inner, opts)
  : kind === 'Select' ? composeSelect(inner, opts)
  : { code: '// 입력 컴포넌트', imports: [] as string[] };
r.imports.forEach((i) => imports.add(i));

const args: string[] = [];
if (on(I, 'Label')) {
  args.push(`label = "${kt(str(I, '┗ Text'))}"`);
  if (on(I, '┗ Required')) args.push('required = true');
}
const footer = footerMessage(I);
if (footer?.text) args.push(`description = "${kt(footer.text)}"`);
if (footer?.accessory) args.push(`accessory = ${lambda('// WantedTextAreaCharacterCount 등')}`);
const D = (v: string) => {
  imports.add(`import ${F}.WantedFormControlDefaults`);
  return v;
};
if (size === 'Medium') args.push(D('size = WantedFormControlDefaults.Size.Medium'));
if (status === 'Positive' || status === 'Negative') args.push(D(`status = WantedFormControlDefaults.Status.${status}`));
if (prop(I, 'Label Placement') === 'Leading') args.push(D('labelPlacement = WantedFormControlDefaults.LabelPlacement.Leading'));

const head = args.length ? `WantedFormControl(\n    ${args.join(',\n    ')}\n)` : 'WantedFormControl';
const code = `${head} {\n    ${indent(r.code, '    ')}\n}`;

export default { id: 'WantedFormControl', imports: [...imports], example: figma.code`${code}`, metadata: { nestable: true } };
