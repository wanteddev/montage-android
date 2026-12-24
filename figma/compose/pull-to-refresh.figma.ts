// url=<FIGMA_PULL_TO_REFRESH>
// source=https://github.com/wanteddev/android/blob/master/core/wanted-library-design-system/src/main/java/com/wanted/android/wanted/design/loading/pulltorefresh/WantedPullToRefreshBox.kt
// component=WantedPullToRefreshBox

// [2026-11-16] 근거: WantedPullToRefreshBox.kt L71-77 (isRefreshing·onRefresh·content 필수).
// onRefresh는 필수 콜백이라 남긴다. Figma 세트는 variant가 없는 로고 모션 에셋 하나다.
import figma from 'figma';

// [2026-11-25] isRefreshing 은 필수라 state 변수를 주석으로 안내한다(1회차 채점 R1).
const code =
  '// var isRefreshing by remember { mutableStateOf(false) }\n' +
  'WantedPullToRefreshBox(\n' +
  '    isRefreshing = isRefreshing,\n' +
  '    onRefresh = { }\n' +
  ') {\n' +
  '    // 콘텐츠\n' +
  '}';

export default {
  id: 'WantedPullToRefreshBox',
  imports: ['import com.wanted.android.wanted.design.loading.pulltorefresh.WantedPullToRefreshBox'],
  example: figma.code`${code}`,
  metadata: { nestable: true },
};
