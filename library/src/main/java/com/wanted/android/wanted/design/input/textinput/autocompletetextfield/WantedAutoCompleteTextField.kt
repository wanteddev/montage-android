package com.wanted.android.wanted.design.input.textinput.autocompletetextfield

import android.annotation.SuppressLint
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.ExposedDropdownMenuBox
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ExposedDropdownMenuAnchorType
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.colorResource
import androidx.compose.ui.text.input.TextFieldValue
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.wanted.android.designsystem.R
import com.wanted.android.wanted.design.input.textinput.textfield.WantedTextField
import com.wanted.android.wanted.design.input.textinput.textfield.WantedTextFieldDefaults
import com.wanted.android.wanted.design.presentation.autocomplete.WantedAutoComplete
import com.wanted.android.wanted.design.theme.DesignSystemTheme
import com.wanted.android.wanted.design.util.DevicePreviews


/**
 * WantedAutoCompleteTextField
 *
 * 자동완성 기능이 포함된 Text field 컴포넌트입니다.
 *
 * 입력값을 기반으로 Dropdown 자동완성 리스트를 표시합니다.
 * 섹션별 아이템, 제목, 직접 입력 슬롯 등 다양한 확장이 가능합니다.
 *
 * 사용 예시:
 * ```kotlin
 * var input by remember { mutableStateOf("") }
 * var expanded by remember { mutableStateOf(false) }
 *
 * WantedAutoCompleteTextField(
 *     text = input,
 *     expanded = expanded,
 *     onValueChange = {
 *         input = it
 *         expanded = it.isNotEmpty()
 *     },
 *     onExpandedChange = { expanded = it },
 *     sectionItemCount = { 1 },
 *     sectionItem = { section, index -> Text(text = "섹션 $section 항목 $index") }
 * )
 * ```
 *
 * @param text String: 현재 입력된 텍스트입니다.
 * @param sectionItemCount (Int) -> Int: 각 섹션 별 아이템 수를 반환하는 함수입니다.
 * @param onExpandedChange (Boolean) -> Unit: 드롭다운 확장 상태 변경 콜백입니다. 입력이 바뀔 때마다 입력이 비어 있지 않은지(text.isNotEmpty())로 호출되며, 입력이 비어 있으면 필드를 탭해도 true 로 호출되지 않아 빈 입력에서는 열 수 없습니다.
 * @param modifier Modifier: 외형 및 레이아웃 설정입니다.
 * @param placeholder String: 플레이스홀더 텍스트입니다.
 * @param title String: 상단 제목입니다.
 * @param description String?: 하단 설명 또는 상태 메시지입니다.
 * @param trailingButton String?: 우측 버튼 텍스트입니다.
 * @param status Status: 입력 상태입니다.
 * @param enabled Boolean: 입력 가능 여부입니다.
 * @param trailingButtonEnabled Boolean: 우측 버튼 활성화 여부입니다.
 * @param maxLines Int: 최대 줄 수입니다.
 * @param minLines Int: 최소 줄 수입니다.
 * @param maxWordCount Int: 입력 가능한 최대 글자 수입니다.
 * @param requiredBadge Boolean: 필수 입력 뱃지 여부입니다.
 * @param expanded Boolean: 자동완성 드롭다운의 확장 상태입니다. 컴포넌트가 상태를 보관하지 않으므로 호출부가 onExpandedChange·입력 변경에 맞춰 갱신해 넘겨야 열립니다. 기본값 false 를 그대로 두면 열리지 않습니다. 입력 필드에 포커스가 없으면 true 여도 펼치지 않고, 포커스를 얻으면 펼칩니다.
 * @param anchorPadding Dp: 드롭다운과 필드 간 패딩입니다.
 * @param dropDownMaxHeight Dp: 드롭다운 최대 높이입니다.
 * @param sectionTitleHorizontalPadding Dp: 섹션 제목의 좌우 여백입니다.
 * @param sectionCount Int: 자동완성 섹션 수입니다.
 * @param background Color: 배경 색상입니다.
 * @param visualTransformation VisualTransformation: 텍스트 표시 방식을 변환합니다 (예: 비밀번호 마스킹).
 * @param interactionSource MutableInteractionSource: 포커스 등 상태 추적용입니다.
 * @param focusRequester FocusRequester: 입력 필드 포커스 요청용입니다.
 * @param keyboardOptions KeyboardOptions: 키보드 동작 설정입니다.
 * @param keyboardActions KeyboardActions: 키보드 액션 처리입니다.
 * @param sectionTitle ((Int) -> String)?: 섹션 제목 반환 함수입니다.
 * @param onClickTrailingButton () -> Unit: 우측 버튼 클릭 시 호출됩니다.
 * @param onValueChange (String) -> Unit: 값 변경 시 호출됩니다.
 * @param leadingIcon (@Composable () -> Unit)?: 좌측 아이콘 슬롯입니다.
 * @param trailingIcon (@Composable () -> Unit)?: 우측 아이콘 슬롯입니다.
 * @param trailingContent (@Composable () -> Unit)?: 우측 콘텐츠 슬롯입니다.
 * @param topDirectInput (@Composable () -> Unit)?: 드롭다운 상단 직접 입력 슬롯입니다.
 * @param bottomDirectInput (@Composable () -> Unit)?: 드롭다운 하단 직접 입력 슬롯입니다.
 * @param sectionItem @Composable (Int, Int) -> Unit: 각 섹션의 아이템 UI를 정의합니다.
 */
@SuppressLint("UnusedBoxWithConstraintsScope")
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun WantedAutoCompleteTextField(
    text: String,
    sectionItemCount: (section: Int) -> Int,
    onExpandedChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    placeholder: String = "",
    title: String = "",
    description: String? = null,
    trailingButton: String? = null,
    status: WantedTextFieldDefaults.Status = WantedTextFieldDefaults.Status.Normal,
    enabled: Boolean = true,
    trailingButtonEnabled: Boolean = true,
    maxLines: Int = 1,
    minLines: Int = 1,
    maxWordCount: Int = 2000,
    requiredBadge: Boolean = false,
    expanded: Boolean = false,
    anchorPadding: Dp = 0.dp,
    dropDownMaxHeight: Dp = 200.dp,
    sectionTitleHorizontalPadding: Dp = 20.dp,
    sectionCount: Int = 1,
    background: Color = colorResource(id = R.color.effect_transparent_secondary),
    visualTransformation: VisualTransformation = VisualTransformation.None,
    interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
    focusRequester: FocusRequester = remember { FocusRequester() },
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    keyboardActions: KeyboardActions = KeyboardActions.Default,
    sectionTitle: ((section: Int) -> String)? = null,
    onClickTrailingButton: () -> Unit = {},
    onValueChange: (String) -> Unit = {},
    leadingIcon: @Composable (() -> Unit)? = null,
    trailingIcon: @Composable (() -> Unit)? = null,
    trailingContent: @Composable (() -> Unit)? = null,
    topDirectInput: @Composable (() -> Unit)? = null,
    bottomDirectInput: @Composable (() -> Unit)? = null,
    sectionItem: @Composable (section: Int, index: Int) -> Unit
) {
    // 포커스 없는 필드에 자동 채우기·접근성 도구가 값을 넣으면 onValueChange 로 펼침 요청이 온다.
    // 이때 펼치면 ExposedDropdownMenuBox 가 레이아웃 전에 필드에 포커스를 넣고,
    // 필드는 이전(빈) 레이아웃으로 커서 위치를 계산하다 IllegalArgumentException 으로 죽는다.
    // 그래서 포커스가 있을 때만 펼친다.
    val focused = interactionSource.collectIsFocusedAsState()
    val menuExpanded = expanded && focused.value

    ExposedDropdownMenuBox(
        modifier = modifier,
        expanded = menuExpanded,
        onExpandedChange = {
            onExpandedChange(it && text.isNotEmpty())
        }
    ) {
        WantedTextField(
            modifier = Modifier
                .fillMaxWidth()
                .menuAnchor(type = ExposedDropdownMenuAnchorType.PrimaryEditable, enabled = true),
            title = title,
            text = text,
            description = description,
            requiredBadge = requiredBadge,
            status = status,
            enabled = enabled,
            trailingButtonEnabled = trailingButtonEnabled,
            maxLines = maxLines,
            minLines = minLines,
            maxWordCount = maxWordCount,
            interactionSource = interactionSource,
            focusRequester = focusRequester,
            keyboardOptions = keyboardOptions,
            keyboardActions = keyboardActions,
            background = background,
            visualTransformation = visualTransformation,
            trailingButton = trailingButton,
            placeholder = placeholder,
            leadingIcon = leadingIcon,
            trailingIcon = trailingIcon,
            trailingContent = trailingContent,
            onClickTrailingButton = onClickTrailingButton,
            onValueChange = { text ->
                onExpandedChange(text.isNotEmpty())
                onValueChange(text)
            },
        )

        WantedAutoComplete(
            modifier = Modifier
                .exposedDropdownSize(matchAnchorWidth = true)
                .heightIn(max = dropDownMaxHeight),
            anchorPadding = anchorPadding,
            containerColor = DesignSystemTheme.colors.backgroundNeutralPrimary,
            expanded = menuExpanded,
            onDismissRequest = {
                onExpandedChange(false)
            },
            sectionTitleHorizontalPadding = sectionTitleHorizontalPadding,
            sectionCount = sectionCount,
            sectionTitle = sectionTitle,
            sectionItemCount = sectionItemCount,
            sectionItem = sectionItem,
            topDirectInput = topDirectInput,
            bottomDirectInput = bottomDirectInput
        )
    }
}

/**
 * WantedAutoCompleteTextField
 *
 * 자동완성 기능이 포함된 Text field 컴포넌트입니다.
 *
 * 커서 및 선택 영역 제어가 필요한 경우 TextFieldValue를 통해 입력 상태를 관리합니다.
 * 나머지 기능은 String 기반 버전과 동일합니다.
 *
 * 사용 예시:
 * ```kotlin
 * var input by remember { mutableStateOf(TextFieldValue("")) }
 * var expanded by remember { mutableStateOf(false) }
 *
 * WantedAutoCompleteTextField(
 *     value = input,
 *     expanded = expanded,
 *     sectionItemCount = { 1 },
 *     sectionItem = { section, index -> Text(text = "섹션 $section 항목 $index") },
 *     onExpandedChange = { expanded = it },
 *     onValueChange = {
 *         input = it
 *         expanded = it.text.isNotEmpty()
 *     }
 * )
 * ```
 * @param value TextFieldValue: 입력된 값 및 커서 상태입니다.
 * @param onValueChange (TextFieldValue) -> Unit: 입력 값 변경 콜백입니다.
 * @param sectionItemCount (Int) -> Int: 섹션별 아이템 수입니다.
 * @param sectionItem @Composable (Int, Int) -> Unit: 섹션 아이템 UI입니다.
 * @param onExpandedChange (Boolean) -> Unit: 드롭다운 확장 상태 변경 콜백입니다. 입력이 바뀔 때마다 입력이 비어 있지 않은지(text.isNotEmpty())로 호출되며, 입력이 비어 있으면 필드를 탭해도 true 로 호출되지 않아 빈 입력에서는 열 수 없습니다.
 * @param modifier Modifier: 외형 설정입니다.
 * @param placeholder String: 플레이스홀더입니다.
 * @param title String: 상단 제목입니다.
 * @param description String?: 하단 설명입니다.
 * @param trailingButton String?: 우측 버튼 텍스트입니다.
 * @param status Status: 입력 상태입니다.
 * @param enabled Boolean: 활성화 여부입니다.
 * @param trailingButtonEnabled Boolean: 우측 버튼 활성화 여부입니다.
 * @param maxLines Int: 최대 줄 수입니다.
 * @param minLines Int: 최소 줄 수입니다.
 * @param maxWordCount Int: 최대 입력 글자 수입니다.
 * @param requiredBadge Boolean: 필수 입력 뱃지 여부입니다.
 * @param expanded Boolean: 드롭다운 확장 상태입니다. 컴포넌트가 상태를 보관하지 않으므로 호출부가 onExpandedChange·입력 변경에 맞춰 갱신해 넘겨야 열립니다. 기본값 false 를 그대로 두면 열리지 않습니다. 입력 필드에 포커스가 없으면 true 여도 펼치지 않고, 포커스를 얻으면 펼칩니다.
 * @param anchorPadding Dp: 필드와 드롭다운 간 간격입니다.
 * @param dropDownMaxHeight Dp: 드롭다운 최대 높이입니다.
 * @param sectionTitleHorizontalPadding Dp: 섹션 제목 여백입니다.
 * @param sectionCount Int: 섹션 수입니다.
 * @param background Color: 배경 색입니다.
 * @param visualTransformation VisualTransformation: 텍스트 표시 방식을 변환합니다 (예: 비밀번호 마스킹).
 * @param interactionSource MutableInteractionSource: 포커스 상태 추적용입니다.
 * @param focusRequester FocusRequester: 입력 필드 포커스 요청용입니다.
 * @param keyboardOptions KeyboardOptions: 키보드 동작 설정입니다.
 * @param keyboardActions KeyboardActions: 키보드 액션 처리입니다.
 * @param sectionTitle ((Int) -> String)?: 섹션 제목 제공 함수입니다.
 * @param onClickTrailingButton () -> Unit: 우측 버튼 클릭 콜백입니다.
 * @param leadingIcon (@Composable () -> Unit)?: 좌측 아이콘 슬롯입니다.
 * @param trailingIcon (@Composable () -> Unit)?: 우측 아이콘 슬롯입니다.
 * @param trailingContent (@Composable () -> Unit)?: 우측 콘텐츠 슬롯입니다.
 * @param topDirectInput (@Composable () -> Unit)?: 드롭다운 상단 콘텐츠입니다.
 * @param bottomDirectInput (@Composable () -> Unit)?: 드롭다운 하단 콘텐츠입니다.
 */
@SuppressLint("UnusedBoxWithConstraintsScope")
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun WantedAutoCompleteTextField(
    value: TextFieldValue,
    sectionItemCount: (section: Int) -> Int,
    sectionItem: @Composable (section: Int, index: Int) -> Unit,
    onExpandedChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    placeholder: String = "",
    title: String = "",
    description: String? = null,
    trailingButton: String? = null,
    status: WantedTextFieldDefaults.Status = WantedTextFieldDefaults.Status.Normal,
    enabled: Boolean = true,
    trailingButtonEnabled: Boolean = true,
    maxLines: Int = 1,
    minLines: Int = 1,
    maxWordCount: Int = 2000,
    requiredBadge: Boolean = false,
    expanded: Boolean = false,
    anchorPadding: Dp = 0.dp,
    dropDownMaxHeight: Dp = 200.dp,
    sectionTitleHorizontalPadding: Dp = 20.dp,
    sectionCount: Int = 1,
    background: Color = colorResource(id = R.color.effect_transparent_secondary),
    visualTransformation: VisualTransformation = VisualTransformation.None,
    interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
    focusRequester: FocusRequester = remember { FocusRequester() },
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    keyboardActions: KeyboardActions = KeyboardActions.Default,
    leadingIcon: @Composable (() -> Unit)? = null,
    trailingIcon: @Composable (() -> Unit)? = null,
    trailingContent: @Composable (() -> Unit)? = null,
    sectionTitle: ((section: Int) -> String)? = null,
    onClickTrailingButton: () -> Unit = {},
    onValueChange: (TextFieldValue) -> Unit = {},
    topDirectInput: @Composable (() -> Unit)? = null,
    bottomDirectInput: @Composable (() -> Unit)? = null
) {
    // String 버전과 같은 이유로 포커스가 있을 때만 펼친다.
    val focused = interactionSource.collectIsFocusedAsState()
    val menuExpanded = expanded && focused.value

    ExposedDropdownMenuBox(
        modifier = modifier,
        expanded = menuExpanded,
        onExpandedChange = {
            onExpandedChange(it && value.text.isNotEmpty())
        }
    ) {
        WantedTextField(
            modifier = Modifier
                .fillMaxWidth()
                .menuAnchor(type = ExposedDropdownMenuAnchorType.PrimaryEditable, enabled = true),
            title = title,
            value = value,
            description = description,
            requiredBadge = requiredBadge,
            status = status,
            enabled = enabled,
            trailingButtonEnabled = trailingButtonEnabled,
            maxLines = maxLines,
            minLines = minLines,
            maxWordCount = maxWordCount,
            interactionSource = interactionSource,
            focusRequester = focusRequester,
            keyboardOptions = keyboardOptions,
            keyboardActions = keyboardActions,
            background = background,
            visualTransformation = visualTransformation,
            trailingButton = trailingButton,
            placeholder = placeholder,
            leadingIcon = leadingIcon,
            trailingIcon = trailingIcon,
            trailingContent = trailingContent,
            onClickTrailingButton = onClickTrailingButton,
            onValueChange = { text ->
                onExpandedChange(text.text.isNotEmpty())
                onValueChange(text)
            },
        )

        WantedAutoComplete(
            modifier = Modifier
                .exposedDropdownSize(matchAnchorWidth = true)
                .heightIn(max = dropDownMaxHeight),
            anchorPadding = anchorPadding,
            containerColor = DesignSystemTheme.colors.backgroundNeutralPrimary,
            expanded = menuExpanded,
            onDismissRequest = {
                onExpandedChange(false)
            },
            sectionTitleHorizontalPadding = sectionTitleHorizontalPadding,
            sectionCount = sectionCount,
            sectionTitle = sectionTitle,
            sectionItemCount = sectionItemCount,
            sectionItem = sectionItem,
            topDirectInput = topDirectInput,
            bottomDirectInput = bottomDirectInput
        )
    }
}

@DevicePreviews
@Composable
private fun WantedAutoCompleteTextInputPreview() {
    DesignSystemTheme {
        Surface(modifier = Modifier.fillMaxSize()) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(20.dp),
                verticalArrangement = Arrangement.spacedBy(20.dp),
            ) {
                WantedAutoCompleteTextField(
                    modifier = Modifier.fillMaxWidth(),
                    text = "ㅁㄴㅇ",
                    placeholder = "텍스트를 입력해 주세요.",
                    trailingButton = "텍스트",
                    expanded = false,
                    onValueChange = {
                    },
                    onClickTrailingButton = {
                    },
                    onExpandedChange = {

                    },
                    sectionItem = { section, index ->
                    },
                    sectionItemCount = { 0 }
                )
            }
        }
    }
}