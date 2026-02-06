## Repo 요약 — 에이전트용 빠른 안내

이 저장소는 React + TypeScript 기반의 UI 프레임워크 샘플입니다. 핵심 아이디어는 재사용 가능한 "Core" 모듈(레이아웃, Panel, 재사용 UI, 그리고 간단한 API 유틸)을 페이지 코드가 조합하여 사용하는 구조입니다. 변경 시 아래 규칙을 우선적으로 따르세요.

**핵심 원칙**
- **분리된 책임**: `Core`는 레이아웃, 프레임, 재사용 위젯, 네트워크 유틸만 담습니다. 페이지 또는 샘플 코드에서 데이터 페칭/비즈니스 로직을 수행하세요.
- **`api-core` 사용**: 네트워크는 `src/Core/api-core/httpClient.ts`와 `src/Core/api-core/apiExecutor.ts`로 표준화되어 있습니다. 직접 `fetch`를 흩뿌리지 마세요.

**빠른 파일 참조**
- 레이아웃: [src/Core/layouts/DashboardLayout.tsx](src/Core/layouts/DashboardLayout.tsx)
- Panel: [src/Core/components/Panel.tsx](src/Core/components/Panel.tsx)
- API 실행기: [src/Core/api-core/apiExecutor.ts](src/Core/api-core/apiExecutor.ts)
- HTTP 유틸: [src/Core/api-core/httpClient.ts](src/Core/api-core/httpClient.ts)
- 프로젝트 개요: [README.md](README.md)

**에이전트가 알아야 할 구체적 규칙 (행동 지침)**
- 새로운 API 호출을 추가할 때: API 정의 파일(예: `samples/page-sample/apis/sample.api.ts`)에 엔드포인트를 선언하고, 페이지/컴포넌트에서 `createApiExecutor`로 실행합니다. (`createApiExecutor`는 URL 토큰 치환과 쿼리 직렬화를 담당합니다.) 예시는 [src/Core/api-core/apiExecutor.ts](src/Core/api-core/apiExecutor.ts)를 참고하세요.
- UI 변경 시: `Core/components`는 UI 프레임을 제공하므로 내부에 페이지 전용 로직(데이터 페칭·라우팅)을 추가하지 마십시오. Panel 내부는 단순 렌더링(제목, 액션, 바디, 푸터)만 합니다. 참조: [src/Core/components/Panel.tsx](src/Core/components/Panel.tsx).
- Layout 변경 시: `src/Core/layouts`의 컴포넌트는 순수 레이아웃(스타일/배치)만 담당합니다. 비즈니스 로직을 포함시키지 마세요.
- 오류/예외 처리: HTTP 에러는 `ApiError`로 정규화됩니다. 호출부에서는 `ApiError`를 잡아 상태/토스트로 노출하세요. (`src/Core/api-core/httpClient.ts`)

**빌드·개발 워크플로우**
- 로컬 개발: `npm run dev` (프로젝트 루트의 `package.json` 스크립트)
- 빌드: `npm run build`
- 미리보기: `npm run preview`

참고: `package.json`은 `react`/`react-dom` 및 Vite 구성이 포함되어 있습니다. 타입 관련 패키지(`@types/react`, `typescript`)가 이미 devDependencies에 선언되어 있으니, 필요한 경우 `npm install` 실행 후 작업하세요.

**코드 스타일·컨벤션 (발견된 규칙)**
- 패스/URL 토큰 치환: `:id` 같은 토큰은 `apiExecutor.replaceUrlTokens` 방식으로 처리됩니다 — 엔드포인트 정의에서는 토큰 사용을 허용합니다.
- GET의 추가 파라미터는 쿼리 문자열로 직렬화되고, POST/PUT은 본문으로 전송됩니다.
- `httpClient`는 `fetch` 기반이며 `timeoutMs`와 JSON 자동 파싱을 제공합니다.

**제약·주의사항 (에이전트가 피해야 할 변경)**
- Core 패키지에 페이지 전용 상태나 라우팅 코드를 추가하지 마세요.
- 전역 설정(루트 레이아웃, 라우터 등)은 `src` 최상위(페이지) 레벨에서 처리합니다.

피드백 요청: 이 문서가 충분하지 않거나 빠뜨린 예시가 있으면 알려주세요 — 예: 특정 API 정의 파일을 인용하거나, 샘플 페이지(`samples/`)의 동작 흐름을 추가하겠습니다.
