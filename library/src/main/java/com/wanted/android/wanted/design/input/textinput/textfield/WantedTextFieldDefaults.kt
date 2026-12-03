package com.wanted.android.wanted.design.input.textinput.textfield

import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/**
 * object WantedTextFieldDefaults
 *
 * TextField 컴포넌트에서 사용되는 설정 값을 정의하는 객체입니다.
 *
 * 상태(Status)와 크기(Size) enum 을 포함합니다.
 *
 * Status 는 deprecated 오버로드·WantedAutoCompleteTextField 에서 사용하며, 본체 WantedTextField 는 error·complete 로 표현합니다.
 */
object WantedTextFieldDefaults {

    /** 기본 최대 행 수입니다. DEFAULT_MIN_LINE 과 함께 1 이면 single line 으로 동작합니다. */
    const val DEFAULT_MAX_LINE = 1

    /** 기본 최소 행 수입니다. */
    const val DEFAULT_MIN_LINE = 1

    /** 기본 최대 글자 수입니다. */
    const val DEFAULT_MAX_WORD_COUNT = 2000

    /**
     * enum class Status
     *
     * TextField의 상태를 정의하는 enum 클래스입니다.
     * - Normal: 일반 상태입니다.
     * - Positive: 긍정 상태입니다.
     * - Negative: 부정 상태입니다.
     */
    enum class Status {
        Normal,
        Positive,
        Negative
    }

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
    enum class Size(
        internal val containerPadding: Dp,
        internal val borderRadius: Dp,
        internal val minHeight: Dp,
        internal val iconSize: Dp,
        internal val iconBoxSize: Dp
    ) {
        Large(
            containerPadding = 8.dp,
            borderRadius = 14.dp,
            minHeight = 48.dp,
            iconSize = 20.dp,
            iconBoxSize = 24.dp
        ),
        Medium(
            containerPadding = 6.dp,
            borderRadius = 12.dp,
            minHeight = 40.dp,
            iconSize = 18.dp,
            iconBoxSize = 20.dp
        )
    }
}
