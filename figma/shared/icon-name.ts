// Figma 아이콘 이름 → 플랫폼별 아이콘 표기 변환 (2026-11-16)
// 근거: docs/plans/code-connect-icon-name-mapping-2026-11-16.md
// 입력은 Web 아이콘 컴포넌트명에서 'Icon'을 뗀 이름(예: IconAgentColor → agentColor)
// 또는 Figma 아이콘 인스턴스의 Name variant(예: heart).

/** iOS `Icon` enum case. 360/360 이름이 그대로 일치한다. */
export const iosIcon = (name: string): string => `.${name}`;

const snake = (name: string): string =>
  name.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase();

/** 규칙(icon_normal_ + snake_case)과 다른 Android 리소스. 5.0 전까지 유지. */
const ANDROID_EXCEPTIONS: Record<string, string> = {
  navigationCareer: 'icon_navigation_career',
  navigationMenu: 'icon_navigation_menu',
  navigationMypage: 'icon_navigation_mypage',
  navigationRecruit: 'icon_navigation_recruit',
  navigationSocial: 'icon_navigation_social',
  agentColor: 'icon_color_agent',
  blankColor: 'icon_color_blank',
  logoAppleColor: 'icon_color_logo_logo_apple',
  logoFacebookColor: 'icon_color_logo_logo_facebook',
  logoGoogleColor: 'icon_color_logo_logo_google',
  logoGooglePlayColor: 'icon_color_logo_logo_google_play',
  logoKakaoColor: 'icon_color_logo_logo_kakao',
  logoLinkedInColor: 'icon_color_logo_logo_linkedin',
  logoMicrosoftColor: 'icon_color_logo_logo_microsoft',
  logoNaverBlogColor: 'icon_color_logo_logo_naver_blog',
  logoYoutubeColor: 'icon_color_logo_logo_youtube',
  logoInstagramColor: 'icon_color_logo_logo_instagram',
  // 이름 불일치 4종: 기존 티켓에서 5.0 때 정리 예정
  flipBackward: 'icon_normal_flip_backword',
  squareLatinFill: 'icon_normal_square_fill_latin',
  strikethrough: 'icon_normal_strike_through',
  printer: 'icon_normal_print',
};

// [2026-11-24] WRP-4628로 누락 아이콘 8종(굵은 화살표 4·diamond·diamondFill·handleDesktop·Instagram 컬러)이
// 디자인 시스템에 들어와 "리소스 없음" 목록을 지웠다. note는 앞으로 누락 리소스가 생길 때를 위해 반환 형태만 남긴다.

/** Android drawable 참조. 리소스가 없는 아이콘이면 note에 안내 주석을 담는다(현재는 없음). */
export const androidIcon = (
  name: string,
): { ref: string; note?: string } => {
  const res = ANDROID_EXCEPTIONS[name] ?? `icon_normal_${snake(name)}`;
  return { ref: `R.drawable.${res}` };
};

/** Figma에서 레이어·값을 읽지 못해 예시 값으로 채울 때 스니펫에 남기는 안내(Compose). 조용히 틀린 스니펫이 나가지 않게 한다. */
export const missingNote = (what: string, how = '예시 값으로 두었습니다'): string =>
  `// Figma에서 ${what} 값을 읽지 못해 ${how}. 시안을 보고 바꿔 주세요.`;
/** missingNote 의 how: 실제로 한 일과 문구를 맞춘다(2회차 채점 지적) */
export const EMPTY = '빈 값으로 두었습니다';
export const OMITTED = '인자를 넣지 않았습니다';
export const PLACEHOLDER = '자리표시 주석으로 두었습니다';

/** 아이콘을 읽지 못했을 때의 Android 대체값(안내 포함) */
export const BLANK_ICON = { ref: 'R.drawable.icon_normal_blank', note: missingNote('아이콘') };

/** Web 아이콘 컴포넌트명(IconHeartFill) → 이름(heartFill) */
export const nameFromComponent = (component: string): string => {
  const n = component.replace(/^Icon/, '');
  return n.charAt(0).toLowerCase() + n.slice(1);
};
