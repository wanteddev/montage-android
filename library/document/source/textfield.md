/**
* WantedTextField
*
* 입력 필드 본체만 렌더링하는 Text field 컴포넌트입니다.
*
* 라벨·필수 표시(*)·하단 메시지는 포함하지 않습니다. 해당 요소가 필요하면
* WantedFormControl 의 input 슬롯에 조합해서 사용합니다.
* 커서 위치와 선택 영역을 다루기 위해 TextFieldValue 로 값을 주고받습니다.
* 문자열로 값을 주고받으려면 같은 인자를 받는 WantedTextField(text = ..., error = ...) 를 사용합니다.
*
* error 외의 인자는 모두 기본값이 있습니다. error 는 기본값을 두지 않습니다 — deprecated
* WantedTextField(value, title, status, ...) 와 인자 이름이 겹치는 호출이 이 함수로 넘어오거나
* 모호성 오류가 나지 않도록, deprecated 쪽에 없는 error 로 두 함수를 구분합니다.
*
* 사용 예시:
* ```kotlin
* val state = remember { mutableStateOf(TextFieldValue("")) }
*
* WantedFormControl(
*     label = "이메일",
*     required = true,
*     description = "올바른 이메일 형식을 입력해 주세요."
* ) {
*     WantedTextField(
*         value = state.value,
*         placeholder = "이메일을 입력해 주세요.",
*         error = false,
*         onValueChange = { state.value = it }
*     )
* }
* ```
*
* @param value TextFieldValue: 입력된 텍스트와 커서·선택 영역 상태를 포함한 값입니다. single line 이고 포커스가 없으면 넘치는 값은 말줄임(…) 처리됩니다.
* @param modifier Modifier: 레이아웃 및 스타일을 설정합니다.
* @param placeholder String: 값이 비어 있을 때 힌트로 표시될 문자열입니다.
* @param error Boolean: 에러(Negative) 상태 여부입니다. true 면 border 를 red 로 표시하고, 포커스 시 red ring 을 표시합니다.
* @param enabled Boolean: 입력 가능 여부입니다.
* @param trailingButtonEnabled Boolean: 우측 버튼 활성화 여부입니다.
* @param complete Boolean: 완료(Positive) 상태 여부입니다. 포커스가 없을 때 우측에 체크 아이콘을 표시하며, 이때는 trailingIcon 대신 표시됩니다.
* @param maxLines Int: 텍스트 필드의 최대 줄 수입니다. minLines 와 함께 1 이면 single line 으로 동작합니다. (1 이상, minLines 이상)
* @param minLines Int: 텍스트 필드의 최소 줄 수입니다. (1 이상, maxLines 이하)
* @param maxWordCount Int: 허용되는 최대 글자 수입니다.
* @param enabledOverflowText Boolean: 최대 글자 수 초과 입력 허용 여부입니다.
* @param interactionSource MutableInteractionSource: 포커스 및 인터랙션 상태를 추적합니다.
* @param keyboardOptions KeyboardOptions: 키보드 동작 옵션입니다.
* @param keyboardActions KeyboardActions: 키보드 액션에 대한 핸들링입니다.
* @param size Size: 텍스트 필드의 크기입니다. (Large, Medium)
* @param focused State<Boolean>: 포커스 상태입니다. 기본값은 interactionSource 에서 수집합니다.
* @param cursorBrush Brush: 커서를 그릴 Brush 입니다.
* @param background Color: 텍스트 필드 배경 색상입니다.
* @param visualTransformation VisualTransformation: 텍스트 표시 방식을 변환합니다 (예: 비밀번호 마스킹).
* @param trailingButton String?: 우측 버튼에 표시될 텍스트입니다. null 또는 빈 문자열이면 버튼을 표시하지 않습니다.
* @param trailingContent (@Composable () -> Unit)?: 우측 아이콘과 버튼 사이에 들어갈 커스텀 콘텐츠 슬롯입니다.
* @param leadingIcon (@Composable () -> Unit)?: 좌측 아이콘 슬롯입니다.
* @param trailingIcon (@Composable () -> Unit)?: 우측 아이콘 슬롯입니다. 지정하지 않으면 enabled 이고 포커스 상태이며 값이 있을 때 전체 삭제 아이콘이 표시됩니다. complete 이고 포커스가 없으면 이 슬롯 대신 체크 아이콘이 표시됩니다.
* @param onClickTrailingButton () -> Unit: 우측 버튼 클릭 시 콜백입니다.
* @param onValueChange (TextFieldValue) -> Unit: 값 변경 시 콜백입니다.
* @param focusRequester FocusRequester: 포커스 요청에 사용하는 FocusRequester 입니다.
*/

/**
* WantedTextField
*
* 문자열로 값을 주고받는 Text field 컴포넌트입니다.
*
* TextFieldValue 를 받는 WantedTextField 와 인자가 같고, 값만 String 으로 주고받습니다.
* 커서·선택 영역을 직접 다룰 필요가 없을 때 사용합니다. 커서 위치는 내부에서 유지합니다.
* 라벨·필수 표시(*)·하단 메시지가 필요하면 WantedFormControl 의 input 슬롯에 조합합니다.
*
* error 외의 인자는 모두 기본값이 있습니다. error 는 기본값을 두지 않습니다 — deprecated
* WantedTextField(text, title, status, ...) 로 가던 호출이 이 함수로 넘어오거나 모호성 오류가 나지 않도록,
* deprecated 쪽에 없는 error 로 두 함수를 구분합니다.
*
* 사용 예시:
* ```kotlin
* var text by remember { mutableStateOf("") }
*
* WantedTextField(
*     text = text,
*     placeholder = "이메일을 입력해 주세요.",
*     error = false,
*     onValueChange = { text = it }
* )
* ```
*
* @param text String: 현재 입력된 텍스트입니다. single line 이고 포커스가 없으면 넘치는 값은 말줄임(…) 처리됩니다.
* @param modifier Modifier: 레이아웃 및 스타일을 설정합니다.
* @param placeholder String: 값이 비어 있을 때 힌트로 표시될 문자열입니다.
* @param error Boolean: 에러(Negative) 상태 여부입니다. true 면 border 를 red 로 표시하고, 포커스 시 red ring 을 표시합니다.
* @param enabled Boolean: 입력 가능 여부입니다.
* @param trailingButtonEnabled Boolean: 우측 버튼 활성화 여부입니다.
* @param complete Boolean: 완료(Positive) 상태 여부입니다. 포커스가 없을 때 우측에 체크 아이콘을 표시하며, 이때는 trailingIcon 대신 표시됩니다.
* @param maxLines Int: 텍스트 필드의 최대 줄 수입니다. minLines 와 함께 1 이면 single line 으로 동작합니다. (1 이상, minLines 이상)
* @param minLines Int: 텍스트 필드의 최소 줄 수입니다. (1 이상, maxLines 이하)
* @param maxWordCount Int: 허용되는 최대 글자 수입니다.
* @param enabledOverflowText Boolean: 최대 글자 수 초과 입력 허용 여부입니다.
* @param interactionSource MutableInteractionSource: 포커스 및 인터랙션 상태를 추적합니다.
* @param keyboardOptions KeyboardOptions: 키보드 동작 옵션입니다.
* @param keyboardActions KeyboardActions: 키보드 액션에 대한 핸들링입니다.
* @param size Size: 텍스트 필드의 크기입니다. (Large, Medium)
* @param focused State<Boolean>: 포커스 상태입니다. 기본값은 interactionSource 에서 수집합니다.
* @param cursorBrush Brush: 커서를 그릴 Brush 입니다.
* @param background Color: 텍스트 필드 배경 색상입니다.
* @param visualTransformation VisualTransformation: 텍스트 표시 방식을 변환합니다 (예: 비밀번호 마스킹).
* @param trailingButton String?: 우측 버튼에 표시될 텍스트입니다. null 또는 빈 문자열이면 버튼을 표시하지 않습니다.
* @param trailingContent (@Composable () -> Unit)?: 우측 아이콘과 버튼 사이에 들어갈 커스텀 콘텐츠 슬롯입니다.
* @param leadingIcon (@Composable () -> Unit)?: 좌측 아이콘 슬롯입니다.
* @param trailingIcon (@Composable () -> Unit)?: 우측 아이콘 슬롯입니다. 지정하지 않으면 enabled 이고 포커스 상태이며 값이 있을 때 전체 삭제 아이콘이 표시됩니다. complete 이고 포커스가 없으면 이 슬롯 대신 체크 아이콘이 표시됩니다.
* @param onClickTrailingButton () -> Unit: 우측 버튼 클릭 시 콜백입니다.
* @param onValueChange (String) -> Unit: 텍스트가 바뀔 때만 호출되는 콜백입니다. 커서·선택 영역만 바뀌면 호출되지 않습니다.
* @param focusRequester FocusRequester: 포커스 요청에 사용하는 FocusRequester 입니다.
*/

/** #4 Container border 색상입니다. Negative + Focused 는 opacity 를 52% 로 올려 강조합니다. */

/** 값이 비어 있을 때만 placeholder 슬롯을 반환합니다. */

/**
* object WantedTextFieldDefaults
*
* TextField 컴포넌트에서 사용되는 설정 값을 정의하는 객체입니다.
*
* 상태(Status)와 크기(Size) enum 을 포함합니다.
*
* Status 는 deprecated 오버로드·WantedAutoCompleteTextField 에서 사용하며, 본체 WantedTextField 는 error·complete 로 표현합니다.
*/

    /** 기본 최대 행 수입니다. DEFAULT_MIN_LINE 과 함께 1 이면 single line 으로 동작합니다. */

    /** 기본 최소 행 수입니다. */

    /** 기본 최대 글자 수입니다. */

    /**
* enum class Status
*
* TextField의 상태를 정의하는 enum 클래스입니다.
* - Normal: 일반 상태입니다.
* - Positive: 긍정 상태입니다.
* - Negative: 부정 상태입니다.
*/

    /**
* enum class Size
*
* TextField의 크기를 정의하는 enum 클래스입니다.
* 각 크기에 따라 padding, radius, 최소 높이, 입력 typography, 아이콘 크기가 달라집니다.
* - Large: 큰 크기입니다. (최소 높이 48dp)
* - Medium: 중간 크기입니다. (최소 높이 40dp)
*
* @property containerPadding Dp: 컨테이너 안쪽 여백입니다.
* @property borderRadius Dp: 컨테이너 모서리 반경입니다.
* @property minHeight Dp: 컨테이너 최소 높이입니다.
* @property iconSize Dp: 아이콘 크기입니다.
* @property iconBoxSize Dp: 아이콘 영역(슬롯) 크기입니다. 아이콘 자체보다 큰 정사각 영역을 차지합니다.
*/