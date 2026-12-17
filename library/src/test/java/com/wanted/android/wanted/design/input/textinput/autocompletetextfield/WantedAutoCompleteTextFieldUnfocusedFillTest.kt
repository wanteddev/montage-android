package com.wanted.android.wanted.design.input.textinput.autocompletetextfield

import androidx.compose.material3.Text
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotFocused
import androidx.compose.ui.test.hasSetTextAction
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performTextInput
import androidx.compose.ui.text.AnnotatedString
import com.github.takahirom.roborazzi.RoborazziActivity
import com.wanted.android.wanted.design.theme.DesignSystemTheme
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

/**
 * LIVE-1539: 포커스 없는 빈 필드에 자동 채우기·접근성 도구가 값을 넣으면 앱이 죽었다.
 *
 * 값이 바뀌면 컴포넌트가 펼침을 요청하고, 펼침 상태를 따르는 호출부가 expanded 를 true 로 넘긴다.
 * 그러면 ExposedDropdownMenuBox 가 레이아웃 전에 필드에 포커스를 넣고, 필드가 이전(빈) 레이아웃으로
 * 커서 위치를 계산하다 `offset(n) is out of bounds [0, 0)` 으로 죽었다.
 * 채우기는 실제 경로와 같게 포커스를 거치지 않는 SetText 동작으로 한다.
 */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [33])
class WantedAutoCompleteTextFieldUnfocusedFillTest {

    @get:Rule
    val composeRule = createAndroidComposeRule<RoborazziActivity>()

    private val focusRequester = FocusRequester()
    private var keyword by mutableStateOf("")
    private var expanded by mutableStateOf(false)

    @Test
    fun `포커스 없는 필드를 채우면 죽지 않고 목록을 열지 않는다`() {
        setField()

        fillWithoutFocus(text = FILLED_TEXT)

        composeRule.onNode(hasSetTextAction()).assert(hasText(FILLED_TEXT)).assertIsNotFocused()
        // 호출부는 펼침을 요청했지만 포커스가 없어 펼치지 않는다
        assertTrue(expanded)
        composeRule.onNodeWithText(SUGGESTION).assertDoesNotExist()
    }

    @Test
    fun `채운 뒤 포커스를 얻으면 목록을 연다`() {
        setField()
        fillWithoutFocus(text = FILLED_TEXT)

        composeRule.runOnUiThread { focusRequester.requestFocus() }
        composeRule.waitForIdle()

        composeRule.onNode(hasSetTextAction()).assertIsFocused()
        composeRule.onNodeWithText(SUGGESTION).assertExists()
    }

    @Test
    fun `포커스 있는 필드에 입력하면 목록을 연다`() {
        setField()
        composeRule.runOnUiThread { focusRequester.requestFocus() }
        composeRule.waitForIdle()

        composeRule.onNode(hasSetTextAction()).performTextInput(TYPED_TEXT)
        composeRule.waitForIdle()

        composeRule.onNodeWithText(SUGGESTION).assertExists()
    }

    // 이력서 상세 검색 필드처럼 값이 바뀌면 컴포넌트의 펼침 요청을 그대로 따른다
    private fun setField() {
        composeRule.setContent {
            DesignSystemTheme {
                WantedAutoCompleteTextField(
                    text = keyword,
                    expanded = expanded,
                    focusRequester = focusRequester,
                    onExpandedChange = { expanded = it },
                    onValueChange = { keyword = it },
                    sectionItemCount = { 1 },
                    sectionItem = { _, _ -> Text(text = SUGGESTION) },
                )
            }
        }
        composeRule.waitForIdle()
    }

    private fun fillWithoutFocus(text: String) {
        val node = composeRule.onNode(hasSetTextAction()).fetchSemanticsNode()
        composeRule.runOnUiThread {
            node.config[SemanticsActions.SetText].action?.invoke(AnnotatedString(text = text))
        }
        composeRule.waitForIdle()
    }

    private companion object {
        const val FILLED_TEXT = "abcdefg"
        const val TYPED_TEXT = "ab"
        const val SUGGESTION = "추천 항목"
    }
}
