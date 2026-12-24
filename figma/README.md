# Figma Code Connect — Compose

Figma 디자인시스템 파일([0-Component](https://www.figma.com/design/7RHtWV3Pw6I98UEDjbx5V1/0-Component))의 Dev Mode에 보이는 **Compose 코드 스니펫**의 원본 템플릿입니다.
Web(React)은 `wanteddev/montage-web`의 `figma/`, iOS(SwiftUI)는 `wanteddev/montage-ios`에서 따로 관리합니다.

## 구성

| 경로 | 내용 |
|---|---|
| `figma.config.json` | 라벨(`Compose`), 대상 파일, Figma URL 치환표(`<FIGMA_BUTTON>` 등) |
| `compose/*.figma.ts` | 컴포넌트별 템플릿 (Figma variant → `Wanted*` 컴포저블 호출) |
| `compose/icons.figma.batch.*` | 아이콘 일괄 매핑 |
| `shared/` | 템플릿 공통 헬퍼. SwiftUI 템플릿과 함께 쓰던 파일을 그대로 가져와 SwiftUI용 코드도 일부 남아 있습니다 |

`.figma.ts`는 Gradle 빌드 대상이 아니므로 앱 빌드에 영향이 없습니다.

## 수정 → 확인 → 게시

원본은 `wanteddev/android` 저장소의 `core/wanted-library-design-system/figma/`입니다. 고친 뒤 스니펫이 어떻게 나오는지는 그 폴더에서 확인합니다. Node.js가 필요합니다.

```bash
# 스니펫 확인 (게시하지 않음)
npx -y @figma/code-connect@latest connect parse -c figma.config.json
```

게시는 **CI가 합니다. 직접 게시하지 않습니다.**
1. 원본 폴더의 변경이 android `master`에 머지되면 `.github/workflows/sync-design-system.yml`이 `wanteddev/montage-android`의 루트 `figma/`로 복사합니다(`develop`).
2. montage-android `main`에 머지되면 그쪽 CI가 Figma에 게시합니다. 이때 템플릿이 지워져 사라진 컴포넌트(노드)는 CI가 자동으로 내립니다(unpublish).

여러 사람이 각자 게시하면 서로 다른 버전으로 덮어쓰게 되므로 수동 게시는 하지 않습니다. montage-android의 `figma/`는 공개용 사본이라 그곳에서 직접 고치지 않습니다 — 다음 sync에서 덮어써집니다.

## 주의
- **`label`(`Compose`)을 바꾸지 않습니다.** 바꾸면 같은 컴포넌트에 Compose 스니펫이 두 벌 게시되고, Figma MCP가 `clientFrameworks: "compose"`로 스니펫을 고르지 못합니다.
- **컴포넌트 내리기는 CI가 자동으로 합니다. 직접 내리는 것은 CI가 내리지 못한 경우 같은 예외 상황에만 합니다.** 그때도 `--node`와 `--label Compose`를 반드시 함께 씁니다. 빼면 React·SwiftUI 스니펫까지 지워질 수 있습니다.
  - CI는 머지 직전 `main`과만 비교하므로, 게시 실행이 실패하면 그 머지에서 지운 컴포넌트는 다음 실행에서도 내려가지 않습니다. 이때는 먼저 실패한 실행을 다시 실행(re-run)하거나, montage-android 게시 워크플로를 수동 실행하고 `base_ref`에 그 머지의 직전 커밋을 넣어 다시 돌립니다. 실패한 실행이 여럿이면 실행마다 각각 합니다. 아래 명령은 그래도 남은 경우에만 씁니다.
  ```bash
  npx -y @figma/code-connect@latest connect unpublish --node "<Figma 노드 URL>" --label Compose
  ```
- **템플릿의 `// source=` 접두어 `https://github.com/wanteddev/android/(blob|tree)/master/core/wanted-library-design-system/`는 바꾸지 않습니다.** montage CI가 게시 직전에 이 접두어를 공개 저장소(montage-android `library/`) 경로로 바꿉니다. 다른 형식이면 바뀌지 않아 비공개 저장소 링크가 그대로 게시됩니다.
- 새 컴포넌트를 추가하면 `figma.config.json`의 `documentUrlSubstitutions`에 URL 키를 추가합니다.
- 일부 주석의 `docs/plans/...`는 디자인 쪽 작업 문서 경로입니다. 이 레포에는 없습니다.
