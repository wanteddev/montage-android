package com.wanted.android.wanted.design.input.filterbutton

import com.wanted.android.wanted.design.input.filterbutton.WantedFilterButtonContract.shouldShowFilterButtonActiveLabel
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

/**
 * [WantedFilterButtonContract.shouldShowFilterButtonActiveLabel] 단위 테스트
 *
 * 검증 항목:
 * - activeLabel 은 Active 상태이고 비어 있지 않을 때만 표시한다 (WRP-4684, Web 과 동일)
 */
class WantedFilterButtonActiveLabelTest {

	@Test
	fun `(Given) Active 상태 activeLabel 있음 (When) 표시 여부 판정 (Then) 표시`() {
		assertTrue(shouldShowFilterButtonActiveLabel(isActive = true, activeLabel = "3"))
	}

	@Test
	fun `(Given) 비활성 상태 activeLabel 있음 (When) 표시 여부 판정 (Then) 미표시`() {
		assertFalse(shouldShowFilterButtonActiveLabel(isActive = false, activeLabel = "3"))
	}

	@Test
	fun `(Given) Active 상태 activeLabel 빈 문자열 (When) 표시 여부 판정 (Then) 미표시`() {
		assertFalse(shouldShowFilterButtonActiveLabel(isActive = true, activeLabel = ""))
	}

	@Test
	fun `(Given) 비활성 상태 activeLabel 빈 문자열 (When) 표시 여부 판정 (Then) 미표시`() {
		assertFalse(shouldShowFilterButtonActiveLabel(isActive = false, activeLabel = ""))
	}
}
